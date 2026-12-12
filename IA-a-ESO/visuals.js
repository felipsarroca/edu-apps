// Fitxes didàctiques pròpies a partir del MIAE 2.1, CC BY-SA 4.0.
const miaeBase='https://jjdeharo.github.io/miae/';
const refs=[
 ['UNESCO · Guia sobre IA generativa','https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research'],
 ['De Haro · MIAE 2.1',miaeBase+'v2.1/ca/'],
 ['De Haro · Declaració d’ús',miaeBase+'ca/ficha/'],
 ['De Haro · Metaceval','https://metaceval.github.io/'],
 ['Traces · Guia de l’extensió','https://felipsarroca.github.io/util-apps/Traces/'],
 ['De Haro · Explicar el procés',miaeBase+'ca/ficha/'],
 ['De Haro · Guia ràpida',miaeBase+'ca/guia/']
];
const linkOut=(label,url)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const cite=`<p class="citation">De Haro, J. J. (2026). <i>Marco para la integración de la IA generativa en las tareas educativas (MIAE)</i>, v. 2.1. ${linkOut('Zenodo','https://doi.org/10.5281/zenodo.22647408')} · ${linkOut('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/deed.ca')}. Exemples i esquemes adaptats al centre.</p>`;
const maps=[
 ['Afirmació|Prova externa|Decisió','Font|Què acredita?|Què falta?','Necessitat|Cas inventat|Revisió','Objectiu|Límits|Format','Fidelitat|Biaixos|Exigència'],
 ['Persona|Component|Procés','Idees pròpies|Canvi de forma?|0 o 1','Pla o text?|Qui desenvolupa?|2 o 3','Diàleg|Aportacions|4 o 5','Ús real|Permís escrit|Contrast'],
 ['Criteri|Ajuda possible|Límit','Sense IA|Correcció|Pista','Esborrany|Assaig|Peça final','Curs|Autorització|Alternativa','Permís|Acció pròpia|Evidència'],
 ['Objectiu|Punt cec|Comprovació','Mètode|Evidència|Instrument','Recurs|Resistència|Condicions','Mateix criteri|Dada nova|Justificació','Producte|Procés|Transferència'],
 ['Accés|Fiabilitat|Lectura','Temps actiu|Pauses|Context','Inserció|Fragment|Procedència?','Comptes|Intervencions|Altres tasques','Grup|Document|Pregunta'],
 ['Fet|Hipòtesi|Contrast','Escolta|Reconstrucció|Acord','Barrera|Suport|Mateix criteri','Permís|Comprensió|Resposta','Encàrrec|Fet contrastat|Pas següent'],
 ['Objectiu|Variable|Decisió','Mostra|Atura|Pregunta','Pista|Intent propi|Revisió','Funció|Via en paper|Mateix repte','Component|Evidència|Decisió']
];
const atlas=[
 ['La persona crea','Fonts i apunts|Elaboració pròpia|Producte propi','Prepares una pauta d’observació amb els criteris del departament, sense cap eina generativa.','Interpretes amb el llibre i els apunts una imatge que ha generat el professor. La teva interpretació és 0.','Si el xat t’ha suggerit el fil que realment segueixes, revisa el nivell 2.','Quina font vas consultar i com et va ajudar a decidir?'],
 ['La IA reformula','Idees completes|Canvi d’expressió|Mateix contingut','Escrius totes les observacions sobre un exemple fictici. L’eina només en simplifica la sintaxi.','Escrius la crítica i en demanes una traducció fidel. Repasses si se n’ha mantingut el sentit.','Si la IA introdueix una causa nova que incorpores, ja no és només reformulació. Comprova també el permís de traduir.','Què deia la versió inicial i quina idea nova hi ha ara?'],
 ['La IA planifica','IA proposa rutes|Persona tria|Persona desenvolupa','Demanes tres enfocaments per ensenyar proporcionalitat. Tu construeixes les dades, els exercicis i les solucions.','El xat suggereix apartats per investigar la indústria de Terrassa. Tu consultes les fonts i construeixes cada explicació.','Si parteixes d’un text ja argumentat, comprova qui el reconstrueix. Pot ser nivell 3.','Què tenies quan vas tancar el xat, un pla o contingut ja elaborat?'],
 ['La persona reconstrueix','IA fa una versió|Persona replanteja|Obra reconstruïda','Reps una proposta de debat. Canvies la pregunta, hi incorpores fonts contràries i refàs el sistema de proves pel teu compte.','La IA redacta un conte. Tu canvies la perspectiva, refàs el conflicte i escrius un desenllaç amb un sentit diferent.','Retocar el color, la llargada o alguns adjectius pot deixar el producte en el nivell 5. Cal una reconstrucció de contingut.','Quina decisió de fons fa diferent la versió final?'],
 ['La persona i la IA cocreen','Persona proposa|IA contraposa|Totes dues elaboren','Proposes un criteri de rúbrica. La IA aporta un cas límit, tu n’assenyales una excepció i junts desenvolupeu un descriptor nou.','Proposes una tesi. El xat hi oposa un argument. Aportes una dada que el matisa i entre tots dos construïu una síntesi que abans no hi era.','Molts missatges sobre tipografia o to no demostren cocreació. Cal que les dues parts intervinguin en el contingut.','Quina objecció teva va canviar l’argument i què hi va aportar l’eina?'],
 ['La persona supervisa','Persona fixa requisits|IA desenvolupa|Persona valida','Indiques curs, tema i durada. El xat crea tota la fitxa. En comproves els resultats i l’acceptes amb petits retocs.','Descrius una escena. L’eina crea la portada completa i tu la revises i l’etiquetes. El comentari que en facis té nivell propi.','Una petició detallada no demostra cocreació. Si ja havies donat tot el contingut i només canvia la forma, revisa el nivell 1.','Què ha construït l’eina que no estava ja desenvolupat a les instruccions?']
];
const flow=sequence=>'<div class="flow">'+sequence.split('|').map(t=>'<span>'+t+'</span>').join('')+'</div>';
function mapFor(i,j){
 const nums=[[0,1,2,3,4,5],[0,1],[2,3],[4,5],[1,4]][j];
 return `<div class="mapline">${flow(maps[i][j])}<div class="tools">${i===1?nums.map(n=>btn('MIAE '+n,'atlas-'+n,'soft')).join(''):linkOut(...refs[i])}</div></div>`
}
function atlasView(i){
 const [title,stages,teacher,student,limit,check]=atlas[i];
 modal('Els sis nivells del MIAE',`<div class="atlas"><div class="tabs row">${atlas.map((a,j)=>btn(j+' · '+levels[j][0],'atlas-'+j,i===j?'gold':'soft')).join('')}</div>
 <h3>${i} · ${title}</h3>${flow(stages)}<div class="grid examples"><div><b>Com a docent</b><p>${teacher}</p></div><div><b>Com a alumne</b><p>${student}</p></div></div>
 <div class="tip"><b>On és el límit?</b> ${limit}</div><p><b>Pregunta per a l’aula</b> · ${check}</p>
 <div class="row">${btn('Practica els sis nivells','drill')}${btn('Veure la infografia','poster','soft')}${linkOut('Llegeix el nivell '+i,miaeBase+'v2.1/ca/#nivel-'+i)}${linkOut('Declara com has fet servir la IA',miaeBase+'ca/ficha/')}</div>${cite}</div>`);
 dialog.scrollTop=0
}
function poster(){
 modal('El repartiment de la feina',`<div class="atlas"><div class="poster">${art('miae-ca','Els sis nivells del MIAE 2.1 de Juan José de Haro. A les fitxes següents trobaràs la descripció de cada nivell.')}</div>
 <div class="row">${btn('Practica els sis nivells','drill')}${btn('Amplia la imatge','zoom','soft')}${btn('Explora els nivells','atlas-0')}${linkOut('Guia ràpida',miaeBase+'ca/guia/')}${linkOut('Document complet en PDF',miaeBase+'output/pdf/miae-v2.1-ca.pdf')}</div>
 <p>Infografia original en català de Juan José de Haro, sense modificacions. ${linkOut('Font original',miaeBase+'assets/v2.1/resumen-ca.png')}</p>${cite}</div>`);
 dialog.scrollTop=0
}
function disclosure(){
 modal('Com s’ha creat aquesta app?',`<p><b>4 · Disseny didàctic compartit.</b> El docent ha establert els objectius i els criteris, ha valorat els prototips i ha proposat canvis en la manera d’ensenyar i avaluar. La IA ha aportat solucions i exemples que s’han desenvolupat durant el diàleg.</p>
 <p><b>5 · Elaboració tècnica i materials generats.</b> La IA ha escrit el codi i ha generat els textos de pràctica i les il·lustracions a partir d’aquests encàrrecs. El docent supervisa la proposta. La validació final del curs continua pendent.</p>
 <p>La infografia original de Juan José de Haro i les altres fonts conserven l’autoria pròpia. Aquesta declaració descriu el procés de creació de l’app.</p>${cite}${btn('Explora els sis nivells','poster')}`)
}

// Prova formativa independent de l’acreditació.
const contrasts=[
 ['La docent redacta una prova a partir del llibre, sense IA. L’alumnat podrà fer servir el xat després. Classifica només la creació de la prova.','El grup interpreta amb paper i llapis un mapa generat per un altre equip. Classifica la interpretació.','L’alumna grava la seva lectura amb una enregistradora convencional. Prepara el guió sense IA.'],
 ['La docent redacta tots els passos d’un experiment. La IA els passa a una llista sense canviar-ne el contingut.','L’alumne fa l’entrevista i decideix tots els arguments. El xat només corregeix la sintaxi del text final.','Un equip escriu les conclusions. La IA en fa una versió més curta i fidel, sense afegir idees.'],
 ['La docent escull un dels tres fils temàtics proposats pel xat i redacta sola tota la seqüència.','L’alumna demana un ordre possible per exposar les dades. Després desenvolupa cada explicació pel seu compte.','La IA suggereix possibles preguntes de recerca. El grup tria una pregunta i construeix l’estudi sense cap altra ajuda.'],
 ['El docent rep un cas resolt per IA. En canvia les dades, descarta el mètode i reconstrueix pel seu compte la solució amb un model diferent.','La IA genera una narració. L’alumne la transforma tot sol en una obra de teatre amb conflicte i personatges nous.','La IA lliura una primera interpretació d’un gràfic. L’alumna en detecta un error causal i refà tota l’explicació amb proves noves fora del xat.'],
 ['La docent aporta un dilema, el xat hi afegeix una conseqüència i ella en qüestiona el supòsit. Del debat sorgeix un cas nou que construeixen plegats.','La IA proposa una hipòtesi. L’alumne la refuta amb les seves mesures i durant el diàleg desenvolupen junts una explicació nova.','Una alumna aporta una lectura del poema. El xat hi oposa una altra lectura i tots dos elaboren una síntesi amb versos seleccionats per ella.'],
 ['La docent descriu els requisits d’un vídeo. L’eina crea guió, veu i imatges. La docent el revisa i l’utilitza tal com està.','L’alumne encarrega un logotip a partir de cinc condicions i només en canvia la mida després de validar-lo.','L’equip dona el tema a la IA. Rep una infografia completa, revisa les dades i només demana canvis de color.']
];
let drill;
function beginDrill(){
 const sequence=shuffle([0,1,2,3,4,5]);
 drill={sequence,round:0,correct:0};nextDrill()
}
function nextDrill(){
 const n=drill.sequence[drill.round++];
 if(n==null){
  modal('Has contrastat els sis nivells','<p>Has encertat '+drill.correct+' de 6 casos. Aquesta pràctica no modifica la nota del mòdul.</p><div class="row review">'+btn('Sis casos nous','drill')+btn('Revisa els nivells','poster','soft')+'</div>');return
 }
 const id=draw('contrast-'+n);save();
 drill.n=n;drill.answered=false;
 modal('Quin nivell MIAE és?','<div class="stack"><b>Cas '+drill.round+' de 6 · Pràctica sense nota</b><p>'+contrasts[n][id]+'</p><div class="row">'+levels.map(([t],i)=>btn(i+' · '+t,'judge-'+i,'soft')).join('')+'</div><div role="status" id="verdict"></div></div>')
}
function judge(i){
 if(drill.answered)return;
 drill.answered=true;
 const n=drill.n;
 if(i===n)drill.correct++;
 dialog.querySelectorAll('[data-action^="judge-"]').forEach((el,j)=>{el.disabled=true;if(j===n)el.className='right';else if(j===i)el.className='wrong'});
 $('#verdict').innerHTML='<b>'+(i===n?'✓ Correcte':'Revisa el nivell '+n)+' · '+atlas[n][0]+'</b>'+flow(atlas[n][1])+'<p>'+atlas[n][4]+'</p><div class="review">'+btn(drill.round===6?'Veure el resultat':'Un altre cas →','moreDrill')+'</div>';
 $('#verdict button').focus()
}

// Exemples visuals dels mòduls. Les dades d’aquestes demostracions són fictícies.
const diagramTitles=['Un descompte enganyós','Els sis nivells','Una consigna per fases','Què revela cada prova?','Dins del text enganxat','Abans de decidir','Quan canvia la tria?'];
function diagram(i){
 if(i===1)return poster();
 const stepper=(label,choices)=>'<label>'+label+' <select id="demo">'+choices.map((t,j)=>'<option value="'+j+'">'+t+'</option>').join('')+'</select></label>';
 const bar=(label,value,total,text)=>'<div class="barrow"><span>'+label+'</span><span class="meter"><i style="width:'+100*value/total+'%"></i></span><b>'+text+'</b></div>';
 const trio=(a,b,c)=>'<div class="diagramcols">'+[a,b,c].map(([t,d],j)=>'<article><small>0'+(j+1)+'</small><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div>';
 const tip=t=>'<div class="tip">'+t+'</div>';
 const [lead,options,draw]=[
 ['Parteix de 100 €. Aplica una pujada i una baixada del mateix percentatge. Abans de canviar-lo, prediu el preu final.',stepper('Variació',['20 %','10 %','30 %','50 %']),j=>{
 const n=[20,10,30,50][j],final=(100+n)*(1-n/100);
 return bar('Inici',100,150,'100 €')+bar('Pujada',100+n,150,100+n+' €')+bar('Baixada',final,150,Math.round(final)+' €')+tip('La pujada és de '+n+' €. La baixada és de '+Math.round((100+n)*n/100)+' €, perquè es calcula sobre '+(100+n)+' €. Comprova les bases abans d’acceptar el resultat del xat.')}],
 null,
 ['Publica el permís al costat de cada fase. Mantén la justificació en mans de l’alumne.',stepper('Projecte',['Crònica de barri','Pont de paper','Debat de consum']),j=>{
 const [idea,own,trial]=[['angles per explicar un canvi del barri','contrasta dues fonts i redacta la crònica','una objecció sobre la font triada'],['formes de plegar un full','prova el pont i registra la càrrega','una pregunta sobre el plec que has canviat'],['perspectives sobre el consum local','compara els preus i argumenta la decisió','una pregunta sobre un cost imprevist']][j];
 return trio(['2 · Idees','Pots demanar '+idea+'.'],['0 · Elaboració','Sense IA, '+own+'.'],['4 · Assaig','Demana '+trial+'. Respon tu.'])+tip('Sense xat, tria una targeta d’idees i assaja amb una parella. Al final explica quina ajuda has utilitzat i què has decidit tu.')}],
 ['Passa d’un producte que pots rebre fet a una decisió que cada alumne ha de poder justificar.',stepper('Matèria',activities.map(a=>a[0])),j=>{
 const [,a,r,method,old,task,q,ev]=activities[j];
 return trio([a,old],[method,task],['Variant individual',q])+tip('<b>Observa</b> · '+ev+'<br>Resistència del recurs original segons Metaceval · '+r.toLowerCase()+'. El redisseny és una proposta pròpia.')+source}],
 ['En un document fictici de 100 paraules, 85 s’han enganxat. Canvia el context i compara què pots afirmar.',stepper('Informació nova',['Només el registre','Plantilla identificada','També hi ha un esborrany propi']),j=>
 '<div class="stackbar"><b style="width:15%">15</b>'+(j?'<b style="width:35%">35</b>':'')+(j===2?'<b style="width:40%">40</b>':'')+'<b style="flex:1">'+[85,50,10][j]+'</b></div><p>15 escrites gradualment · '+(j?'35 de la plantilla · ':'')+(j===2?'40 del quadern digital mostrat · ':'')+[85,50,10][j]+' enganxades d’origen pendent d’aclarir.</p>'+tip('El registre continua indicant un 85 % enganxat. '+['Demana veure el fragment.','Separa la consigna del treball que avalues.','Contrasta el fragment restant i comprova la comprensió.'][j]+' Aquest percentatge no mesura l’ús d’IA.')],
 ['Parteix del mateix indici. Canvia el que descobreixes durant la conversa i observa com varia la decisió.',stepper('Durant la conversa',['Mostra les notes','Es bloqueja','Confirma un ús prohibit']),j=>
 trio(['Fet','El paràgraf final s’ha afegit de cop.'],['Pregunta privada','Com vas arribar a aquesta conclusió?'],['Resposta',['«Tinc els apunts i puc explicar el canvi.»','«Ara mateix no sé com dir-ho.»','«Vaig generar aquest paràgraf tot i que no es podia.»'][j]])+tip(['Si el procediment i el permís queden aclarits, aplica els criteris de la tasca.','Dona temps i ofereix una via equivalent. Un bloqueig sol no confirma cap incompliment.','Acorda com refer la part afectada i comprova per separat si domina el procediment.'][j])],
 ['Una entrada costa 3 € i l’abonament il·limitat, 24 €. Fes predir quina opció convé abans de modificar les visites.',stepper('Visites al mes',['6','8','10','12']),j=>{
 const n=6+2*j;
 return bar('Entrades',3*n,36,3*n+' €')+bar('Abonament',24,36,'24 €')+tip((n===8?'Les dues opcions costen el mateix.':n<8?'Les entrades soltes estalvien '+(24-3*n)+' €.':'L’abonament estalvia '+(3*n-24)+' €.')+' Pregunta «A partir de quina visita surt més barat l’abonament? Com ho demostraries?»')}]
 ][i];
 modal(diagramTitles[i],'<div class="atlas"><p>'+lead+'</p>'+options+'<div class="stack" id="drawing" aria-live="polite"></div>'+linkOut(...refs[i])+'</div>');
 const change=()=>{$('#drawing').innerHTML=draw(+$('#demo').value)};
 $('#demo').onchange=change;change()
}
