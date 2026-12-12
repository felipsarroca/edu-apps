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
 ['Una família demana explicacions','L’activitat demanava justificar dues dades. Només se n’ha pogut aclarir una. Quin missatge enviaries?','Hem aclarit la primera dada. Demà podrà justificar la segona amb una taula.','El percentatge és massa alt. Esperem una explicació de casa.','En altres grups això no passa. Caldrà repetir tota la tasca.','Comunica la consigna, el fet comprovat i una actuació proporcionada.']
 ],
 [
 ['La pista massa bona','El xat projectat ja ha revelat la solució. Com comproves si el grup ha après el procés?','Canvio una dada i demano una predicció individual justificada.','Faig que tothom copiï la solució amb altres paraules.','Pregunto qui ha entès el resultat i compto les mans.','Canviar una condició obliga a tornar a decidir.'],
 ['Canvi de públic','Una exposició preparada està memoritzada. Avalues si es pot adaptar al públic. Què proposes?','Que expliquin una idea a un grup més petit amb un exemple nou.','Que recitin el mateix text més lentament.','Que indiquin quantes vegades han practicat el guió.','La nova audiència permet observar si la persona adapta el discurs.'],
 ['Un tall de xarxa','A 2n havies preparat un assaig amb preguntes projectades. Ha fallat Internet. Com mantens el criteri?','Reparteixo preguntes en paper i mantinc la defensa en parelles.','Substitueixo la defensa per un resum del tema.','Demano que obrin un compte personal quan arribin a casa.','Canvia el suport, mantén l’actuació i la mateixa nota màxima.']
 ]
];
const traceCases=[
 ['en Pol','Socials','Relaciona indústria i creixement urbà.','Les fàbriques buscaven mà d’obra.','Moltes famílies van marxar del camp a la ciutat.','Per això es van construir més habitatges.','Em pots mostrar com vas relacionar la feina i els habitatges?',85],
 ['la Júlia','Economia','Compara dues ofertes de transport.','He comptat els trajectes de la setmana.','L’abonament compensa a partir del desè viatge.','Amb vuit viatges triaria bitllets senzills.','Com canviaria la teva tria si fessis dotze viatges?',64],
 ['en Nil','Ciències','Interpreta les observacions de dos testos.','He mesurat les dues plantes.','La planta de la finestra ha crescut més.','També ha rebut més aigua.','Com sabries si la diferència depèn de la llum o del reg?',73],
 ['la Sara','Català','Justifica el punt de vista del narrador.','He buscat qui explica els fets.','Només coneixem els pensaments de la protagonista.','Això limita el que sabem dels altres.','Què sabríem de nou si parlés un altre personatge?',58],
 ['l’Àlex','Tecnologia','Descriu com has reforçat el pont.','He provat dues formes de paper.','Amb tres plecs el pont suporta més pes.','La distància entre els llibres era la mateixa.','Què passaria si separessis els dos llibres?',81]
];
