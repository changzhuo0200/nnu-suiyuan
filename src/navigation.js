import {ripple} from './water.js'
import {height} from './land.js'
import * as T from 'three'
import {clearEye} from './safety.js'
import {scene,V,flow,wind,time,smooth,growth,winter} from './world.js'

export function navigate(canvas,controls,camera,actions){
 const cast=new T.Raycaster(),up=new V(0,1,0)
 const models=[],leaves=[]
 scene.traverse(o=>{
  if(!o.isMesh)return
  if(o.geometry.attributes.center){leaves.push(o.geometry.attributes);return}
  if(o.name==='pond'||(!o.geometry.isInstancedBufferGeometry&&o.geometry.attributes.position.count>=24))models.push(o)
 })
 function hit(e,canopy=true){
  cast.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera)
  const ray=cast.ray
  const ground=ray.intersectPlane(new T.Plane(up,0),new V())
  let reach=Infinity
  const obj=cast.intersectObjects(models,false)[0]
  let p=ground,kind='floor'
  if(obj&&obj.distance<reach+.12){
   p=obj.point.clone();reach=obj.distance;kind=obj.object.name==='pond'?'pool':obj.object.name==='terrain'?'floor':'wall'
  }
  if(canopy&&camera.position.y<35){
   const pt=new V(),d=new V()
   for(const {center,param} of leaves)for(let i=0;i<center.count;i++){
    pt.fromBufferAttribute(center,i)
    const t=d.subVectors(pt,ray.origin).dot(ray.direction)
    if(t<.42||t>reach||t>40||pt.y<1.05)continue
    if(d.lengthSq()-t*t<param.getX(i)**2*.093){
     p=pt.clone();reach=t;kind='leaf'
    }
   }
  }
  return p&&{p,kind,reach}
 }
 let velocity=0,pivot,gesture,zoomAt=0
 canvas.addEventListener('wheel',e=>{
  if(!controls.enabled)return
  e.stopImmediatePropagation();e.preventDefault();actions.cancel()
  const now=performance.now()
  if(now-zoomAt>170||!pivot){
   const obj=hit(e,false)
   pivot=obj&&obj.reach<1200?obj.p:controls.target.clone()
  }
  zoomAt=now
  velocity=T.MathUtils.clamp(velocity+e.deltaY*(e.deltaMode? .006:.00137),-.66,.66)
 },{passive:false,capture:true})
 controls.addEventListener('start',()=>{velocity=0;actions.cancel()})
 canvas.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0){gesture=null;return}
  gesture={x:e.clientX,y:e.clientY,t:performance.now(),start:hit(e),max:0}
 })
 canvas.addEventListener('pointermove',e=>{
  if(!gesture||!e.isPrimary)return
  gesture.max=Math.max(gesture.max,Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y))
 })
 canvas.addEventListener('pointercancel',()=>gesture=null)
 canvas.addEventListener('pointerup',e=>{
  if(!gesture||!gesture.start)return
  const {start:{p,kind},x,y,t,max}=gesture;gesture=null
  const dx=e.clientX-x,dy=e.clientY-y,dt=performance.now()-t
  if(!controls.enabled&&max>5)return
  if(max>5&&(dt>530||max>180))return
  if(controls.enabled&&camera.position.y>65){if(max<6)actions.visit(p);return}
  const dir=camera.getWorldDirection(new V());dir.y=0;dir.normalize()
  const sideways=dir.clone().cross(up)
  if(max>4)dir.multiplyScalar(-dy).addScaledVector(sideways,dx).normalize()
  else dir.multiplyScalar(.76).addScaledVector(sideways,(x/innerWidth-.5)*1.12).normalize()
  const strength=max>4?Math.min(2.35,.48+max/Math.max(38,dt)*2.2):Math.min(1.92,.76+dt*.00154)
  if(kind==='pool')ripple(p,dir,strength)
  flow.value.set(dir.x*strength,p.y,dir.z*strength)
  wind.value.set(p.x,p.z,0,time.value)
  if(kind==='floor'||p.y<height(p.x,p.z)+.26){
   if(Math.abs(p.x)<30.5&&p.z>3&&p.z<50)actions.fly(p,strength)
  }else if(kind==='wall'&&max<5&&p.y>height(p.x,p.z)+1.25&&p.y<height(p.x,p.z)+12.5)actions.light(p)
  actions.note(Math.floor(5*x/innerWidth))
 })
 canvas.addEventListener('dblclick',e=>{
  if(!controls.enabled)return
  if(camera.position.y>65)return
  const obj=hit(e,false)
  if(obj&&obj.reach>3&&obj.reach<300)actions.focus(obj.p)
 })
 const prior=camera.position.clone(),next=new V()
 function pilot(dt,moving){
  if(moving)velocity=0
  if(Math.abs(velocity)>.0005){
   const step=velocity*(1-Math.exp(-dt*11))
   velocity-=step
   let scale=Math.exp(step)
   const range=controls.getDistance()
   if(range*scale>controls.maxDistance||range*scale<controls.minDistance)scale=1
   const anchor=step<0?pivot:controls.target
   // Orbit distance alone can be misleading when the target is behind a wall.
   if(step<0)scale=Math.max(scale,Math.min(1,4.6/Math.max(.01,camera.position.distanceTo(anchor))))
   camera.position.sub(anchor).multiplyScalar(scale).add(anchor)
   if(step<0)controls.target.lerp(anchor,1-scale)
   else if(range>47)camera.position.y+=step*Math.min(190,range*.66)
  }
  controls.rotateSpeed=T.MathUtils.clamp(12/controls.getDistance(),.235,.72)
  controls.dampingFactor=1-Math.exp(-dt*9.6)
  controls.update(dt)
  const p=camera.position
  const len=p.distanceTo(prior)
  if(!moving&&len>.65&&len<95){
   next.copy(p);p.copy(prior)
   const n=Math.ceil(len/.61)
   for(let i=0;i<n;i++){
    p.lerp(next,1/(n-i))
    const x=p.x,z=p.z,y=p.y
    clearEye(p)
    if(Math.abs(x-p.x)+Math.abs(z-p.z)+Math.abs(y-p.y)>.08){velocity=0;break}
   }
  }else clearEye(p)
  prior.copy(p)
  camera.lookAt(controls.target)
 }
 pilot.sync=()=>{prior.copy(camera.position);velocity=0;pivot=null}
 return pilot
}
