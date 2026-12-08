/* SPDX-License-Identifier: AGPL-3.0-or-later */
export const CONFIG = [
  { id: '1', curt: '1r', nom: '1r viatge', lema: 'El primer encontre', color: '#e2701f', fosc: '#a84d0a' },
  { id: '2', curt: '2n', nom: '2n viatge', lema: 'La colonització', color: '#00959c', fosc: '#00686d' },
  { id: '3', curt: '3r', nom: '3r viatge', lema: 'El continent', color: '#6d4fe0', fosc: '#4c32ab' },
  { id: '4', curt: '4t', nom: '4t viatge', lema: 'El naufragi', color: '#3d9b3d', fosc: '#276b27' },
];

/** Carrega els quatre viatges. Cada viatge té les seves «passes»: presentació, etapes i balanç. */
export async function carregaViatges() {
  const viatges = await Promise.all(CONFIG.map(async (c) => {
    const r = await fetch(`./${c.id}viatge.json`);
    if (!r.ok) throw new Error(`No s'ha pogut carregar el ${c.nom}`);
    const { viatge } = await r.json();
    const passes = [
      { tipus: 'inici', id: 'intro' },
      ...viatge.episodis.map((e, i) => ({ tipus: 'etapa', num: i + 1, ...e })),
      { tipus: 'balanc', id: 'balanc' },
    ];
    return { ...c, ...viatge, passes };
  }));
  return new Map(viatges.map((v) => [v.id, v]));
}

export const FONTS = {
  primaries: [
    'Cristòfor Colom, Diari de bord del primer viatge (conservat en la còpia de Bartolomé de las Casas).',
    'Cristòfor Colom, Relació del tercer viatge (1498), Carta a Juana de la Torre (1500) i Carta als reis sobre el quart viatge (1503).',
    'Bartolomé de las Casas, Historia de las Indias.',
    'Hernando Colón, Historia del Almirante.',
  ],
  notes: [
    'Les cites són fragments breus adaptats al català.',
    'Les rutes dibuixades són aproximades: serveixen per entendre el viatge, no per navegar.',
    'Les xifres d’homes i les dates sense dia concret són orientatives.',
    'Les caixes «Fet o interpretació?» separen el que sabem del que s’ha explicat sense prou proves.',
    'Les fonts són gairebé totes europees: les caixes «Una altra mirada» intenten recordar els qui no van poder deixar el seu relat.',
  ],
  credits: [
    'Narració en català generada amb ElevenLabs.',
    'Mapa de base: Esri, US National Park Service.',
    'Biblioteca de mapes: Leaflet.',
  ],
};
