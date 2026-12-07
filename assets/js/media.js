(function () { /* Werkstatt: Handy hochkant eigene 9:16-Datei; Codec: AV1 → HEVC → H.264 */
  var hoch = matchMedia('(max-width: 767px) and (min-height: 501px)').matches, t = document.createElement('video');
  var cod = t.canPlayType('video/mp4; codecs="av01.0.' + (hoch ? '08' : '12') + 'M.08"') ? '.av1' : t.canPlayType('video/mp4; codecs="hvc1"') ? '.hevc' : '';
  window.FR_VID = { explode: 'assets/vid/explode.mp4', feuer: 'assets/vid/feuer.mp4', werkstatt: 'assets/vid/werkstatt-' + (hoch ? 'm' : 'd') + cod + '.mp4?v=20261207b' };
})();
