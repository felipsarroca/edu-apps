/* SPDX-License-Identifier: AGPL-3.0-or-later */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const TOCA = 'M7 4.5v15l12.5-7.5z', PARA = 'M6 5h4.2v14H6zM13.8 5H18v14h-4.2z';
let botoActiu = null;
const posaBoto = (b, sona) => { const s = b.querySelector('span'); b.dataset.nom ||= s.textContent; b.querySelector('path').setAttribute('d', sona ? PARA : TOCA); s.textContent = sona ? 'Atura' : b.dataset.nom; b.setAttribute('aria-label', (sona ? 'Atura: ' : 'Escolta: ') + b.dataset.nom); };
$$('.gran').forEach(b => posaBoto(b, false));

function engega(boto, peca, opcions = {}) {
  if (botoActiu === boto && Motor.sona()) { Motor.atura(); return; }
  Motor.atura(); botoActiu = boto; posaBoto(boto, true);
  Motor.toca(peca, { ...opcions, aAcabar: () => { posaBoto(boto, false); botoActiu = null; $('#disc').classList.remove('gira'); $$('.ara').forEach(c => c.classList.remove('ara')); } });
}

// ---------- Pestanyes
const VISTES = ['escolta', 'refes', 'crea'];
function vesA(v, focus) {
  Motor.atura();
  VISTES.forEach(x => { const s = x === v, t = $('#t-' + x); t.setAttribute('aria-selected', s); t.tabIndex = s ? 0 : -1; $('#v-' + x).hidden = !s; if (s && focus) t.focus(); });
}
VISTES.forEach((v, i) => {
  $('#t-' + v).onclick = () => vesA(v);
  $('#t-' + v).onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) vesA(VISTES[(i + d + 3) % 3], true); };
});

// ---------- Graella accessible: clic, arrossega o fletxes i espai
function creaGraella(lloc, dades, { titols = false, enCanvi = () => {}, enFila } = {}) {
  lloc.innerHTML = '';
  dades.forEach((compas, k) => {
    const c = document.createElement('div'); c.className = 'compas';
    if (titols) c.innerHTML = `<h3>Compàs ${k + 1}</h3>`;
    [0, 8].forEach(ini => {
      const m = document.createElement('div'); m.className = 'meitat'; m.append(Object.assign(document.createElement('span'), { className: 'buit' }));
      for (let p = ini; p < ini + 8; p++) m.append(Object.assign(document.createElement('span'), { className: 'num' + (p % 4 ? '' : ' pols'), textContent: p + 1 }));
      FILES.forEach(f => {
        const n = document.createElement(enFila ? 'button' : 'span'); n.className = 'nomfila'; n.style.setProperty('--f', `var(--${f})`); n.textContent = NOMS_FILA[f]; n.dataset.fila = f;
        if (enFila) { n.title = 'Escolta només aquesta fila'; n.setAttribute('aria-pressed', false); n.onclick = () => enFila(f); }
        m.append(n);
        for (let p = ini; p < ini + 8; p++) {
          const b = document.createElement('button'); b.className = 'casella' + (p % 4 ? '' : ' pols'); b.style.setProperty('--f', `var(--${f})`);
          Object.assign(b.dataset, { k, f, p }); b.setAttribute('aria-pressed', esCop(compas[f][p])); b.setAttribute('aria-label', `${titols ? `Compàs ${k + 1}, ` : ''}${NOMS_FILA[f]}, pas ${p + 1}`); m.append(b);
        }
      });
      c.append(m);
    });
    lloc.append(c);
  });
  const posa = (b, v) => { const { k, f, p } = b.dataset, a = [...dades[k][f]]; a[p] = v ? 'x' : '.'; dades[k][f] = a.join(''); b.setAttribute('aria-pressed', v); enCanvi(); };
  let pinta = null;
  lloc.onpointerdown = e => { const b = e.target.closest('.casella'); if (!b) return; pinta = b.getAttribute('aria-pressed') !== 'true'; posa(b, pinta); if (b.hasPointerCapture?.(e.pointerId)) b.releasePointerCapture(e.pointerId); };
  lloc.onpointerover = e => { const b = e.target.closest('.casella'); if (b && pinta !== null && e.buttons === 1 && e.pointerType === 'mouse') posa(b, pinta); };
  addEventListener('pointerup', () => { pinta = null; });
  lloc.onclick = e => { const b = e.target.closest('.casella'); if (b && e.detail === 0) posa(b, b.getAttribute('aria-pressed') !== 'true'); };   // teclat
  lloc.onkeydown = e => {
    const b = e.target.closest('.casella'), d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key]; if (!b || !d) return;
    e.preventDefault(); const p = +b.dataset.p + d[0], f = FILES[FILES.indexOf(b.dataset.f) + d[1]]; lloc.querySelector(`[data-k="${b.dataset.k}"][data-f="${f}"][data-p="${p}"]`)?.focus();
  };
}
const marca = lloc => (p, k) => { const n = lloc.children.length; lloc.querySelectorAll('.ara').forEach(c => c.classList.remove('ara')); lloc.querySelectorAll(`[data-k="${k % n}"][data-p="${p}"]`).forEach(c => c.classList.add('ara')); };

// ---------- 1 · Escolta
let pista = null;
const capes = () => Object.fromEntries($$('#capes input').map(i => [i.value, i.checked]));
function triaPista(id) {
  Motor.atura(); pista = id; const m = MODELS[id] || PROVES[id], enigma = !MODELS[id];
  $$('#v-escolta [data-id]').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
  $('#titolPista').textContent = m.nom; $('#epoca').textContent = m.epoca || (id[0] === 'p' ? 'Recta o gronxada?' : 'De quina família és?');
  $('#disc').style.setProperty('--c', enigma ? 'var(--suau)' : `var(${m.color})`);
  $('#tocaPista').disabled = false; $('#capes').disabled = !m.acomp; $$('#capes input').forEach(i => { i.checked = true; }); $('#anaRefer').hidden = enigma;
  sonaPista();
}
function sonaPista() { engega($('#tocaPista'), MODELS[pista] || PROVES[pista], { capes: capes() }); $('#disc').classList.toggle('gira', !!botoActiu); }
const botoPista = (id, m, html) => { const b = document.createElement('button'); b.dataset.id = id; b.setAttribute('aria-pressed', false); b.innerHTML = html; b.onclick = () => triaPista(id); return b; };
Object.entries(MODELS).forEach(([id, m]) => { const b = botoPista(id, m, `<strong>${m.nom}</strong><small>${m.epoca}</small>`); b.style.setProperty('--c', `var(${m.color})`); $('#models').append(b); });
Object.entries(PROVES).forEach(([id, m]) => $(id[0] === 'p' ? '#parelles' : '#enigmes').append(botoPista(id, m, m.nom.replace('Parella ', ''))));
$('#tocaPista').onclick = sonaPista;
$('#capes').onchange = () => { if (Motor.sona()) { Motor.atura(); sonaPista(); } };
$('#anaRefer').onclick = () => { const id = pista; vesA('refes'); triaRepte(id); };

// ---------- 2 · Reconstrueix
const nou = () => r(BUIT, BUIT, BUIT, BUIT);
const refets = Object.fromEntries(Object.keys(MODELS).map(id => [id, [nou()]]));
let repte = 'zero', sola = null;
const nomesFila = compas => sola ? { ...nou(), [sola]: compas[sola] } : compas;
const versio = (bateria) => { const m = MODELS[repte]; return { bpm: $('#lent').checked ? Math.round(m.bpm * 0.55) : m.bpm, gronxa: m.gronxa, plat: m.plat, bateria: bateria.map(nomesFila) }; };
function triaRepte(id) {
  Motor.atura(); repte = id; sola = null; $('#retorn').innerHTML = '';
  $$('#xips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
  creaGraella($('#g-refes'), refets[id], { enCanvi: () => { $('#retorn').innerHTML = ''; }, enFila: f => { sola = sola === f ? null : f; $$('#g-refes .nomfila').forEach(n => n.setAttribute('aria-pressed', n.dataset.fila === sola)); } });
}
Object.entries(MODELS).forEach(([id, m]) => { const b = document.createElement('button'); b.dataset.id = id; b.textContent = m.nom; b.onclick = () => triaRepte(id); $('#xips').append(b); });
$('#tocaModel').onclick = () => engega($('#tocaModel'), () => versio(MODELS[repte].bateria), { enPas: p => $$('#g-refes .num').forEach((n, i) => n.classList.toggle('ara', i === p)) });
$('#tocaMeu').onclick = () => engega($('#tocaMeu'), () => versio(refets[repte]), { enPas: marca($('#g-refes')) });
$('#buidaRefes').onclick = () => { refets[repte] = [nou()]; const id = repte; triaRepte(id); };
$('#compara').onclick = () => {
  const model = MODELS[repte].bateria[0], meu = refets[repte][0]; let be = 0, html = '';
  FILES.forEach(f => {
    const a = cops(model, f), b = cops(meu, f), encerts = b.filter(x => a.includes(x)).length, falten = a.length - encerts, sobren = b.length - encerts;
    let text;
    if (!falten && !sobren) { be++; text = a.length ? 'perfecte' : 'cap cop, correcte'; }
    else text = [encerts && `${encerts} al lloc`, falten && `en ${falten === 1 ? 'falta' : 'falten'} ${falten}`, sobren && `en ${sobren === 1 ? 'sobra' : 'sobren'} ${sobren}`].filter(Boolean).join(' · ');
    html += `<span class="${!falten && !sobren ? 'be' : ''}" style="--f:var(--${f})"><b>${NOMS_FILA[f]}:</b> ${text}</span>`;
  });
  $('#retorn').innerHTML = (be === 4 ? '<span class="be"><b>El tens!</b> Copia la graella al dossier.</span>' : '') + html;
};

// ---------- 3 · Crea
let meu = [nou(), nou()];
const CLAU = 'ritmes_de_familia_meu';
const codi = () => [$('#bpm').value, $('#gronxa').checked ? 1 : 0, $('#acomp').value || '-', aHex(meu[0]) + aHex(meu[1])].join('.');
function llegeix(t) {
  const m = /^(\d{2,3})\.([01])\.([a-z]+|-)\.([0-9a-f]{32})$/.exec(t || ''); if (!m || (m[3] !== '-' && !ACOMP[m[3]])) return false;
  $('#bpm').value = m[1]; $('#gronxa').checked = m[2] === '1'; $('#acomp').value = m[3] === '-' ? '' : m[3]; meu = [deHex(m[4].slice(0, 16)), deHex(m[4].slice(16))]; return true;
}
function desaCrea() {
  $('#bpmText').textContent = $('#bpm').value; $('#s1').textContent = sorpresa(meu[0]); $('#s2').textContent = sorpresa(meu[1]); $('#avis').innerHTML = '';
  try { localStorage.setItem(CLAU, codi()); } catch (e) { /* navegació privada */ }
}
const pintaCrea = () => { creaGraella($('#g-crea'), meu, { titols: true, enCanvi: desaCrea }); desaCrea(); };
$('#tocaCrea').onclick = () => engega($('#tocaCrea'), () => { const a = $('#acomp').value; return { bpm: +$('#bpm').value, gronxa: $('#gronxa').checked, plat: a === 'swing' ? 'ride' : '', bateria: meu, acomp: a ? ACOMP[a] : null }; }, { enPas: marca($('#g-crea')) });
['bpm', 'gronxa', 'acomp'].forEach(i => $('#' + i).addEventListener('input', desaCrea));
$('#copia1').onclick = () => { meu[1] = { ...meu[0] }; pintaCrea(); };
$('#buidaCrea').onclick = () => { if (meu.some(c => FILES.some(f => cops(c, f).length)) && !confirm('Vols esborrar tot el teu ritme?')) return; meu = [nou(), nou()]; pintaCrea(); };
$('#enllac').onclick = async () => {
  const url = location.href.split('#')[0] + '#' + codi(); let be = false;
  try { await navigator.clipboard.writeText(url); be = true; } catch (e) { /* sense permís */ }
  $('#avis').innerHTML = ''; const s = document.createElement('span'); s.className = be ? 'be' : ''; s.textContent = be ? 'Enllaç copiat. Enganxa\'l al Classroom o envia\'l a qui hagi de fer la prova.' : url; $('#avis').append(s);
};
addEventListener('hashchange', () => { if (llegeix(location.hash.slice(1))) { pintaCrea(); vesA('crea'); } });

// ---------- Arrencada
triaRepte('zero');
const obert = llegeix(location.hash.slice(1)); if (!obert) { let d; try { d = localStorage.getItem(CLAU); } catch (e) { /* res */ } llegeix(d); }
pintaCrea(); if (obert) vesA('crea');
addEventListener('visibilitychange', () => { if (document.hidden) Motor.atura(); });
