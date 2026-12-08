# Els viatges de Colom

Els quatre viatges de Cristòfor Colom (1492-1504) en un mapa animat, narrat en català.

**Obre l'app:** https://felipsarroca.github.io/edu-apps/ViatgesColom/

![Portada](docs/captures/portada.jpg)

## Què hi trobaràs

- **Un viatge etapa a etapa:** rutes marítimes corbes, un vaixell que navega i una sola fitxa al costat del mapa.
- **Relat narrat** a cada pas (àudios pregenerats, sonen igual a tots els ordinadors).
- **Línia de temps** numerada amb anys, reproducció automàtica i fletxes del teclat.
- **«Una altra mirada»**, **«Fet o interpretació?»** i cites de les fonts: només per llegir.
- **Balanç** de cada viatge i **comparació** dels quatre.
- S'adapta a ordinadors, portàtils de 1366 × 768 i mòbils.

![Una etapa del primer viatge](docs/captures/etapa.jpg)

![Comparació dels quatre viatges](docs/captures/comparacio.jpg)

## Fitxers

| Fitxer | Contingut |
|---|---|
| `index.html`, `styles.css` | Pàgina i estils |
| `js/` | `main.js` (flux), `mapa.js`, `targeta.js` (fitxa), `dades.js`, `veu.js`, `util.js` |
| `1viatge.json` … `4viatge.json` | Textos, coordenades i rutes de cada viatge |
| `audio/` | Narracions MP3 i `textos.json` (registre del que s'ha narrat) |
| `eines/genera_audios.py` | Generador de les narracions |

## Executar-la en local

```bash
python -m http.server 8000
```

I obre `http://localhost:8000`. No funciona obrint `index.html` amb `file://`.

## Canviar un text

1. Edita el `*viatge.json` corresponent.
2. Torna a generar els àudios (només es refan els textos nous o canviats). Cal la variable d'entorn `ELEVENLABS_API_KEY`:

```bash
python eines/genera_audios.py --simula   # compta els caràcters sense gastar crèdits
python eines/genera_audios.py
```

## Autoria i llicència

Creada per [Felip Sarroca](https://ja.cat/felipsarroca) amb assistència de la IA.

[Codi: AGPLv3](LICENSE) · [Continguts: CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca) · [Suggeriments i errors](https://github.com/felipsarroca/edu-apps/issues/new?template=viatgescolom.yml)

La il·lustració de la portada és de Remy Villamil / Koteko Studio i no queda coberta per aquestes llicències. Altres elements de tercers: vegeu [LICENSE](LICENSE).
