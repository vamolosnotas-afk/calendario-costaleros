// Plantillas de correo al cliente del TPV VamoLosNota.
// Calcadas de las notificaciones de la tienda IONOS (textos, orden y aspecto).
// correo(tipo, pedido) -> { asunto, html, texto }
// tipos: recibido | proceso | recoger | registrado | enviado | seguimiento | entregado | tarjeta
(function (root) {
  var TIENDA = {
    nombre: 'Costales VamoLosNota',
    email: 'info@vamolosnota.es',
    tel: '+34 692 94 21 82',
    pie: 'VamoLosNota, Sevilla, 41008 Sevilla Sevilla, España',
    logo: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/tpv/correos/logo-burdeos.png',
    reyes: {
      Melchor: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/tpv/correos/rey-mago.png',
      Gaspar: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/tpv/correos/rey-gaspar.png',
      Baltasar: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/tpv/correos/rey-baltasar.png'
    },
    tarjeta: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/tpv/correos/tarjeta-regalo.jpg',
    web: 'https://vamolosnota.es/tienda-costales/',
    recogida: {
      lugar: 'VamoLosNota, Sevilla',
      calle: 'Calle Antonio Filpo Rojas, 41008 Sevilla',
      horario: '9:00 - 18:00 de lunes a viernes',
      cuando: 'Te avisamos por WhatsApp o email para quedar. Si ya has pagado online (tarjeta, PayPal o transferencia), no tienes que pagar nada al recoger. Solo se paga en el taller si elegiste «Pago en efectivo al recoger».'
    },
    correos: 'https://www.correos.es/es/es/herramientas/localizador/envios/detalle?tracking-number=',
    botonEnvio: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/tpv/correos/boton-seguir-envio.png',
    botonResena: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/tpv/correos/boton-resena-google.png',
    angelman: {
      url: 'https://www.instagram.com/asansa.angelman/',
      logo: 'https://cdn.jsdelivr.net/gh/vamolosnotas-afk/calendario-costaleros@main/colaboraciones/logo-angelman.png',
      nombre: 'Asociación Andaluza Síndrome de Angelman'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function eur(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return v.toFixed(2).replace('.', ',') + ' €';
  }
  function esRecogida(p) {
    return /recog/i.test(String(p.entrega || ''));
  }
  // ENTREGA EN IGUALÁ O ENSAYO (Manuel, 1/01/2027): se lo llevamos allí. Ni dirección de envío ni recogida en el taller.
  // El TPV pregunta hermandad (lugarEntrega), día (fechaCompromiso) y hora (horaEntrega) al marcarlo. Devuelve 'iguala', 'ensayo' o ''.
  function evento(p) {
    var t = [p.entrega].concat((p.lineas || []).filter(function (l) { return l.prod === 'envio'; }).map(function (l) { return l.nombre; })).join(' ');
    if (p.seguimiento) return '';
    return /ensayo/i.test(t) ? 'ensayo' : /igual/i.test(t) ? 'iguala' : '';
  }
  function fechaLarga(f) {
    var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(f || '')); if (!m) return '';
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][d.getUTCDay()] + ' ' + (+m[3]) + ' de ' +
      ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][+m[2] - 1] + ' de ' + m[1];
  }
  function bloqueEvento(p) {
    var dia = fechaLarga(p.fechaCompromiso), hora = String(p.horaEntrega || '').trim(), L = [];
    if (p.lugarEntrega) L.push('<b>Hermandad:</b> ' + esc(p.lugarEntrega));
    if (dia) L.push('<b>Día:</b> ' + esc(dia));
    if (hora) L.push('<b>Hora:</b> ' + esc(hora));
    if (!dia || !hora) L.push('Te avisamos por WhatsApp para confirmar el día y la hora.');
    return bloque(evento(p) === 'ensayo' ? 'Se te llevará al ensayo' : 'Se te entregará en la igualá', L.join('<br>'));
  }
  // Descripción de una línea: nombre + todo lo que lleva (saco, medidas, tela, faja, morcilla, bordado)
  function descLinea(l) {
    var extra = [];
    if (l.detalle) extra.push(l.detalle);
    else {
      if (l.saco) extra.push('Saco: ' + l.saco);
      if (l.medidas) extra.push('Medidas: ' + l.medidas);
      if (l.tela) extra.push('Tela: ' + l.tela);
    }
    var todo = (l.detalle || '') + ' ' + (l.nombre || '');
    if (l.faja && !/faja/i.test(todo)) extra.push('Faja: ' + l.faja);
    if (l.morcilla && !/morcilla/i.test(todo)) extra.push('Con morcilla');
    var b = l.bordTxt || l.bordado;
    if (b && !/bordado/i.test(todo)) extra.push('Bordado: ' + b);
    return extra.join(' · ');
  }

  var F = "Arial, Helvetica, sans-serif";
  function fila(k, v, fuerte) {
    return '<tr><td style="padding:4px 0;font:' + (fuerte ? 'bold 16px ' : '14px ') + F + ';color:#333">' + esc(k) +
      '</td><td align="right" style="padding:4px 0;font:' + (fuerte ? 'bold 16px ' : '14px ') + F + ';color:#333;white-space:nowrap">' + v + '</td></tr>';
  }
  function bloque(titulo, cuerpoHtml) {
    return '<tr><td style="padding:18px 32px 0 32px"><div style="font:bold 14px ' + F + ';color:#333;padding-bottom:6px">' + esc(titulo) +
      '</div><div style="font:14px/21px ' + F + ';color:#333">' + cuerpoHtml + '</div></td></tr>';
  }
  function cajaEstado(etiqueta, valor) {
    return '<tr><td style="padding:18px 32px 0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f8f8;border-radius:6px"><tr><td style="padding:16px 20px">' +
      '<div style="font:14px ' + F + ';color:#666">' + esc(etiqueta) + '</div>' +
      '<div style="font:24px/30px ' + F + ';color:#333;padding-top:4px">' + esc(valor) + '</div></td></tr></table></td></tr>';
  }
  function parrafo(html) {
    return '<tr><td style="padding:12px 32px 0 32px;font:14px/21px ' + F + ';color:#333">' + html + '</td></tr>';
  }

  // RESEÑA EN GOOGLE (pedida por Manuel el 30/12/2026): solo en el último correo, «Entregado». El botón abre la ventana de escribir reseña de la ficha
  // «Costales VamoLosNota»; el enlace pequeño abre la ficha (el mismo de la web). No se ofrece nada a cambio: Google no lo permite.
  function cajaResena() {
    var u = 'https://search.google.com/local/writereview?placeid=ChIJqbhtUoO-r40RHbEYxoQr_9Q', f = 'https://maps.app.goo.gl/heTVCES96z8JMJCPA';
    return '<tr><td style="padding:20px 32px 0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#fbf1dc" style="background:#fbf1dc;border:1px solid #e2c46e;border-radius:10px"><tr><td align="center" style="padding:22px 20px 20px 20px">' +
      '<div style="font:30px/34px ' + F + ';color:#f4b400;letter-spacing:4px">★★★★★</div>' +
      '<div style="font:bold 19px/25px ' + F + ';color:#333;padding-top:8px">¿Nos deja una reseña en Google?</div>' +
      '<div style="font:14px/21px ' + F + ';color:#333;padding-top:6px">Somos un taller artesano de Sevilla y su opinión es muy importante para nosotros. Le lleva un minuto y ayuda a otros costaleros a encontrarnos.</div>' +
      '<div style="padding:12px 0 0 0"><a href="' + u + '" target="_blank" style="text-decoration:none;color:#8A1C2B;font:bold 18px/24px ' + F + '"><img src="' + TIENDA.botonResena + '" alt="Pinche aquí y deje su reseña en Google" width="400" style="display:block;width:100%;max-width:400px;height:auto;border:0;margin:0 auto"></a></div>' +
      '<div style="font:12px/18px ' + F + ';color:#666;padding-top:12px">¿No se abre? <a href="' + f + '" target="_blank" style="color:#8A1C2B">Entre en nuestra ficha de Google</a> y pulse «Escribir una reseña».</div>' +
      '</td></tr></table></td></tr>';
  }

  // Banda azul de la donación (la misma de la cabecera de la web). SOLO va en el primer correo (pedido recibido).
  function bandaAngelman() {
    var a = TIENDA.angelman;
    return '<tr><td style="padding:20px 32px 0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#084FA9" style="background:#084FA9;border-radius:8px"><tr>' +
      '<td width="76" valign="middle" style="padding:12px 0 12px 16px"><a href="' + a.url + '" target="_blank" style="text-decoration:none"><img src="' + a.logo + '" alt="' + esc(a.nombre) + '" width="60" height="60" style="display:block;width:60px;height:60px;border:0;border-radius:50%;background:#ffffff"></a></td>' +
      '<td valign="middle" style="padding:12px 16px 12px 14px"><a href="' + a.url + '" target="_blank" style="text-decoration:none;color:#ffffff">' +
      '<div style="font:bold 15px/20px ' + F + ';color:#ffffff;letter-spacing:.3px">¡GRACIAS POR COLABORAR!</div>' +
      '<div style="font:14px/20px ' + F + ';color:#ffffff;padding-top:2px">Con su pedido donamos <b>1 €</b> a la ' + esc(a.nombre) + '</div>' +
      '<div style="font:12px/18px ' + F + ';color:#dbe8fb;padding-top:4px">Conózcalos en Instagram (@asansa.angelman) ›</div>' +
      '</a></td></tr></table></td></tr>';
  }

  // AVISO DE REYES (pedido por Manuel el 29/12/2026): un rey mago asomado que se lo dice al cliente en un bocadillo.
  // Sale SOLO en el primer correo que el TPV manda a cada cliente, esté pagado o no (orden de Manuel del 29/12/2026, 16:47):
  //   - pedido grabado en el TPV: «Confirmación de pedido» (recibido), al grabarlo;
  //   - pedido importado de IONOS: «En proceso», cuando Manuel lo marca.
  // Se quita solo el 5 de enero de 2027 a las 20:00 (hora de Sevilla).
  var REYES_FIN = new Date('2027-01-05T20:00:00+01:00');
  // El rey: el que eligió el cliente en la cesta (p.rey); si no, el que Manuel escriba en las notas («rey Gaspar»); si no, Melchor.
  function reyDe(p) {
    if (TIENDA.reyes.hasOwnProperty(p.rey)) return p.rey;
    var m = /\brey\s+(melchor|gaspar|baltasar)\b/i.exec(String(p.notas || ''));
    return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() : 'Melchor';
  }
  function avisoReyes(tipo, p, ahora) {
    if ((ahora || new Date()) >= REYES_FIN) return '';
    if (soloDigital(p)) return '';   // la tarjeta va por email: no depende del envío
    if (evento(p)) return '';   // se entrega en mano el día de la igualá o del ensayo
    var web = /tienda ionos/i.test(String(p.origen || ''));
    if (tipo !== (web ? 'proceso' : 'recibido')) return '';
    var rey = reyDe(p);
    var txt = esRecogida(p)
      ? 'Vamos a intentar que su pedido esté listo para que mis compañeros y yo lo recojamos a tiempo en Sevilla. Se puede recoger <b>hasta la tarde del 5 de enero</b>; el taller le avisará en cuanto esté listo.'
      : (web ? 'Como avisamos en la web, en' : 'En') + ' los pedidos con envío <b>no podemos asegurar que llegue antes del 6 de enero</b>. Aun así, mis compañeros y yo vamos a intentar recogerlo a tiempo.';
    return '<tr><td style="padding:20px 32px 0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:5px solid #8A1C2B"><tr>' +
      '<td width="110" valign="bottom" style="width:110px;padding:0;line-height:0;font-size:0"><img src="' + TIENDA.reyes[rey] + '" alt="Rey ' + rey + '" width="110" height="110" style="display:block;width:110px;height:110px;border:0"></td>' +
      '<td valign="bottom" style="padding:0 0 14px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#fbf1dc" style="background:#fbf1dc;border:1px solid #e2c46e;border-radius:14px"><tr><td style="padding:12px 16px;font:14px/20px ' + F + ';color:#3a1a12">' +
      '<div style="font:bold 15px/21px ' + F + ';color:#8A1C2B;padding-bottom:3px">¡Hola! Soy el rey ' + rey + '</div>' + txt + '</td></tr></table></td></tr></table></td></tr>';
  }

  // Pedido que solo lleva tarjetas regalo por email: no hay envío
  function soloDigital(p) {
    return !!p.tarjDig && (p.lineas || []).every(function (l) { return l.prod === 'envio' || l.prod === 'tarjeta' || /tarjeta\s*regalo/i.test(l.nombre || ''); });
  }
  function articulos(p, titulo) {
    var ls = (p.lineas || []).filter(function (l) { return l.prod !== 'envio'; });
    var envio = (p.lineas || []).filter(function (l) { return l.prod === 'envio'; })[0];
    var sub = 0, h = '';
    ls.forEach(function (l) {
      var c = Number(l.cant) || 1, pr = Number(l.precio) || 0;
      sub += c * pr;
      var d = descLinea(l);
      h += '<tr><td style="padding:10px 0;border-bottom:1px solid #eceef0">' +
        '<div style="font:bold 14px/20px ' + F + ';color:#333">' + esc(l.nombre) + '</div>' +
        (d ? d.split(' · ').map(function (x) {
          var i = x.indexOf(': ');
          return '<div style="font:13px/20px ' + F + ';color:#555">' + (i > 0 ? '<span style="color:#888">' + esc(x.slice(0, i + 1)) + '</span> <b style="color:#333">' + esc(x.slice(i + 2)) + '</b>' : '<b style="color:#333">' + esc(x) + '</b>') + '</div>';
        }).join('') : '') +
        '<div style="font:14px/20px ' + F + ';color:#333;padding-top:2px">' + c + ' × ' + eur(pr) + '</div></td></tr>';
    });
    var costeEnvio = envio ? (Number(envio.precio) || 0) * (Number(envio.cant) || 1) : 0;
    var total = p.total != null ? Number(p.total) : sub + costeEnvio;
    var tot = fila('Artículos', eur(sub)) +
      fila('Envío', soloDigital(p) ? 'Por email' : evento(p) ? (evento(p) === 'ensayo' ? 'Entrega en el ensayo' : 'Entrega en la igualá') : esRecogida(p) ? 'Recogida en taller' : (costeEnvio ? eur(costeEnvio) : 'Gratis'));
    var dif = Math.round((total - sub - costeEnvio) * 100) / 100;
    if (dif < 0) tot += fila('Descuento', '−' + eur(-dif));
    if (dif > 0) tot += fila('Recargo', eur(dif));
    tot += fila('Total', eur(total), true);
    return '<tr><td style="padding:22px 32px 0 32px"><div style="font:bold 16px ' + F + ';color:#333;padding-bottom:4px">' + esc(titulo) + '</div>' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + h + '</table>' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px">' + tot + '</table>' +
      '<div style="font:12px ' + F + ';color:#888;padding-top:2px">Impuestos incluidos</div></td></tr>';
  }
  function direccion(p) {
    var l2 = [p.cp, p.localidad].filter(Boolean).join(' ') + (p.provincia ? ' (' + p.provincia + ')' : '');
    return esc(p.cliente) + '<br>' + [p.direccion, l2].filter(Boolean).map(esc).join('<br>') +
      (p.telefono ? '<br>Teléfono ' + esc(p.telefono) : '');
  }
  function recogida() {
    var r = TIENDA.recogida;
    return '<b>Lugar de recogida</b><br>' + esc(r.lugar) + '<br>' + esc(r.calle) +
      '<br><br><b>Horario</b><br>' + esc(r.horario);
  }
  function entregaBloques(p, tipo) {
    if (soloDigital(p)) return bloque('Envío', 'Por correo electrónico' + (p.email ? ' a ' + esc(p.email) : ''));
    if (evento(p)) return bloqueEvento(p);
    if (esRecogida(p)) return bloque('Recogida en taller', recogida() + (tipo === 'recibido' ? '<br><br><b>Cuándo recogerlo</b><br>' + esc(TIENDA.recogida.cuando) : ''));
    var metodo = (p.lineas || []).filter(function (l) { return l.prod === 'envio'; })[0];
    return bloque(tipo === 'recibido' ? 'Le enviaremos su pedido a' : 'Dirección de envío', direccion(p)) +
      (metodo && metodo.nombre ? bloque('Método de envío', esc(metodo.nombre)) : '');
  }

  function marco(titulo, cuerpo, cierre) {
    return '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(titulo) + '</title></head>' +
      '<body style="margin:0;padding:0;background:#eceef0">' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eceef0"><tr><td align="center" style="padding:24px 10px">' +
      '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:8px">' +
      '<tr><td align="center" style="padding:28px 32px 0 32px"><img src="' + TIENDA.logo + '" alt="' + esc(TIENDA.nombre) + '" height="70" style="height:70px;width:auto;border:0;display:block"></td></tr>' +
      '<tr><td align="center" style="padding:18px 32px 0 32px;font:22px/28px ' + F + ';color:#333">' + esc(titulo) + '</td></tr>' +
      cuerpo +
      '<tr><td style="padding:24px 32px 0 32px;font:bold 16px ' + F + ';color:#333">' + esc(cierre) + '</td></tr>' +
      parrafo('¿Tiene dudas o preguntas? ¡Estaremos encantados de ayudarle! Póngase en contacto con nosotros: <a href="mailto:' + TIENDA.email + '" style="color:#333">' + TIENDA.email + '</a>, ' + TIENDA.tel + '.') +
      parrafo('Atentamente,<br>' + esc(TIENDA.nombre)) +
      '<tr><td style="padding:28px 32px 0 32px"></td></tr>' +
      '</table>' +
      '<div style="font:12px/18px ' + F + ';color:#888;padding:16px 10px 0 10px;text-align:center">© ' + esc(TIENDA.nombre) + '<br>' + esc(TIENDA.pie) + '<br><a href="' + TIENDA.web + '" style="color:#888">vamolosnota.es</a></div>' +
      '</td></tr></table></body></html>';
  }
  function aTexto(html) {
    return html.replace(/<title>[\s\S]*?<\/title>/i, '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(td|tr|div|p)>/gi, '\n')
      .replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim();
  }

  // Recuadro con el nº de seguimiento y el botón de Correos (correos de registrado y de enviado)
  function cajaSeguimiento(seg, emp, nota) {
    return (seg ? '<tr><td style="padding:18px 32px 0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f8f8;border-radius:8px"><tr><td align="center" style="padding:22px 20px 24px 20px">' +
          '<div style="font:13px ' + F + ';color:#777;letter-spacing:.5px;text-transform:uppercase">Número de seguimiento de ' + esc(emp) + '</div>' +
          '<div style="font:bold 20px/28px ' + F + ';color:#333;padding-top:6px;letter-spacing:1px;word-break:break-all">' + esc(seg) + '</div>' +
          (/correos/i.test(emp) ? '<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto"><tr><td align="center" style="padding:14px 0 0 0">' +
            // El botón es una imagen (burbuja burdeos con la furgoneta): Outlook no pinta esquinas redondas ni rellenos en un enlace
            '<a href="' + TIENDA.correos + encodeURIComponent(seg) + '" target="_blank" style="text-decoration:none;color:#8A1C2B;font:bold 18px/26px ' + F + '"><img src="' + TIENDA.botonEnvio + '" alt="SEGUIR MI ENVÍO &rarr;" width="340" border="0" style="display:block;width:340px;max-width:100%;height:auto;border:0;color:#8A1C2B;font:bold 18px/26px ' + F + '"></a></td></tr></table>' +
            '<div style="font:12px/18px ' + F + ';color:#888;padding-top:12px">' + esc(nota) + '</div>' : '') +
          '</td></tr></table></td></tr>' : '');
  }

  // La tarjeta regalo dibujada en el correo, con su referencia (el PDF para imprimir va adjunto)
  function cajaTarjeta(t) {
    return '<tr><td style="padding:18px 32px 0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#1c1c20" style="background:#1c1c20;border-radius:12px"><tr>' +
      '<td><img src="' + TIENDA.tarjeta + '" alt="Tarjeta regalo VamoLosNota. Vale por: costal y morcilla" width="536" style="display:block;width:100%;max-width:536px;height:auto;border:0;border-radius:12px 12px 0 0"></td></tr>' +
      '<tr><td align="center" style="padding:14px 16px 18px 16px"><div style="font:bold 11px/14px ' + F + ';color:#e9dcc0;letter-spacing:1.5px">REFERENCIA</div>' +
      '<div style="font:bold 28px/36px ' + F + ';color:#eecd78;white-space:nowrap">' + esc(t.ref) + '</div>' +
      (t.saco ? '<div style="font:13px/18px ' + F + ';color:#e9dcc0;padding-top:4px">Saco: ' + esc(t.saco) + '</div>' : '') + '</td></tr></table></td></tr>';
  }

  function correo(tipo, p) {
    var n = String(p.num || '').replace(/^#/, '');
    var hola = parrafo('Estimado/a ' + esc(p.cliente) + ',');
    var asunto, titulo, cuerpo, cierre;
    if (tipo === 'recibido') {
      asunto = 'Confirmación de pedido #' + n;
      titulo = 'Confirmación de pedido';
      cierre = 'Gracias por su compra';
      cuerpo = hola + parrafo('¡Hemos recibido su pedido de ' + esc(TIENDA.nombre) + '! Gracias por su compra.') +
        '<tr><td style="padding:16px 32px 0 32px;font:bold 18px ' + F + ';color:#333">Pedido ' + esc(n) + '</td></tr>' +
        cajaEstado('Estado de pago', /pagad/i.test(p.pago || '') ? 'Pagado' : (/efectivo/i.test(p.formaPago || '') && esRecogida(p) ? 'Efectivo al recoger' : 'Pendiente de pago')) +
        avisoReyes(tipo, p) +
        entregaBloques(p, tipo) + articulos(p, 'Su pedido') +
        (p.notasCliente ? bloque('Comentarios del pedido', esc(p.notasCliente)) : '') +
        bandaAngelman();
    } else if (tipo === 'proceso') {
      asunto = 'Cambio en el estado de su pedido #' + n + '. Nuevo estado de pedido: En proceso';
      titulo = 'Cambio en el estado de su pedido';
      cierre = 'Gracias por hacer sus compras con nosotros';
      cuerpo = hola + parrafo('El estado de su pedido #' + esc(n) + ' ha cambiado.') +
        cajaEstado('Nuevo estado', 'En proceso') +
        parrafo(soloDigital(p) ? 'Estamos preparando su tarjeta regalo. Se la mandaremos por correo electrónico.' : 'Su pedido ya está en el taller y estamos trabajando en él.') +
        avisoReyes(tipo, p) +
        articulos(p, 'Su pedido') + entregaBloques(p, tipo);
    } else if (tipo === 'recoger' && evento(p)) {
      asunto = 'Su pedido n.º ' + n + ' está listo';
      titulo = 'Su pedido está listo';
      cierre = '¡Gracias por su compra!';
      cuerpo = hola + parrafo('Su pedido n.º #' + esc(n) + ' ya está listo.') +
        cajaEstado('Estado', 'Listo para entregar') + bloqueEvento(p) + articulos(p, 'Su pedido');
    } else if (tipo === 'recoger') {
      asunto = 'Su pedido n.º ' + n + ' está listo para ser recogido';
      titulo = 'Su pedido está listo para ser recogido';
      cierre = '¡Gracias por su compra!';
      cuerpo = hola + parrafo('Su pedido n.º #' + esc(n) + ' está listo para ser recogido.') +
        cajaEstado('Estado', 'Listo para recoger') +
        bloque('Recogida en taller', recogida() + '<br><br>' + esc(TIENDA.recogida.cuando)) +
        articulos(p, 'Su pedido');
    } else if (tipo === 'registrado') {
      var segR = String(p.seguimiento || '').trim();
      var empR = p.empresaEnvio || 'Correos';
      asunto = 'Su pedido #' + n + ' está registrado en ' + empR;
      titulo = 'Su pedido está registrado en ' + empR;
      cierre = 'Gracias por hacer sus compras con nosotros';
      cuerpo = hola + parrafo('Su pedido #' + esc(n) + ' ya está preparado y registrado en ' + esc(empR) + '. Este es su número de seguimiento.') +
        cajaEstado('Estado', 'Registrado en ' + empR) +
        cajaSeguimiento(segR, empR, 'Hasta que Correos reciba el paquete, en su web puede salir como prerregistrado.') +
        parrafo('Le mandaremos otro correo cuando el paquete ya esté en camino.') +
        articulos(p, 'Su paquete') + bloque('Envío a', direccion(p));
    } else if (tipo === 'enviado') {
      var seg = String(p.seguimiento || '').trim();
      var emp = p.empresaEnvio || 'Correos';
      asunto = 'Su pedido #' + n + ' ha sido enviado';
      titulo = 'Su pedido ha sido enviado';
      cierre = 'Gracias por hacer sus compras con nosotros';
      cuerpo = hola + parrafo('Hemos enviado su pedido #' + esc(n) + ' por ' + esc(emp) + '.') +
        cajaSeguimiento(seg, emp, 'Puede tardar unas horas en aparecer en la web de Correos.') +
        articulos(p, 'Su paquete') + bloque('Envío a', direccion(p));
    } else if (tipo === 'seguimiento') {   // se corrigió un nº ya mandado (Manuel, 1/01/2027)
      var segC = String(p.seguimiento || '').trim();
      var empC = p.empresaEnvio || 'Correos';
      if (!segC) throw new Error('El pedido no tiene número de seguimiento');
      asunto = 'Número de seguimiento corregido de su pedido #' + n;
      titulo = 'Su número de seguimiento correcto';
      cierre = 'Gracias por hacer sus compras con nosotros';
      cuerpo = hola + parrafo('El número de seguimiento que le mandamos de su pedido #' + esc(n) + ' no era correcto. Este es el bueno. Disculpe las molestias.') +
        cajaSeguimiento(segC, empC, 'Puede tardar unas horas en aparecer en la web de Correos.') +
        articulos(p, 'Su paquete') + bloque('Envío a', direccion(p));
    } else if (tipo === 'entregado') {
      asunto = 'Su pedido #' + n + ' ha sido entregado';
      titulo = 'Su pedido ha sido entregado';
      cierre = '¡Gracias por comprar con nosotros!';
      cuerpo = parrafo('¡Hola ' + esc(p.cliente) + '!') + parrafo('El estado de su pedido #' + esc(n) + ' ha cambiado.') +
        cajaEstado('Nuevo estado', 'Entregado') + cajaResena() + articulos(p, 'Su pedido');
    } else if (tipo === 'tarjeta') {
      var T = p.tarjRefs || [], una = T.length < 2;
      if (!T.length) throw new Error('El pedido no tiene la referencia de la tarjeta regalo');
      var otras = (p.lineas || []).some(function (l) { return l.prod !== 'envio' && l.prod !== 'tarjeta' && !/tarjeta\s*regalo/i.test(l.nombre || ''); });
      asunto = (una ? 'Aquí tiene su tarjeta regalo' : 'Aquí tiene sus tarjetas regalo') + ' (pedido #' + n + ')';
      titulo = una ? 'Aquí tiene su tarjeta regalo' : 'Aquí tiene sus tarjetas regalo';
      cierre = 'Gracias por su compra';
      cuerpo = hola + parrafo('Gracias por su compra. ' + (una ? 'Esta es su tarjeta regalo, con su referencia:' : 'Estas son sus tarjetas regalo, cada una con su referencia:')) +
        T.map(cajaTarjeta).join('') +
        bloque('Cómo se usa', '1. ' + (p._conPDF ? 'Imprima el PDF que va adjunto en este correo, recorte la tarjeta y regálela.' : 'Imprima este correo o reenvíeselo al costalero.') +
          '<br>2. El costalero nos escribe por WhatsApp o nos llama al <b>692 942 182</b> y nos dice la referencia.' +
          '<br>3. Elige su tela, su saco y sus medidas, y le hacemos su costal a mano.') +
        parrafo('Guarde bien la referencia: cada una sirve una sola vez.') +
        articulos(p, 'Su pedido') + (otras ? entregaBloques(p, tipo) : '');
    } else {
      throw new Error('Tipo de correo desconocido: ' + tipo);
    }
    var html = marco(titulo, cuerpo, cierre);
    return { asunto: asunto + ' — ' + TIENDA.nombre, html: html, texto: aTexto(html) };
  }

  var api = { correo: correo, avisoReyes: avisoReyes, TIENDA: TIENDA, TIPOS: ['recibido', 'proceso', 'recoger', 'registrado', 'enviado', 'seguimiento', 'entregado', 'tarjeta'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PlantillasVLN = api;
})(typeof window !== 'undefined' ? window : this);
