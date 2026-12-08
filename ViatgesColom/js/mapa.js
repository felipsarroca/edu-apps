/* SPDX-License-Identifier: AGPL-3.0-or-later */
import { suavitza, acumulades, puntA, suau, redueixMoviment, escapa } from './util.js';

const L = window.L;

const VAIXELL = `<svg viewBox="0 0 64 56" aria-hidden="true">
  <path class="v-vela" d="M30 6C38 10 40 20 38 30H30ZM30 10C24 14 22 22 23 30H30ZM44 14C50 18 51 25 49 31H44ZM16 16C12 20 12 26 13 31H17Z"/>
  <path class="v-pal" d="M30 3V34M44 11V34M17 13V34"/>
  <path class="v-bandera" d="M30 3l7 2-7 2Z"/>
  <path class="v-buc" d="M6 34H58L52 46Q32 50 12 46Z"/>
</svg>`;

const ROTULS = [
  [[40.3, -4.2], 'Castella'], [[29.4, -19.5], 'Canàries'], [[39.6, -29.5], 'Açores'], [[17.8, -22.2], 'Cap Verd'],
  [[22.3, -79.6], 'Cuba'], [[18.95, -70.9], 'Hispaniola'], [[17.55, -77.4], 'Jamaica'], [[11.3, -60.6], 'Trinitat'],
  [[7.2, -65.5], 'Terra ferma'], [[13.6, -86], 'Centreamèrica'],
];
const MARS = [[[33, -45], 'Mar Oceà'], [[14.6, -74], 'Mar Carib']];

/** Per a cada etapa: posició i traç que hi porta. Una «branca» no mou el punt de partida de l'etapa següent. */
function geometria(viatge) {
  let base = null;
  return viatge.episodis.map((e) => {
    const pos = e.lloc.coordenades;
    let tram = [];
    if (base && (e.ruta || base[0] !== pos[0] || base[1] !== pos[1])) {
      const punts = [base, ...(e.ruta || []), pos];
      tram = e.terra ? punts : suavitza(punts);
    }
    if (!e.branca) base = pos;
    return { pos, tram, terra: !!e.terra };
  });
}

export function creaMapa(element, { padding, onEtapa }) {
  const map = L.map(element, { zoomControl: false, minZoom: 1.5, maxZoom: 8, zoomSnap: 0.25, zoomDelta: 0.5, center: [28, -40], zoom: 3 });
  L.control.zoom({ position: 'bottomleft', zoomInTitle: 'Apropa', zoomOutTitle: 'Allunya' }).addTo(map);
  map.attributionControl.setPosition('bottomleft');
  map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}', {
    maxNativeZoom: 8,
    maxZoom: 8,
    attribution: 'Mapa &copy; <a href="https://www.esri.com" target="_blank" rel="noopener noreferrer">Esri</a>, US National Park Service',
  }).addTo(map);

  const rotul = (llocs, classe) => llocs.forEach(([pos, text]) => L.marker(pos, {
    interactive: false, keyboard: false, zIndexOffset: -1000,
    icon: L.divIcon({ className: classe, html: `<span>${text}</span>`, iconSize: [0, 0] }),
  }).addTo(map));
  rotul(ROTULS, 'rotul');
  rotul(MARS, 'rotul rotul-mar');

  const capa = L.layerGroup().addTo(map);
  let actual = null; // { viatge, geo, linies, marques, vaixell }
  let limitsTots = null;
  let torn = 0; // invalida les animacions anteriors

  const opcions = (maxZoom) => {
    const p = padding();
    return { paddingTopLeft: p.dalt, paddingBottomRight: p.baix, maxZoom };
  };

  function vola(limits, maxZoom, animat) {
    map.stop();
    const o = opcions(maxZoom);
    if (animat && !redueixMoviment()) map.flyToBounds(limits, { ...o, duration: 0.9 });
    else map.fitBounds(limits, { ...o, animate: false });
  }

  function carrega(viatge) {
    torn++;
    capa.clearLayers();
    const geo = geometria(viatge);
    const linies = geo.map(({ tram, terra }) => {
      if (tram.length) L.polyline(tram, { className: 'ruta-futura', color: viatge.fosc, interactive: false }).addTo(capa);
      const vora = L.polyline([], { className: 'ruta-vora', interactive: false }).addTo(capa);
      const feta = L.polyline([], { className: terra ? 'ruta-terra' : 'ruta-feta', color: viatge.color, interactive: false }).addTo(capa);
      return { vora, feta };
    });
    const marques = geo.map(({ pos }, i) => {
      const m = L.marker(pos, {
        keyboard: false, zIndexOffset: i,
        icon: L.divIcon({ className: 'punt-etapa', html: `<span>${i + 1}</span>`, iconSize: [0, 0] }),
      }).addTo(capa);
      m.bindTooltip(escapa(viatge.episodis[i].titol), { direction: 'top', offset: [0, -14], className: 'etiqueta' });
      m.on('click', () => onEtapa(i));
      return m;
    });
    const vaixell = L.marker(geo[0].pos, {
      interactive: false, keyboard: false, zIndexOffset: 2000,
      icon: L.divIcon({ className: 'vaixell', html: `<div class="vaixell-cos">${VAIXELL}</div>`, iconSize: [0, 0] }),
    }).addTo(capa);
    actual = { viatge, geo, linies, marques, vaixell };
  }

  const pinta = (i, punts) => {
    actual.linies[i].vora.setLatLngs(punts);
    actual.linies[i].feta.setLatLngs(punts);
  };

  /** index: etapa actual; -1 = presentació; geo.length = balanç. */
  function estat(index) {
    actual.geo.forEach(({ tram }, i) => pinta(i, i <= index ? tram : []));
    actual.marques.forEach((m, i) => {
      const el = m.getElement();
      if (!el) return;
      el.classList.toggle('visitada', i < index);
      el.classList.toggle('actual', i === index);
      el.classList.toggle('futura', i > index);
      m.setZIndexOffset(i === index ? 1000 : i);
    });
    const i = Math.max(0, Math.min(index, actual.geo.length - 1));
    actual.vaixell.setLatLng(actual.geo[i].pos);
    actual.vaixell.setOpacity(index >= actual.geo.length || actual.geo[i].terra ? 0 : 1);
  }

  function limitsViatge(geo) {
    return L.latLngBounds(geo.flatMap(({ pos, tram }) => [pos, ...tram]));
  }

  function enquadra(index, animat = true) {
    if (!actual) {
      if (limitsTots) vola(limitsTots, 5, animat);
      return;
    }
    const { geo } = actual;
    if (index < 0 || index >= geo.length) return vola(limitsViatge(geo), 6, animat);
    const { pos, tram } = geo[index];
    const limits = tram.length
      ? L.latLngBounds(tram)
      : L.latLngBounds([[pos[0] - 3, pos[1] - 4], [pos[0] + 3, pos[1] + 4]]);
    vola(limits, 6, animat);
  }

  function orienta(de, a) {
    const el = actual.vaixell.getElement();
    if (el && Math.abs(a - de) > 1e-6) el.classList.toggle('oest', a < de);
  }

  /** Mostra una etapa. Amb «navega», el vaixell recorre el tram que hi porta. */
  function mostra(index, { navega = false, animat = true } = {}) {
    const meu = ++torn;
    estat(index);
    enquadra(index, animat);
    const g = actual.geo[index];
    if (!navega || !g?.tram.length || redueixMoviment()) return Promise.resolve();

    const acc = acumulades(g.tram);
    const durada = Math.min(4500, Math.max(1200, 900 + acc[acc.length - 1] * 35));
    pinta(index, []);
    actual.vaixell.setLatLng(g.tram[0]);
    return new Promise((resol) => {
      const inici = performance.now() + 500;
      let anterior = g.tram[0][1];
      const pas = (ara) => {
        if (meu !== torn) return resol();
        const t = Math.max(0, Math.min(1, (ara - inici) / durada));
        const { punt, k } = puntA(g.tram, acc, suau(t));
        pinta(index, g.tram.slice(0, k).concat([punt]));
        actual.vaixell.setLatLng(punt);
        orienta(anterior, punt[1]);
        anterior = punt[1];
        if (t < 1) requestAnimationFrame(pas);
        else resol();
      };
      requestAnimationFrame(pas);
    });
  }

  /** Les quatre rutes alhora. */
  function compara(viatges) {
    torn++;
    capa.clearLayers();
    actual = null;
    const tots = [];
    viatges.forEach((v) => {
      geometria(v).forEach(({ pos, tram, terra }) => {
        tots.push(pos, ...tram);
        if (!tram.length) return;
        L.polyline(tram, { className: 'ruta-vora', interactive: false }).addTo(capa);
        L.polyline(tram, { className: terra ? 'ruta-terra' : 'ruta-comparada', color: v.color, interactive: false }).addTo(capa);
      });
    });
    limitsTots = L.latLngBounds(tots);
    vola(limitsTots, 5, false);
  }

  return { map, carrega, mostra, compara, enquadra };
}
