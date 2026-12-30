// Tarjeta regalo de VamoLosNota en PDF (A4 para imprimir y recortar). Sin dependencias: vale igual en el TPV (navegador) y en el programa de correos (node).
// tarjetaPDF(fondoJPG:Uint8Array, {ref, saco}) -> Uint8Array con el PDF. El dibujo va en tarjeta-fondo.jpg; aquí solo se escribe la referencia y el saco.
(function (root) {
  function medidasJPG(b) {
    for (var i = 2; i < b.length;) {
      if (b[i] !== 0xFF) throw new Error('fondo no válido');
      var m = b[i + 1], n = b[i + 2] * 256 + b[i + 3];
      if (m >= 0xC0 && m <= 0xC3) return { h: b[i + 5] * 256 + b[i + 6], w: b[i + 7] * 256 + b[i + 8] };
      i += 2 + n;
    }
    throw new Error('fondo no válido');
  }
  function limpio(s) { return String(s == null ? '' : s).replace(/[^\x20-\x7E\xA0-\xFF]/g, '').trim(); }
  function pdfTxt(s) { return limpio(s).replace(/([\\()])/g, '\\$1'); }
  // ancho aproximado de un texto en Helvetica (para centrarlo), en tanto por uno del cuerpo de letra
  function ancho(s, neg) {
    var w = 0; for (var i = 0; i < s.length; i++) { var k = s[i]; w += /[0-9]/.test(k) ? 0.556 : /[-]/.test(k) ? 0.333 : /[ .,:;iljtI]/.test(k) ? 0.278 : /[MW]/.test(k) ? 0.85 : /[A-Z]/.test(k) ? 0.69 : neg ? 0.56 : 0.52; } return w;
  }
  // t = {ref, saco} o una lista de ellas (una hoja por tarjeta)
  function tarjetaPDF(jpg, t) {
    var L = Array.isArray(t) ? t : [t], d = medidasJPG(jpg), partes = [], pos = [], largo = 0;
    if (!L.length || L.some(function (x) { return !limpio(x && x.ref); })) throw new Error('tarjeta sin referencia');
    function bin(s) { var a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255; return a; }
    function pon(x) { var a = typeof x === 'string' ? bin(x) : x; partes.push(a); largo += a.length; }
    function obj(n, x) { pos[n] = largo; pon(n + ' 0 obj\n'); x(); pon('\nendobj\n'); }
    pon('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    obj(1, function () { pon('<</Type/Catalog/Pages 2 0 R>>'); });
    obj(2, function () { pon('<</Type/Pages/Kids[' + L.map(function (_, i) { return (7 + i * 2) + ' 0 R'; }).join(' ') + ']/Count ' + L.length + '>>'); });
    obj(3, function () { pon('<</Type/XObject/Subtype/Image/Width ' + d.w + '/Height ' + d.h + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + jpg.length + '>>\nstream\n'); pon(jpg); pon('\nendstream'); });
    obj(4, function () { pon('<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>'); });
    obj(5, function () { pon('<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'); });
    obj(6, function () { pon('<</Title(Tarjeta regalo VamoLosNota ' + pdfTxt(L[0].ref) + ')/Author(VamoLosNota)>>'); });
    L.forEach(function (x, i) {
      var saco = limpio(x.saco).slice(0, 34);
      // la referencia, centrada en el hueco de en medio de la tarjeta (la imagen es la de Manuel, 30/12/2026)
      var cen = function (s, f, neg) { return (373 - ancho(limpio(s), neg) * f / 2).toFixed(2); };
      var c = 'q 595.28 0 0 841.89 0 0 cm /F Do Q\nBT /B 8 Tf 2 Tc 0.91 0.86 0.75 rg 1 0 0 1 336 632 Tm (REFERENCIA) Tj 0 Tc ET\n' +
        'BT /B 30 Tf 0.93 0.80 0.47 rg 1 0 0 1 ' + cen(x.ref, 30, true) + ' 599 Tm (' + pdfTxt(x.ref) + ') Tj ET\n' +
        (saco ? 'BT /N 10 Tf 0.91 0.86 0.75 rg 1 0 0 1 ' + cen('Saco: ' + saco, 10) + ' 580 Tm (Saco: ' + pdfTxt(saco) + ') Tj ET\n' : '');
      obj(7 + i * 2, function () { pon('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</F 3 0 R>>/Font<</B 4 0 R/N 5 0 R>>>>/Contents ' + (8 + i * 2) + ' 0 R>>'); });
      obj(8 + i * 2, function () { pon('<</Length ' + c.length + '>>\nstream\n' + c + '\nendstream'); });
    });
    var x0 = largo, N = 7 + L.length * 2, tb = 'xref\n0 ' + N + '\n0000000000 65535 f \n';
    for (var i = 1; i < N; i++) tb += ('0000000000' + pos[i]).slice(-10) + ' 00000 n \n';
    pon(tb + 'trailer\n<</Size ' + N + '/Root 1 0 R/Info 6 0 R>>\nstartxref\n' + x0 + '\n%%EOF\n');
    var out = new Uint8Array(largo), k = 0; partes.forEach(function (p) { out.set(p, k); k += p.length; });
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { tarjetaPDF: tarjetaPDF }; else root.tarjetaPDF = tarjetaPDF;
})(typeof window !== 'undefined' ? window : this);
