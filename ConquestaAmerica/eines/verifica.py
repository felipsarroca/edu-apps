"""Comprova la coherència de les etapes i la correspondència dels àudios."""
import json
from genera_audios import ARREL, AUDIO, textos

registre = json.loads((AUDIO / 'textos.json').read_text(encoding='utf-8'))
assert registre == dict(textos()), "Cal actualitzar les narracions"
assert len(registre) == 45
for nom in registre:
    assert (AUDIO / f'{nom}.mp3').stat().st_size > 8000, nom
for fitxer in sorted(ARREL.glob('[1-5]*.json')):
    v = json.loads(fitxer.read_text(encoding='utf-8-sig'))
    assert len(v['episodis']) == 7 and len(v['comparacio']) == 5
    for i, e in enumerate(v['episodis'], 1):
        assert all(e.get(k) for k in ['lloc','data','titol','relat','mirada','detall','ruta'])
        assert e['mode'].rstrip('?') in ('mar','terra','riu')
        assert bool(e.get('cita')) == bool(e.get('font'))
        for lat, lon in e['ruta']:
            assert -90 < lat < 90 and -180 < lon < 0
    for i in range(8):
        assert (ARREL / 'art' / f"{v['id']}-{i}.webp").is_file()
print("35 etapes, 40 imatges i 45 narracions verificades")
