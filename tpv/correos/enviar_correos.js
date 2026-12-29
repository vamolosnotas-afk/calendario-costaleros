#!/usr/bin/env node
/* Correos al cliente del TPV VamoLosNota. Se envían por EmailJS, que los saca por el SMTP de info@vamolosnota.es
   (con copia oculta a info@, puesta en la plantilla de EmailJS).

   USO NORMAL (lo llama la tarea de sincronización):
     node enviar_correos.js procesar PEND.jsonl CFG.json
       PEND.jsonl = líneas {"data":…,"id":…,"version":…} de los pedidos del TPV con correoPend == true
       CFG.json   = el documento config/correosCliente del TPV: {activo, incluirTienda, publicKey, clave}
     Decide qué correo toca a cada pedido, lo envía y deja en /tmp/vln_correos/ops.json las escrituras
     (db_write, op merge con ifVersion) que apuntan en cada pedido lo enviado. Borra CFG.json al terminar.
     Imprime:  CORREOS: enviados=N fallos=N sin_correo=N   y   OPS: N

   OTROS:
     node enviar_correos.js --ver COLA.json     -> no envía: deja los HTML en /tmp/vln_correos/ para mirarlos
     EMAILJS_PUBLIC=… EMAILJS_PRIVATE=… node enviar_correos.js COLA.json   -> envía una cola a mano (pruebas)
       COLA.json = [{id, tipo: recibido|proceso|recoger|registrado|enviado|entregado, pedido:{…}, para?: "otro destinatario"}]

   REGLAS
   - Nunca se manda dos veces el mismo tipo de correo a un pedido (queda apuntado en pedido.correos[tipo]).
   - "recibido" solo para pedidos grabados en el TPV (correoNuevo); los de la web ya reciben la confirmación de la tienda.
   - Mientras cfg.incluirTienda no sea true, a los pedidos que están en la tienda IONOS (ecwidId) NO se les manda nada
     desde aquí: sus avisos los sigue mandando la tienda, y así el cliente no recibe dos correos.
   - "registrado" (etiqueta hecha, Correos aún no tiene el paquete) y "enviado" llevan siempre el nº de seguimiento:
     sin nº no se mandan; el TPV los vuelve a pedir cuando Manuel lo pone (29/12/2026).
   - Si un envío falla se reintenta en la siguiente vuelta, hasta 5 veces; después queda el aviso en rojo en el TPV. */
const fs = require('fs');
const path = require('path');
const P = require('./plantillas.js');
const SERVICE = process.env.EMAILJS_SERVICE || 'service_rrebhg8';
const TEMPLATE = process.env.EMAILJS_TEMPLATE || 'template_o8vsa15';
const DIR = '/tmp/vln_correos';
const TIPO_DE = { 'Registrado en Correos': 'registrado', 'En proceso': 'proceso', 'Para recoger': 'recoger', 'Enviado': 'enviado', 'En tránsito': 'enviado',
  'Destinatario ausente': 'enviado', 'Entregado': 'entregado' };
const MAX_INTENTOS = 5;
const emailOk = s => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(s || '').trim());
const espera = ms => new Promise(r => setTimeout(r, ms));

async function enviar(para, c, pub, priv) {
  const body = { service_id: SERVICE, template_id: TEMPLATE, user_id: pub,
    template_params: { para: para, asunto: c.asunto, html: c.html } };
  if (priv) body.accessToken = priv;
  const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const t = await r.text();
  if (!r.ok) throw new Error('HTTP ' + r.status + ': ' + t.slice(0, 200));
  return t;
}

function leerJsonl(f) {
  const txt = fs.readFileSync(f, 'utf8').trim();
  if (!txt) return [];
  if (txt[0] === '[') return JSON.parse(txt);
  return txt.split('\n').map(l => l.trim()).filter(l => l[0] === '{').map(l => JSON.parse(l));
}

// Qué correos tocan a un pedido ahora mismo
function tocan(p, cfg) {
  const log = p.correos || {};
  const enTienda = !!p.ecwidId;
  if (p.borrado || p.pago === 'Cancelado') return { tipos: [], motivo: 'cancelado' };
  if (enTienda && !cfg.incluirTienda) return { tipos: [], motivo: 'tienda' };
  const tipos = [], omitir = [];
  if (p.correoNuevo && !enTienda && p.origen === 'TPV' && !log.recibido) tipos.push('recibido');
  const t = TIPO_DE[p.situacion];
  const sinNumero = (t === 'registrado' || t === 'enviado') && !String(p.seguimiento || '').trim();
  if (t && !log[t] && !sinNumero) {
    // pedido grabado ya "En proceso": con el de "recibido" basta, no se mandan dos seguidos
    if (t === 'proceso' && tipos.includes('recibido')) omitir.push(t); else tipos.push(t);
  }
  return { tipos, omitir };
}

async function procesar(pendFile, cfgFile) {
  const cfg = JSON.parse(fs.readFileSync(cfgFile, 'utf8'));
  try { fs.unlinkSync(cfgFile); } catch (e) {}
  fs.mkdirSync(DIR, { recursive: true });
  const ops = []; let ok = 0, mal = 0, sin = 0;
  if (!cfg.activo) { fs.writeFileSync(path.join(DIR, 'ops.json'), '[]'); console.log('CORREOS: desactivado'); console.log('OPS: 0'); return; }
  const pub = cfg.publicKey || process.env.EMAILJS_PUBLIC, priv = cfg.clave || process.env.EMAILJS_PRIVATE;
  const docs = leerJsonl(pendFile);
  for (const d of docs) {
    const p = d.data || {};
    const log = Object.assign({}, p.correos || {});
    const cambios = { correoPend: false, correoNuevo: false, correoError: '' };
    const { tipos, omitir, motivo } = tocan(p, cfg);
    const ahora = new Date().toISOString();
    if (motivo === 'tienda') { /* lo avisa la tienda IONOS: aquí no se manda nada */ }
    else if (tipos.length && !emailOk(p.email)) { sin++; cambios.correoError = 'Este pedido no tiene email del cliente: no se le ha podido mandar el correo'; }
    else if (tipos.length && (!pub || !priv)) { mal++; cambios.correoPend = true; cambios.correoNuevo = !!p.correoNuevo; cambios.correoError = 'Falta la clave de EmailJS en Ajustes: el correo no ha salido'; }
    else {
      let fallo = '';
      for (const t of tipos) {
        try {
          const c = P.correo(t, p);
          await enviar(String(p.email).trim(), c, pub, priv);
          log[t] = { ok: true, t: new Date().toISOString(), para: String(p.email).trim() };
          ok++; await espera(1200);
        } catch (e) { fallo = String(e.message || e).slice(0, 200); mal++; break; }
      }
      (omitir || []).forEach(t => { if (!log[t]) log[t] = { omitido: true, t: ahora }; });
      if (fallo) {
        const n = (Number(p.correoInt) || 0) + 1;
        cambios.correoInt = n;
        cambios.correoNuevo = !!p.correoNuevo && !log.recibido;
        cambios.correoPend = n < MAX_INTENTOS;
        cambios.correoError = n < MAX_INTENTOS ? '' : 'No se ha podido mandar el correo al cliente (' + fallo + ')';
        cambios.correoFallo = fallo;
      } else { cambios.correoInt = 0; cambios.correoFallo = ''; }
    }
    cambios.correos = log;
    ops.push({ op: 'merge', path: 'pedidos/' + d.id, ifVersion: d.version, data: cambios });
  }
  fs.writeFileSync(path.join(DIR, 'ops.json'), JSON.stringify(ops));
  console.log('CORREOS: enviados=' + ok + ' fallos=' + mal + ' sin_correo=' + sin);
  console.log('OPS: ' + ops.length);
}

async function cola(args) {
  const ver = args[0] === '--ver';
  const items = JSON.parse(fs.readFileSync(args[ver ? 1 : 0], 'utf8'));
  if (!ver && !process.env.EMAILJS_PUBLIC) { console.error('Falta EMAILJS_PUBLIC'); process.exit(2); }
  fs.mkdirSync(DIR, { recursive: true });
  for (const it of items) {
    const out = { id: it.id, tipo: it.tipo, para: '', ok: false };
    try {
      const p = it.pedido || {};
      const para = String(it.para || p.email || '').trim();
      out.para = para;
      if (!emailOk(para)) throw new Error('sin email válido');
      const c = P.correo(it.tipo, p);
      if (ver) { fs.writeFileSync(path.join(DIR, (it.id || 'x') + '-' + it.tipo + '.html'), c.html); out.ok = true; out.asunto = c.asunto; }
      else { await enviar(para, c, process.env.EMAILJS_PUBLIC, process.env.EMAILJS_PRIVATE); out.ok = true; await espera(1200); }
    } catch (e) { out.error = String(e.message || e).slice(0, 250); }
    console.log(JSON.stringify(out));
  }
}

module.exports = { tocan };
if (require.main === module) (async () => {
  const a = process.argv.slice(2);
  if (a[0] === 'procesar') await procesar(a[1], a[2]); else await cola(a);
})().catch(e => { console.error(String(e && e.stack || e).slice(0, 500)); process.exit(1); });
