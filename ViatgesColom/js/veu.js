/* SPDX-License-Identifier: AGPL-3.0-or-later */
// Narració amb àudios pregenerats (audio/*.mp3): sona igual a tots els ordinadors.
const audio = new Audio();
audio.preload = 'none';
let boto = null;
let enAcabar = null;

function marca(actiu) {
  if (!boto) return;
  boto.classList.toggle('actiu', actiu);
  boto.setAttribute('aria-pressed', String(actiu));
  const text = actiu ? 'Atura el relat' : 'Escolta el relat';
  boto.setAttribute('aria-label', text);
  boto.title = text;
  boto.querySelector('span').textContent = text;
}

export const sona = () => !!boto;

export function atura() {
  audio.pause();
  marca(false);
  boto = null;
}

function acaba() {
  atura();
  const f = enAcabar;
  enAcabar = null;
  f?.();
}

audio.addEventListener('ended', acaba);
audio.addEventListener('error', acaba);

/** Reprodueix un fitxer; si el mateix botó ja sonava, l'atura. */
export function commuta(nom, element) {
  const mateix = boto === element;
  atura();
  if (mateix) return;
  boto = element;
  marca(true);
  audio.src = `audio/${nom}.mp3`;
  audio.play().catch(acaba);
}

/** Crida la funció quan acabi la narració que sona ara. */
export function quanAcabi(f) {
  enAcabar = f;
}
