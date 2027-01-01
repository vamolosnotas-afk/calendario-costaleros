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

   TARJETAS QUE SALEN SOLAS (Manuel, 30/12/2026), antes de «procesar»:
     node enviar_correos.js solas PEDIDOS.jsonl TARJETAS.jsonl CFG.json
       Pedidos de la web que solo llevan tarjeta regalo por email, pagados y en «Nuevo» o «En proceso»: les crea su referencia (igual que el TPV) y los
       pasa a «Enviado» con correoPend, para que «procesar» les mande la tarjeta. No manda nada ella. Deja /tmp/vln_correos/ops_solas.json.
       Solo si cfg.tarjetasSolas, cfg.tarjetas y cfg.plantillaTarjeta están puestos, y para pedidos desde cfg.solasDesde.

   OTROS:
     node enviar_correos.js --ver COLA.json     -> no envía: deja los HTML en /tmp/vln_correos/ para mirarlos
     EMAILJS_PUBLIC=… EMAILJS_PRIVATE=… node enviar_correos.js COLA.json   -> envía una cola a mano (pruebas)
       COLA.json = [{id, tipo: recibido|proceso|recoger|registrado|enviado|seguimiento|entregado|tarjeta, pedido:{…}, para?: "otro destinatario"}]

   REGLAS
   - Nunca se manda dos veces el mismo tipo de correo a un pedido (queda apuntado en pedido.correos[tipo]).
   - "recibido" solo para pedidos grabados en el TPV (correoNuevo); los de la web ya reciben la confirmación de la tienda.
   - Mientras cfg.incluirTienda no sea true, a los pedidos que están en la tienda IONOS (ecwidId) NO se les manda nada
     desde aquí: sus avisos los sigue mandando la tienda, y así el cliente no recibe dos correos.
   - "registrado" (etiqueta hecha, Correos aún no tiene el paquete) y "enviado" llevan siempre el nº de seguimiento:
     sin nº no se mandan; el TPV los vuelve a pedir cuando Manuel lo pone (29/12/2026).
   - "seguimiento" (Manuel, 1/01/2027): si se corrige un nº que ya se había mandado, el TPV marca correoSeg y sale UN correo con el bueno.
     Si a la vez toca el de registrado o enviado, ese ya lleva el nº bueno y no se manda otro. Es el único que se puede repetir (una vez por corrección).
   - TARJETA REGALO por email (Manuel, 29/12/2026): si el TPV marca el pedido con tarjDig y tarjRefs, está pagado y en «Enviado» (o ya entregado),
     sale el correo «tarjeta» con el pedido, la tarjeta y su PDF adjunto. El de «en proceso» sale antes, como siempre (Manuel, 30/12/2026).
     El adjunto necesita una plantilla de EmailJS con «Variable Attachment» (parámetro tarjeta_pdf, nombre {{tarjeta_nombre}}) y un plan que
     admita adjuntos; su id va en config/correosCliente.plantillaTarjeta. Sin ella, la tarjeta va dibujada en el propio correo, sin PDF.
   - Si un envío falla se reintenta en la siguiente vuelta, hasta 5 veces; después queda el aviso en rojo en el TPV. */
const fs = require('fs');
const path = require('path');
const P = require('./plantillas.js');
const { tarjetaPDF } = require('./tarjeta.js');
const SERVICE = process.env.EMAILJS_SERVICE || 'service_rrebhg8';
const TEMPLATE = process.env.EMAILJS_TEMPLATE || 'template_o8vsa15';
const DIR = '/tmp/vln_correos';
const TIPO_DE = { 'Registrado en Correos': 'registrado', 'En proceso': 'proceso', 'Para recoger': 'recoger', 'Enviado': 'enviado', 'En tránsito': 'enviado',
  'Destinatario ausente': 'enviado', 'Entregado': 'entregado' };
const MAX_INTENTOS = 5;
const emailOk = s => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(s || '').trim());
const espera = ms => new Promise(r => setTimeout(r, ms));

async function enviar(para, c, pub, priv, adj) {
  const body = { service_id: SERVICE, template_id: adj ? adj.plantilla : TEMPLATE, user_id: pub,
    template_params: { para: para, asunto: c.asunto, html: c.html } };
  if (adj) { body.template_params.tarjeta_pdf = adj.pdf; body.template_params.tarjeta_nombre = adj.nombre; }
  if (priv) body.accessToken = priv;
  const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const t = await r.text();
  if (!r.ok) throw new Error('HTTP ' + r.status + ': ' + t.slice(0, 200));
  return t;
}

// El PDF de la tarjeta (una hoja por tarjeta), listo para adjuntar; null si no hay plantilla con adjunto
function adjunto(p, cfg) {
  if (!cfg.plantillaTarjeta) return null;
  const pdf = tarjetaPDF(new Uint8Array(fs.readFileSync(path.join(__dirname, 'tarjeta-fondo.jpg'))), p.tarjRefs);
  return { plantilla: cfg.plantillaTarjeta, nombre: 'Tarjeta regalo VamoLosNota ' + p.tarjRefs[0].ref + '.pdf',
    pdf: 'data:application/pdf;base64,' + Buffer.from(pdf).toString('base64') };
}
const tocaTarjeta = p => !!(p.tarjDig && Array.isArray(p.tarjRefs) && p.tarjRefs.length && p.tarjRefs.every(t => t && t.ref) &&
  p.pago === 'Pagado' && ['Enviado', 'En tránsito', 'Destinatario ausente', 'Entregado'].includes(p.situacion) && !(p.correos || {}).tarjeta);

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
  const mandado = ['registrado', 'enviado'].some(k => log[k] && log[k].ok);
  if (p.correoSeg === true && mandado && (t === 'registrado' || t === 'enviado') && !sinNumero && !tipos.includes(t)) tipos.push('seguimiento');
  if (tocaTarjeta(p)) {   // antes que el de «entregado», si tocan los dos a la vez
    const i = tipos.indexOf('entregado'); if (i >= 0) tipos.splice(i, 0, 'tarjeta'); else tipos.push('tarjeta');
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
          const c = P.correo(t, t === 'tarjeta' ? Object.assign({}, p, { _conPDF: !!cfg.plantillaTarjeta }) : p);
          await enviar(String(p.email).trim(), c, pub, priv, t === 'tarjeta' ? adjunto(p, cfg) : null);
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
      } else {
        cambios.correoInt = 0; cambios.correoFallo = '';
        if (p.correoSeg !== undefined && String(p.seguimiento || '').trim()) { cambios.correoSeg = false; cambios.segMandado = ''; }   // el cliente ya tiene el nº bueno
      }
    }
    cambios.correos = log;
    ops.push({ op: 'merge', path: 'pedidos/' + d.id, ifVersion: d.version, data: cambios });
  }
  fs.writeFileSync(path.join(DIR, 'ops.json'), JSON.stringify(ops));
  console.log('CORREOS: enviados=' + ok + ' fallos=' + mal + ' sin_correo=' + sin);
  console.log('OPS: ' + ops.length);
}

const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const esTarjeta = l => !!l && (l.prod === 'tarjeta' || /tarjeta\s*regalo/.test(norm(l.nombre)));
function solaToca(p, cfg) {
  const L = p.lineas || [];
  return !!(cfg.activo && cfg.incluirTienda && cfg.tarjetas === true && cfg.tarjetasSolas === true && cfg.plantillaTarjeta && cfg.solasDesde) &&
    !p.borrado && !p.historico && !!p.ecwidId && /^Tienda IONOS/.test(p.origen || '') && String(p.fecha || '') >= cfg.solasDesde &&
    p.pago === 'Pagado' && ['Nuevo', 'En proceso'].includes(p.situacion || 'Nuevo') && !(p.correos || {}).tarjeta && emailOk(p.email) &&
    L.some(esTarjeta) && L.every(l => l.prod === 'envio' || esTarjeta(l)) &&
    (p.tarjEmail != null ? !!p.tarjEmail : L.some(l => esTarjeta(l) && /e-?mail|digital/.test(norm((l.nombre || '') + ' ' + (l.detalle || '')))));
}
function opsSolas(pedidos, tarjetas, cfg, ahora) {
  const T = tarjetas.map(d => Object.assign({ id: d.id }, d.data)), ops = [];
  const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(ahora);
  const sig = anio => { let m = 0; T.forEach(t => { const x = /^TR-(\d{4})-(\d+)$/.exec(t.ref || ''); if (x && x[1] === anio) m = Math.max(m, +x[2]); }); return 'TR-' + anio + '-' + String(m + 1).padStart(3, '0'); };
  pedidos.filter(d => solaToca(d.data || {}, cfg)).sort((a, b) => String(a.data.creado || '').localeCompare(String(b.data.creado || ''))).forEach(d => {
    const p = d.data, ln = p.lineas.filter(esTarjeta), n = ln.reduce((a, l) => a + Math.max(1, Math.round(+l.cant || 1)), 0);
    const ms = /saco[^:·]*:\s*([^·]+)/i.exec(ln[0].detalle || ''), saco = ms ? ms[1].trim() : '', refs = [];
    for (let k = 0; k < n; k++) {
      const id = d.id + '_' + k; let t = T.find(x => x.id === id);
      if (t && (t.anulada || t.enviada || t.estado === 'canjeada')) continue;   // ya mandada a mano, usada o anulada
      if (!t) {
        t = { ref: sig(String(p.fecha).slice(0, 4)), pedidoId: d.id, estado: 'pendiente', importe: +ln[0].precio || 0, para: '', notas: '', creado: ahora.toISOString(), act: ahora.toISOString() };
        ops.push({ op: 'set', path: 'tarjetas/' + id, data: t }); T.push(Object.assign({ id: id }, t));
      }
      refs.push({ ref: t.ref, saco: saco });
    }
    if (refs.length !== n) return;
    ops.push({ op: 'merge', path: 'pedidos/' + d.id, ifVersion: d.version, data: { tarjRefs: refs, tarjDig: true, situacion: 'Enviado', fechaEnvio: hoy, correoPend: true, correoError: '', act: ahora.toISOString() } });
  });
  return ops;
}
function solas(pedF, tarF, cfgF) {
  fs.mkdirSync(DIR, { recursive: true });
  const ops = opsSolas(leerJsonl(pedF), leerJsonl(tarF), JSON.parse(fs.readFileSync(cfgF, 'utf8')), new Date());
  if (ops.length > 45) throw new Error('demasiadas tarjetas de una vez: ' + ops.length);
  fs.writeFileSync(path.join(DIR, 'ops_solas.json'), JSON.stringify(ops));
  console.log('SOLAS: ' + ops.filter(o => o.op === 'merge').length + ' | OPS: ' + ops.length);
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

module.exports = { tocan, adjunto, opsSolas };
if (require.main === module) (async () => {
  const a = process.argv.slice(2);
  if (a[0] === 'procesar') await procesar(a[1], a[2]); else if (a[0] === 'solas') solas(a[1], a[2], a[3]); else await cola(a);
})().catch(e => { console.error(String(e && e.stack || e).slice(0, 500)); process.exit(1); });
