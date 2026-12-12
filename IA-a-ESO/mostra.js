'use strict';
const $=q=>document.querySelector(q), main=$('main'), dialog=$('dialog');
const btn=(label,action,style='primary')=>`<button class="${style}" data-action="${action}">${label}</button>`;
const go=(label,page,style='primary')=>`<a class="btn ${style}" href="#${page}">${label}</a>`;
const art=(img,alt)=>`<img class="art" src="assets/${img}.png" alt="${alt}">`;
const caption=text=>`<div class="eyebrow">${text}</div>`;
const title=(label,h)=>`<div class="heading">${caption(label)}<h1>${h}</h1></div>`;
function modal(title,body){$('#detall').innerHTML='<h2 id="modal">'+title+'</h2>'+body;dialog.showModal()}
const state={level:4,tab:0,mark:0,answer:null,step:0,answers:[],variant:0,review:null,filter:'Tots',page:0,search:''};
const modules=['Abans d’obrir el xat','Qui ha fet què? El MIAE','La consigna de Classroom','Avaluar amb Metaceval','Laboratori de Traces','La conversa amb l’alumne','Demà a classe'];
const outcomes=['Comprovar afirmacions i protegir les dades.','Distingir les aportacions a cada component del treball.','Explicar amb precisió els permisos i l’alternativa.','Demanar una evidència que posi en joc el criteri avaluat.','Localitzar un fragment i interpretar-lo en context.','Revisar la decisió després d’una conversa privada.','Resoldre dos casos nous de principi a fi.'];
const levels=[
['Sense IA','Has elaborat la crònica amb les fonts i els apunts sense IA generativa.','Sense IA','Utilitza només els materials indicats. Si no hi ha etiqueta, s’aplica el nivell 0.'],
['Reformulació','La IA tradueix fidelment la crònica que has escrit sense afegir-hi cap idea.','Correctora','Pot assenyalar faltes. Una traducció sencera excediria aquest permís.'],
['Planificació','La IA proposa enfocaments. Tu tries el fil conductor i redactes des de zero.','Inspiradora','Pots demanar idees o una pista inicial. Has de construir la resposta.'],
['Esborrany','La IA proposa una crònica. La reconstrueixes amb una tesi i fonts pròpies.','Esborrany','Pots partir d’un text generat. Contrasta les dades i refés el text.'],
['Cocreació','L’alumne i la IA desenvolupen arguments nous i revisen la tesi plegats.','Entrenadora','La IA fa preguntes sobre el guió. L’alumne respon i decideix com millorar-lo.'],
['Supervisió','La IA produeix la imatge final. La persona en comprova els detalls i la valida.','Productora','Genera només la peça indicada i etiqueta-la. La resta del treball segueix la seva consigna.']];
function entrada(){return `<div class="grid hero"><div>${caption('Formació docent   /   7 mòduls   /   3 hores')}<h1>Del primer encàrrec<br>a l’avaluació</h1><p>Quina ajuda permets? Com comproves què ha après cada alumne? Pren decisions amb casos d’aula i prepara una activitat per a la teva matèria.</p>${go('Entra a la mostra','index')}<p class="muted">Prototip amb dades fictícies. Pots provar el MIAE i Traces sense iniciar sessió. Les respostes es perden en recarregar la pàgina.</p></div>${art('taller','Dos docents preparen una activitat amb targetes')}</div>`}
function index(){return `<div class="grid course"><div>${caption('El meu recorregut · exemple')}<div class="row spread"><h1>On ho havies deixat?</h1><span class="badge">4 de 7 superats</span></div><div class="modules">${modules.map((m,i)=>`<button class="module ${i===4?'current':i>4?'locked':''}" data-action="mod-${i}"><b>${i+1}</b><span>${m}</span><small>${[15,28,24,24,30,24,35][i]} min</small><strong>${i<4?'Superat':i===4?'En curs':'Tancat'}</strong></button>`).join('')}</div></div><div class="card">${art('pol','En Pol defensa una decisió davant del grup')}<div class="panel stack">${caption('Mòdul 5   /   Pràctica guiada')}<h2>El cas d’en Pol</h2><p>El 85 % del text ha entrat de cop.<br>Què et cal saber abans de parlar amb ell?</p><div class="row spread">${go('Continua','traces')}${btn('La meva carpeta','carpeta','')}</div></div></div></div>`}
function tabs(labels,prefix,value){return '<div class="row tabs">'+labels.map((v,i)=>`<button data-action="${prefix}-${i}" aria-pressed="${i===value}">${v}</button>`).join('')+'</div>'}
function miae(){
 const i=state.level,info=levels[i];
 return `${title('Mòdul 2   /   El MIAE i l’escala d’aula','El mateix número, dues preguntes')}<div class="row spread heading">${tabs([0,1,2,3,4,5],'level',i)}<p class="muted">Tria un nivell. Els permisos no s’acumulen.</p></div><div class="grid compare">${art('pista','Un alumne treballa mentre un robot l’acompanya')}<div class="stack" aria-live="polite">${[0,1].map(j=>`<article class="panel"><div class="stamp ${j?'local':''}"><span class="digit">${i}</span>${info[j*2]}</div><div>${caption(j?'Escala del centre':'MIAE 2.1')}<h3>${j?'Quina ajuda permet l’etiqueta?':'Qui construeix el contingut?'}</h3><p>${info[j*2+1]}</p></div></article>`).join('')}</div></div><div class="row spread bottom"><small><a target="_blank" rel="noopener" href="https://jjdeharo.github.io/miae/">MIAE 2.1 · Juan José de Haro</a> · Adaptació CC BY-SA 4.0</small>${btn('Posa’t a prova','repte')}</div>`
}
function lab(){
 const {tab,mark}=state;
 const details=[
 '<p class="row"><span class="digit">85 %</span> enganxat</p><p>Temps actiu al document · 2 min<br>Autors registrats · 1</p><p>Quina part del treball ha entrat de cop? Obre «Text» per localitzar-la.</p>'+btn('Explora el text','tab-1','gold'),
 '<p>Troba la frase sobre les famílies.</p>'+btn('Següent enganxat','next','gold')+`<p aria-live="polite">${['Encara no has seleccionat cap fragment.','1 de 2 · Aquest bloc és l’enunciat del docent. Continua buscant.','2 de 2 · Has localitzat una frase d’en Pol. Què en pots concloure?'][mark]}</p>`+(mark===2?go('Interpreta el fragment','prova','soft'):''),
 '<h3>Una sessió · en Pol</h3><p>17.02 · Insereix l’enunciat.<br>17.03 · Afegeix la frase sobre les famílies.<br>17.04 · Revisa la conclusió.</p><p>El temps fora del document no hi queda registrat.</p>'+btn('Localitza els dos blocs','tab-1','gold')
 ];
 return `${title('Mòdul 5   /   Simulació amb dades fictícies','Què hi ha dins del 85 %?')}<div class="grid lab"><article class="panel stack"><div class="row spread"><h3>Treball de Socials</h3><small>Fragment del document</small></div><hr><small>ENUNCIAT</small><p class="document"><span class="${tab===1?'fragment':''} ${tab===1&&mark===1?'selected':''}">Explica per què van créixer les ciutats industrials.</span></p><small>RESPOSTA D’EN POL</small><p class="document">A la fàbrica calien més treballadors.</p><p class="document"><span class="${tab===1?'fragment':''} ${tab===1&&mark===2?'selected':''}">Moltes famílies van marxar del camp a la ciutat.</span></p><p class="document">Per això es van construir nous habitatges.</p>${tab===1?'<small>El fons groc identifica fragments inserits de cop.</small>':''}</article><section class="panel dark stack">${tabs(['Resum','Text','Sessions'],'tab',tab)}${details[tab]}</section></div><div class="row spread bottom"><small>Simulador didàctic inspirat en <a target="_blank" rel="noopener" href="https://felipsarroca.github.io/util-apps/Traces/">Traces</a>. La interfície real pot variar.</small>${go('Torna a l’índex','index','soft')}</div>`
}
// These are public, ungraded practice examples. Never use them for certification.
const examples=[
['Què mostra el segon bloc?',['La frase s’ha inserit de cop. Cal aclarir-ne l’origen.','La frase prové d’un xat perquè consta com a enganxada.','La frase és original perquè després s’ha revisat.'],0,'El patró d’inserció no identifica la font. Pot venir d’un esborrany propi.'],
['En Pol es queda en blanc. Avalues la relació entre causes i conseqüències. Què li proposes?',['Repetir literalment la frase perquè demostri que la recorda.','Representar amb fletxes la relació entre fàbriques, feina i població.','Descriure el temps que ha dedicat a redactar cada apartat.'],1,'Una relació causal es pot demostrar amb un esquema si l’expressió oral no és el criteri.'],
['Què vol dir que constin dos minuts de treball actiu?',['Ha trigat dos minuts a resoldre tota la tasca.','Va començar la tasca exactament dos minuts abans de lliurar-la.','El document mostra dos minuts actius. Pot haver treballat en paper.'],2,'El registre no recull la feina prèvia fora del document.'],
['Quina dada et permet distingir l’enunciat d’una resposta?',['La coincidència amb la consigna que vas proporcionar.','El percentatge global enganxat.','La durada de la sessió.'],0,'Contrasta el contingut del fragment amb la consigna original.'],
['En Pol aporta la llibreta. Quina pregunta comprova si sap transferir la idea?',['En quina data vas fer el primer esborrany?','Quantes frases de la llibreta has mantingut?','Què podria canviar al barri si les fàbriques tanquessin?'],2,'Una condició nova obliga a aplicar la relació que s’està avaluant.']
];
const extra=[
['Un altre document conté una citació enganxada. Quina conclusió és defensable?',['El volum enganxat permet saber si s’ha fet servir IA.','Cal comparar la citació amb la font i el permís de la tasca.','Les cometes garanteixen que la cita és exacta.'],1,'Cal comprovar què s’ha incorporat i en quines condicions.'],
['Una alumna pot explicar la causa però li costa escriure en català. Avalues el raonament històric. Què fas?',['Li demano una altra còpia del text.','Valoro la quantitat de vocabulari tècnic.','Li proposo ordenar fets i justificar la relació amb una explicació breu.'],2,'El suport ha de conservar el raonament que avalues.'],
['La sessió és breu i no hi ha esborrany visible. Què falta saber?',['Si la preparació s’ha fet en un altre suport.','Quina nota mitjana té el grup.','Quants minuts han trigat els altres.'],0,'Cal aclarir la preparació prèvia del treball.'],
['En una tasca cooperativa, un membre ha escrit poc. Què comproves?',['Si ha escrit menys que la mitjana.','Quina decisió ha pres i quina font ha revisat.','Si ha estat l’últim a editar.'],1,'El volum de text no recull totes les aportacions.'],
['Com comproves que entén una gràfica de població?',['Que copiï els valors originals.','Que llegeixi el títol sense mirar.','Que expliqui com variaria la conclusió si baixés la població.'],2,'Canviar una dada permet observar com revisa la interpretació.']
];
const bank=()=>state.variant?extra:examples;
function quiz(){
 if(state.mark!==2)return lab();
 const i=state.step,[q,opts]=bank()[i];
 return `${title('Pràctica de mostra   /   Decisió '+(i+1)+' de 5','Què pots concloure?')}<div class="grid result">${art('pol','En Pol comenta el treball amb una companya')}<section class="panel stack"><small>${i<2?'Criteri imprescindible':'Aplicació'}</small><h3>${q}</h3>${opts.map((a,j)=>`<button class="choice" data-action="opt-${j}" aria-pressed="${state.answers[i]===j}">${a}</button>`).join('')}<div class="row spread">${i?btn('Enrere','prev','soft'):go('Revisa el text','traces','soft')}<button class="primary" data-action="advance" ${state.answers[i]==null?'disabled':''}>${i===4?'Revisa el resultat':'Continua'}</button></div></section></div>`
}
function result(){
 if(!state.review)return index();
 const {score,miss,critical}=state.review,ok=score>=4&&!critical;
 return `${title('Retorn   /   Pràctica sense registre',ok?'Has superat la pràctica':'Què et falta comprovar?')}<div class="grid result">${art('llibreta','En Pol ensenya un esborrany de la seva llibreta')}<div class="panel stack"><div class="row"><span class="badge">${score} de 5 encerts</span><span class="badge ${critical?'amber':''}">${critical?'Criteris imprescindibles pendents · '+critical:'Criteris imprescindibles assolits'}</span></div><p>${ok?'Has aplicat els criteris al cas. La mostra no modifica el registre del curs.':'Calen quatre encerts i les dues decisions imprescindibles.'}</p>${miss.map(i=>'<p><b>'+ (i+1)+'.</b> '+bank()[i][3]+'</p>').join('')}<div class="callout">${caption('Una pregunta per a la conversa')}<i>«Com vas preparar aquesta conclusió?»</i></div><div class="row">${btn('Practica amb un altre cas','retry')}${go('Revisa el document','traces','soft')}</div></div></div>`
}
const cohort=Array.from({length:24},(_,i)=>({id:'Docent '+String(i+1).padStart(2,'0'),n:i===1?4:i===2?0:i===0||i<17?7:i<22?i-16:0}));
const statusOf=n=>n===7?'Completada':n?'En curs':'Pendent d’iniciar';
function admin(){return `${title('Coordinació   /   Dades fictícies','Seguiment de la formació')}<div class="stats">${['Docents inscrits','Han acabat','En curs','Pendents d’iniciar'].map((l,i)=>`<div class="panel row ${i===1?'dark':''}"><h2>${i===0?cohort.length:cohort.filter(v=>statusOf(v.n)===['','Completada','En curs','Pendent d’iniciar'][i]).length}</h2>${l}</div>`).join('')}</div><div class="panel tablebox"><div class="row spread"><h3>Participants</h3><div class="row"><input aria-label="Cerca un docent fictici" id="search" placeholder="Cerca un docent" maxlength="24"><select aria-label="Estat" id="filter">${['Tots','Completada','En curs','Pendent d’iniciar'].map(l=>'<option '+(state.filter===l?'selected':'')+'>'+l+'</option>').join('')}</select></div></div><table><thead><tr><th>Compte</th><th>Mòduls</th><th>Estat</th><th>Data</th></tr></thead><tbody></tbody></table><div class="row spread bottom"><small id="range" aria-live="polite"></small><div class="row">${btn('Anterior','back','soft')}${btn('Següent','more','soft')}</div></div></div>`}
function rows(){
 const items=cohort.filter(v=>(state.filter==='Tots'||statusOf(v.n)===state.filter)&&v.id.toLowerCase().includes(state.search.toLowerCase().trim()));
 const i=state.page*3;
 $('tbody').innerHTML=items.slice(i,i+3).map(v=>`<tr><td>${v.id}</td><td><progress aria-label="Mòduls superats" value="${v.n}" max="7"></progress>${v.n}/7</td><td><span class="badge ${v.n===7?'':v.n?'amber':'grey'}">${statusOf(v.n)}</span></td><td>${v.n===7?'12/12/26':'—'}</td></tr>`).join('');
 $('#range').textContent=items.length?(i+1)+'–'+Math.min(i+3,items.length)+' de '+items.length:'Cap coincidència';
 $('[data-action=back]').disabled=i===0;$('[data-action=more]').disabled=i+3>=items.length
}
const views={entrada,index,miae,traces:lab,prova:quiz,retorn:result,seguiment:admin};
function render(focus){
 if(dialog.open)dialog.close();
 let key=location.hash.slice(1);
 if(!Object.hasOwn(views,key))key='entrada';
 const active=['prova','retorn'].includes(key)?'traces':key;
 $('nav').innerHTML=key==='entrada'?'':Object.entries({index:'Recorregut',miae:'MIAE',traces:'Traces'}).map(([k,v])=>`<a href="#${k}" ${k===active?'aria-current="page"':''}>${v}</a>`).join('');
 $('#perfil').textContent=key==='seguiment'?'Vista docent':'Mostra de coordinació';
 main.innerHTML=views[key]();
 if(key==='seguiment'){
  $('#search').value=state.search;
  $('#search').oninput=e=>{state.search=e.target.value;state.page=0;rows()};
  $('#filter').onchange=e=>{state.filter=e.target.value;state.page=0;rows()};rows()
 }
 if(focus&&document.querySelector('[data-action="'+focus+'"]'))$('[data-action="'+focus+'"]').focus({preventScroll:true});
 else {main.focus({preventScroll:true});window.scrollTo(0,0)}
}
function challenge(){
 modal('L’etiqueta diu «Entrenadora»',`<div class="stack"><p>El xat planteja una objecció. Després, en Pol i el xat elaboren junts una nova conclusió. Com ho classificaries?</p>${btn('És nivell 4 en tots dos casos i queda permès.','test-0','choice')}${btn('És cocreació al MIAE i excedeix el permís d’aula.','test-1','choice')}${btn('És nivell 5 perquè hi ha una conclusió nova.','test-2','choice')}<p role="status" id="why"></p></div>`)
}
function handle(a){
 const [act,num]=a.split('-'),n=Number(num);
 switch(act){
 case 'mod': if(n===1||n===4){location.hash=n===1?'miae':'traces';return}
 modal(modules[n],'<p>'+outcomes[n]+'</p><p>'+(n>4?'Al curs complet caldrà superar el qüestionari anterior. ':'')+'Aquesta mostra inclou una pràctica dels mòduls 2 i 5.</p>');return;
 case 'carpeta':modal('La meva carpeta','<p>Pregunta de comprovació per a Socials</p><p><b>Què canviaria al barri si les fàbriques tanquessin?</b></p><p>Accepta un esquema que connecti oferta de feina, població i habitatge.</p><p>'+btn('Descarrega la pauta','save')+'</p>');return;
 case 'save':{const l=document.createElement('a');l.href='data:text/plain;charset=utf-8,'+encodeURIComponent([...document.querySelectorAll('#detall p')].slice(0,3).map(p=>p.textContent).join('\n\n'));l.download='Pauta de Socials.txt';l.click();return}
 case 'repte':challenge();return;
 case 'test':$('#why').textContent=['El número coincideix, però l’etiqueta només permet entrenar-se amb preguntes o revisions.','Correcte. Tots dos construeixen la conclusió. L’etiqueta només permet practicar o revisar.','En el nivell 5 del MIAE, la persona supervisa el producte generat sense cocrear-lo.'][n];return;
 case 'level':state.level=n;break;
 case 'tab':state.tab=n;break;
 case 'next':state.mark=state.mark%2+1;break;
 case 'opt':state.answers[state.step]=n;break;
 case 'prev':state.step--;render();return;
 case 'advance':
  if(state.answers[state.step]==null)return;
  if(state.step<4){state.step++;render();return}
  {const miss=bank().map((q,i)=>state.answers[i]!==q[2]?i:-1).filter(i=>i>=0);
  state.review={score:5-miss.length,miss,critical:miss.filter(i=>i<2).length};location.hash='retorn';return}
 case 'retry':state.step=0;state.answers=[];state.variant=1-state.variant;state.review=null;state.tab=1;state.mark=0;location.hash='traces';return;
 case 'more':case 'back':state.page+=act==='more'?1:-1;rows();return;
 default:return
 }
 render(a)
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(el)handle(el.dataset.action)});
$('#perfil').onclick=()=>location.hash=location.hash==='#seguiment'?'index':'seguiment';
$('#info').onclick=()=>modal('Sobre la mostra','<p>Prototip local per revisar el disseny i les activitats. Els perfils i el progrés són ficticis. No es recullen dades personals ni es registren resultats.</p><p>Explora els sis nivells, posa’t a prova i investiga el cas d’en Pol a Traces. El tauler de coordinació és una demostració independent.</p><p>Fonts de Juan José de Haro · <a href="https://jjdeharo.github.io/miae/" target="_blank" rel="noopener">MIAE 2.1</a> i <a href="https://metaceval.github.io/" target="_blank" rel="noopener">Metaceval</a>. Adaptacions sota CC BY-SA 4.0.</p>');
new ResizeObserver(()=>document.documentElement.style.setProperty('--foot',$('footer').offsetHeight+'px')).observe($('footer'));
window.addEventListener('hashchange',()=>render());render();
