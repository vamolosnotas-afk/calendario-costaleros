#!/usr/bin/env node
/* Envía al cliente los correos del TPV VamoLosNota por EmailJS (que los saca por el SMTP de info@vamolosnota.es).

Uso:
  EMAILJS_PUBLIC=xxxx [EMAILJS_PRIVATE=yyyy] node enviar_correos.js COLA.json
  node enviar_correos.js --ver COLA.json      -> no envía: deja los HTML en /tmp/vln_correos/ para mirarlos

COLA.json = [{ "id": "<id del pedido en el TPV>", "tipo": "recibido|proceso|recoger|enviado|entregado",
               "pedido": { ...documento del pedido del TPV... }, "para": "opcional: otro destinatario (pruebas)" }]
Salida (stdout): una línea JSON por correo: {id, tipo, para, ok, error?}
Las claves van en variables de entorno, nunca en archivos. */
const fs = require('fs');
const path = require('path');
const P = require('./plantillas.js');
const SERVICE = process.env.EMAILJS_SERVICE || 'service_rrebhg8';
const TEMPLATE = process.env.EMAILJS_TEMPLATE || 'template_o8vsa15';
const DIR = '/tmp/vln_correos';

async function enviar(para, c) {
  const body = { service_id: SERVICE, template_id: TEMPLATE, user_id: process.env.EMAILJS_PUBLIC,
    template_params: { para: para, asunto: c.asunto, html: c.html } };
  if (process.env.EMAILJS_PRIVATE) body.accessToken = process.env.EMAILJS_PRIVATE;
  const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const t = await r.text();
  if (!r.ok) throw new Error('HTTP ' + r.status + ': ' + t.slice(0, 200));
  return t;
}

(async () => {
  const args = process.argv.slice(2);
  const ver = args[0] === '--ver';
  const cola = JSON.parse(fs.readFileSync(args[ver ? 1 : 0], 'utf8'));
  if (!ver && !process.env.EMAILJS_PUBLIC) { console.error('Falta EMAILJS_PUBLIC'); process.exit(2); }
  fs.mkdirSync(DIR, { recursive: true });
  for (const it of cola) {
    const out = { id: it.id, tipo: it.tipo, para: '' , ok: false };
    try {
      const p = it.pedido || {};
      const para = String(it.para || p.email || '').trim();
      out.para = para;
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(para)) throw new Error('sin email válido');
      const c = P.correo(it.tipo, p);
      if (ver) { fs.writeFileSync(path.join(DIR, (it.id || 'x') + '-' + it.tipo + '.html'), c.html); out.ok = true; out.asunto = c.asunto; }
      else { await enviar(para, c); out.ok = true; await new Promise(r => setTimeout(r, 1200)); }
    } catch (e) { out.error = String(e.message || e).slice(0, 250); }
    console.log(JSON.stringify(out));
  }
})();
