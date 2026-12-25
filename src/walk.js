import * as T from 'three'
import {V} from './world.js'
import {floorAt,height} from './land.js'
import {safe} from './safety.js'

// Waypoints are in the local lawn coordinate system. Follow the bridge segments
// exactly, rounding only the look direction near each bend.
import {route} from './route.js'
const distances=[0]
for(let i=1;i<route.length;i++)distances.push(distances[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]))
export const total=distances.at(-1)
export function sample(d){
 d=Math.max(0,Math.min(total,d))
 let j=1
 while(distances[j]<d)j++
 const a=route[j-1],b=route[j],t=(d-distances[j-1])/(distances[j]-distances[j-1])
 return new V(a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t)
}
const keys=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'])
export function walking(canvas,camera,controls,stopTravel,speed){
 const $=id=>document.getElementById(id)
 let active=false,auto=false,distance=0,yaw=0,pitch=0,drag=null,joystick=null
 let resumable=false,hold=0,stop=0
 const held=new Set(),velocity=new V(),stick=new T.Vector2()
 const eye=camera.position,dir=new V(),up=new V(0,1,0)
 function clear(){held.clear();velocity.set(0,0,0);stick.set(0,0);drag=joystick=null;amount()}
 function amount(){$('nub').style.transform='translate('+stick.x*25+'px,'+stick.y*25+'px)'}
 if(new URLSearchParams(location.search).has('verify')){
  for(let d=0;d<=total;d+=.1){
   const p=sample(d)
   if(!safe(p.x,p.z))throw Error('导览路线与通行范围冲突 '+p.x+', '+p.z)
  }
 }
 function ui(){
  $('walk').setAttribute('aria-pressed',active)
  $('tour').setAttribute('aria-pressed',auto)
  $('tour').title=auto?'暂停并自由行走':resumable?'回到路线并继续':'从一号门出发'
  document.body.classList.toggle('walking',active)
  document.body.classList.toggle('touring',auto)
  $('tourText').textContent=auto?'暂停':resumable?'继续':'导览'
  $('walk').title=auto?'切换到自由行走':active?'退出步行':'步行探索'
 
 }
 function look(){
  camera.rotation.set(pitch,yaw,0,'YXZ')
  camera.getWorldDirection(dir)
  controls.target.copy(eye).addScaledVector(dir,9)
 }
 function enter(tour=false){
  stopTravel();clear()
  if(!active){
   camera.getWorldDirection(dir)
   yaw=Math.atan2(-dir.x,-dir.z);pitch=.06
   if(eye.y-height(eye.x,eye.z)>26){
    const centre=controls.target.clone()
    for(let r=0;r<65;r+=2){
     const x=centre.x+Math.sin(yaw)*r,z=centre.z+Math.cos(yaw)*r
     if(safe(x,z)){eye.set(x,0,z);break}
    }
   }
   if(!safe(eye.x,eye.z)){
    for(let r=.5;r<55;r+=.5){
     const x=eye.x+r*Math.sin(yaw),z=eye.z+r*Math.cos(yaw)
     if(safe(x,z)){eye.set(x,0,z);break}
    }
   }
  }
  if(tour){
   if(!resumable){distance=stop=hold=0;yaw=0;pitch=.12}
   else if(Math.hypot(eye.x-sample(distance).x,eye.z-sample(distance).z)>8){
    const p=sample(distance),q=sample(distance+4)
    yaw=Math.atan2(p.x-q.x,p.z-q.z);pitch=.055
   }
   eye.copy(sample(distance));resumable=true
  }else if(!safe(eye.x,eye.z))eye.copy(sample(0))
  eye.y=floorAt(eye.x,eye.z)+1.66
  active=true;auto=tour;controls.enabled=false;look();ui()
 }
 function leave(){
  if(!active)return
  clear();active=auto=resumable=false
  controls.enabled=true;controls.enableDamping=false;controls.update();controls.enableDamping=true;ui()
 }
 function manual(){if(auto){auto=false;ui()}}
 $('walk').onclick=()=>auto?manual():active?leave():enter()
 $('tour').onclick=()=>auto?manual():enter(true)
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return
  if(e.code==='KeyF'&&!e.repeat){$('walk').click();return}
  if(!active)return
  if(e.code==='Escape'){if($('list').hidden)leave();return}
  if(!keys.has(e.code))return
  e.preventDefault();e.stopImmediatePropagation();manual();held.add(e.code)
 },true)
 window.addEventListener('keyup',e=>held.delete(e.code))
 window.addEventListener('blur',clear)
 canvas.addEventListener('pointerdown',e=>{
  if(!active||drag||e.button!==0)return
  manual();canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,id:e.pointerId}
 })
 canvas.addEventListener('pointermove',e=>{
  if(!active||drag?.id!==e.pointerId)return
  yaw-=(e.clientX-drag.x)*.0041
  pitch=T.MathUtils.clamp(pitch-(e.clientY-drag.y)*.0039,-1.31,1.31)
  drag.x=e.clientX;drag.y=e.clientY
 })
 for(const k of ['pointerup','pointercancel','lostpointercapture']){
  canvas.addEventListener(k,e=>{if(drag?.id===e.pointerId)drag=null})
  $('pad').addEventListener(k,e=>{if(e.pointerId===joystick){joystick=null;stick.set(0,0);amount()}})
 }
 const setStick=e=>{
  const r=$('pad').getBoundingClientRect()
  stick.set((e.clientX-r.left-r.width/2)/32,(e.clientY-r.top-r.height/2)/32).clampLength(0,1)
  stick.setLength(Math.max(0,(stick.length()-.12)/.88));amount()
 }
 $('pad').onpointerdown=e=>{if(joystick!==null)return;manual();joystick=e.pointerId;$('pad').setPointerCapture(joystick);setStick(e)}
 $('pad').onpointermove=e=>{if(e.pointerId===joystick)setStick(e)}
 canvas.addEventListener('wheel',e=>{
  if(!active)return
  e.preventDefault();manual()
  velocity.addScaledVector(new V(Math.sin(yaw),0,Math.cos(yaw)),T.MathUtils.clamp(e.deltaY*.043,-5,5)).clampLength(0,9)
 },{passive:false})
 const down=(a,b)=>Number(held.has(a)||held.has(b))
 // Pause at real viewpoints, with an eased turn toward the point of interest.
 const stops=[[185,9.7,178,1.3,'随园石'],[158,12,155,1.55,'旧址碑'],[65,0,51.16,2.6,'校训石'],[27,0,-12,5.6,'大草坪'],[-12,44,-12,2.14,'红色连廊'],[-42,2,-52,1.4,'德风园'],[-52,-1,-14,4.3,'100号楼'],[-119,5,-186,6.8,'中大楼前阶']]
 function update(dt){
  dt*=speed()

  if(auto){
   const tick=dt*(location.search.includes('verify')?6:1)
   const mark=stops[stop],gap=mark?eye.z-mark[0]:100
   if(hold>0){
    hold-=tick
    if(hold<=0)stop++
   }else{
    const pace=eye.z>75?4.15:eye.z< -34&&eye.z> -61?1.42:eye.z< -99?1.91:2.98
    distance=Math.min(total,distance+tick*pace*(.43+.57*T.MathUtils.smoothstep(gap,0,5)))
    if(mark&&sample(distance).z<=mark[0]+.015)hold=mark[0]===-52?4.2:2.7
   }
   const here=sample(distance),next=sample(distance+5),ahead=sample(distance+14)
   eye.x=here.x;eye.z=here.z
   const place=eye.z>187?'一号门':eye.z>70?'梧桐大道':eye.z>0?'大草坪':eye.z> -26?'红色连廊':eye.z> -76?'德风园':eye.z> -143?'中大楼前阶':'文学院'
   if(gap>=1&&$('current').textContent!==place)$('current').textContent=place
   let angle=Math.atan2(here.x-next.x,here.z-next.z)
   let tilt=.025+Math.atan((floorAt(ahead.x,ahead.z)-floorAt(here.x,here.z))/14)
   if(eye.z>195)tilt=.15
   if(eye.z<55&&eye.z>8)angle=Math.atan2(eye.x,eye.z+12)
   if(eye.z< -142){angle=0;tilt=.13}
   if(mark&&gap<7){
    const blend=1-T.MathUtils.smoothstep(gap,0,7)
    const dx=eye.x-mark[1],dz=eye.z-mark[2],target=Math.atan2(dx,dz)
    angle+=blend*Math.atan2(Math.sin(target-angle),Math.cos(target-angle))
    tilt+=blend*(Math.atan2(mark[3]+height(mark[1],mark[2])-eye.y,Math.hypot(dx,dz))-tilt)
    if(gap<1&&$('current').textContent!==mark[4])$('current').textContent=mark[4]
   }
   yaw+=Math.atan2(Math.sin(angle-yaw),Math.cos(angle-yaw))*(1-Math.exp(-dt*2.35))
   pitch+=(tilt-pitch)*(1-Math.exp(-dt*2.2))
   if(distance===total){resumable=false;manual()}
  }else{
   const a=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+stick.x,b=down('KeyS','ArrowDown')-down('KeyW','ArrowUp')+stick.y
   const target=dir.set(a,0,b).clampLength(0,1).applyAxisAngle(up,yaw).multiplyScalar(down('ShiftLeft','ShiftRight')?6.1:3.3)
   velocity.lerp(target,1-Math.exp(-dt*10))
   const steps=Math.ceil(dt*velocity.length()/.11)
   for(let i=0;i<steps;i++){
    const x=eye.x+velocity.x*dt/steps,z=eye.z+velocity.z*dt/steps
    if(safe(x,eye.z))eye.x=x
    if(safe(eye.x,z))eye.z=z
   }
  }
  const floor=floorAt(eye.x,eye.z)
  if(location.search.includes('verify'))canvas.dataset.pose=[eye.x,floor,eye.z,distance].map(n=>n.toFixed(2)).join(',')
  eye.y=Math.max(floor+1.42,eye.y+(floor+1.66-eye.y)*(1-Math.exp(-dt*13)))
  look()
 }
 return {get active(){return active},leave,update,manual}
}
