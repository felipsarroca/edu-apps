/* SPDX-License-Identifier: AGPL-3.0-or-later */
/* Peces i ritmes originals. Cada fila té 16 passos: X fort · x normal · o fluix · . silenci */
const FILES = ['plats', 'caixa', 'bombo', 'palmes'];
const NOMS_FILA = { plats: 'Plats', caixa: 'Caixa', bombo: 'Bombo', palmes: 'Palmes' };
const BUIT = '................';
const r = (plats, caixa, bombo, palmes = BUIT) => ({ plats, caixa, bombo, palmes });

// ---- Acompanyaments (cada llista és un compàs: [pas, nota o notes, durada en passos, timbre])
const ACOMP = {
  swing: {
    baix: [
      [[0, 38, 4], [4, 41, 4], [8, 45, 4], [12, 44, 4]], [[0, 43, 4], [4, 47, 4], [8, 50, 4], [12, 49, 4]],
      [[0, 48, 4], [4, 45, 4], [8, 43, 4], [12, 40, 4]], [[0, 45, 4], [4, 49, 4], [8, 45, 4], [12, 39, 4]]],
    acords: [
      [[0, [53, 57, 60, 64], 3, 'piano'], [6, [53, 57, 60, 64], 2, 'piano']], [[0, [53, 57, 59, 64], 3, 'piano'], [6, [53, 57, 59, 64], 2, 'piano']],
      [[0, [52, 55, 59, 62], 3, 'piano'], [6, [52, 55, 59, 62], 2, 'piano'], [8, [67], 2, 'metall'], [10, [69], 2, 'metall'], [12, [72], 3, 'metall']],
      [[0, [55, 58, 61, 64], 3, 'piano'], [6, [55, 58, 61, 64], 2, 'piano'], [8, [70], 2, 'metall'], [10, [69], 2, 'metall'], [12, [67], 3, 'metall']]],
    timbreBaix: 'contrabaix'
  },
  rock: {
    baix: [45, 45, 50, 52].map(n => [[0, n - 12, 4], [4, n - 8, 4], [8, n - 5, 4], [12, n - 3, 4]]),
    acords: [45, 45, 50, 52].map(n => [0, 2, 4, 6, 8, 10, 12, 14].map(p => [p, [n, n + (p % 8 < 4 ? 7 : 9)], 2, 'guitarra'])),
    timbreBaix: 'contrabaix'
  },
  funk: {
    baix: [0, 1, 0, 2].map(k => [[0, 28, 2], [3, 40, 1], [6, 38, 1], [7, 40, 1], [10, 28, 1], ...(k === 2 ? [[12, 31, 1], [13, 33, 1], [14, 34, 1], [15, 35, 1]] : [[12, 35, 1], [14, 38, 2]])]),
    acords: [0, 0, 0, 1].map(k => [[2, [62, 66, 68, 71], 1, 'ganxo'], [3, [62, 66, 68, 71], 1, 'ganxo'], [6, [62, 66, 68, 71], 1, 'ganxo'], [9, [62, 66, 68, 71], 1, 'ganxo'], [11, [62, 66, 68, 71], 1, 'ganxo'],
      ...(k ? [[12, [64, 68, 71, 74], 1, 'metall'], [14, [66, 69, 73, 76], 2, 'metall']] : [[14, [62, 66, 68, 71], 1, 'ganxo']])]),
    timbreBaix: 'electric'
  },
  hiphop: {
    baix: [[[0, 33, 4], [7, 33, 2], [10, 36, 4]], [[0, 29, 4], [7, 29, 2], [10, 31, 4]]],
    acords: [[[0, [57, 60, 64, 67, 71], 14, 'teclat']], [[0, [53, 57, 60, 64, 67], 10, 'teclat'], [12, [55, 59, 62, 65], 4, 'teclat']]],
    timbreBaix: 'subgreu', vinil: true
  },
  dembow: {
    baix: [33, 29, 36, 31].map(n => [[0, n, 3], [6, n, 2], [8, n, 3], [14, n, 2]]),
    acords: [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]].map(a => [0, 3, 6, 8, 11, 14].map((p, i) => [p, [a[i % 3] + 12], 2, 'pua'])),
    timbreBaix: 'subgreu'
  }
};
const transporta = (a, n) => ({ ...a, baix: a.baix.map(c => c.map(([p, m, d]) => [p, m + n, d])), acords: a.acords.map(c => c.map(([p, m, d, t]) => [p, m.map(x => x + n), d, t])) });

// ---- Models: la bateria és el que s'ha de reconstruir
const MODELS = {
  zero:   { nom: 'Ritme zero', bpm: 84, gronxa: false, bateria: [r(BUIT, BUIT, 'X.x.....X.x.....', '....X.......X...')], epoca: 'Per començar', color: '--tinta' },
  swing:  { nom: 'Swing', bpm: 148, gronxa: true, plat: 'ride', bateria: [r('x...X.x.x...X.x.', BUIT, 'o...o...o...o...', '....o.......o...')], acomp: ACOMP.swing, epoca: 'Anys 30 i 40', color: '--swing' },
  rock:   { nom: 'Rock and roll', bpm: 164, gronxa: false, bateria: [r('x.x.x.x.x.x.x.x.', '....X.......X...', 'X.......X.x.....')], acomp: ACOMP.rock, epoca: 'Anys 50', color: '--rock' },
  funk:   { nom: 'Funk', bpm: 104, gronxa: false, bateria: [r('x.x.x.x.x.x.x.xx', '....X..o....X...', 'X.x.......x..x..')], acomp: ACOMP.funk, epoca: 'Finals dels 60 i anys 70', color: '--funk' },
  hiphop: { nom: 'Hip-hop', bpm: 88, gronxa: false, bateria: [r('x.x.x.x.x.x.x.x.', '....X.......X...', 'X......x..X.....')], acomp: ACOMP.hiphop, epoca: 'Anys 80 i 90', color: '--hiphop' },
  dembow: { nom: 'Dembow', bpm: 94, gronxa: false, bateria: [r(BUIT, '...x..x....x..x.', 'X...X...X...X...')], acomp: ACOMP.dembow, epoca: 'Un cosí, des dels 90', color: '--dembow' }
};

// ---- Proves d'escolta: no mostren cap graella
const rp = (g, bpm, bat, acomp) => ({ bpm, gronxa: g, bateria: [bat], acomp });
const base1 = r('x.x.x.x.x.x.x.x.', '....X.......X...', 'X.......X.......');
const base2 = r('x.x.x.x.x.x.x.x.', '....X.......X...', 'X.....x.X.......');
const linia = n => ({ baix: [[[0, n, 2], [2, n + 3, 2], [4, n + 5, 2], [6, n + 7, 2], [8, n + 10, 2], [10, n + 7, 2], [12, n + 5, 2], [14, n + 3, 2]]], acords: [[]], timbreBaix: 'contrabaix' });
const PROVES = {
  p1a: { nom: 'Parella 1 · A', ...rp(false, 120, base1, linia(33)) }, p1b: { nom: 'Parella 1 · B', ...rp(true, 120, base1, linia(33)) },
  p2a: { nom: 'Parella 2 · A', ...rp(true, 100, base2, linia(36)) }, p2b: { nom: 'Parella 2 · B', ...rp(false, 100, base2, linia(36)) },
  p3a: { nom: 'Parella 3 · A', ...rp(true, 92, base1, linia(38)) }, p3b: { nom: 'Parella 3 · B', ...rp(true, 144, base1, linia(38)) },
  e1: { nom: 'Enigma 1', bpm: 84, gronxa: false, bateria: [r('x.x.x.x.x.x.x.x.', '....X.......X...', 'X..x......X.....')], acomp: transporta(ACOMP.hiphop, 3) },
  e2: { nom: 'Enigma 2', bpm: 172, gronxa: false, bateria: [r('x.x.x.x.x.x.x.x.', '....X.......X...', 'X.....x.X.......')], acomp: transporta(ACOMP.rock, -2) },
  e3: { nom: 'Enigma 3', bpm: 156, gronxa: true, plat: 'ride', bateria: [r('x...X.x.x...X.x.', BUIT, 'o...o...o...o...', '....o.......o...')], acomp: transporta(ACOMP.swing, 3) },
  e4: { nom: 'Enigma 4', bpm: 100, gronxa: false, bateria: [r(BUIT, '...x..x....x..x.', 'X...X...X...X...')], acomp: ACOMP.funk }
};

// ---- Utilitats de graella
const esCop = c => c !== '.' && c !== undefined;
const cops = (compas, fila) => [...compas[fila]].map((c, i) => esCop(c) ? i + 1 : 0).filter(Boolean);
// «Índex de sorpresa»: cops de caixa, bombo o palmes fora dels quatre polsos (1, 5, 9 i 13)
const sorpresa = compas => ['caixa', 'bombo', 'palmes'].reduce((n, f) => n + cops(compas, f).filter(p => (p - 1) % 4).length, 0);
const aHex = compas => FILES.map(f => parseInt([...compas[f]].map(c => esCop(c) ? 1 : 0).join(''), 2).toString(16).padStart(4, '0')).join('');
const deHex = h => Object.fromEntries(FILES.map((f, i) => [f, parseInt(h.slice(i * 4, i * 4 + 4), 16).toString(2).padStart(16, '0').replace(/1/g, 'x').replace(/0/g, '.')]));
if (typeof module !== 'undefined') module.exports = { MODELS, PROVES, ACOMP, FILES, cops, sorpresa, aHex, deHex };
