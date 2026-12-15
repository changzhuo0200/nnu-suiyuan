import * as T from 'three'
import {Batch,growGroup,V,texture,surface,rand,pi,tau,pick} from './world.js'
import {letters} from './landmarks.js'
import {foliage} from './trees.js'

function strokes(group){
 const image=new Image()
 image.onload=()=>{
  const map=new T.CanvasTexture(image)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const ink=new T.Mesh(new T.PlaneGeometry(7.33,.92),new T.MeshLambertMaterial({map,transparent:true,depthWrite:false}))
  ink.position.set(0,.664,.478);ink.receiveShadow=true;group.add(ink)
 }
 image.src=MOTTO_SOURCE
}
export function stones(){
 const m=growGroup(0,51.16,0,.07),b=new Batch()
 b.pole(new V(0,0,-2.8),new V(0,14.6,-2.8),.094,0xd8d9d5,.056,12)
 const front=x=>new V(x,1.19-.1*Math.max(0,x-3.1)**2,.462)
 let prev
 for(let i=0;i<=40;i++){
  const x=(i-20)*.232,lip=front(x),y=lip.y+rand(.026,.105)
  const row=[new V(x,-.03,.462),lip,new V(x,y,rand(.29,.39)),new V(x,y+.06,-.26),new V(x,1,-.47),new V(x,-.03,-.47)]
  if(prev)for(let j=0;j<5;j++)b.face(prev[j],row[j],row[j+1],prev[j+1],0xb6b4b1)
  if(i===0||i===40)for(let j=1;j<=3;j++)b.face(row[0],row[j],row[j+1],row[5],0xa29d96)
  prev=row
 }
 for(let i=0;i<134;i++){
  const x=rand(-4.8,4.8)
  foliage(x,.12,51.83,rand(.19,.41),0x3a5423)
  b.blob(x,rand(.14,.28),rand(.58,.83),.062,.06,.066,pick([0x954131,0x863425,0xc77f42]))
 }
 b.mesh(surface('granite'),m);strokes(m)
 const g=growGroup(9.7,178,-.83,.1),stone=new Batch()
 // Asymmetric eroded shape with a broad planar inscription face.
 const geo=new T.SphereGeometry(1,44,26),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.042*Math.sin(7*x+3*y)*Math.cos(6*y+z)+.016*Math.sin(26*x+11*z)
  p.setXYZ(i,2.94*x*f-.3*y,.46+2.16*y*f-.12*x,Math.min(1.31+.14*Math.sin(11*x+7*y)*Math.max(0,Math.abs(x)-.22),2.31*z*f))
 }
 geo.computeVertexNormals()
 stone.geom(geo,new T.Matrix4(),0xa49a87)
 for(const side of [-1,1]){
  let v=new V(side*.84,2.01,1.18)
  for(let j=0;j<9;j++){
   const u=new V(v.x+side*rand(.09,.15),v.y-rand(.06,.15),1.328)
   if(j>1)stone.pole(v,u,.011,0x746959,.008,4)
   v=u
  }
 }
 for(let i=0;i<116;i++){
  const x=rand(-3.6,3.6),z=rand(1.37,2.16)-Math.max(0,Math.abs(x)-2)*.75,h=rand(.31,.79)
  for(let j=0;j<4;j++){
   const a=rand(0,tau),base=new V(x,0,z),end=new V(x+.3*Math.sin(a),h,z+.3*Math.cos(a))
   const left=base.clone().lerp(end,.64),right=left.clone()
   left.x+=.086;right.x-=.086
   stone.face(base,left,end,right,pick([0x344e28,0x577132,0x657b3e]))
  }
  if(i%3===0)stone.blob(x,h,z,.066,.117,.084,pick([0xab3732,0xf1c553]))
 }
 stone.mesh(surface('granite'),g)
 for(const [i,t] of [...'随园'].entries())letters(g,t,.07,1.87-i*.78,1.327,1.12,1.12,'#8d3734',null)
}
