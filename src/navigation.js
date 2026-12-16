import {ripple} from './water.js'
import {height,inPond} from './land.js'
import * as T from 'three'
import {clearEye} from './safety.js'
import {scene,V,flow,wind,time} from './world.js'

export function navigate(canvas,controls,camera,actions){
 const cast=new T.Raycaster(),up=new V(0,1,0)
 // Batches keep neighbouring primitives contiguous. Cull short index ranges
 // before testing triangles, without changing the renderer's draw ranges.
 const local=new T.Ray(),inverse=new T.Matrix4(),point=new V(),a=new V(),b=new V(),c=new V()
 function pickMesh(o){
  const {index,attributes:{position}}=o.geometry
  o.geometry.computeBoundingBox()
  if(o.name==='pond'||!index||index.count<3072)return o
  const chunks=[],stride=384
  for(let start=0;start<index.count;start+=stride){
   const end=Math.min(index.count,start+stride),box=new T.Box3()
   for(let i=start;i<end;i++)box.expandByPoint(point.fromBufferAttribute(position,index.getX(i)))
   chunks.push({box,start,end})
  }
  // Only double-sided building batches reach this path.
  const proxy=new T.Mesh(o.geometry,o.material)
  const vertex=(v,i)=>v.fromBufferAttribute(position,index.getX(i))
  proxy.raycast=(caster,hits)=>{
   local.copy(caster.ray).applyMatrix4(inverse.copy(o.matrixWorld).invert())
   if(!local.intersectsBox(o.geometry.boundingBox))return
   let distance=caster.far,nearest
   for(const {box,start,end} of chunks){
    if(!local.intersectsBox(box))continue
    for(let i=start;i<end;i+=3){
     if(!local.intersectTriangle(vertex(a,i),vertex(b,i+1),vertex(c,i+2),false,point))continue
     point.applyMatrix4(o.matrixWorld)
     const d=point.distanceTo(caster.ray.origin)
     if(d<distance){distance=d;nearest??=new V();nearest.copy(point)}
    }
   }
   if(nearest)hits.push({distance,point:nearest,object:o})
  }
  return proxy
 }
 const models=[],leaves=[],cursor=new T.Vector2(),startRay=new T.Ray()
 scene.traverse(o=>{
  if(!o.isMesh)return
  const {center,param}=o.geometry.attributes
  if(center){
   // Coarse cells bound the leaf centres, including the hit radius.
   const cells=new Map()
   for(let i=0;i<center.count;i++){
    const x=Math.floor(center.getX(i)/8),z=Math.floor(center.getZ(i)/8),key=x*4096+z
    if(!cells.has(key)){
     const cell={x:x*8+4,z:z*8+4,r:0,indices:[],center,param}
     cells.set(key,cell);leaves.push(cell)
    }
    const cell=cells.get(key)
    cell.r=Math.max(cell.r,Math.sqrt(32)+param.getX(i)*.31)
    cell.indices.push(i)
   }
  }else if(o.name==='pond'||o.material.userData.building){
   models.push(pickMesh(o))
  }
 })
 function aim(e){
  cursor.set(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight)
  cast.setFromCamera(cursor,camera)
  return cast.ray
 }
 function groundDistance({origin:o,direction:d}){
  const limit=d.y<0?Math.min(1200,(o.y+10)/-d.y):1200
  function above(t){
   const x=o.x+t*d.x,z=o.z+t*d.z
   return o.y+t*d.y>(inPond(x,z)?-1.55:height(x,z))
  }
  let lo=0
  for(let i=1;i<=12;i++){
   let hi=limit*(i/12)**2
   if(above(hi)){lo=hi;continue}
   for(let j=0;j<14;j++){
    const mid=(lo+hi)*.5
    if(above(mid))lo=mid
    else hi=mid
   }
   return hi
  }
  return Infinity
 }
 function hit(e,canopy=false){
  const ray=e?aim(e):cast.ray.copy(startRay)
  let reach=groundDistance(ray),kind='floor'
  cast.far=reach
  const obj=cast.intersectObjects(models,false)[0]
  let p
  if(obj){
   p=obj.point;reach=obj.distance;kind=obj.object.name==='pond'?'pool':'wall'
  }else if(Number.isFinite(reach))p=ray.at(reach,new V())
  if(canopy&&ray.origin.y<35){
   const pt=new V(),d=new V(),{x:dx,z:dz}=ray.direction
   for(const {x,z,r,indices,center,param} of leaves){
    const a=x-ray.origin.x,b=z-ray.origin.z
    const closest=T.MathUtils.clamp((a*dx+b*dz)/(dx*dx+dz*dz||1),0,Math.min(40,reach))
    if((a-closest*dx)**2+(b-closest*dz)**2>r*r)continue
    for(const i of indices){
     pt.fromBufferAttribute(center,i)
     const t=d.subVectors(pt,ray.origin).dot(ray.direction)
     if(t<.42||t>reach||t>40||pt.y<1.05)continue
     if(d.lengthSq()-t*t<param.getX(i)**2*.093){
      p=pt.clone();reach=t;kind='leaf'
     }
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
  if(!controls.enabled)return
  if(!e.isPrimary||e.button!==0){gesture=null;return}
  startRay.copy(aim(e))
  gesture={x:e.clientX,y:e.clientY,t:performance.now(),max:0}
 })
 canvas.addEventListener('pointermove',e=>{
  if(!gesture||!e.isPrimary)return
  gesture.max=Math.max(gesture.max,Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y))
 })
 canvas.addEventListener('pointercancel',()=>gesture=null)
 canvas.addEventListener('pointerup',e=>{
  if(!gesture||!e.isPrimary)return
  const {x,y,t,max}=gesture;gesture=null
  const dx=e.clientX-x,dy=e.clientY-y,dt=performance.now()-t
  if(!controls.enabled||dt>530||max>180)return
  const start=hit(null,true)
  if(!start)return
  const {p,kind}=start
  if(camera.position.y>65){if(max<6)actions.visit(p);return}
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
