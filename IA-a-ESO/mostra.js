'use strict';
const $=q=>document.querySelector(q), main=$('main'), dialog=$('dialog');
const btn=(label,action,style='primary')=>`<button class="${style}" data-action="${action}">${label}</button>`;
const go=(label,page,style='primary')=>`<a class="btn ${style}" href="#${page}">${label}</a>`;
const art=(img,alt)=>`<img class="art" src="assets/${img}.png" alt="${alt}">`;
const caption=text=>`<div class="eyebrow">${text}</div>`;
const title=(label,h)=>`<div class="heading">${caption(label)}<h1>${h}</h1></div>`;
function modal(title,body){$('#detall').innerHTML='<h2 id="modal">'+title+'</h2>'+body;dialog.showModal();dialog.scrollTop=0}
const state={filter:'Tots',page:0,search:''}, mins=[15,28,24,24,30,24,35];
const key='rp.eso.v2', initial={done:0,place:{},tests:{},cycles:{},reviews:{}};
let saved=initial, local=true, m=0, step=0, practice;
try{saved=globalThis.pilot?structuredClone(initial):JSON.parse(localStorage.getItem(key))||initial}catch{local=false}
function save(){if(globalThis.pilot)return;try{localStorage.setItem(key,JSON.stringify(saved))}catch{local=false}}
function shuffle(list=[0,1,2]){
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function draw(k,count=3){
 const c=saved.cycles[k]??={pile:[]};
 if(!c.pile.length){
  c.pile=shuffle(Array.from({length:count},(_,i)=>i));
  if(c.pile.at(-1)===c.last)c.pile.reverse()
 }
 return c.last=c.pile.pop()
}
const path=(i,s=0)=>'m/'+i+'/'+s;
const resume=i=>saved.tests[i]?path(i,'q'):path(i,saved.place[i]??0);
const actions=(l,r)=>`<div class="row spread controls">${l}${r}</div>`;
const tag=t=>caption(`Mòdul ${m+1} de 7 · ${modules[m]} &nbsp; / &nbsp; ${t}`);
const strip=()=>'<div class="track">'+modules.map((t,i)=>go(i<saved.done?'✓ '+(i+1):i+1,i<=saved.done?resume(i):'index',i<saved.done?'passed':i===saved.done?'gold':'')).join('')+'</div>';
function home(){
 const d=saved.done, started=d||saved.place[0]!=null||saved.tests[0];
 const blocks=[
  ['taller','Mòduls 1–2','Entendre la IA','Comprovaràs les respostes del xat i aprendràs a protegir les dades. Els sis nivells del MIAE t’ajudaran a distingir què aporta la persona i què fa la IA.'],
  ['grup','Mòduls 3–4','Dissenyar activitats','Escriuràs consignes clares per a Classroom i triaràs activitats que permetin observar el raonament de l’alumne, encara que faci servir IA.'],
  ['conversa','Mòduls 5–7','Comprovar l’aprenentatge','Amb Traces exploraràs com s’ha escrit un document. Practicaràs com parlar-ne amb l’alumne i prepararàs una activitat per a la teva classe.']
 ];
 return `<section class="welcome" aria-labelledby="courseTitle">
 <header>${caption('Formació docent · ESO · 7 mòduls · Unes 3 hores')}
 <h1 id="courseTitle">La IA a l’aula d’ESO</h1>
 <p>Aprendràs a preparar classes amb intel·ligència artificial i a ensenyar l’alumnat a fer-ne un ús crític i responsable.</p></header>
 <ol class="journey">${blocks.map(([img,range,h,t])=>`<li>${art(img,'')}<div>${caption(range)}<h2>${h}</h2><p>${t}</p></div></li>`).join('')}</ol>
 <div class="welcomeEnd"><div><h2>Com avançaràs?</h2>
 <p>A cada mòdul llegiràs cinc explicacions amb exemples resolts, practicaràs sense nota i faràs un qüestionari. Quan el superis, s’obrirà el mòdul següent.</p>
 <small>${local?'El progrés es desa en aquest navegador.':'El progrés dura fins que tanquis la pàgina.'}</small></div>
 ${go(d===7?'Repassa la formació':started?'Continua el mòdul '+(d+1)+' →':'Comença el mòdul 1 →',d===7?'index':resume(d))}</div></section>`
}
function index(){
 return `${title('Itinerari de 3 hores · '+saved.done+' de 7 mòduls superats',saved.done===7?'Has completat la formació':'El teu recorregut')}
 <div class="course">${modules.map((t,i)=>{
 const passed=i<saved.done,locked=i>saved.done;
 const text=`<b>${passed?'✓':i+1}</b><span><span class="mobileNum">${i+1}. </span>${t}<small>${outcomes[i]}</small></span><small>${mins[i]} min</small><strong>${passed?'Superat':locked?'Tancat':saved.place[i]!=null?'Continua →':'Comença →'}</strong>`;
 return locked?btn(text,'lock-'+i,'unit locked'):go(text,passed?path(i):resume(i),'unit '+(passed?'passed':'current'))
 }).join('')}</div>`
}
const source='<p><small>Juan José de Haro · <a target="_blank" rel="noopener" href="https://jjdeharo.github.io/miae/ca/">MIAE 2.1</a> i <a target="_blank" rel="noopener" href="https://metaceval.github.io/">Metaceval</a>. Adaptacions sota CC BY-SA 4.0.</small></p>';
function compare(){
 modal('Dos usos dels números',`<p>El MIAE descriu què ha fet cadascú. L’escala del centre indica què autoritzes. Compara les dues columnes abans de triar el permís.</p>${levels.map(([a,b,c,d],i)=>`<div class="grid pair"><div><b>MIAE ${i} · ${a}</b><p>${b}</p></div><div><b>Centre ${i} · ${c}</b><p>${d}</p></div></div>`).join('')}${source}`)
}
const subjects=i=>activities.map(([s],j)=>`<option value="${j}" ${i===j?'selected':''}>${s}</option>`).join('');
function resource(i){
 const [sub,a,r,method,old,task,q,ev,time,paper]=activities[i];
 modal('Del catàleg a l’aula',`<label>Tria una matèria <select id="sub">${subjects(i)}</select></label><div class="tip"><b>${a} · Resistència ${r.toLowerCase()}</b><p>${old}</p></div>
 <h3>${method} · ${time} min</h3><p>${task}</p><p><b>Material</b> · ${paper}</p><p><b>Pregunta</b> · ${q}</p><p><b>Què observes?</b> ${ev}</p>${source}`);
 $('#sub').onchange=e=>{resource(+e.target.value);$('#sub').focus()}
}
function evidence(rows){
 return '<dl class="evidence">'+rows.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')+'</dl>'
}
function archiveCase(){
 const docs=[
  ['1912 · Anunci','«La nova fàbrica obrirà aviat les portes.»','És un projecte anunciat, no la confirmació que s’hagi inaugurat. Si es tracta de la mateixa fàbrica, revisa especialment la data de 1910.'],
  ['1915 · Factura','«Fàbrica del barri. Factura per la venda de dotze peces de teixit.»','Pots afirmar que la fàbrica facturava el 1915. Aquesta factura no diu si va ser la primera venda.'],
  ['1920 · Fotografia','El catàleg data la imatge el 1920. S’hi veuen els telers en marxa.','Hi havia activitat el 1920. La fotografia no situa el primer dia de funcionament.'],
  ['1913 · Crònica','«Ahir, 7 de maig de 1913, la fàbrica del barri va començar a produir teixits per primera vegada.»','Si verifiques el diari i que es refereix a la mateixa fàbrica, tens evidència directa de l’inici de la producció. Escriu «Segons la crònica, va començar a produir el 7 de maig de 1913». Això no data necessàriament la fundació de l’empresa.']
 ];
 modal('Quan va començar a produir?',`<div class="stack"><p><b>Simulació amb documents ficticis.</b> El xat afirma que la fàbrica va obrir el 1910. A la factura i la fotografia del cas inicial hi afegim dues fonts noves.</p><p>Obre cada document. Abans de llegir el comentari, pensa si el document permet datar l’inici de la producció.</p><div>${docs.map(([name,quote,reason])=>`<details><summary>${name}</summary><p class="tip">${quote}</p><details><summary>Què puc afirmar?</summary><p>${reason}</p></details></details>`).join('')}</div><small>Proposta opcional per comentar a classe. No té puntuació.</small></div>`)
}
function classUse(){
 if(m===0&&+step===1)return archiveCase();
 const [,,,,task,,area,scene,,,hint]=lessons[m][+step];
 modal('Una variant del mateix cas',`<div class="stack"><b>${area} · Proposta opcional</b><p>${scene}</p>
 <section class="tip"><h3>Pregunta per aprofundir</h3><p>${task}</p></section>
 <h3>Orientació per al docent</h3><p>${hint}</p></div>`)
}
function moduleTools(){
 const [label,url]=refs[m];
 const levelLinks=m===1?'<div class="row">'+[[0,1,2,3,4,5],[0,1],[2,3],[4,5],[1,4]][+step].map(n=>btn('MIAE '+n+' · '+levels[n][0],'atlas-'+n,'soft')).join('')+'</div>':'';
 const extra=[levelLinks+btn('MIAE i permisos del centre','levels','soft')+btn('Practica els sis nivells','drill','soft'),btn('MIAE i permisos del centre','levels','soft'),btn('Obre les 12 fitxes de matèries','materials','soft')][m-1]||'';
 modal('Recursos del mòdul '+(m+1),`<div class="stack"><p>${outcomes[m]}</p><h3>Material complementari</h3>${btn(m===1?'Infografia dels sis nivells':diagramTitles[m],'diagram-'+m)}${extra}${linkOut(label,url)}</div>`)
}
function theory(s){
 const [h,t,how,answer,,img,area,scene,q,rows]=lessons[m][s];
 const tabs=lessons[m].map(([l],i)=>`<a href="#${path(m,i)}" title="${l}" aria-label="Explicació ${i+1}. ${l}" ${s===i?'aria-current="step"':''} class="btn ${i===s?'gold':'soft'}">${i+1}</a>`).join('');
 return `<article class="reading">
  <div class="row spread readhead"><div>${tag('Teoria '+(s+1)+' de 5 · Només lectura')}<h1>${h}</h1></div><div class="steps">${tabs}</div></div>
  <section class="worked scene"><div><h2>Cas d’aula · ${area}</h2><p>${scene}</p><p class="focus">${q}</p></div>${art(img,'')}</section>
  <div class="grid reasoning">
   <section class="panel"><h2>Teoria</h2><p>${t}</p><h3>Com aplicar-la</h3><p>${how}</p></section>
   <section class="panel solved"><h2>Exemple resolt</h2>${evidence(rows)}<p>${answer}</p></section>
  </div>
  <div class="row spread readtools">
   ${go(s?'← Anterior':'← Índex',s?path(m,s-1):'index','soft')}
   <div class="row">${m===1&&s>0&&s<4?btn('Compara '+(s*2-2)+' i '+(s*2-1),'pairLevels-'+s,'soft'):''}${btn(m===0&&s===1?'Explora quatre fonts':'Variant del cas','classUse','soft')}${btn(m===1?'Fitxes del MIAE':'Recursos del mòdul','moduleTools','soft')}</div>
   ${go(s===4?'Pràctica sense nota →':'Continua · teoria '+(s+2)+' de 5 →',path(m,s+1))}
  </div>
  ${m!==6&&saved.reviews[6]?.items[0].dossier&&!saved.reviews[6].pass?go('Torna a la correcció final',path(6,'result'),'soft'):saved.reviews[m]&&!saved.reviews[m].pass?go('Torna a la correcció de la prova',path(m,'result'),'soft'):''}
 </article>`
}
function newCase(id){
 const count=m===3?activities.length:m===4?traceCases.length:practices[m].length;
 const cycle='practice-'+m+'-'+count;
 if(!saved.cycles[cycle]&&saved.cycles['p'+m])saved.cycles[cycle]={last:saved.cycles['p'+m].last,pile:[]};
 const i=id??draw(cycle,count);
 if(id!=null)saved.cycles[cycle]={last:i,pile:[]};
 let data,prompt;
 if(m===3){
  const [sub,a,r,method,old,task,q,ev]=activities[i];
  const distractors=[
   ['La quantitat de detalls que enumera de la imatge.','Si situa la fàbrica al segle correcte.'],
   ['La fluïdesa quan llegeix la cita.','La llargada de la descripció del personatge.'],
   ['Si recorda la fórmula d’un descompte.','Si el preu final coincideix amb el del company.'],
   ['Si ha memoritzat les parts de la planta.','Si dibuixa els dos testos a la mateixa escala.'],
   ['Si el pont aguanta la goma al primer intent.','Si el plànol inclou totes les mides.'],
   ['Si sap definir els ingressos.','Si té més vots que l’altre bàndol.'],
   ['Quants segons triga a acabar el recorregut.','Quantes vegades cau la pilota.'],
   ['La netedat del dibuix final.','El nombre d’esbossos que ha lliurat.'],
   ['El nombre de criteris que enumera.','El temps que manté el torn de paraula.'],
   ['Si recorda totes les talles en ordre.','Si recita el diàleg inicial sense pauses.'],
   ['Si la taula està ben presentada.','La llargada de la conclusió final.'],
   ['Si recorda la definició de pulsació.','La intensitat amb què marca el ritme.']
  ];
  const goals=['distingir una observació d’una interpretació','justificar un tret amb una cita','reconèixer la base de cada percentatge','aïllar variables','relacionar els plecs amb el resultat','distingir ingressos i benefici','adaptar una estratègia de cooperació','justificar una decisió visual','valorar les conseqüències d’un criteri','reformular una petició','revisar una conclusió amb dades','reconèixer una variació rítmica'];
  data=[sub+' · '+method,'Vols avaluar si cada alumne sap '+goals[i]+'. Proposes aquesta activitat al grup. «'+task+'»',ev,...distractors[i],'Per comprovar si sap aplicar el criteri a una variació, pregunta «'+q+'»']
 }else if(m===4){
  const [name,sub,task,x,y,z,q]=traceCases[i];
  const mode=i%4;
  prompt=['Què permet afirmar el registre?','Quina pregunta comprova millor la comprensió?','Què descriuries abans de parlar amb l’alumne?','Què et falta saber per valorar el treball?'][mode];
  const options=[
   ['Hi ha una inserció i encara en desconec la procedència.','El percentatge mesura la part escrita per un xat.','La coherència amb la resta demostra que és text propi.'],
   [q,'Quina era la tercera paraula del text enganxat?','Quanta estona vas dedicar a escriure el primer esborrany?'],
   ['La consigna i una frase de la resposta s’han incorporat de cop.','Tot el text ressaltat és una resposta externa no permesa.','Només la consigna ha entrat com a bloc.'],
   ['Com ha construït i com justifica aquesta idea.','Si ha trigat més que la mitjana del grup.','Quin percentatge dona una segona lectura del mateix historial.']
  ];
  data=[sub+' · '+name,task,...options[mode],'Traces registra accions. Comprova el raonament amb una variant. «'+q+'»']
 }else{
  const n=50*(1+draw('price',4)),v={n,a:n*.96,b:n*1.2,y:1890+draw('year',40)};
  data=practices[m][i].map(t=>t.replace(/\{(.)\}/g,(_,k)=>v[k]))
 }
 practice={data,i,order:shuffle(),stage:0,prompt};save()
}
function exercise(){
 const {data:[h,t,a,b,c,why],order,i,stage,pick}=practice;
 let extra='';
 if(m===4){
  const [,,,x,y,z,,percent]=traceCases[i];
  const tab=practice.tab||0;
  const tabs=['Resum','Text','Sessions'].map((l,j)=>btn(l,'tab-'+j,tab===j?'gold':'soft')).join('');
  extra=`<div class="row">${tabs}</div><div class="tip">${[
   'Document sencer · '+percent+' % enganxat · Un autor',
   ['Busca els dos blocs enganxats.','1 de 2 · L’enunciat ja venia donat. Busca el segon bloc.','2 de 2 · Fixa’t en la frase de la resposta.'][stage],
   '17.02 · Insereix la consigna. 17.03 · Enganxa una frase. 17.04 · Revisa la conclusió.'
  ][tab]}</div><small>Fragment del document</small><p><b>Enunciat · </b>${tab===1&&stage===1?'<mark>'+t+'</mark>':t}</p><p><b>Resposta · </b>${x} ${tab===1&&stage===2?'<mark>'+y+'</mark>':y} ${z}</p>`;
  if(tab!==1)extra+=btn('Obre «Text» →','tab-1');
  else if(stage<2)extra+=btn('Següent enganxat →','insert');
  extra+='<small>Simulació amb dades fictícies · <a target="_blank" rel="noopener" href="https://felipsarroca.github.io/util-apps/Traces/">Obre el web de Traces</a></small>'
 }
 const selected=pick!=null, ready=m!==4||stage===2;
 return `${tag('Pràctica sense nota')}<p class="instruction">${selected?'Llegeix la correcció. Al taller podràs justificar una decisió amb les teves paraules.':m===4?(stage===2?'Ara interpreta el canvi i tria una opció.':'Explora el document simulat i localitza els dos fragments. Després tria una resposta.'):'Ara et toca decidir. Llegeix el cas i tria una resposta. Rebràs una explicació després de la tria.'}</p><div class="grid learn"><section class="panel stack"><h1>${h}</h1>
 ${m===3?'<label>Canvia de matèria <select id="subject">'+subjects(i)+'</select></label>':''}${m===4?'<p>Revises amb Traces un treball fet en un document de Google.</p>':'<p>'+t+'</p>'}${extra}
 ${m===3?btn('Obre la fitxa de classe','materials','soft'):''}</section>
 <section class="panel stack">${!ready?'<h3>Localitza el canvi</h3><p>1. Consulta «Resum» i «Sessions».</p><p>2. Obre «Text» i prem dues vegades «Següent enganxat».</p><p>3. Distingeix què forma part de la consigna i què s’ha incorporat a la resposta.</p>':
 '<h3>'+(selected?'Correcció del cas':m===4?practice.prompt:m===1?'Tria el nivell del MIAE':m===3?'Què et demostraria que ho ha après?':'Quina opció triaries?')+'</h3>'+order.map(j=>btn([a,b,c][j],'pick-'+j,'option '+(selected&&j===0?'right':pick===j?'wrong':''))).join('')+
 (selected?`<div role="status"><b>${pick===0?'✓ Correcte.':'Resposta correcta · «'+a+'».'}</b> ${why}</div>`:'')} </section></div>
 <section class="workshopBar"><div><b>Taller opcional · ${workshop[m][1]} min</b><p>${workshop[m][0]}</p></div>${btn('Treballa el cas d’en Pol','workshop',selected&&pick===0?'gold':'soft')}</section>
 ${actions(go('← Torna a la teoria',path(m,4),'soft'),btn(selected&&pick!==0?'Torna-ho a provar amb un cas nou':'Un altre cas','another',selected&&pick!==0?'primary':'soft')+go('Ves al qüestionari →',path(m,'start'),!selected||pick!==0?'soft':'primary'))}`
}
const rules=()=>m===6?'Resol dos blocs de cinc preguntes. A cada bloc calen quatre encerts i encertar les dues preguntes imprescindibles.':'Cal encertar almenys quatre preguntes de cinc, incloses les dues imprescindibles.';
function start(){
 return `<div class="grid hero"><div>${tag('Abans de la prova')}<h1>Com funciona la prova?</h1><p>${rules()}</p><ol>${m===6&&(!saved.tests[m]||saved.tests[m].items[0].dossier)?"<li>Al bloc A prepares una activitat. Al B revises un lliurament. Cada bloc manté el context durant cinc preguntes. Les situacions són independents.</li>":""}<li>Cada pregunta presenta una situació. Tria què faries o identifica el cas que justifica la resposta indicada.</li><li>En una associació, cal encertar les dues parts per obtenir el punt.</li><li>Pots tornar enrere fins que premis «Corregeix». Si repeteixes la prova, cada pregunta tindrà altres situacions i opcions.</li></ol>${actions(go('← Pràctica',path(m,5),'soft'),go(saved.tests[m]?'Reprèn la prova':'Comença la prova →',path(m,'q')))}</div>${art('llibreta','')}</div>`
}
const rich=s=>s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const question=(i,k,series=0)=>pools[i+Math.floor(k/5)][k%5][series];
// Reserve a whole family, including every alternative visible in inverse questions.
// A round uses each family once. Cycle the focal situation across visits to each family.
function freshFamily(k){
 const key='families-'+m+'-'+k, last=saved.reviews[m]?.items[k];
 const previous=last?(last.series??0):null;
 if(!saved.cycles[key]&&previous!=null)saved.cycles[key]={last:previous,pile:[]};
 let series=draw(key);
 if(series===previous)series=draw(key);
 return series
}
function createTest(){
 const files=m===6?[freshFamily(0),freshFamily(5)]:null;
 const formats=[draw('format'+m),draw('formatB'+m)];
 const items=Array.from({length:m===6?10:5},(_,k)=>{
  const series=files?files[Math.floor(k/5)]:freshFamily(k),v=draw('focus-'+m+'-'+k+'-'+series),type=k%5<2?k%5:2+((k%5-2+formats[Math.floor(k/5)])%3), target=[v];
  if(type===2)target.push((v+1+Math.floor(Math.random()*2))%3);
  return {dossier:!!files,series,target,order:shuffle(),answers:[],inverse:type===3}
 });
 saved.tests[m]={k:0,items};save()
}
function parts(i,k,item){
 const file=item.dossier?finalFiles[3*Math.floor(k/5)+item.series]:null;
 const q=file?file.rows[k%5]:question(i,k,item.series);
 return {file,ask:q.ask,reason:q.reason,examples:item.inverse?q.choices:q.situations,options:item.inverse?q.situations:q.choices}
}
const answered=o=>o.target.every((v,j)=>o.answers[j]!=null);
const ok=o=>o.target.every((v,j)=>o.answers[j]===v);
function quiz(){
 if(!saved.tests[m])createTest();
 const {k,items}=saved.tests[m],o=items[k],{file,ask,examples,options}=parts(m,k,o),pair=o.target.length===2;
 const prompt=o.inverse?'Aquesta vegada ja tens una resposta. Tria el cas que la justifica.':pair?'Selecciona una resposta per a cada cas. Cal encertar totes dues per obtenir el punt.':'Llegeix la situació i tria una sola opció.';
 return `${tag('Qüestionari · '+(m===6?(k<5?'Bloc A · ':'Bloc B · '):'')+'Pregunta '+(k+1)+' de '+items.length+(k%5<2?' · Imprescindible':''))}
 <h1 class="quiztitle">${file?file.name:o.inverse?'A quina situació correspon la resposta?':pair?'Relaciona els dos casos amb les opcions':['Abans de donar la resposta per bona','Qui ha fet què en aquesta tasca?','Com s’aplica la consigna del centre?','Quina evidència necessites?','Com interpretes les dades de Traces?','Quina actuació és adequada?','Porta el criteri a una situació nova'][m]}</h1><p class="instruction">${prompt}</p><div class="grid learn"><section class="panel stack">${file?`<p class="caseBrief"><b>Context</b> · ${file.context}</p>`:""}${o.inverse?'<h3>Pregunta original</h3><p>'+ask+'</p>':''}
 ${o.target.map((v,j)=>`<p><b>${o.inverse?'Resposta':pair?'Cas '+(j+1):'Situació'}</b> · ${rich(examples[v])}</p>`).join('')}${o.inverse?'':'<h3 class="focus">'+ask+'</h3>'}</section>
 <section class="panel stack">${pair?o.target.map((v,j)=>`<label>Cas ${j+1}<select class="match" data-part="${j}"><option value="">Tria una resposta</option>${o.order.map(r=>`<option value="${r}" ${o.answers[j]===r?'selected':''}>${options[r]}</option>`).join('')}</select><small class="fullchoice">${options[o.answers[j]]||""}</small></label>`).join(''):o.order.map((r,j)=>`<button class="option" aria-pressed="${o.answers[0]===r}" data-action="answer-${r}"><b>${'ABC'[j]}</b> ${rich(options[r])}</button>`).join('')}</section></div>
 ${actions(k?btn('← Anterior','prev','soft'):go('← Instruccions',path(m,'start'),'soft'),btn('Consulta la teoria','notes','soft')+`<button class="primary" data-action="next" ${answered(o)?'':'disabled'}>${k===items.length-1?'Corregeix':'Següent →'}</button>`)}`
}
function grade(){
 const {items}=saved.tests[m];
 if(!items.every(answered))return;
 const blocks=[items.slice(0,5),items.slice(5)].filter(b=>b.length).map(b=>({n:b.filter(ok).length,critical:b.slice(0,2).filter(ok).length}));
 const pass=blocks.every(b=>b.n>=4&&b.critical===2),unlock=pass&&saved.done===m;
 if(unlock)saved.done++;
 saved.reviews[m]={items,blocks,pass,unlock};
 delete saved.tests[m];save();location.hash=path(m,'result')
}
function reviewLesson(k,o){
 const indices=[
 [[2,2,2],[1,1,1],[4,4,4],[0,1,1],[4,4,3]],
 [[0,0,0],[3,3,2],[2,1,1],[2,2,2],[0,0,0]],
 [[1,1,2],[3,3,3],[2,2,2],[0,0,0],[4,4,4]],
 [[0,0,0],[2,2,2],[1,1,1],[3,3,3],[4,4,3]],
 [[2,1,2],[0,0,2],[3,3,3],[4,4,4],[0,0,0]],
 [[0,0,0],[2,2,2],[3,3,3],[4,4,4],[3,3,3]],
 [[2,2,2],[3,3,3],[4,4,4],[0,0,0],[1,1,1]],
 [[4,4,4],[4,4,4],[0,0,0],[4,4,4],[4,4,4]]
 ];
 const target=indices[m+Math.floor(k/5)][k%5][o.series??0];
 if(o.dossier)return [1,4,o.target[0]===0?2:3,1,3,2,1,3,3,4][k];
 return target
}
const reviewModule=(k,o)=>o.dossier?[2,0,1,0,3,4,5,3,5,5][k]:m;
function reinforcement(k,o){
 const s=reviewLesson(k,o),[h,t,how,answer,ask,,area,scene,q,rows,key]=lessons[reviewModule(k,o)][s];
 return `<details class="reinforce"><summary>Practica abans de repetir · ${h}</summary>
 <p><b>Recorda</b> · ${how}</p><p><b>Un altre cas</b> · ${scene}</p><p>${q}</p>
 <details><summary>Contrasta la teva decisió</summary><p>${answer}</p><p>${ask}</p><p>${key}</p></details></details>`
}
function result(){
 const {items,blocks,pass,unlock}=saved.reviews[m];
 const mistakes=items.map((o,k)=>ok(o)?-1:k).filter(k=>k>=0);
 const priority=mistakes.find(k=>k%5<2)??mistakes[0];
 const next=unlock&&m<6&&saved.done===m+1,complete=m===6&&pass;
 const headline=complete?'✓ Has completat els set mòduls':pass?'✓ Mòdul '+(m+1)+' superat':saved.done>m?'Repassa els errors · Conserves el mòdul superat':'Encara falta un pas';
 return `${tag('Resultat')}<h1>${headline}</h1>${strip()}
 <div class="panel stack"><h3>${blocks.map((b,j)=>(blocks.length===2?'Bloc '+'AB'[j]+' · ':'')+b.n+'/5 encerts · '+b.critical+'/2 imprescindibles').join(' &nbsp; / &nbsp; ')}</h3>
 <p>${next?'Has desbloquejat el mòdul '+(m+2)+' · '+modules[m+1]+'.':complete?'Ja pots repassar qualsevol mòdul des de l’índex. Aquesta versió de pràctica no emet certificats.':pass?'Pots tornar a l’índex per seguir treballant.':rules()+' Obre les correccions i revisa la teoria abans de tornar-hi.'}</p>
 ${priority!=null?'<div><b>Comença per la pregunta '+(priority+1)+(priority%5<2?' · Imprescindible':'')+'</b><p>'+parts(m,priority,items[priority]).reason+'</p>'+reinforcement(priority,items[priority])+'</div>':''}
 ${actions(go('← Repassa la teoria',path(priority==null?m:reviewModule(priority,items[priority]),priority==null?0:reviewLesson(priority,items[priority])),'soft'),(pass?btn('Torna a practicar','retry','soft'):'')+(pass?go(next?'Comença el mòdul '+(m+2)+' →':'Torna a l’índex',next?path(m+1):'index'):btn('Nova prova amb altres casos →','retry')))}</div>
 <h3 class="review">Revisa les respostes</h3>${items.map((o,k)=>{
 const {file,ask,examples,options,reason}=parts(m,k,o);
 return `<details ${ok(o)?'':'open'}><summary>${ok(o)?'✓':'Cal revisar'} · ${k+1}. ${ask} ${k%5<2?'(imprescindible)':''}</summary>${file?`<p><b>${file.name}</b> · ${file.context}</p>`:""}${o.target.map((v,j)=>`<p>${rich(examples[v])}</p>${o.answers[j]===v?'':'<p>Has triat · '+rich(options[o.answers[j]])+'</p>'}<p><b>Solució · ${rich(options[v])}</b></p>`).join('')}<p>${reason}</p>${!ok(o)&&priority!==k?reinforcement(k,o):''}${go('Repassa aquesta idea →',path(reviewModule(k,o),reviewLesson(k,o)),'soft')}</details>`
 }).join('')}`
}
function render(){
 dialog.close();save();
 const [route,id,s]=location.hash.slice(1).split('/');
 m=Number(id);step=s;practice=null;
 $('nav').innerHTML=`<a href="#index" ${route==='index'?'aria-current="page"':''}>Índex · ${saved.done}/7 superats</a><a href="#carpeta">La meva carpeta</a><button data-action="library">Recursos</button>`;
 let html;
 if(globalThis.pilot){html=pilot.route(route,id,s);if(html!=null){main.innerHTML=html;pilot.bind();main.focus({preventScroll:true});window.scrollTo(0,0);return}}
 document.body.classList.toggle('longpage',s==='result'||route==='carpeta');
 if(route==='carpeta')html=folder.html();
 else if(route==='seguiment')html=admin();
 else if(route==='m'&&Number.isInteger(m)&&m>=0&&m<7&&m<=saved.done){
  if(/^[0-5]$/.test(s)||s==='start')saved.place[m]=s;
  if(s==='5'){newCase();html=exercise()}
  else if(s==='start')html=start();
  else if(s==='q')html=quiz();
  else if(s==='result'&&saved.reviews[m])html=result();
  else html=theory(/^[0-4]$/.test(s)?+s:0)
 }else html=route==='entrada'||!route?home():index();
 save();main.innerHTML=(!local?'<p role="alert">No es pot desar el progrés. Mantén oberta aquesta pàgina.</p>':'')+html;
 if(globalThis.pilot)pilot.bind();
 if(route==='carpeta')folder.bind();
 if(route==='seguiment'){
  $('#search').value=state.search;
  $('#search').oninput=$('#filter').onchange=()=>{state.search=$('#search').value;state.filter=$('#filter').value;state.page=0;rows()};rows()
 }
 main.focus({preventScroll:true});window.scrollTo(0,0)
}
function updatePractice(){main.innerHTML=exercise();
 if(practice.pick!=null)main.querySelectorAll('.option').forEach(el=>el.disabled=true);
 main.focus({preventScroll:true})}
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='subject'){newCase(+el.value);updatePractice();$('#subject').focus()}
 if(el.matches('.match')){
  const t=saved.tests[m],o=t.items[t.k];o.answers[+el.dataset.part]=el.value===''?null:+el.value;save();
  el.nextElementSibling.textContent=el.value?el.selectedOptions[0].textContent:'';
  $('[data-action=next]').disabled=!answered(o)
 }
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');
 if(e.target.closest('dialog a.btn'))dialog.close();
 if(!el)return;
 const [action,n]=el.dataset.action.split('-'),t=saved.tests[m];
 switch(action){
 case 'lock':modal('Mòdul tancat','<p>Supera els mòduls anteriors per ordre.</p>'+go('Continua el mòdul '+(saved.done+1),resume(saved.done)));break;
 case 'drill':beginDrill();break;
 case 'moreDrill':nextDrill();break;
 case 'judge':judge(+n);break;
 case 'diagram':diagram(+n);break;
 case 'poster':poster();break;
 case 'zoom':el.textContent=$('.poster').classList.toggle('zoomed')?'Redueix la imatge':'Amplia la imatge';break;
 case 'atlas':atlasView(+n);break;
 case 'creation':disclosure();break;
 case 'pairLevels':{
  const nums=[2*n-2,2*n-1];
  modal('Què canvia entre els nivells '+nums.join(' i ')+ '?',`<div class="atlas"><p>${['','Compara una creació sense IA amb una reformulació que manté totes les idees.','Compara rebre un pla per començar amb rebre contingut que es reconstrueix després.','Compara desenvolupar contingut conjuntament amb validar una peça que ha creat la IA.'][n]}</p><div class="grid examples">${nums.map(i=>`<div><h3>${i} · ${atlas[i][0]}</h3><p><b>Docent</b> · ${atlas[i][2]}</p><p><b>Alumnat</b> · ${atlas[i][3]}</p><p>${btn('Aprofundeix en el '+i,'atlas-'+i,'soft')}</p></div>`).join('')}</div>${btn('Posa a prova els sis nivells','drill')}${cite}</div>`);break
 }
 case 'beginWorkshop':workshopView();break;
 case 'baseline':baseline(+n);break;
 case 'workshop':if(m===0&&saved.firstMove==null)entryCase();else workshopView();break;
 case 'closeWorkshop':dialog.close();break;
 case 'classUse':classUse();break;
 case 'moduleTools':moduleTools();break;
 case 'library':modal('Recursos per a l’aula','<div class="stack">'+btn('Infografia original del MIAE','poster')+btn('Practica els sis nivells','drill')+btn('Sis fitxes per a docents i alumnes','atlas-0')+btn('MIAE i permisos del centre','levels')+btn('12 fitxes de Metaceval','materials')+source+'</div>');break;
 case 'levels':compare();break;
 case 'materials':resource(m===3&&practice?practice.i:0);break;
 case 'another':newCase();updatePractice();window.scrollTo(0,0);break;
 case 'tab':practice.tab=+n;updatePractice();break;
 case 'insert':practice.stage++;updatePractice();break;
 case 'pick':
  if(practice.pick!=null)return;
  practice.pick=+n;updatePractice();
  main.querySelector('[role=status]').scrollIntoView({block:'nearest'});break;
 case 'notes':modal(modules[m],lessons[m].map(([h,t,how,answer,,,area,scene,q,rows])=>`<details><summary>${h}</summary><p>${t}</p><p>${how}</p><p><b>Exemple · ${area}</b></p><p>${scene}</p><p><b>${q}</b></p>${evidence(rows)}<p>${answer}</p></details>`).join(''));break;
 case 'answer':t.items[t.k].answers[0]=+n;save();main.querySelectorAll('.option').forEach(b=>b.setAttribute('aria-pressed',b===el));$('[data-action=next]').disabled=false;break;
 case 'prev':if(t.k)t.k--;render();break;
 case 'next':if(!answered(t.items[t.k]))return;if(t.k===t.items.length-1)grade();else{t.k++;render()}break;
 case 'retry':location.hash=path(m,'q');break;
 case 'more':case 'back':state.page+=action==='more'?1:-1;rows()
 }
});
$('#perfil').onclick=()=>modal('Com avanço?','<p>Des de l’índex, obre el primer mòdul disponible. Llegeix el cas, pensa què faries i contrasta la teva decisió amb la teoria i la resposta raonada. A la teoria, només cal llegir. La pràctica comença després de la cinquena explicació. Els números et permeten tornar a una idea anterior.</p><p>A la pràctica, tria una resposta i llegeix el comentari. Pots provar més casos sense nota. Només cal superar els qüestionaris.</p><p>Si surts a mitja prova, prem «Continua» al mateix navegador. Veuràs els encerts i les correccions en acabar.</p>'+go('Obre l’índex','index'));
$('#info').onclick=()=>modal('Sobre la mostra','<p>Prototip local sense registre ni acreditació. Els resultats queden en aquest navegador. El tauler de coordinació és una demostració amb dades fictícies.</p>'+source+go('Mostra de coordinació','seguiment'));
new ResizeObserver(()=>document.documentElement.style.setProperty('--foot',$('footer').offsetHeight+'px')).observe($('footer'));
window.addEventListener('hashchange',render);render();
