#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
"""Genera la narració de cada fitxa amb ElevenLabs (audio/v<viatge>-<fitxa>.mp3).

La clau es llegeix de la variable d'entorn ELEVENLABS_API_KEY.
Només regenera els textos nous o modificats (vegeu audio/textos.json).

    python eines/genera_audios.py            genera el que falta
    python eines/genera_audios.py --simula   només compta els caràcters
    python eines/genera_audios.py v1-palos   força un fitxer
"""
import json
import os
import sys
import urllib.request
from pathlib import Path

VEU = 'q4qwq5jNxjDi8UoNUCsM'  # Àlex, veu catalana de la biblioteca d'ElevenLabs
MODEL = 'eleven_v4'
ARREL = Path(__file__).resolve().parent.parent
AUDIO = ARREL / 'audio'
ORDINALS = {'1': 'Primer', '2': 'Segon', '3': 'Tercer', '4': 'Quart'}


def textos():
    for n in '1234':
        v = json.loads((ARREL / f'{n}viatge.json').read_text(encoding='utf-8'))['viatge']
        anys = v['anys'].replace('-', ' al ')
        naus = ' '.join(f"{s['nom']}, {s['tipus']}: {s['desti']}." for s in v['vaixells'])
        yield f'v{n}-intro', '\n\n'.join([f'{ORDINALS[n]} viatge, del {anys}.', f"Objectiu. {v['finalitat']}", f'Vaixells. {naus}'])
        for e in v['episodis']:
            parts = [f"{e['titol']}.", f"{e['lloc']['nom_modern']}, {e['data'].replace(' - ', ' a ')}.", e['descripcio']]
            if e.get('resolucio'):
                parts.append(e['resolucio'])
            if e.get('cita'):
                parts.append(f"En paraules de l'època: «{e['cita']['text']}»")
            if e.get('mirada'):
                parts.append(f"Una altra mirada. {e['mirada']}")
            if e.get('debat'):
                parts.append(f"Fet o interpretació? {e['debat']}")
            if e.get('curiositats'):
                parts.append('Sabies que…? ' + ' '.join(e['curiositats']))
            yield f"v{n}-{e['id']}", '\n\n'.join(parts)
        yield f'v{n}-balanc', '\n\n'.join(['Balanç del viatge.', 'Problemes. ' + ' '.join(v['problemes_generals']), 'Resultats. ' + ' '.join(v['resultats'])])


def genera(text, desti):
    cos = json.dumps({'text': text, 'model_id': MODEL, 'language_code': 'ca'}).encode()
    peticio = urllib.request.Request(
        f'https://api.elevenlabs.io/v1/text-to-speech/{VEU}?output_format=mp3_44100_64',
        data=cos,
        headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'},
    )
    with urllib.request.urlopen(peticio, timeout=300) as r:
        desti.write_bytes(r.read())
        return int(r.headers.get('character-cost') or 0)


def main():
    simula = '--simula' in sys.argv
    forcats = [a for a in sys.argv[1:] if not a.startswith('--')]
    AUDIO.mkdir(exist_ok=True)
    registre = AUDIO / 'textos.json'
    fets = json.loads(registre.read_text(encoding='utf-8')) if registre.exists() else {}
    caracters = cost = 0
    for nom, text in textos():
        desti = AUDIO / f'{nom}.mp3'
        if forcats and nom not in forcats:
            continue
        if not forcats and desti.exists() and fets.get(nom) == text:
            continue
        caracters += len(text)
        if simula:
            continue
        cost += genera(text, desti)
        fets[nom] = text
        registre.write_text(json.dumps(fets, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        print('fet', nom, flush=True)
    print(f'{caracters} caràcters; {cost} crèdits')


if __name__ == '__main__':
    main()
