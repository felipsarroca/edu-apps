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
