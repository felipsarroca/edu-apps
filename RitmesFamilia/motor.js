/* SPDX-License-Identifier: AGPL-3.0-or-later */
/* Motor de so: tot es sintetitza al navegador, sense cap fitxer d'àudio. */
const Motor = (() => {
  let ctx = null, sortida = null, rellotge = null, actual = null;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function soroll(c) {                       // soroll amb llavor fixa: sona sempre igual
    if (c._soroll) return c._soroll;
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
    let s = 12345;
    for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; }
    return (c._soroll = b);
  }
  function taula(c) {
    if (c._corba) return c._corba;
    const k = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) k[i] = Math.tanh(3.2 * (i / 512 - 1));
    return (c._corba = k);
  }
  function envolupant(c, t, v, atac, caiguda) {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(v, 0.0002), t + atac);
    g.gain.exponentialRampToValueAtTime(0.0001, t + atac + caiguda);
    return g;
  }
  function osc(c, tipus, f, t, dur, desti) {
    const o = c.createOscillator(); o.type = tipus; o.frequency.setValueAtTime(f, t); o.connect(desti); o.start(t); o.stop(t + dur); return o;
  }
  function bufada(c, t, dur, desti, tipus, f, q = 0.8) {
    const s = c.createBufferSource(); s.buffer = soroll(c); s.loop = true;
    const fl = c.createBiquadFilter(); fl.type = tipus; fl.frequency.value = f; fl.Q.value = q;
    s.connect(fl); fl.connect(desti); s.start(t, 0.1); s.stop(t + dur);
  }

  const kit = {
    bombo(c, d, t, v) { const g = envolupant(c, t, v * 0.8, 0.003, 0.22); g.connect(d); const o = osc(c, 'sine', 190, t, 0.3, g); o.frequency.exponentialRampToValueAtTime(56, t + 0.08);
      const h = envolupant(c, t, v * 0.42, 0.001, 0.035); h.connect(d); const k = osc(c, 'triangle', 520, t, 0.06, h); k.frequency.exponentialRampToValueAtTime(160, t + 0.035); },   // el cop agut fa que el bombo se senti en altaveus petits
    caixa(c, d, t, v) { const g = envolupant(c, t, v * 0.8, 0.002, 0.15); g.connect(d); bufada(c, t, 0.2, g, 'highpass', 1500); const h = envolupant(c, t, v * 0.5, 0.002, 0.09); h.connect(d); osc(c, 'triangle', 190, t, 0.13, h); },
    xarles(c, d, t, v) { const g = envolupant(c, t, v * 0.62, 0.001, 0.05); g.connect(d); bufada(c, t, 0.07, g, 'highpass', 6500); },
    ride(c, d, t, v) { const g = envolupant(c, t, v * 0.75, 0.001, 0.26); g.connect(d); bufada(c, t, 0.34, g, 'bandpass', 6800, 1.4); const h = envolupant(c, t, v * 0.07, 0.001, 0.2); h.connect(d); osc(c, 'square', 3140, t, 0.25, h); osc(c, 'square', 4270, t, 0.25, h); },
    palmes(c, d, t, v) { [0, 0.012, 0.026].forEach((x, i) => { const g = envolupant(c, t + x, v * (i === 2 ? 1.5 : 0.9), 0.001, i === 2 ? 0.12 : 0.018); g.connect(d); bufada(c, t + x, 0.16, g, 'bandpass', 1250, 1.1); }); }
  };

  function baix(c, d, t, m, dur, timbre) {
    const f = hz(m), s = Math.max(dur * 0.92, 0.09);
    const g = c.createGain(); g.connect(d);
    const v = { contrabaix: 0.36, electric: 0.42, subgreu: 0.42 }[timbre] || 0.36;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012);
    g.gain.exponentialRampToValueAtTime(v * (timbre === 'subgreu' ? 0.7 : 0.35), t + s * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + s + 0.03);
    const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.connect(g); fl.Q.value = timbre === 'electric' ? 5 : 1;
    fl.frequency.setValueAtTime({ contrabaix: 900, electric: 1900, subgreu: 420 }[timbre] || 900, t); fl.frequency.exponentialRampToValueAtTime(260, t + Math.min(s, 0.35));
    osc(c, timbre === 'electric' ? 'sawtooth' : 'triangle', f, t, s + 0.05, fl);
    if (timbre !== 'electric') osc(c, 'sine', f * 2, t, s + 0.05, fl);      // reforç per a altaveus petits
  }

  function acord(c, d, t, notes, dur, timbre) {
    const P = { piano: ['triangle', 0.13, 3200, 0.006, 0.5], metall: ['sawtooth', 0.1, 2300, 0.03, 0.9], guitarra: ['sawtooth', 0.11, 2600, 0.004, 0.85], ganxo: ['square', 0.06, 3800, 0.002, 0.45], teclat: ['sine', 0.12, 2000, 0.012, 0.95], pua: ['triangle', 0.16, 3600, 0.003, 0.6] }[timbre];
    const s = Math.max(dur * P[4], 0.05), g = c.createGain(), v = 2.1 * P[1] * (notes.length > 2 ? 2.6 / notes.length : 1);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + P[3]); g.gain.exponentialRampToValueAtTime(v * 0.3, t + s); g.gain.exponentialRampToValueAtTime(0.0001, t + s + 0.06); g.connect(d);
    const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = P[2]; fl.connect(g);
    let entrada = fl;
    if (timbre === 'guitarra') { const w = c.createWaveShaper(); w.curve = taula(c); w.connect(fl); const pre = c.createGain(); pre.gain.value = 0.55; pre.connect(w); entrada = pre; }
    notes.forEach(m => { osc(c, P[0], hz(m), t, s + 0.08, entrada); if (timbre === 'teclat') { const h = c.createGain(); h.gain.value = 0.18; h.connect(entrada); osc(c, 'sine', hz(m) * 2, t, s + 0.08, h); } });
  }

  // Posició d'un pas dins del compàs, en polsos. Gronxat: la segona meitat del pols arriba als 2/3
  const lloc = (pas, gronxa) => Math.floor(pas / 4) + (gronxa ? [0, 1 / 3, 2 / 3, 5 / 6] : [0, 0.25, 0.5, 0.75])[pas % 4];
  const FORCA = { X: 1, x: 0.75, o: 0.38 };

  function pas(c, d, peca, n, inici, capes) {
    const compas = Math.floor(n / 16), p = n % 16, pols = 60 / peca.bpm;
    const t = inici + (compas * 4 + lloc(p, peca.gronxa)) * pols, unPas = pols / 4;
    const bat = peca.bateria[compas % peca.bateria.length];
    if (capes.bateria) {
      if (bat.plats[p] in FORCA) kit[peca.plat === 'ride' ? 'ride' : 'xarles'](c, d, t, FORCA[bat.plats[p]]);
      ['caixa', 'bombo', 'palmes'].forEach(f => { if (bat[f][p] in FORCA) kit[f](c, d, t, FORCA[bat[f][p]]); });
    }
    const a = peca.acomp;
    if (a) {
      if (capes.baix) a.baix[compas % a.baix.length].forEach(([q, m, dur]) => { if (q === p) baix(c, d, t, m, dur * unPas, a.timbreBaix); });
      if (capes.acords) a.acords[compas % a.acords.length].forEach(([q, m, dur, tb]) => { if (q === p) acord(c, d, t, m, dur * unPas, tb); });
      if (a.vinil && capes.acords && (n * 7 + 3) % 5 < 2) { const g = envolupant(c, t + unPas * 0.4, 0.05, 0.001, 0.012); g.connect(d); bufada(c, t + unPas * 0.4, 0.03, g, 'highpass', 3000); }
    }
    return t;
  }
  function taulaDeMescla(c) {
    const g = c.createGain(); g.gain.value = 0.62;
    const k = c.createDynamicsCompressor(); k.threshold.value = -10; k.ratio.value = 6; k.attack.value = 0.002; k.release.value = 0.16;
    const l = c.createWaveShaper(), corba = new Float32Array(2049);       // limitador suau: mai no satura
    for (let i = 0; i < 2049; i++) corba[i] = 0.92 * Math.tanh(1.15 * (i / 1024 - 1));
    l.curve = corba; g.connect(k); k.connect(l); l.connect(c.destination); return g;
  }

  function atura() {
    if (!actual) return;
    clearInterval(rellotge); const { bus, final, aAcabar } = actual; actual = null;
    try { bus.gain.setTargetAtTime(0, ctx.currentTime, 0.015); setTimeout(() => bus.disconnect(), 150); } catch (e) { /* ja desconnectat */ }
    final.forEach(clearTimeout); aAcabar && aAcabar();
  }
  // peca pot ser una funció: així els canvis a la graella se senten sense aturar el so
  async function toca(peca, { capes = { bateria: 1, baix: 1, acords: 1 }, compassos = 0, enPas, aAcabar } = {}) {
    atura();
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); sortida = taulaDeMescla(ctx); }
    if (ctx.state === 'suspended') await ctx.resume();
    const dona = typeof peca === 'function' ? peca : () => peca;
    const bus = ctx.createGain(); bus.connect(sortida);
    const jo = actual = { bus, final: [], aAcabar };
    let n = 0, inici = ctx.currentTime + 0.08, bpm = dona().bpm;
    const planifica = () => {
      if (actual !== jo) return;
      while (true) {
        const x = dona();
        if (x.bpm !== bpm) {                 // canvi de tempo en marxa: es manté el lloc dins del compàs
          const polsos = Math.floor(n / 16) * 4 + lloc(n % 16, x.gronxa);
          inici = Math.max(ctx.currentTime + 0.03, inici + polsos * 60 / bpm) - polsos * 60 / x.bpm; bpm = x.bpm;
        }
        const t = inici + (Math.floor(n / 16) * 4 + lloc(n % 16, x.gronxa)) * 60 / x.bpm;
        if (t > ctx.currentTime + 0.13) break;
        if (compassos && n >= compassos * 16) { jo.final.push(setTimeout(() => { if (actual === jo) atura(); }, 350)); clearInterval(rellotge); return; }
        pas(ctx, bus, x, n, inici, capes);
        if (enPas) { const k = n; jo.final.push(setTimeout(() => actual === jo && enPas(k % 16, Math.floor(k / 16)), Math.max(0, (t - ctx.currentTime) * 1000))); if (jo.final.length > 64) jo.final.splice(0, 32); }
        n++;
      }
    };
    planifica(); rellotge = setInterval(planifica, 25);
  }
  async function renderitza(peca, compassos = 8, capes = { bateria: 1, baix: 1, acords: 1 }, sr = 44100) {
    const dur = compassos * 4 * 60 / peca.bpm + 0.6, c = new OfflineAudioContext(1, Math.ceil(dur * sr), sr), d = taulaDeMescla(c);
    for (let n = 0; n < compassos * 16; n++) pas(c, d, peca, n, 0.05, capes);
    return (await c.startRendering()).getChannelData(0);
  }
  return { toca, atura, sona: () => !!actual, renderitza, lloc };
})();
