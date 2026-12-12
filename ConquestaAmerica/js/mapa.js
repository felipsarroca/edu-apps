const zones = {
  cortes: [[19.62,-96.8,46,'Totonacs'],[19.54,-98.15,32,'Tlaxcalteques'],[19.4,-99.1,43,'Triple Aliança']],
  pizarro: [[-6.8,-78.4,135,'Tahuantinsuyu'],[-12,-75.3,80,'Huanques'],[-2.55,-78.95,62,'Canyaris']],
  cabeza: [[29.7,-95.7,100,'Pobles del golf'],[28,-106.5,160,'Serra Mare Occidental']],
  desoto: [[30.45,-84.2,76,'Apalatxes'],[34.1,-80.6,64,'Cofitachequi'],[34.1,-90.9,120,'Pobles del Mississipí']],
  valdivia: [[-23,-68.3,100,'Atacama'],[-30,-70.9,80,'Diaguites'],[-38.4,-72.6,156,'Maputxes']]
}
const icons = {
  mar:'M2 23H30L25 29H8ZM16 2V21H5ZM19 6L28 21H19Z',
  riu:'M1 21Q16 25 31 21L26 27H6ZM9 8L24 29L21 30L7 10ZM17 10L29 27L27 29L15 12Z',
  terra:'M11 2a3 3 0 1 0 .1 0M8 9h6l4 7-2 2-3-4v5l5 10-4 1-4-9-3 9H3l4-13V9ZM23 7a2.6 2.6 0 1 0 .1 0M20 13h6v7l5 9h-4l-4-7-2 7h-3l2-10Z'
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const divIcon = (className,html,size=0)=>L.divIcon({className,html,iconSize:[size,size]})
function route(v,i){
  const e=v.episodis[i]
  let path=[...(i?[v.episodis[i-1].ruta.at(-1)]:[]),...e.ruta]
  // Arrodonim només els trams marítims, preservant els ports als extrems.
  if(e.mode.startsWith('mar')&&path.length>2){
    for(let j=0;j<3;j++){
      const rounded=[path[0]]
      for(let k=1;k<path.length-1;k++){
        for(const neighbour of [path[k-1],path[k+1]]){
          rounded.push(path[k].map((x,m)=>.84*x+.16*neighbour[m]))
        }
      }
      path=[...rounded,path.at(-1)]
    }
  }
  return path
}

function travel(layer,path,mode){
  const symbol = '<svg aria-hidden="true" viewBox="0 0 32 32"><path fill="currentColor" d="'+icons[mode.replace('?','')]+'"/></svg>'
  const dot = L.marker(path[0],{icon:divIcon('traveller',symbol,34),interactive:false,keyboard:false,zIndexOffset:3000}).addTo(layer)
  const dist=[0]
  for(let i=1;i<path.length;i++) dist.push(dist.at(-1)+L.latLng(path[i-1]).distanceTo(path[i]))
  const start=performance.now()
  function frame(t){
    if(!layer.hasLayer(dot))return
    const d=Math.max(0,(t-start)/2400)*dist.at(-1)
    const i=dist.findIndex(x=>x>d)
    if(i<1){layer.removeLayer(dot);return}
    const k=(d-dist[i-1])/(dist[i]-dist[i-1])
    dot.setLatLng(path[i].map((x,j)=>path[i-1][j]*(1-k)+x*k))
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

export function creaMapa(onStep){
  const map=L.map('map',{keyboard:false,minZoom:1,maxZoom:11,zoomSnap:.25,zoomDelta:.5,zoomControl:false,worldCopyJump:false})
    .setView([15,-82],3)
  L.control.zoom({zoomInTitle:'Apropa',zoomOutTitle:'Allunya'}).addTo(map)
  map.attributionControl.setPrefix('Leaflet')
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}',{
    maxNativeZoom:8,maxZoom:11,attribution:'© Esri, US National Park Service'
  }).addTo(map)
  const defs=document.createElementNS('http://www.w3.org/2000/svg','svg')
  defs.setAttribute('width','0')
  defs.setAttribute('height','0')
  defs.style.position='absolute'
  defs.innerHTML='<defs><radialGradient id="area"><stop stop-color="#b47218"/><stop offset="1" stop-color="#b47218" stop-opacity="0"/></radialGradient></defs>'
  map.getContainer().append(defs)
  const layer=L.layerGroup().addTo(map), labels=L.layerGroup().addTo(map)
  const key=L.control({position:'bottomleft'})
  key.onAdd=()=>{
    const el=L.DomUtil.create('div','key')
    el.innerHTML='<i></i> Itinerari documentat <i></i> Tram incert · Àrees orientatives'
    return el
  }
  key.addTo(map)
  let current, bounds, maxZoom, occupied=[], names=[], pins=[]
  function label(){
    labels.clearLayers()
    const size=map.getSize()
    // Prioritat a l’etapa seleccionada. Els altres punts reapareixen en apropar el mapa.
    occupied=[]
    for(const pin of pins){
      const pos=pin.getLatLng(), xy=map.latLngToContainerPoint(pos)
      const visible=occupied.every(p=>map.latLngToContainerPoint(p).distanceTo(xy)>32)
      pin.getElement().hidden=!visible
      if(visible)occupied.push(pos)
    }
    const boxes=occupied.map(pos=>map.latLngToContainerPoint(pos)).map(({x,y})=>[x-17,y-17,x+17,y+17])
    for(const [pos,text,style] of names){
      if(style==="place"&&!occupied.some(p=>p.equals(pos)))continue
      const {x,y}=map.latLngToContainerPoint(pos)
      const w=text.length*4.1+10
      for(const dy of [-32,32,-58,58]){
        const cy=y+dy
        if(x-w<8||x+w>size.x-8||cy<16||cy>size.y-52||(x-w<55&&cy<92))continue
        if(boxes.some(([a,b,c,d])=>a<x+w&&c>x-w&&b<cy+12&&d>cy-12))continue
        boxes.push([x-w,cy-12,x+w,cy+12])
        L.marker(pos,{interactive:false,keyboard:false,icon:divIcon(style,'<span style="top:'+dy+'px">'+text+'</span>')}).addTo(labels)
        break
      }
    }
  }
  map.on('moveend',label)
  function fit(animate=false){
    map.invalidateSize({pan:false})
    map.stop().fitBounds(bounds,{paddingTopLeft:[42,42],paddingBottomRight:[42,62],maxZoom,animate,duration:.55})
    label()
  }
  new ResizeObserver(()=>{if(map.getContainer().clientWidth&&bounds)fit()}).observe(map.getContainer())
  return (list,n)=>{
    map.stop()
    map.invalidateSize({pan:false})
    const all=list.length>1, v=list[0], active=v.episodis[n-1]
    const animate=current===v&&!all&&!reduced.matches
    current=all?null:v
    layer.clearLayers()
    labels.clearLayers()
    occupied=[]; names=[]; pins=[]
    const points=list.flatMap(d=>d.episodis.flatMap(e=>e.ruta))
    bounds=L.latLngBounds(points)
    maxZoom=9
    if(!all){
      if(active){
        const path=route(v,n-1)
        const end=path.at(-1)
        // Enquadrem tot el tram i ampliem les estades en un mateix lloc.
        bounds=L.latLngBounds(path)
        if(bounds.getNorthEast().equals(bounds.getSouthWest()))bounds=L.latLngBounds(end,end).extend([end[0]+.16,end[1]+.18]).extend([end[0]-.16,end[1]-.18])
        names.push([end,active.lloc,'place active'])
      }
      if(v.id==='cortes'){
        // Esquema de la zona lacustre, anterior al drenatge de la conca.
        L.polygon([[19.57,-99.1],[19.6,-99.03],[19.54,-98.97],[19.5,-98.94],[19.42,-98.93],[19.34,-98.98],[19.37,-99.08],[19.35,-99.13],[19.46,-99.15],[19.49,-99.11]],{color:'#227899',weight:1,fillOpacity:.51,interactive:false}).addTo(layer)
        names.push([[19.52,-99.02],'Llac de Texcoco','region'])
      }
      for(const [lat,lon,r,name] of zones[v.id]){
        const halo=L.circle([lat,lon],{radius:r*1000,color:v.color,stroke:false,fillOpacity:.25,interactive:false}).addTo(layer)
        halo.getElement().style.fill='url(#area)'
        names.push([[lat,lon],name,'region'])
      }
    }
    for(const d of list){
      const groups=new Map()
      d.episodis.forEach((e,i)=>{
        const path=route(d,i), pos=path.at(-1), done=all||!active||i<n
        const options={interactive:false,lineJoin:'round',lineCap:'round'}
        L.polyline(path,{...options,color:'#fff',weight:all?5:7,opacity:done ? .8 : .36}).addTo(layer)
        L.polyline(path,{...options,color:d.color,weight:all?2.8:4,opacity:done?1:.36,dashArray:e.mode.endsWith('?')?'6 8':null}).addTo(layer)
        const key=pos.join()
        if(!groups.has(key))groups.set(key,[])
        groups.get(key).push(i+1)
      })
      if(all)continue
      for(const steps of groups.values()){
        const selected=steps.includes(n), num=selected?n:steps[0]
        const e=d.episodis[num-1],pos=e.ruta.at(-1)
        if(!selected)names.push([pos,e.lloc,'place'])
        const title=steps.map(s=>s+' · '+d.episodis[s-1].titol).join(' / ')
        const marker=L.marker(pos,{title,zIndexOffset:selected?2000:0,icon:divIcon('pin'+(selected?' selected':'')+(active&&num>n?' future':'')+(e.mode.endsWith('?')?' uncertain':''),String(num),selected?34:27)}).addTo(layer)
        if(selected)pins.unshift(marker)
        else pins.push(marker)
        marker.getElement().setAttribute('aria-label',title)
        marker.on('click',()=>onStep(steps[(steps.indexOf(n)+1)%steps.length]))
      }
    }
    fit(animate)
    if(active&&!reduced.matches){
      const path=route(v,n-1)
      travel(layer,path,active.mode)
    }
  }
}
