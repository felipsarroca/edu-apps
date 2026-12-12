# La conquesta d’Amèrica

[Cinc expedicions, cinc històries · 1519–1553](https://ja.cat/conqueridors)

Atles il·lustrat i narrat en català per a l’ESO. Cada expedició té una introducció, set etapes i un balanç. Els mapes mostren com es relacionen els itineraris amb el relleu, les aliances i els territoris dels pobles americans.

![Portada amb les cinc expedicions](docs/portada.jpg)

## A l’aula

- Tria una expedició. Avança amb els botons, les fletxes del teclat, els punts del mapa o la línia del temps. Esc torna a la portada.
- «Escolta el relat» reprodueix la fitxa. Per sentir tota la seqüència, activa també el botó de reproducció de la cronologia. Si només actives aquest últim, les etapes avancen segons el temps de lectura.
- El mapa mostra la ruta sencera a l’inici i al balanç. En cada etapa enquadra el tram recorregut. En llocs repetits, el mateix marcador permet recórrer les diverses estades.
- Els trams discontinus tenen un traçat especialment incert. Tots els recorreguts són esquemàtics. Les àrees situen comunitats i regions de manera orientativa.
- «Una altra mirada» incorpora perspectives locals. Les notes distingeixen les interpretacions discutides de les dades documentades.

![Una etapa de Cortés amb la zona lacustre de Mèxic](docs/etapa.jpg)

## Comparació

Les cinc fitxes estan ordenades per data de partida. Les franges de color representen el temps de cada expedició sobre la mateixa escala, de 1519 a 1553.

![Comparació dels cinc itineraris](docs/comparacio.jpg)

## Manteniment

Obre un servidor estàtic dins d’aquesta carpeta amb `python -m http.server 8000` i entra a [localhost](http://localhost:8000/). Cal connexió per al mapa físic.

- Els cinc JSON contenen les fitxes, la síntesi comparativa i les coordenades de cada tram en ordre latitud, longitud. L’última parella identifica la parada. El sufix `?` del mode de transport indica incertesa.
- `app.js` organitza les pantalles. `js/mapa.js` gestiona Leaflet i `js/veu.js` coordina veu i temps de lectura.
- `art/` conté la portada, els retrats (0) i les escenes (1–7). [Criteris i instruccions d’il·lustració](docs/illustracions.md).
- `audio/` conté 45 MP3 i el registre de textos. Després d’editar el relat, executa `python eines/genera_audios.py --simula`. Per generar només les pistes modificades, executa `python eines/genera_audios.py` amb la variable d’entorn `ELEVENLABS_API_KEY`. Aquesta segona operació consumeix crèdits.
- Executa `python -B eines/verifica.py` per comprovar dades, imatges i correspondència dels textos narrats.

## Autoria i fonts

Felip Sarroca amb assistència de la IA. [Fonts històriques, criteris cartogràfics i crèdits](https://felipsarroca.github.io/edu-apps/ConquestaAmerica/fonts.html). Recreacions artístiques amb ImageGen i veu sintètica Àlex d’ElevenLabs. Base física © Esri, US National Park Service. [Leaflet](leaflet/LICENSE).

Material propi sota llicència [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca).
