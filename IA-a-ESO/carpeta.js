// Espai de preparació opcional. Les fitxes no formen part de la qualificació.
const folder=(()=>{
 const fields=['Títol','Què hauràs de demostrar?','Encàrrec','Què faràs tu?','Sense xat · material preparat','Pregunta de comprovació','Indicador per al docent'];
 const goals=[
 ['Les pistes de la fàbrica','Separar el que es veu d’una hipòtesi.','Escriu què observes, què dedueixes i què et falta comprovar.'],
 ['Una frase que retrata','Justificar un tret d’un personatge amb una cita.','Defensa la frase triada i explica què revela del personatge.'],
 ['El descompte que enganya','Identificar la base de cada percentatge.','Anota sobre quina quantitat calcules cada canvi i justifica el resultat.'],
 ['Què fa créixer la planta?','Diferenciar una observació d’una explicació causal.','Identifica què canvia i què caldria mantenir constant.'],
 ['Un pont de paper','Relacionar un canvi estructural amb el resultat d’una prova.','Dibuixa els plecs, registra el resultat i defensa una millora.'],
 ['Vendre més o guanyar més?','Distingir ingressos i benefici.','Calcula els ingressos i explica quines dades et falten per parlar de beneficis.'],
 ['Cooperar en moviment','Ajustar una estratègia perquè hi participi tot el grup.','Proposa un canvi, prova’l i explica com ha afectat la participació.'],
 ['On va la mirada?','Justificar una decisió visual amb dos esbossos.','Marca el canvi i explica com modifica el punt d’atenció.'],
 ['Tres places, cinc persones','Valorar les conseqüències de dos criteris de repartiment.','Justifica una tria, escolta una objecció i respon-hi.'],
 ['Canvi de talla','Mantenir un diàleg quan falta una paraula.','Reformula la petició i acorda una alternativa amb la parella.'],
 ['La prova que em fa canviar','Revisar una conclusió davant d’una dada nova.','Assenyala la dada, la revisió que provoca i el motiu del canvi.'],
 ['Quatre pulsacions','Reconèixer i reproduir una variació rítmica.','Marca la pulsació modificada i interpreta les dues versions.']
 ];
 const permissions=['Resol la tasca amb els materials de classe, sense IA generativa.','La IA només pot assenyalar possibles errades ortogràfiques del teu text. Decideix tu què corregeixes.','Pots demanar una pista inicial. Atura’t si et dona la solució.','Pots partir d’un esborrany generat. Contrasta’l i refés el contingut amb aportacions pròpies.','Assaja amb preguntes del xat. Respon tu sense demanar respostes model.','Es pot generar només una imatge de portada. Identifica-la al peu. La resta de la tasca és pròpia.'];
 const paper=['','Revisa l’ortografia amb una pauta de classe.','Demana una pista al docent.','Revisa i reconstrueix un esborrany que et facilitarà el docent.','Demana a una parella que et faci una pregunta sense donar-te la resposta.','Fes un dibuix de portada o utilitza una imatge facilitada pel docent.'];
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 function example(i){
  const [sub,a,r,method,old,task,q,ev,time,paper]=activities[i], [name,goal,own]=goals[i];
  return {i,course:3,level:0,values:[name,goal,task,own,paper,q,ev]}
 }
 let draft,tab=0;
 function load(){
  saved.folder??={};
  if(!draft)draft=structuredClone(saved.folder[saved.lastSubject??0]||example(saved.lastSubject??0))
 }
 function content(){
  const {i,course,level,values:[name,goal,task,own,materials,q,ev]}=draft;
  const [sub,a,r,method,old,,,,time]=activities[i];
  const head=`${name} · ${sub} · ${course}r d’ESO`.replace('2r ','2n ').replace('4r ','4t ');
  const access=course<=2?'El docent fa la consulta i la projecta. L’alumnat no obre el xat.':'Utilitza només l’eina validada i amb autorització familiar. En qualsevol altre cas, segueix la via sense xat.';
  const student=[head,goal,task,'Nivell del centre '+level+' · '+levels[level][2]+'\n'+(level&&course<=2?'En la demostració compartida seguim aquesta pauta. ':'')+permissions[level]+(level?'\n'+access:''),
   'Feina pròpia\n'+own,'Material i alternativa sense IA\n'+materials+(level?' '+paper[level]:''),
   'Per acabar\n'+q+(level?'\nSi has fet servir IA, indica l’eina, l’ajuda que has rebut i què has decidit tu.':'')].join('\n\n');
  const teacher=[head,'Activitat de referència · '+method+' · '+time+' min orientatius\nPunt de partida · '+old+'\nAdaptació · '+task,
   'Criteri\n'+goal+'\n'+ev,
   'Comprovació individual\n'+q+'\nAccepta un esquema o una demostració si mantenen el criteri. Si falta evidència, canvia una dada i demana que torni a justificar la decisió.',
   'Pauta ràpida\nAssolit · Ho demostra i justifica el canvi de manera autònoma.\nEn procés · Ho mostra amb una pista, però encara no explica el canvi.\nPer comprovar · Cal recollir una nova evidència individual.',
   'Modelatge de cinc minuts\n1 min · Presenta el permís '+level+' i la feina que continua sent pròpia.\n2 min · Compara una pista amb una resposta resolta. Demana quina conserva el repte.\n2 min · Fes respondre la pregunta final amb una dada canviada.',
   'Abans de classe\n'+materials+' '+paper[level]+'\n'+(level?access:'Prepara només la via sense IA.')+'\nComprova que el suport no resolgui el criteri avaluat. No introdueixis dades personals.',
   'Si hi ha un dubte\nA Traces, contrasta el resum amb el fragment i les sessions. Pregunta en privat «Em pots mostrar com vas preparar aquesta part?» i contrasta la resposta amb la comprovació individual.',
   'Activitat adaptada de Metaceval, Juan José de Haro · https://metaceval.github.io/ · CC BY-SA 4.0\nMIAE 2.1 · https://jjdeharo.github.io/miae/ca/ · Declara per separat els components que hagis creat amb IA.'].join('\n\n');
  return [student,teacher]
 }
 function notice(t){$('#notice').textContent=t}
 function storeDraft(){
  saved.folder[draft.i]=structuredClone(draft);saved.lastSubject=draft.i;save();
  notice(globalThis.pilot?'Descarrega el text abans de sortir o recarregar.':local?'Desat en aquest navegador.':'No s’ha pogut desar. Descarrega la fitxa.')
 }
 function preview(){
  $('#preview').textContent=content()[tab];
  $('#copyText').textContent=tab?'Copia la pauta':'Copia per a Classroom';
  $('#downloadText').textContent=tab?'Descarrega la pauta':'Descarrega la consigna';
  main.querySelectorAll('[data-tab]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===tab)))
 }
 function html(){
  load();
  const {i,course,level,values}=draft;
  const options=(xs,v)=>xs.map((t,j)=>`<option value="${j}" ${j===v?'selected':''}>${t}</option>`).join('');
  return `<div class="row spread"><div>${caption('Material opcional · Sense dades personals')}<h1>La meva carpeta</h1></div>${go('← Índex','index','soft')}</div>
  <p class="guide">Tria una matèria, adapta l’exemple i copia la consigna. ${globalThis.pilot?'Descarrega-la abans de sortir o recarregar.':'Es conserva una fitxa per matèria en aquest navegador.'}</p>
  <div class="grid learn folder"><section class="panel stack"><div class="row">
  <label>Matèria<select id="template">${options(activities.map(([s],j)=>s+(saved.folder[j]?' ✓':'')),i)}</select></label>
  <label>Curs<select id="year">${options(['1r','2n','3r','4t'],course-1)}</select></label>
  <label>Permís del centre<select id="permission">${options(levels.map((l,n)=>n+' · '+l[2]),level)}</select></label></div>
  ${fields.map((f,j)=>`<label>${f}<textarea maxlength="650" data-field="${j}" rows="${j===0?1:2}">${esc(values[j])}</textarea></label>`).join('')}
  <small>Revisa que el permís sigui adequat al criteri i que tinguis preparat el material alternatiu.</small></section>
  <section class="panel stack"><div class="row"><button data-tab="0">Alumnat</button><button data-tab="1">Pauta docent</button></div>
  <div id="preview" tabindex="0"></div><div class="row"><button id="copyText" class="primary"></button><button class="soft" id="downloadText"></button></div>
  <small id="notice" role="status">Personalitza els camps de la fitxa.</small></section></div>`
 }
 function bind(){
  preview();
  $('#template').onchange=e=>{const i=+e.target.value;draft=structuredClone(saved.folder[i]||example(i));saved.lastSubject=i;render();$('#template').focus()};
  function update(){
   draft.course=+$('#year').value+1;draft.level=+$('#permission').value;
   main.querySelectorAll('[data-field]').forEach(el=>draft.values[+el.dataset.field]=el.value);
   preview();storeDraft()
  }
  $('#permission').onchange=$('#year').onchange=update;
  main.querySelectorAll('[data-field]').forEach(el=>el.oninput=update);
  main.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>{tab=+el.dataset.tab;preview();notice('Revisa el text abans de compartir-lo.')});
  $('#copyText').onclick=async()=>{
   try{await navigator.clipboard.writeText(content()[tab]);notice('Text copiat. Ja el pots enganxar.')}
   catch{const range=document.createRange();range.selectNodeContents($('#preview'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);notice('Text seleccionat. Prem Ctrl+C o utilitza Copia.')}
  };
  $('#downloadText').onclick=()=>{
   const a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff',content()[tab]],{type:'text/plain;charset=utf-8'}));
   a.href=url;a.download=(tab?'Pauta':'Consigna')+' - '+activities[draft.i][0]+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
  }
 }
 return {html,bind}
})();
