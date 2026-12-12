import {creaMapa} from './js/mapa.js'
import {reproductor} from './js/veu.js'

const $=s=>document.querySelector(s)
const home=$('#home'),atlas=$('#atlas'),cards=$('#cards'),nav=$('nav'),article=$('article')
const intro=[['objectiu','Objectiu'],['forces','Forces'],['aliances','Aliances i relacions']]
const balanc=[['dificultats','Dificultats'],['resultat','Resultat immediat'],['impacte','Impacte en els pobles americans'],['llegat','A llarg termini']]
let dades, mapa, actual, pas, retorn
const veu=reproductor($('#listen'),()=>pas<8?mostra(pas+1):veu.atura())
const color=v=>'style="--accent:'+v.color+'"'
const foto=(v,i)=>'<img src="art/'+v.id+'-'+i+'.webp" alt="">'
const blocs=(v,camps)=>camps.map(([k,t])=>'<section><h3>'+t+'</h3>'+v[k]+'</section>').join('')
const botoInici='<button id="back" aria-label="Torna a la portada" title="Portada"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12L12 3 22 12M5 10V21H10V15H14V21H19V10"/></svg></button>'

async function inici(){
  dades=await Promise.all(['1cortes','2pizarro','3cabeza','4desoto','5valdivia'].map(async f=>{
    const v=await (await fetch(f+'.json')).json()
    if(v.episodis.length!==7)throw Error(f)
    return v
  }))
  cards.innerHTML=dades.map((v,i)=>`<button ${color(v)} data-i="${i}">${foto(v,0)}
    <div><small>${v.anys}</small><strong>${v.nom}</strong><span>${v.titol}</span></div></button>`).join('')
  nav.innerHTML=botoInici+dades.map((v,i)=>`<button ${color(v)} data-i="${i}">${v.curt}</button>`).join('')+'<button data-i="5">Totes</button>'
  document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>obre(+b.dataset.i))
  $('#compare').onclick=()=>obre(5)
  $('#back').onclick=()=>{
    veu.atura()
    atlas.hidden=true;home.hidden=false
    retorn?.focus()
    if(scrollY && matchMedia('(max-height:480px)').matches)window.scrollTo(0,0)
  }
  $('#prev').onclick=()=>mostra(pas-1)
  $('#next').onclick=()=>pas===8?obre(5):mostra(pas+1)
  document.addEventListener('keydown',e=>{
    if(atlas.hidden||e.altKey||e.ctrlKey||e.metaKey)return
    if(e.key==='Escape')$('#back').click()
    if(!actual)return
    if(e.key==='ArrowRight'&&pas<8)mostra(pas+1)
    if(e.key==='ArrowLeft'&&pas>0)mostra(pas-1)
  })
}

function obre(i){
  veu.atura()
  if(!home.hidden)retorn=document.activeElement
  home.hidden=true;atlas.hidden=false
  actual=dades[i]
  atlas.classList.toggle('all',!actual)
  atlas.style.setProperty('--accent',actual?.color||'#155454')
  $('aside').hidden=!actual
  $('#timeline').hidden=!actual
  $('#table').hidden=!!actual
  nav.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===i)))
  nav.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  mapa??=creaMapa(mostra)
  if(actual){
    $('#timeline').innerHTML='<button id="auto"></button>'+['Inici',...actual.episodis.map(e=>e.data.match(/15\d\d/)[0]),'Balanç'].map((year,n)=>
      `<button class="step" title="${actual.episodis[n-1]?.titol||year}" aria-label="${n>0&&n<8?'Etapa '+n+' · ':''}${year}"><b>${n===0?'◆':n===8?'✓':n}</b><span>${year}</span></button>`).join('')
    document.querySelectorAll('.step').forEach((b,n)=>b.onclick=()=>mostra(n))
    mostra(0)
  }else{
    $('#table').innerHTML=[...dades].sort((a,b)=>a.anys.localeCompare(b.anys)).map(v=>{
      const [inici,fi]=v.anys.split('–').map(Number)
      return `<div ${color(v)}><h2>${v.curt}</h2><small>${v.anys}</small>
        <div class="years" aria-label="Període entre 1519 i 1553"><i style="margin-left:${100*(inici-1519)/34}%;width:${100*(fi-inici)/34}%"></i></div>
        ${v.comparacio.map((t,i)=>'<section><h3>'+['Objectiu','Efectius','Pobles','Resultat','Conseqüències'][i]+'</h3>'+t+'</section>').join('')}</div>`
    }).join('')
    $('#table').scrollTop=0
    mapa(dades)
  }
  window.scrollTo(0,0)
}

function mostra(n){
  pas=n
  const v=actual,e=v.episodis[n-1]
  const titol=e?.titol||(n?v.titol:v.nom)
  const info=e?'Etapa '+n+' de 7 · '+e.data:(n?'Balanç':'L’expedició')+' · '+v.anys
  article.innerHTML=foto(v,e?n:0)+`<div class="text"><small>${info}</small><h2>${titol}</h2>`+
    (e?`<div class="loc">${e.lloc}</div><p>${e.relat}</p>
      ${e.cita?'<blockquote>«'+e.cita+'»<cite>'+e.font+'</cite></blockquote>':''}
      <section class="view"><h3>Una altra mirada</h3>${e.mirada}</section>
      <section class="fact"><h3>${e.detall.startsWith('?')?'Fet o interpretació?':'Sabies que…?'}</h3>${e.detall.replace(/^\?/,'')}</section>`:blocs(v,n?balanc:intro))+'</div>'
  article.scrollTop=0
  $('#prev').disabled=!n
  $('#next').textContent=['Comença el recorregut','Continua','Continua','Continua','Continua','Continua','Continua','Balanç','Compara les expedicions'][n]+' →'
  document.querySelectorAll('.step').forEach((b,i)=>{
    b.classList.toggle('past',i<=n)
    b.setAttribute('aria-current',i===n?'step':'false')
  })
  mapa([v],n)
  veu.carrega('audio/'+v.id+'-'+n+'.mp3',article.innerText.split(/\s+/).length)
  if(matchMedia('(max-width: 840px), (max-height: 480px)').matches)window.scrollTo(0,0)
}
inici().catch(error=>{
  cards.textContent='No s’han pogut carregar les expedicions. Comprova la connexió i torna a obrir la pàgina.'
  console.error(error)
})
