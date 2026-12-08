/* SPDX-License-Identifier: AGPL-3.0-or-later */
import { escapa } from './util.js';
import * as veu from './veu.js';

const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export const ICONES = {
  homes: svg('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 5.2a3.2 3.2 0 0 1 0 6M17 14.4c2.4.6 4 2.6 4 5.6"/>'),
  veu: svg('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>'),
  lloc: svg('<path d="M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.500 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>'),
  objectiu: svg('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.200-4.8z"/>'),
  nau: svg('<path d="M3 15h18l-2.5 4.5H5.5zM12 3v12M12 4c4 2 6 5 6 8h-6M12 6c-3 1.5-5 4-5 6h5"/>'),
  problema: svg('<path d="M12 4 2.8 19.500h18.4zM12 10v4M12 17v.01"/>'),
  resultat: svg('<path d="M5 21V4M5 5h12l-2.500 3.500L17 12H5"/>'),
  sabies: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.600 1-2.1A6 6 0 0 0 12 3z"/>'),
  mirada: svg('<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>'),
  debat: svg('<path d="M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>'),
};

const caixa = (tipus, titol, cos) => `<aside class="caixa caixa-${tipus}"><h3><i>${ICONES[tipus]}</i>${titol}</h3>${cos}</aside>`;
const llista = (items) => `<ul>${items.map((t) => `<li>${escapa(t)}</li>`).join('')}</ul>`;
const apartat = (icona, titol, cos) => `<section class="apartat"><h3><i>${ICONES[icona]}</i>${titol}</h3>${cos}</section>`;
const fitxes = (icona, items) => `<ul class="fitxes">${items.map((t) => `<li><i>${ICONES[icona]}</i><span>${escapa(t)}</span></li>`).join('')}</ul>`;

function contingut(v, p) {
  if (p.tipus === 'inici') {
    const naus = v.vaixells.map((s) => `<li>${ICONES.nau}<span><strong>${escapa(s.nom)}</strong> <em>${escapa(s.tipus)}</em><small>${escapa(s.desti)}</small></span></li>`).join('');
    return {
      meta: `${v.nom} · ${v.anys}`,
      titol: v.lema,
      cos: `${apartat('objectiu', 'Objectiu', `<p>${escapa(v.finalitat)}</p>`)}
        ${apartat('nau', 'Vaixells', `<ul class="naus">${naus}</ul>`)}`,
    };
  }
  if (p.tipus === 'balanc') {
    return {
      meta: `${v.nom} · ${v.anys}`,
      titol: 'Balanç del viatge',
      cos: `${apartat('problema', 'Problemes', fitxes('problema', v.problemes_generals))}
        ${apartat('resultat', 'Resultats', fitxes('resultat', v.resultats))}`,
    };
  }
  return {
    meta: `Etapa ${p.num} de ${v.episodis.length} · ${p.data}`,
    titol: p.titol,
    lloc: p.lloc.nom_modern,
    cos: `<p class="relat">${escapa(p.descripcio)}</p>
      ${p.resolucio ? `<p class="relat">${escapa(p.resolucio)}</p>` : ''}
      ${p.cita ? `<blockquote class="cita"><p>«${escapa(p.cita.text)}»</p><footer>${escapa(p.cita.autor)}</footer></blockquote>` : ''}
      ${p.mirada ? caixa('mirada', 'Una altra mirada', `<p>${escapa(p.mirada)}</p>`) : ''}
      ${p.debat ? caixa('debat', 'Fet o interpretació?', `<p>${escapa(p.debat)}</p>`) : ''}
      ${p.curiositats?.length ? caixa('sabies', 'Sabies que…?', llista(p.curiositats)) : ''}`,
  };
}

export function creaTargeta(el, { onAnterior, onSeguent }) {
  function mostra(v, index) {
    veu.atura();
    const p = v.passes[index];
    const c = contingut(v, p);
    let seguent = 'Continua el viatge';
    if (p.tipus === 'inici') seguent = 'Salpa';
    else if (index === v.passes.length - 2) seguent = 'Balanç del viatge';
    else if (p.tipus === 'balanc') seguent = v.id === '4' ? 'Compara els quatre' : `Vés al ${Number(v.id) + 1 === 2 ? '2n' : Number(v.id) + 1 === 3 ? '3r' : '4t'} viatge`;

    el.classList.remove('entra');
    el.innerHTML = `
      <div class="t-cap">
        <p class="t-meta">${escapa(c.meta)}</p>
      </div>
      <div class="t-cos" tabindex="0">
        <h2 class="t-titol" tabindex="-1">${escapa(c.titol)}</h2>
        ${c.lloc ? `<p class="t-lloc"><i>${ICONES.lloc}</i>${escapa(c.lloc)}</p>` : ''}
        ${c.cos}
      </div>
      <div class="t-so">
        <button type="button" class="t-veu" aria-pressed="false" aria-label="Escolta el relat" title="Escolta el relat">${ICONES.veu}<span>Escolta el relat</span></button>
      </div>
      <div class="t-nav">
        <button type="button" class="boto boto-secundari t-anterior" ${index === 0 ? 'disabled' : ''} aria-label="Enrere">◂</button>
        <button type="button" class="boto boto-principal t-seguent">${seguent} ▸</button>
      </div>`;
    void el.offsetWidth;
    el.classList.add('entra');
    el.querySelector('.t-veu').addEventListener('click', (ev) => veu.commuta(`v${v.id}-${p.id}`, ev.currentTarget));
    el.querySelector('.t-anterior').addEventListener('click', onAnterior);
    el.querySelector('.t-seguent').addEventListener('click', onSeguent);
  }
  return { mostra };
}
