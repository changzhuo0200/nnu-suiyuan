import * as T from 'three'
import {Batch,C,V,scene,pi,cos,sin,growth} from './world.js'

export function sparrows(){
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const b=new Batch()
 b.blob(0,0,0,.123,.124,.205,0x524333)
 b.blob(0,-.044,.044,.109,.099,.16,0xe2cca3)
 b.blob(0,.095,.139,.097,.091,.1,0x433e39)
 b.pole(new V(0,.093,.211),new V(0,.086,.296),.037,0xdd983b,.003,5)
 b.pole(new V(0,0,-.12),new V(0,.043,-.342),.061,0x352b28,.037,5)
 for(let s of [-1,1])b.pole(new V(.041*s,-.077,0),new V(.05*s,-.18,.021),.008,0x4a3527)
 const body=b.mesh(mat,new T.Group(),false)
 const wing=new Batch()
 wing.face(new V(.064,.032,.08),new V(.25,.065,.08),new V(.47,.011,-.19),new V(.079,0,-.16),0x473932)
 wing.face(new V(.104,.048,.045),new V(.25,.073,.079),new V(.37,.051,-.069),new V(.15,.038,-.042),0xaa895b)
 const flap=wing.mesh(mat,new T.Group(),false)
 const birds=Array.from({length:8},(_,i)=>{
  let o=body.clone(),a=flap.clone(),b=flap.clone()
  b.scale.x=-1;o.add(a,b);scene.add(o)
  const x=3.5+sin(i*9)*4,z=22+cos(i*5)*3.5
  return {o,a,b,x,z}
 })
 let at=-90,sign=1,lift=1,delay=[]
 return {fly(t,p,power){
 if(t-at<11)return
 at=t;sign=p.x<3.5?1:-1;lift=.83+.24*power
 delay=birds.map(o=>Math.min(.84,.048*Math.hypot(o.x-p.x,o.z-p.z)/Math.max(.8,power)))
 },update(t){
  if(t>11&&t-at>105)at=t
  birds.forEach(({o,a,b,x,z},i)=>{
   const dt=t-at-(delay[i]??i*.074),up=dt>0&&dt<11
   const f=up?dt/11:0,height=sin(f*pi),m=t*2.61+i*23
   o.visible=growth.value>.57
   o.scale.setScalar(Math.min(1,Math.max(0,(growth.value-.57)*5)))
   o.position.set(x+sign*sin(f*pi*2)*18,.22+height*(14+i*.91)*lift+.026*sin(m),z-height*(26+i))
   o.rotation.y=up?Math.atan2(sign*36*cos(f*2*pi),-(26+i)*cos(f*pi)):sin(i*34)*2.94+sin(m*.57)*.38
   o.rotation.x=up?-.44*cos(pi*f):Math.max(0,sin(m))*.67
   a.rotation.z=up?.28+sin(dt*25+i)*.91:-1.21
   b.rotation.z=-a.rotation.z
   a.scale.x=up?1:.255;b.scale.x=-a.scale.x
  })
 }}
}
