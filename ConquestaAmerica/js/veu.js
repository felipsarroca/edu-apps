export function reproductor(boto, avanca){
  let audio, timer, automatic=false, veu=false, ms
  const play='<path d="M7 4L20 12 7 20Z"/>', pause='<path d="M7 5V19M17 5V19" stroke-width="4"/>'
  const icon=path=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+path+'</svg>'
  function actualitza(){
    const playing=audio&&!audio.paused
    boto.innerHTML=icon(playing?pause:'<path d="M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20"/>')+(playing?'Pausa el relat':audio?.currentTime&&!audio.ended?'Reprèn el relat':'Escolta el relat')
    const auto=document.querySelector('#auto')
    if(auto){
      auto.innerHTML=icon(automatic?pause:play)
      auto.title=automatic?'Atura la reproducció automàtica':'Reproducció automàtica'
      auto.setAttribute('aria-label',auto.title)
      auto.setAttribute('aria-pressed',String(automatic))
    }
  }
  function programa(){
    clearTimeout(timer)
    if(automatic)timer=setTimeout(avanca,veu?1100:ms)
  }
  function parla(){
    clearTimeout(timer)
    const a=audio
    a.play().catch(()=>{
      if(a!==audio)return
      veu=false
      boto.textContent='Àudio no disponible · Torna-ho a provar'
      programa()
    })
  }
  function atura(){
    clearTimeout(timer)
    automatic=veu=false
    audio?.pause()
    actualitza()
  }
  boto.onclick=()=>{
    if(!audio.paused){atura();return}
    veu=true
    parla()
  }
  return {
    atura,
    carrega(src,paraules){
      clearTimeout(timer)
      audio?.pause()
      ms=Math.max(6000,paraules*380)
      const a=audio=new Audio(src)
      a.onplay=a.onpause=actualitza
      a.onended=()=>{if(audio===a){actualitza();programa()}}
      document.querySelector('#auto').onclick=()=>{
        if(automatic){atura();return}
        automatic=true
        if(veu&&!a.ended)parla()
        else {veu=false;programa()}
        actualitza()
      }
      actualitza()
      if(automatic)veu?parla():programa()
      else veu=false
    }
  }
}
