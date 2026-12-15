import * as T from 'three'
import {Batch,V,scene,rand,pick,tau,pi,time,surface,growGroup,structureOnly} from './world.js'
import {waterLine as level} from './land.js'

export const wakes=[new T.Vector2(),new T.Vector2()]
export function waterside(){
 const stage=growGroup(2,-52,0,.18),p=new Batch()
 for(const s of [-1,1]){
  if(s<0)p.box(s*2.92,.35,0,.39,.13,4.7,0xa59f95)

  p.box(0,2.96,s*1.53,5.22,.21,.2,0x733328)
  p.box(s*2.38,2.96,0,.2,.21,3.54,0x642923)
  for(const f of [-1,1]){
   const x=s*2.38,z=f*1.53
   p.box(x,.23,z,.36,.22,.36,0x837c73)
   p.box(x,1.65,z,.2,2.95,.2,0x842f22)
   for(const [y,w,c] of [[3.09,.28,0x28504a],[3.18,.42,0x4f827d],[3.27,.61,0xa5c7b9],[3.35,.79,0x537d74]]){
    p.box(x,y,z,w,.09,w,c)
   }
   for(let k=-1;k<=1;k++)p.box(x+.23*k,3.31,z,.094,.14,.87,0xc1d2c4)
   p.box(s*2.98,.42,f*1.61,.37,.63,.28,0x868584)
   p.box(s*2.98,.68,f*1.91,.42,.13,.95,0xc4bcb2)
  }
 }
 for(let j=-3;j<=3;j++)p.box(j*.91,.132,0,.9,.014,5.19,0xb6afa4)
 p.mesh(surface('wall'),stage)
 const raft=growGroup(-9,-31,-.39,.23),b=new Batch()
 raft.position.y=level
 b.box(0,.06,0,2.74,.21,2.17,0x593520)
 for(let i=-5;i<=5;i++)b.box(i*.245,.18,0,.23,.07,2.13,0xbc884f)
 b.box(0,.71,0,1.94,1.01,1.42,0x9d6235)
 for(let i=0;i<8;i++)b.box(0,.27+i*.129,-.71,1.94,.025,.028,0x724424)
 b.box(0,.79,-.76,.74,.49,.09,0x201b12)
 for(let i=-2;i<=2;i++)b.box(i*.145,.8,-.81,.033,.48,.06,0xc29854)
 for(const f of [-1,1]){
  const v=x=>new V(x,1.15,f*.93),top=x=>new V(x,1.64,0)
  b.face(v(-1.18),v(1.18),top(1.18),top(-1.18),0x984431)
  for(let j=-8;j<=8;j++)b.pole(v(j*.144),top(j*.144),.031,0xb95536)
  b.face(new V(f*.96,1.19,-.77),new V(f*.96,1.19,.77),top(f*.96),top(f*.96),0x985e33)
 }
 b.mesh(surface('wall'),raft)
 if(structureOnly)return
 const stems=new Batch()
 for(const [x,z,r] of [[-2.7,-50.8,1.46],[6.72,-47.8,.81],[11,-33,1.65],[-14,-42,1.31],[-11,-55,2],[14,-39,.9]]){
  for(let i=0;i<56;i++){
   const angle=rand(0,tau),R=rand(.1,r*1.47),a=x+R*Math.sin(angle),c=z+R*Math.cos(angle)
   const l=R<r?rand(.28,1.42):rand(.02,.04)
   const tip=new V(a,level+l,c)
   if(l>.1)stems.pole(new V(x+(a-x)*.81,level-.23,z+(c-z)*.81),tip,.015,0x5d662f,.01,4)
   const dir=rand(0,tau),radius=rand(.13,.39),tilt=rand(.1,.92)*Math.min(1,l*2)
   const edge=j=>new V(a+radius*Math.sin(j*.64),tip.y+radius*(.14+tilt*Math.cos(j*.64+dir)),c+radius*Math.cos(j*.64))
   const color=pick([0x627e38,0x517d45,0x869344,0x415f39])
   for(let j=0;j<9;j++)stems.face(tip,edge(j),edge(j+1),tip,color)
  }
 }
 stems.mesh(surface('hedge'))
 const ducks=wakes.map(()=>{
  const duck=new Batch()
  const orb=(x,y,z,a,h,c,col)=>duck.geom(new T.SphereGeometry(1,14,9),new T.Matrix4().makeScale(a,h,c).setPosition(x,y,z),col)
  orb(0,.111,0,.196,.17,.336,0xf5f0dc)
  orb(0,.235,.21,.101,.21,.106,0xf8efd9)
  orb(0,.378,.257,.135,.128,.125,0xfffaed)
  orb(0,.342,.396,.073,.038,.108,0xd98326)
  for(const f of [-1,1]){
   orb(.146*f,.16,-.052,.081,.089,.228,0xefe8d8)
   orb(.113*f,.406,.296,.016,.016,.016,0x13181c)
  }
  return duck.mesh(surface('wall'))
 })
 return t=>{
  raft.position.y=level+.019*Math.sin(t*1.4)
  raft.rotation.z=.013*Math.cos(t)
  ducks.forEach((o,i)=>{
   const a=t*.124+i*.54
   o.position.set(-1.48+4.73*Math.cos(a),level+.022*Math.sin(t*3+i),-40.1+2.49*Math.sin(a)+i*.47)
   o.rotation.y=Math.atan2(-4.73*Math.sin(a),2.49*Math.cos(a))
   o.rotation.x=.044*Math.cos(t*3+i)+.69*Math.pow(Math.max(0,Math.sin(.72*t+i*3)),19)
   wakes[i].set(o.position.x,o.position.z)
  })
 }
}
