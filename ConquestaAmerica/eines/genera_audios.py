#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
"""Genera la narració de cada fitxa amb ElevenLabs (audio/<expedició>-<fitxa>.mp3).

La clau es llegeix de la variable d'entorn ELEVENLABS_API_KEY.
Només regenera els textos nous o modificats (vegeu audio/textos.json).

    python eines/genera_audios.py            genera el que falta
    python eines/genera_audios.py --simula   només compta els caràcters
    python eines/genera_audios.py cortes-1   força un fitxer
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
def textos():
    for path in sorted(ARREL.glob('[1-5]*.json')):
        v = json.loads(path.read_text(encoding="utf-8-sig"))
        nom = v['id']
        yield nom+'-0', '\n\n'.join([v['nom']+'.',v['objectiu'],v['forces'],v['aliances']])
        for i,e in enumerate(v['episodis'],1):
            parts = [e['titol']+'.',e['lloc']+', '+e['data'].replace(' – ',' a ').replace('–',' a ')+'.',e['relat']]
            if 'cita' in e:
                parts.append(e['font'].split(',')[0]+' escriu. '+e['cita'])
            parts.extend(['Una altra mirada. '+e['mirada'],('Fet o interpretació? ' if e['detall'].startswith('?') else 'Sabies que…? ')+e['detall'].lstrip('?')])
            yield f'{nom}-{i}', '\n\n'.join(parts)
        yield nom+'-8', '\n\n'.join(['Balanç de l’expedició.',v['dificultats'],v['resultat'],v['impacte'],v['llegat']])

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
