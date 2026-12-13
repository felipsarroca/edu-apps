const practices=[
 [
 ['Canvia la base','Unes vambes de {n} € pugen un 20 % i després baixen un 20 %. Quin és el preu final?','{a} €','{n} €','{b} €','El segon percentatge s’aplica a {b} €. La rebaixa és més gran que l’increment inicial.'],
 ['La fotografia','Una foto de {y} mostra una estació ja en ús. Un xat afirma que es va inaugurar aquell mateix any. Què pots sostenir?','Funcionava aquell any. Em falta la data d’obertura.','La data de la foto confirma l’any d’inauguració.','Cal descartar la foto perquè no és l’acta inaugural.','Una font pot aportar una dada fiable i deixar oberta la pregunta principal.'],
 ['Qui es pot reconèixer?','Has tret el nom d’una acta, però s’hi reconeix l’única família que acaba d’arribar al grup. Què envies al xat?','Una petició nova amb l’objectiu lingüístic i un exemple inventat.','La mateixa acta sense el nom del municipi.','Una traducció del fragment amb les inicials canviades.','La combinació de dades pot identificar algú. Per preparar l’activitat només cal la necessitat didàctica.']
 ],
 [
 ['La conclusió','La IA redacta una conclusió. El docent la contrasta, en canvia la tesi i hi incorpora dues fonts sense tornar al xat. Quin MIAE té?','3 · Esborrany','4 · Cocreació','5 · Supervisió','El docent reconstrueix una aportació generada. No hi ha diàleg de contingut en tots dos sentits.'],
 ['L’índex','Un grup rep un índex del xat. L’encàrrec era lliurar justament un índex i el grup el valida sense modificar-lo. Quin MIAE té?','5 · Supervisió','2 · Planificació','1 · Reformulació','L’índex és el producte final. Si només orientés un informe escrit pel grup, parlaríem de planificació.'],
 ['La tesi','El docent qüestiona una idea del xat. Tots dos introdueixen proves i construeixen plegats l’argument final. Quin MIAE té?','4 · Cocreació','3 · Esborrany','1 · Reformulació','La clau és la contribució de contingut en tots dos sentits, no la quantitat de missatges.']
 ],
 [
 ['L’entrevista','A 2n vols que la classe rebi idees de preguntes, sense cap resposta generada. Quina consigna és adequada?','Nivell 2. Jo projecto idees i vosaltres escriviu les preguntes.','Nivell 2. Obriu el xat i redacteu les preguntes amb la seva ajuda.','Nivell 4. Demaneu al xat l’entrevista completa i assageu-la.','La pista és de nivell 2. A 2n el docent controla el xat.'],
 ['La revisió','Etiqueta 1. L’alumna vol que el xat reescrigui un paràgraf mantenint el significat. Què li diries?','Que només li assenyali les faltes. Ella decideix els canvis.','Que pot reescriure’l perquè el MIAE considera això reformulació.','Que el pot traduir sencer si ho declara al peu.','El permís del centre per al nivell 1 és més restringit que la reformulació del MIAE.'],
 ['El cartell','Una portada de nivell 5 acompanya un text de nivell 0. Què és coherent?','Imatge identificada i text propi sense IA.','Imatge identificada i resum del xat revisat.','Text generat si també s’indica l’eina al final.','El permís s’aplica a la peça indicada. Declarar una acció no l’autoritza.']
 ],
 [],
 [],
 [
 ['La llibreta','En Pol porta l’esborrany propi d’una redacció enganxada al document. Quin pas aporta més informació?','Demanar-li com va triar un exemple i escoltar la justificació.','Exigir la reproducció literal del paràgraf sense mirar.','Demanar-li que obri el seu compte personal davant del grup.','Una justificació vinculada al criteri permet contrastar l’explicació respectant la privadesa.'],
 ['El grup','L’historial mostra que una alumna ha escrit molt poc. Afirma que ha comprovat les fonts. Què li preguntes?','Quina font vas descartar i per quin motiu?','Per què no tens el mateix percentatge que els altres?','Pots copiar ara un fragment perquè hi consti el teu nom?','Comprovar una font és una aportació intel·lectual que pot no aparèixer al registre.'],
 ['Una família demana explicacions','La família demana com ha anat la revisió d’un informe de laboratori. Calia justificar dues dades i l’alumne n’ha pogut explicar una. Has previst revisar l’altra demà. Quin missatge enviaries?','Hem aclarit la primera dada. Demà podrà justificar la segona amb una taula.','El percentatge és massa alt. Esperem una explicació de casa.','En altres grups això no passa. Caldrà repetir tota la tasca.','Comunica la consigna, el fet comprovat i una actuació proporcionada.']
 ],
 [
 ['La pista massa bona','A Matemàtiques projectes una pista per comparar dues tarifes. El xat ja ha calculat els imports i ha triat la més econòmica. Com comproves si cada alumne sap prendre la decisió?','Canvio una dada i demano una predicció individual justificada.','Faig que tothom copiï la solució amb altres paraules.','Pregunto qui ha entès el resultat i compto les mans.','Canviar una condició obliga a tornar a decidir.'],
 ['Canvi de públic','A 4t, un grup explica el canvi climàtic amb un guió après de memòria. Vols saber si pot adaptar el discurs a una classe de 1r. Què proposes?','Que expliquin una idea a alumnat de 1r amb un exemple proper.','Que recitin el mateix text més lentament.','Que indiquin quantes vegades han practicat el guió.','La nova audiència permet observar si la persona adapta el discurs.'],
 ['Un tall de xarxa','A 2n vols que cada alumne defensi oralment el seu projecte davant una objecció imprevista. Ha fallat la connexió i no pots projectar les preguntes del xat. Com mantens el criteri?','Reparteixo preguntes en paper i mantinc la defensa en parelles.','Substitueixo la defensa per un resum del tema.','Demano que obrin un compte personal quan arribin a casa.','Canvia el suport, mantén l’actuació i la mateixa nota màxima.']
 ]
];
const traceCases=[
 ['en Pol','Socials','Relaciona indústria i creixement urbà.','Les fàbriques buscaven mà d’obra.','Moltes famílies van marxar del camp a la ciutat.','Per això es van construir més habitatges.','Em pots mostrar com vas relacionar la feina i els habitatges?',85],
 ['la Júlia','Economia','Compara dues ofertes de transport.','He comptat els trajectes de la setmana.','L’abonament compensa a partir del desè viatge.','Amb vuit viatges triaria bitllets senzills.','Com canviaria la teva tria si fessis dotze viatges?',64],
 ['en Nil','Ciències','Interpreta les observacions de dos testos.','He mesurat les dues plantes.','La planta de la finestra ha crescut més.','També ha rebut més aigua.','Com sabries si la diferència depèn de la llum o del reg?',73],
 ['la Sara','Català','Justifica el punt de vista del narrador.','He buscat qui explica els fets.','Només coneixem els pensaments de la protagonista.','Això limita el que sabem dels altres.','Què sabríem de nou si parlés un altre personatge?',58],
 ['l’Àlex','Tecnologia','Descriu com has reforçat el pont.','He provat dues formes de paper.','Amb tres plecs el pont suporta més pes.','La distància entre els llibres era la mateixa.','Què passaria si separessis els dos llibres?',81]
];

// Casos guiats addicionals, separats dels qüestionaris.
practices[0].push(
 ['Els préstecs de la biblioteca','Un xat afirma que la biblioteca ha doblat els préstecs. Han passat de 80 a 120. Què diries?','Han augmentat un 50 %.','Han augmentat un 40 %.','S’han doblat perquè hi ha 40 préstecs més.','L’augment és de 40 sobre una base de 80. Per doblar-se caldria arribar a 160.'],
 ['La citació','La IA aporta títol, pàgina i cometes. El llibre existeix. Ja pots imprimir la cita?','Cal verificar la pàgina i el context en aquella edició.','El títol real confirma tot el fragment.','Amb un segon xat que ho confirmi n’hi ha prou.','L’existència del llibre no acredita les paraules atribuïdes.'],
 ['El resum massa útil','Avalues si l’alumne dedueix la causa d’una migració. El resum adaptat ja la revela. Què canvies?','Mantinc els indicis i retiro la conclusió.','Demano que subratlli la causa que ja apareix escrita.','Conservo la conclusió i escurço el text.','La inferència ha de continuar en mans de l’alumne.']);
practices[1].push(...[
 ['La làmina','La imatge és generada. L’alumna redacta sola la interpretació, sense IA. Classifica només la interpretació.',0,5,1,'La imatge és un component diferent.'],
 ['La circular','El docent dicta íntegrament el contingut i la IA només n’ajusta la formalitat.',1,2,5,'Es modifica el registre, mantenint tots els significats.'],
 ['La recerca','L’eina suggereix possibles preguntes. L’alumne busca fonts i redacta la recerca pel seu compte.',2,1,3,'El xat orienta el pla sense aportar un text desenvolupat.'],
 ['La primera versió','El xat redacta un conte. L’alumna canvia el conflicte i refà tota la trama sola.',3,4,5,'La reconstrucció decisiva es fa després del primer text.'],
 ['El debat','La docent aporta un dilema. La IA el qüestiona i totes dues construeixen arguments nous durant la conversa.',4,2,3,'El contingut es desenvolupa amb aportacions successives de les dues parts.'],
 ['Els tres retocs','El xat crea tota la infografia a partir d’un tema. El docent demana tres canvis de color i la valida.',5,4,3,'Els canvis de color no reconstrueixen el contingut.']
].map(([h,t,...r])=>[h,t,...r.slice(0,3).map(n=>n+' · '+levels[n][0]),r[3]]));
practices[2].push(
 ['Una pista a 1r','Vols mostrar una pista generada a 1r. Qui obre el xat?','El docent el projecta i condueix la consulta.','Cada alumne amb el seu compte.','El portaveu de cada grup.','A 1r i 2n el docent gestiona la interacció.'],
 ['El cartell bilingüe','Permet detectar faltes. Una traducció sencera és MIAE 1. Està permesa?','No, el permís només cobreix la detecció.','Sí, coincideix el número.','Sí, si s’hi afegeix un crèdit.','Declarar l’ús no n’amplia el permís.'],
 ['La portada','Permets generar una portada. També poden generar el resum?','Només si la consigna del resum ho autoritza.','Sí, el 5 ho inclou tot.','Sí, si el resum és breu.','Cada fase necessita un límit explícit.']);
practices[5].push(
 ['Un canvi de to','El darrer paràgraf és molt formal. Com obres la conversa?','Com vas preparar aquest paràgraf?','Quin xat has utilitzat?','Per què no ho has fet tu?','Pregunta pel procés sense donar per decidit l’origen.'],
 ['La resposta oral','Vols comprovar un càlcul però l’alumna s’encalla en català. Què proposes?','Que mostri les operacions amb una dada diferent.','Que repeteixi la definició exacta.','Que la companya expliqui els passos.','Canvia la via de resposta mantenint el criteri individual.'],
 ['La contradicció','El full autoritzava un esborrany i oralment havies prohibit la IA. Com actues?','Aclareixo el permís i ofereixo refer la fase.','Aplico només la prohibició oral.','Anul·lo el treball de tot el grup.','Una consigna inconsistent requereix una oportunitat clara.']);
practices[6].push(
 ['La factura','Vols comprovar si entén el cost fix. Quina variant tries?','Canvio la quota mensual i demano justificar la tria.','Demano copiar la definició de cost fix.','Canvio els colors de la taula.','La quota nova obliga a revisar la decisió.'],
 ['Veus diferents','Vols valorar si entén el narrador. Quina prova faries?','Explicar com canviaria el relat des d’un altre personatge.','Comptar els personatges secundaris.','Llegir de memòria el paràgraf final.','El nou punt de vista fa visible la transferència.'],
 ['L’assaig','El xat ja ha donat la resposta que volies practicar. Com segueixes?','Plantejo una objecció nova i deixo que respongui l’alumne.','Demano que repeteixi literalment la resposta.','Avaluo la qualitat del text del xat.','La nova objecció permet observar una decisió pròpia.']);
traceCases.push(
 ['la Jana','Matemàtiques','Tria la millor tarifa.','He fixat deu viatges.','Amb la quota mensual cada viatge surt a dos euros.','La tarifa individual és més barata.','Com canvia la tria amb trenta viatges?',42],
 ['en Pau','Música','Analitza una variació rítmica.','He escoltat les dues versions.','La segona desplaça l’accent.','Per això canvia la sensació de moviment.','Pots picar amb les mans cada patró?',69],
 ['la Rita','Plàstica','Compara dues composicions.','He canviat el fons.','La figura clara destaca sobre el blau fosc.','Ara és el primer que veig.','Com canviaria la mirada amb els colors invertits?',51]);

// Taller opcional. Els textos s’utilitzen per comparar el propi criteri amb un model.
const workshop=[
 ['Què demanaries al xat?',5,'Prepares una classe de 3r sobre la industrialització. En Pol necessita frases més curtes. Vols que dedueixi per què van créixer els barris industrials.',
 'Tens un informe de suport i aquestes dades fictícies del barri. El 1900 hi havia 2.000 habitants. El 1910 n’hi havia 2.400 i s’havien obert dues fàbriques.',
 'Escriu què demanaries al xat sense adjuntar l’informe. Digues què comprovaràs abans de projectar-ne la resposta.',
 'Un xat generatiu és una eina a la qual pots escriure una petició. Produeix una resposta nova que pot contenir errors. Comença amb «Prepara un text per a…». Indica les dades, la dificultat del text i què ha de descobrir el grup.',
 '«Prepara un text breu per a 3r amb aquestes dades fictícies. Usa una idea per frase i explica què és una fàbrica. No diguis per què creix la població.» Hi inclouria les quatre dades del barri i revisaria que es mantinguin els anys i les quantitats.',
 'No hi ha informació identificable. La petició deixa la inferència a l’alumnat. La revisió comprova les dades originals.',
 'La IA escriu que les fàbriques van provocar tot l’augment. Les xifres ho demostren?',
 'Només mostren que els dos canvis coincideixen en el període. Per atribuir-hi una causa caldrien altres proves, com dades d’ocupació i migració.'],
 ['Qui ha construït cada peça?',10,'Tu has donat totes les dades sobre el barri i el xat només n’ha simplificat la redacció. En Pol rep aquest text i una fotografia generada per IA que has validat. Escriu tot sol una explicació del creixement del barri.',
 'La tasca que valores és l’explicació d’en Pol. El text i la fotografia són material de partida.',
 'Escriu tres línies. A cada línia identifica la peça, qui l’ha feta i quin nivell del MIAE li assignes. Justifica el nivell amb una acció.',
 'Pregunta’t en quina peça només canvia la forma, en quina la IA desenvolupa el producte i en quina l’alumne treballa sense IA.',
 'Text docent · 1. La IA reformula informació completa. Imatge docent · 5. La IA genera la peça que el docent valida. Explicació d’en Pol · 0. Ell construeix l’argument sense utilitzar IA.',
 'Hi ha tres classificacions. Cadascuna identifica el component i el procés. La imatge generada no determina el nivell de l’anàlisi.',
 'I si en Pol demana al xat una primera explicació i després canvia pel seu compte la tesi i les proves?',
 'La seva explicació passaria a nivell 3 perquè reconstrueix un contingut generat. Per decidir si l’ús és permès encara caldria consultar la consigna.'],
 ['Una consigna que en Pol pugui seguir',10,'A 3r vols que l’alumnat prepari una defensa sobre els canvis del barri. El xat només ha de servir per assajar repreguntes. La conclusió escrita ha de ser pròpia.',
 'El grup disposa d’una eina validada. Hi ha alumnes sense autorització familiar. Tothom ha de defensar una relació entre una dada i una conclusió.',
 'Redacta el text per a Classroom. Separa les dues fases, ofereix una via sense xat i indica què vols que expliqui cada alumne.',
 'Comença amb «Per escriure…» i «Per assajar…». Afegeix què ha de fer qui treballa sense xat i qui ha d’indicar l’ajuda rebuda.',
 '«Conclusió · 0. Escriu-la amb les fonts del dossier, sense IA. Assaig · 4. Amb autorització, pots demanar a l’eina del centre que et faci preguntes sense suggerir respostes. També pots practicar amb les targetes. Defensa una relació amb una dada. Si has usat IA, indica l’eina i la funció.»',
 'El permís és diferent per fase. Hi ha una alternativa de la mateixa dificultat. S’indica què es valorarà i quan cal declarar l’ús.',
 'En Pol diu que el xat li ha reescrit la conclusió i que ho ha declarat. N’hi ha prou?',
 'No. La transparència no amplia el permís. Aclareix el límit i demana que reconstrueixi la conclusió amb les fonts.'],
 ['Què comprovaràs en un minut?',10,'En Pol i la seva parella lliuren un mural sobre el barri. L’encàrrec inicial era resumir la industrialització. Necessites observar si cadascú distingeix coincidència temporal i causalitat.',
 'El mural mostra un augment de població i dues fàbriques noves durant el mateix decenni. No hi ha dades sobre els nous habitants.',
 'Dissenya una comprovació individual d’un minut. Escriu la pregunta i dos indicadors que puguis observar.',
 'Conserva el mural. Afegeix informació que obligui a reconsiderar la conclusió. Escriu què escoltaràs en lloc de limitar-te a anotar «ho entén».',
 '«Un barri veí també va créixer sense obrir fàbriques. Què canviaries de la conclusió del mural i quina font demanaries?» Observo si diferencia coincidència de causa i si proposa una prova relacionada amb la feina o les migracions.',
 'Tots dos responen individualment. La dada nova obliga a revisar l’argument. Els indicadors descriuen accions observables.',
 'La resposta és oral, però en Pol llegeix un guió que ja tenia preparat. Què falta?',
 'Falta comprovar si sap aplicar el raonament a la dada nova. Demana una predicció diferent o deixa que dibuixi la relació i la justifiqui.'],
 ['Què hi ha dins del 85 %?',13,'Al document d’en Pol, Traces marca un 85 % enganxat. La consigna permetia escriure abans en una llibreta o en un altre document. No s’hi podia generar la conclusió amb IA.',
 'Simulació de 100 paraules. Resum · 2 minuts actius. Text · 35 paraules corresponen al protocol docent i 50 a la conclusió. Sessions · després de la inserció es revisen dues frases.',
 'Separa un fet, dues explicacions possibles i una pregunta privada que et permeti avançar. Indica també què faries si les dades fossin incompletes.',
 'Resta el text facilitat de les paraules enganxades. Recorda que el temps registrat només correspon al treball detectat en aquest fitxer. Si vols practicar els controls, torna al simulador.',
 '«Hi ha 50 paraules enganxades a la conclusió. Poden provenir d’un escrit propi o d’una font externa. En Pol, em pots mostrar com vas preparar aquest fragment i per què vas triar aquesta dada?» Si el registre és incomplet, en comprovo la fiabilitat i busco una altra evidència.',
 'S’exclou l’enunciat del docent. Les hipòtesis es mantenen obertes. La pregunta permet explicar una decisió sense haver de mostrar cap conversa privada.',
 'Tens Traces disponible? Prova-ho en un document de pràctica propi. Escriu dues frases, enganxa un enunciat fictici, modifica una paraula i contrasta Resum, Text i Sessions. Què esperes trobar?',
 'Busca el bloc enganxat i la revisió posterior. Si no apareixen, comprova accés i fiabilitat. Sense extensió, identifica aquests mateixos elements al simulador del mòdul. No cal un percentatge concret.'],
 ['Què li diries en privat?',11,'En Pol diu que la conclusió prové d’un document propi. El primer dia no pot explicar per què associa la fàbrica amb la migració. El criteri és el raonament causal, no la fluïdesa oral.',
 'En Pol es posa nerviós davant del grup. El docent encara no ha pogut contrastar l’origen del fragment.',
 'Escriu les primeres paraules de la conversa, una comprovació equivalent i un missatge breu a la família.',
 'Diferencia el que has vist del que sospites. Conserva la mateixa exigència si canvies el format de la resposta.',
 '«En Pol, voldria entendre com vas arribar a aquesta conclusió.» Li ofereixo ordenar i justificar tres targetes amb causes i conseqüències. A la família li explico que cal relacionar dues dades, que ens falta verificar aquesta relació i que demà la revisarem amb un esquema.',
 'No s’atribueix l’origen al xat. Es manté el criteri amb un suport accessible. La família coneix l’objectiu, l’observació i l’acord.',
 'L’endemà mostra un esborrany propi anterior i justifica una variant. Canvia la decisió?',
 'Sí. L’esborrany explica la inserció i la variant aporta evidència de comprensió. Si es compleix la consigna, aplica els criteris ordinaris.'],
 ['Prepara la classe de demà',18,'Torna al dubte inicial sobre en Pol. Ara tens l’esborrany previ i una justificació coherent amb dades noves. Trasllada el criteri a una activitat de la teva matèria.',
 'Tria una tasca que realment puguis proposar aquesta setmana. Si prefereixes un exemple, imagina que el grup ha de decidir si compensa un abonament de 24 € amb entrades a 3 €.',
 'Redacta l’encàrrec, l’ajuda permesa, l’alternativa i una variació individual. Explica amb quina evidència donaries l’aprenentatge per demostrat.',
 'Usa els verbs «compara», «justifica» o «prediu». Canvia una sola condició del problema. A La meva carpeta podràs adaptar una plantilla i descarregar-la.',
 '«Compara les opcions per a sis visites. Nivell 2 del centre, només una pista inicial amb l’eina autoritzada o una targeta equivalent. Fes els càlculs tu. Què triaries per a deu visites?» Busco que compari 18 € i 30 € amb 24 € i que justifiqui el canvi.',
 'L’encàrrec concreta l’acció pròpia. La via sense xat manté el repte. La variant obliga a revisar la primera resposta amb una dada nova.',
 'En Pol justifica l’esborrany i resol una variant. Què pots concloure ara que no podies afirmar quan només tenies el percentatge?',
 'Ara pots justificar que entén el raonament i explicar d’on prové el fragment. La decisió té en compte el procés contrastat i la comprensió demostrada.']
];
const firstMoves=['Comprovar què s’ha incorporat de cop i què permetia la consigna.','Demanar a en Pol que defensi directament tot el treball.','Considerar el percentatge una prova suficient d’ús d’IA.'];
function entryCase(){
 modal('Taller 1 · Què faries amb en Pol?',`<div class="stack"><p>Imagina que et queden cinc minuts per corregir. En Pol ha lliurat un informe sobre la industrialització. Una eina que mostra l’historial del document indica que el 85 % del text s’ha enganxat. Encara no has mirat quins fragments són.</p><h3>Què faries primer?</h3>${firstMoves.map((t,i)=>btn(t,'baseline-'+i,'option')).join('')}<small>Decisió inicial sense nota. La podràs comparar amb la teva decisió final al taller del mòdul 7.</small></div>`)
}
function baseline(i){
 if(saved.firstMove==null)saved.firstMove=i;
 save();
 modal('La teva primera decisió',`<p>${firstMoves[saved.firstMove]}</p><p>Al llarg dels set mòduls rebràs informació nova sobre el mateix cas. Revisa si la teva primera decisió es manté quan coneguis la resta de dades.</p>${btn('Continua amb el taller 1 →','beginWorkshop')}`)
}
function workshopView(){
 const [name,time,scene,material,task,hint,model,check,extension,solution]=workshop[m];
 const short=m===6?[5,9,4]:[Math.ceil(time*.3),Math.floor(time*.5),time-Math.ceil(time*.3)-Math.floor(time*.5)];
 modal(name,`<div class="atlas studio">
 <div>${caption('Taller '+(m+1)+' de 7 · Cas fictici · '+time+' min orientatius')}<p>${scene}</p><p class="tip">${material}</p></div>
 ${m===6&&saved.firstMove!=null?'<p><b>Al principi vas triar</b> · '+firstMoves[saved.firstMove]+'</p>':''}
 <section><h3>1. Pren una decisió · ${short[0]} min</h3><p>${task}</p>
 <details><summary>Necessito una pista</summary><p>${hint}</p></details>
 <label for="reflection">Notes opcionals · No hi escriguis dades personals.</label>
 <textarea id="reflection" rows="3" maxlength="2400" placeholder="Pots respondre aquí o en paper."></textarea>
 <small id="reflectionStatus">${globalThis.pilot?'Les notes duren fins que recarreguis o surtis.':'Les notes es desen en aquest navegador.'} Aquesta activitat no puntua.</small></section>
 <details><summary>2. Contrasta la resposta amb un model · ${short[1]} min</summary>
 <p>${model}</p><p><b>Comprova la teva proposta</b> · ${check}</p><p>Revisa una decisió de les teves notes. Si mantens la proposta, explica per què.</p></details>
 <details><summary>3. Canvia una condició · ${short[2]} min</summary><p>${extension}</p><details><summary>Compara el teu raonament</summary><p>${solution}</p></details></details>
 <div class="row">${m===6?go('Prepara la teva fitxa','carpeta','soft'):''}${btn('Torna a la pràctica','closeWorkshop','soft')}${go('Ves al qüestionari →',path(m,'start'))}</div></div>`);
 const field=$('#reflection');
 field.value=saved.notes?.[m]||'';
 field.oninput=()=>{saved.notes??={};saved.notes[m]=field.value;save();if(!local)$('#reflectionStatus').textContent='No s’ha pogut desar. Conserva una còpia del text.'}
}
