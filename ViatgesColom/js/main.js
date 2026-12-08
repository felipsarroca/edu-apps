/* SPDX-License-Identifier: AGPL-3.0-or-later */
import { CONFIG, FONTS, carregaViatges } from './dades.js';
import { creaMapa } from './mapa.js';
import { creaTargeta, ICONES } from './targeta.js';
import { $, escapa } from './util.js';
import * as veu from './veu.js';

const app = $('#app');
const portada = $('#portada');
const elTargeta = $('#targeta');
const elCrono = $('#cronologia');
const elTaula = $('#taula');
const pestanyes = $('#pestanyes');
const ample = window.matchMedia('(min-width: 900px)');

const estat = { viatge: '1', index: 0, auto: false, temporitzador: null };
let viatges;
let mapa;
let targeta;

const ICONA_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
const ICONA_PAUSA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
const ICONA_BANDERA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4M6 5h11l-2.500 3.500L17 12H6"/></svg>';

/** Espai que tapen els panells, perquè el mapa enquadri la ruta a la part visible. */
function padding() {
  const alt = $('#mapa').clientHeight;
  const dalt = $('.capcalera').getBoundingClientRect().bottom;
  const marge = ample.matches ? 36 : 18;
  if (estat.viatge === 'tots') {
    const t = elTaula.getBoundingClientRect();
    // En mòbils en horitzontal la taula va al costat del mapa.
    if (t.left > window.innerWidth * 0.3) return { dalt: [marge, dalt + 8], baix: [window.innerWidth - t.left + 8, marge] };
    return { dalt: [marge, dalt + marge], baix: [marge, Math.min(alt - dalt - 130, alt - t.top + 12)] };
  }
  const c = elCrono.getBoundingClientRect();
  const t = elTargeta.getBoundingClientRect();
  const vaixell = 3 * parseFloat(getComputedStyle(document.documentElement).fontSize);
  if (ample.matches) {
    return { dalt: [marge + 48, dalt + vaixell], baix: [window.innerWidth - t.left + marge, alt - c.top + 44] };
  }
  return { dalt: [marge, dalt + vaixell * 0.8], baix: [marge, alt - t.top + 14] };
}

function construeixCronologia(v) {
  let anyAnterior = '';
  const punts = v.passes.map((p, i) => {
    let any = '';
    if (p.tipus === 'etapa') {
      const a = p.data.match(/1[45]\d\d/)?.[0] ?? '';
      if (a !== anyAnterior) any = ` data-any="${a}"`;
      anyAnterior = a;
    }
    const nom = p.tipus === 'inici' ? 'Presentació' : p.tipus === 'balanc' ? 'Balanç' : `${p.num}. ${p.titol}`;
    const dins = p.tipus === 'inici' ? ICONA_BANDERA : p.tipus === 'balanc' ? '★' : p.num;
    return `<li${any}><button type="button" class="c-punt" data-i="${i}" title="${escapa(nom)}" aria-label="${escapa(nom)}">${dins}</button></li>`;
  }).join('');
  elCrono.innerHTML = `<button type="button" class="c-play" aria-label="Reprodueix el viatge" title="Reprodueix el viatge">${ICONA_PLAY}</button>
    <div class="c-pista"><ol class="c-punts">${punts}</ol></div>`;
  $('.c-play', elCrono).addEventListener('click', () => (estat.auto ? aturaAuto() : iniciaAuto()));
  elCrono.querySelectorAll('.c-punt').forEach((b) => b.addEventListener('click', () => {
    aturaAuto();
    vesA(Number(b.dataset.i));
  }));
}

function marcaCronologia() {
  elCrono.querySelectorAll('.c-punt').forEach((b, i) => {
    b.classList.toggle('feta', i < estat.index);
    b.classList.toggle('actual', i === estat.index);
    if (i === estat.index) {
      b.setAttribute('aria-current', 'step');
      const pista = $('.c-pista', elCrono);
      pista.scrollTo({ left: b.offsetLeft + b.parentElement.offsetLeft - pista.clientWidth / 2, behavior: 'smooth' });
    } else b.removeAttribute('aria-current');
  });
}

function vesA(index, { navega } = {}) {
  const v = viatges.get(estat.viatge);
  if (!v || index < 0 || index >= v.passes.length) return Promise.resolve();
  const endavant = navega ?? index === estat.index + 1;
  estat.index = index;
  targeta.mostra(v, index);
  marcaCronologia();
  // La passa 0 és la presentació: al mapa correspon a l'índex -1.
  return mapa.mostra(index - 1, { navega: endavant });
}

function marcaPestanyes() {
  pestanyes.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.viatge === estat.viatge)));
}

function triaViatge(id, index = 0) {
  aturaAuto();
  veu.atura();
  estat.viatge = id;
  estat.index = index;
  marcaPestanyes();
  const tots = id === 'tots';
  app.classList.toggle('comparant', tots);
  const v = viatges.get(id);
  document.documentElement.style.setProperty('--viatge', v ? v.color : '#7a5a34');
  document.documentElement.style.setProperty('--viatge-fosc', v ? v.fosc : '#5d4426');
  if (tots) {
    mapa.compara([...viatges.values()]);
    return;
  }
  mapa.carrega(v);
  construeixCronologia(v);
  vesA(index, { navega: false });
}

function seguent() {
  const v = viatges.get(estat.viatge);
  if (!v) return;
  if (estat.index < v.passes.length - 1) return vesA(estat.index + 1);
  triaViatge(v.id === '4' ? 'tots' : String(Number(v.id) + 1));
}

function marcaPlay() {
  const b = $('.c-play', elCrono);
  if (!b) return;
  const text = estat.auto ? 'Atura la reproducció' : 'Reprodueix el viatge';
  b.innerHTML = estat.auto ? ICONA_PAUSA : ICONA_PLAY;
  b.setAttribute('aria-label', text);
  b.title = text;
}

function aturaAuto() {
  estat.auto = false;
  clearTimeout(estat.temporitzador);
  veu.quanAcabi(null);
  marcaPlay();
}

/** Deixa temps per llegir segons la llargada del text; si sona la narració, espera que acabi. */
function programa() {
  const lletres = $('.t-cos', elTargeta).textContent.replace(/\s+/g, ' ').length;
  const pausa = Math.min(40000, Math.max(8000, lletres * 55));
  estat.temporitzador = setTimeout(() => {
    if (!estat.auto) return;
    if (veu.sona()) veu.quanAcabi(() => { estat.temporitzador = setTimeout(avanca, 1500); });
    else avanca();
  }, pausa);
}

async function avanca() {
  if (!estat.auto) return;
  const v = viatges.get(estat.viatge);
  if (estat.index >= v.passes.length - 1) return aturaAuto();
  await vesA(estat.index + 1);
  if (estat.auto) programa();
}

function iniciaAuto() {
  const v = viatges.get(estat.viatge);
  estat.auto = true;
  marcaPlay();
  if (estat.index >= v.passes.length - 1) vesA(0);
  if (estat.index === 0) avanca();
  else programa();
}

// ---------- Portada ----------

function obrePortada() {
  aturaAuto();
  veu.atura();
  portada.hidden = false;
  app.inert = true;
  $('.targeta-viatge', portada).focus();
}

function entra(id) {
  portada.hidden = true;
  app.inert = false;
  mapa.map.invalidateSize();
  triaViatge(id);
}

async function inicia() {
  viatges = await carregaViatges();
  mapa = creaMapa($('#mapa'), { padding, onEtapa: (i) => { aturaAuto(); vesA(i + 1, { navega: false }); } });
  targeta = creaTargeta(elTargeta, {
    onAnterior: () => { aturaAuto(); vesA(estat.index - 1); },
    onSeguent: () => { aturaAuto(); seguent(); },
  });

  pestanyes.innerHTML = [...CONFIG.map((c) => `<button type="button" data-viatge="${c.id}" style="--c:${c.color}" aria-label="${c.nom}">${c.curt}</button>`),
    '<button type="button" data-viatge="tots" class="p-tots">Tots</button>'].join('');
  pestanyes.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => triaViatge(b.dataset.viatge)));

  const FILES = [['objectiu', 'Objectiu', 'objectiu'], ['naus', 'Vaixells', 'nau'], ['homes', 'Homes', 'homes'], ['territoris', 'On arriba', 'lloc'], ['final', 'Com acaba', 'resultat']];
  elTaula.innerHTML = [...viatges.values()].map((v) => `
    <article style="--c:${v.color};--cf:${v.fosc}">
      <button type="button" data-viatge="${v.id}"><strong>${v.nom}</strong><span>${v.anys}</span></button>
      ${FILES.map(([clau, nom, icona]) => `<p><i>${ICONES[icona]}</i><span><b>${nom}</b>${escapa(v.resum[clau])}</span></p>`).join('')}
    </article>`).join('');
  elTaula.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => triaViatge(b.dataset.viatge)));

  portada.querySelectorAll('[data-viatge]').forEach((b) => {
    b.disabled = false;
    b.addEventListener('click', () => entra(b.dataset.viatge));
  });
}

// ---------- Fonts, pantalla completa i teclat ----------

const dialeg = $('#fonts');
const llista = (items) => `<ul>${items.map((t) => `<li>${escapa(t)}</li>`).join('')}</ul>`;
$('.f-contingut', dialeg).innerHTML = `<h3>Fonts històriques</h3>${llista(FONTS.primaries)}<h3>Com llegir aquesta app</h3>${llista(FONTS.notes)}<h3>Crèdits</h3>${llista(FONTS.credits)}`;
$('#boto-fonts').addEventListener('click', () => { aturaAuto(); dialeg.showModal(); });
$('.f-tanca', dialeg).addEventListener('click', () => dialeg.close());
dialeg.addEventListener('click', (ev) => { if (ev.target === dialeg) dialeg.close(); });
$('#boto-inici').addEventListener('click', obrePortada);

const botoPantalla = $('#boto-pantalla');
if (document.fullscreenEnabled) {
  botoPantalla.hidden = false;
  botoPantalla.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  });
}

document.addEventListener('keydown', (ev) => {
  if (!portada.hidden || dialeg.open || estat.viatge === 'tots' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
  const enControl = ev.target.closest('button, a');
  if (ev.key === 'ArrowRight') { ev.preventDefault(); aturaAuto(); seguent(); }
  else if (ev.key === 'ArrowLeft') { ev.preventDefault(); aturaAuto(); vesA(estat.index - 1); }
  else if (ev.key === ' ' && !enControl) { ev.preventDefault(); estat.auto ? aturaAuto() : iniciaAuto(); }
});

let redimensio;
window.addEventListener('resize', () => {
  clearTimeout(redimensio);
  redimensio = setTimeout(() => {
    if (!mapa || !portada.hidden) return;
    mapa.map.invalidateSize();
    mapa.enquadra(estat.index - 1, false);
  }, 200);
});

inicia().catch((error) => {
  console.error(error);
  const avis = $('#avis');
  avis.textContent = location.protocol === 'file:'
    ? 'Aquesta app s’ha d’obrir des d’internet o des d’un servidor local.'
    : 'No s’han pogut carregar les dades. Revisa la connexió i torna a carregar la pàgina.';
  avis.hidden = false;
});
