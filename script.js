document.addEventListener('DOMContentLoaded', () => {
    const apps = [
        // Història
        { 
            name: "La conquesta d'Amèrica",
            path: 'https://ja.cat/conqueridors', 
            category: 'Història', 
            description: "Cinc expedicions del segle XVI amb mapes, il·lustracions i narracions en català.",
            icon: 'ConquestaAmerica/favicon.svg'
        },
        { 
            name: "Els Viatges de Colom", 
            path: 'https://ja.cat/viatgescolom', 
            category: 'Història', 
            description: "Explora els quatre viatges de Cristòfor Colom al Nou Món.",
            icon: 'ViatgesColom/favicon.svg'
        },
        { 
            name: "L'Odissea d'Homer", 
            path: 'https://felipsarroca.github.io/edu-apps/Odissea/', 
            category: 'Història', 
            description: "El viatge d'Ulisses de Troia a Ítaca sobre el mapa, amb les decisions que ho canvien tot.",
            icon: 'Odissea/favicon.svg?v=2'
        },
        { 
            name: "La primera volta al món", 
            path: 'https://felipsarroca.github.io/edu-apps/VoltaMon/', 
            category: 'Història', 
            description: "Magallanes i Elcano (1519-1522) etapa per etapa: naus, homes, dies i decisions.",
            icon: 'VoltaMon/favicon.svg?v=2'
        },
        { 
            name: "El Modernisme", 
            path: 'https://ja.cat/elmodernisme', 
            category: 'Història', 
            description: "Introducció al Modernisme català amb característiques i exemples.",
            icon: 'https://felipsarroca.github.io/web/Modernisme/favicon.svg'
        },
        { 
            name: "Quiz dels museus", 
            path: 'https://ja.cat/PradoSofia', 
            category: 'Història', 
            description: "Quiz interactiu sobre el Museu del Prado i el Reina Sofía.",
            icon: 'Quiz-Museus/favicon.svg'
        },

        // Química
        { 
            name: "Configuració Electrònica", 
            path: 'https://ja.cat/orbitals', 
            category: 'Química', 
            description: "Construeix els àtoms electró a electró: orbitals, regla de Moeller i model de Bohr.",
            icon: 'ConfiguracioElectronica/favicon.svg'
        },
        { 
            name: "Configuració Electrònica 2", 
            path: 'ConfiguracioElectronica2/', 
            category: 'Química', 
            description: "Versió millorada per practicar la configuració electrònica." 
        },
        { 
            name: "Quiz de la Taula Periòdica", 
            path: 'https://ja.cat/reptetaula', 
            category: 'Química', 
            description: "Posa a prova els teus coneixements sobre els elements.",
            icon: 'QuizTaulaPeriodica/favicon.svg'
        },
        { 
            name: "Taula Periòdica Dinàmica", 
            path: 'https://ja.cat/taula-dinamica',
            category: 'Química',
            description: "Una taula periòdica interactiva amb múltiples visualitzacions.",
            icon: 'TaulaPeriodicaDinamica/data/favicon.svg'
        },
        { 
            name: "Igualació d'Equacions Químiques", 
            path: 'https://ja.cat/igualacio', 
            category: 'Química', 
            description: "Una eina per igualar equacions químiques pas a pas.",
            icon: 'IgualacioQuimica/favicon.svg'
        },
        {
            name: "Laboratori de Formulació",
            path: 'https://ja.cat/formulacio',
            category: 'Química',
            description: "Formula i anomena compostos inorgànics construint-los amb ions, amb correcció que explica cada error.",
            icon: 'FormulacioInorganica/favicon.svg'
        },
        {
            name: "Laboratori de reactius i sobrants",
            path: 'https://ja.cat/reactius',
            category: 'Química',
            description: "Descobreix el reactiu limitant i els sobrants formant lots amb analogies, models moleculars i càlculs amb mols.",
            icon: 'ReactiusSobrants/favicon.svg'
        },

        // Matemàtiques
        { 
            name: "GraphMath", 
            path: 'https://ja.cat/graficadora', 
            category: 'Matemàtiques', 
            description: "Eina per a representar gràficament funcions matemàtiques.",
            icon: 'GraphMath/favicon.svg'
        },
        { 
            name: "CombinApp", 
            path: 'https://ja.cat/combinapp', 
            category: 'Matemàtiques', 
            description: "Calculadora guiada de permutacions, variacions i combinacions amb problemes resolts pas a pas.", 
            icon: 'CombinApp/favicon.svg'
        },
        { 
            name: "Calculadora de MCD i mcm", 
            path: 'https://ja.cat/mcd', 
            category: 'Matemàtiques', 
            description: "Calcula el MCD i mcm de forma guiada, amb exercicis i problemes.",
            icon: 'MCD-mcm/assets/logo.svg'
        },
        {
            name: "La recta numèrica",
            path: 'https://ja.cat/nombres',
            category: 'Matemàtiques',
            description: "Representa fraccions amb Tales i irracionals amb Pitàgores, pas a pas, i classifica els nombres reals.",
            icon: 'NombresReals/favicon2.svg'
        },
        {
            name: "Laboratori d'equacions",
            path: 'https://ja.cat/labequacions',
            category: 'Matemàtiques',
            description: "Explora equacions, inequacions i sistemes amb gràfics, reptes i comprovacions per a 4t d'ESO.",
            icon: 'Equacions/favicon.svg'
        },
        {
            name: "Volums",
            path: 'https://ja.cat/calculvolums',
            category: 'Matemàtiques',
            description: "Aprèn, explora i practica el càlcul de volums amb figures 3D manipulables, pistes i reptes reals.",
            icon: 'Volums/favicon.svg'
        },

        // Física
        {
            name: "Simulador de densitats",
            path: 'https://ja.cat/densitats',
            category: 'Física',
            description: "Simulador visual per projectar a la pissarra: calcula massa, volum, flotació i pes aparent dins d'un líquid amb objectes realistes.",
            icon: 'Densitats/favicon.svg'
        },
        {
            name: "Laboratori de densitat i flotació",
            path: 'https://ja.cat/labdensitat',
            category: 'Física',
            description: "Mesura, prediu i comprova per què uns objectes suren i d'altres s'enfonsen, amb principi d'Arquimedes, taller de barques i quadern científic.",
            icon: 'Densitat/favicon.svg'
        },
        {
            name: "KineGraphIA",
            path: 'https://ja.cat/kinegraphia',
            category: 'Física',
            description: "Analitza amb IA l'enunciat d'un problema de cinemàtica i genera gràfiques, dades i resultats de manera automàtica",
            icon: 'KineGraphIA/favicon.svg'
        },
        {
            name: "KineGraph",
            path: 'https://ja.cat/kinegraph',
            category: 'Física',
            description: "Simulador interactiu per graficar funcions de cinemàtica. També té un repositori de problemes-mostra.",
            icon: 'KineGraph/favicon.svg'
        },

        // Ciències
        {
            name: "Missió eclipsi 2026",
            path: 'Eclipsi2026/',
            category: 'Ciències',
            description: "Guia familiar instal·lable per preparar i viure l’eclipsi total de Sol i les Perseides, amb activitats per a adults i infants.",
            icon: 'Eclipsi2026/assets/images/icon-192.png'
        },


        // Ed. Infantil
        {
            name: "Viatjar a Egipte",
            path: 'ViatjarEgipte/',
            category: 'Ed. Infantil',
            description: "Joc educatiu per a infantil per descobrir com podem arribar a Egipte.",
            icon: 'ViatjarEgipte/img/egipte.png'
        },


        // Llengües catalana i castellana
        {
            name: "Ara és l'hora",
            path: 'https://ja.cat/araeslhora',
            category: 'Llengües catalana i castellana',
            description: "Aprèn a llegir un rellotge analògic i a expressar l'hora correctament en català de manera gamificada",
            icon: 'LesHores/favicon.svg'
        },
        {
            name: "OrtoCast",
            path: 'http://ja.cat/ortocast',
            category: 'Llengües catalana i castellana',
            description: "Aplicació instal·lable per treballar l'ortografia castellana.",
            icon: 'OrtoCast/OrtoCast-BV/favicon.svg'
        },
        {
        name: "OrtoCat",
        path: 'https://ja.cat/ortocat',
        category: 'Llengües catalana i castellana',
        description: "Aplicació instal·lable per treballar l'ortografia catalana.",
        icon: 'OrtoCat/OrtoCat-BV/favicon.svg'
    },

        // Economia i Emprenedoria
        { 
            name: "Joc de Cooperatives", 
            path: 'Joc-Cooperatives/', 
            category: 'Economia i Emprenedoria', 
            description: "Un joc per entendre el funcionament de les cooperatives." 
        },

        // Música
        {
            name: "Ritmes de família",
            path: 'https://ja.cat/ritme',
            category: 'Música',
            description: "Escolta, reconstrueix i crea ritmes: del swing al rock, el funk, el hip-hop i el dembow.",
            icon: 'RitmesFamilia/favicon.svg'
        },

        // Altres
        { 
            name: "Joc 4x15 amb IA", 
            path: '4x15-Joc-IA/', 
            category: 'Altres', 
            description: "Joc de preguntes i respostes amb un component d'IA." 
        },
        { 
            name: "Joc dels Marcs d'integració de la IA a l'aula", 
            path: 'Joc-Marc-IA/', 
            category: 'Altres', 
            description: "Joc amb situacions per esbrinar el grau d'ús que es fa de la IA en diferents activitats escolars" 
        },
        { 
            name: "Scape Room a l'ermita de Ca n'Anglada", 
            path: 'ScapeRoomErmita/', 
            category: 'Altres', 
            description: "Resol els enigmes per trobar la relíquia amagada." 
        }
    ];

    const mainContainer = document.getElementById('apps-container');
    if (!mainContainer) return;

    // Agrupa les aplicacions per categoria
    const appsByCategory = apps.reduce((acc, app) => {
        if (!acc[app.category]) {
            acc[app.category] = [];
        }
        acc[app.category].push(app);
        return acc;
    }, {});

    // Ordena les categories alfabèticament, però posa "Altres" al final
    const sortedCategories = Object.keys(appsByCategory).sort((a, b) => {
        if (a === 'Altres') return 1;
        if (b === 'Altres') return -1;
        return a.localeCompare(b);
    });

    // Genera l'HTML per a cada categoria
    sortedCategories.forEach(category => {
        const section = document.createElement('section');
        section.className = 'category-section mb-5';

        const categoryTitle = document.createElement('h2');
        categoryTitle.className = 'category-title';
        categoryTitle.textContent = category;
        section.appendChild(categoryTitle);

        const grid = document.createElement('div');
        grid.className = 'row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4';

        appsByCategory[category].forEach(app => {
            const col = document.createElement('div');
            col.className = 'col d-flex';
            
            // Intenta trobar un favicon, si no, mostra una inicial
            const faviconSrc = app.icon || `${app.path}favicon.svg`;
            const fallbackIcon = `https://via.placeholder.com/64/3498db/ffffff?text=${app.name.charAt(0)}`;

            col.innerHTML = `
                <a href="${app.path}" class="card-link" target="_blank" rel="noopener noreferrer">
                    <div class="card h-100">
                        <img src="${faviconSrc}" class="card-img-top" alt="Icona de ${app.name}" onerror="this.onerror=null;this.src='${fallbackIcon}';">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${app.name}</h5>
                            <p class="card-text flex-grow-1">${app.description}</p>
                        </div>
                    </div>
                </a>
            `;
            grid.appendChild(col);
        });

        section.appendChild(grid);
        mainContainer.appendChild(section);
    });
});
