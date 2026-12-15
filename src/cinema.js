import {V,smooth} from './world.js'
import {height} from './land.js'
import {clearEye} from './safety.js'

// Each shot has an independent track. Cuts occur only at full occlusion.
const shots=[
 [1,[-1.55,2.56,213],[.42,2.15,207],[0,4.28,192]],
 [2,[.6,2.68,176],[.2,1.97,156],[0,4.16,95]],
 [37,[-1.6,1.71,65],[1.6,1.55,62],[0,2.96,49]],
 [0,[16.12,2.61,61],[10.75,2.52,60],[0,5.5,-6]],
 [5,[24.86,2.07,-12],[32,2.29,-12],[47,2.44,-12]],
 [38,[16.2,2.12,-44],[12,1.74,-45],[2,1.27,-51]],
 [39,[-9,2.37,-57],[-4.6,2.09,-58],[0,4.42,-15]],
 [16,[5,1.77,-112],[5,1.72,-122],[5,6.58,-184]],
 [7,[3.1,2.22,-143],[7,1.97,-153],[5,6.81,-186]],
 [27,[62,62,53],[35,91,69],[1,1,23]]
]
function vector([x,y,z]){return new V(x,y+height(x,z),z)}
export function cinema(camera,controls,setup,season,select){
 const $=id=>document.getElementById(id)
 let mode='',elapsed=0,index=0,initial=0,eye,aim
 const veil=$('veil')
 function setMode(next){
  mode=next
  document.body.classList.toggle('filming',!!mode)
  for(const id of ['fixed','dolly','film'])$(id).setAttribute('aria-pressed',mode===id||id==='film'&&!!mode)
  $('film').title=mode?'退出展示':'两季展示'
 }
 function stop(){
  if(!mode)return
  veil.style.opacity=0;setMode('')
 }
 function start(next){
  if(mode===next){stop();return}
  delete $('current').dataset.take
  setup();initial=season();elapsed=0;index=0
  eye=camera.position.clone();aim=controls.target.clone()
  if(next==='dolly')veil.style.opacity=1
  else veil.style.opacity=0
  setMode(next)
 }
 $('film').onclick=()=>mode?stop():start('fixed')
 $('fixed').onclick=()=>start('fixed')
 $('dolly').onclick=()=>start('dolly')
 const interrupt=()=>{if(mode)stop()}
 for(const e of ['pointerdown','wheel'])controls.domElement.addEventListener(e,interrupt,true)
 window.addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
 function update(dt){
  if(!mode)return
  elapsed+=dt
  const duration=13
  if(elapsed>=duration){elapsed-=duration;index++}
  const phase=elapsed/duration
  const winter=initial^(index%2)^Number(phase>=.36)
  if(season()!==winter)select(winter)
  if(mode==='fixed'){
   camera.position.copy(eye);controls.target.copy(aim)
  }else{
   const [id,start,end,target]=shots[index%shots.length]
   const blend=smooth(phase)
   camera.position.lerpVectors(vector(start),vector(end),blend)
   controls.target.copy(vector(target))
   clearEye(camera.position)
   veil.style.opacity=1-smooth(Math.min(phase,1-phase)/.066)
   if($('current').dataset.take!==String(id)){
    $('current').dataset.take=id;select(null,id)
   }
  }
  camera.lookAt(controls.target)
 }
 return {get active(){return !!mode},stop,update}
}
