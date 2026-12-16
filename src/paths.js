import {reserve} from './clearance.js'
import * as T from 'three'
import {Batch,V,surface,scene,pi} from './world.js'
import {height,flights} from './land.js'
import {ends,rim} from './perimeter.js'
import {map,gates} from './catalog.js'

export const barriers=[]
export function buildPaths(){
 const b=new Batch(),stone=0xb3aa98,edge=0xd8cdb9
 const at=(x,z,offset)=>new V(x,height(x,z)+offset,z)
 function strip(points,width,h=.058,c=0xbfb5a0,curb=true){
  const path=new T.CatmullRomCurve3(points.map(([x,z])=>new V(x,0,z)))
  const p=path.getSpacedPoints(Math.ceil(path.getLength()/.42))
  reserve(p.map(v=>[v.x,v.z]),width)
  let prev
  for(let i=0;i<p.length;i++){
   const d=p[Math.min(i+1,p.length-1)].clone().sub(p[Math.max(0,i-1)]).normalize()
   const row=[-1,1].map(s=>at(p[i].x+s*d.z*width/2,p[i].z-s*d.x*width/2,h))
   if(prev){
    b.face(prev[0],row[0],row[1],prev[1],c)
    for(const k of [0,1])b.face(prev[k],row[k],row[k].clone().add(new V(0,-.37,0)),prev[k].clone().add(new V(0,-.37,0)),stone)
    if(curb)for(let k=0;k<2;k++)b.pole(prev[k],row[k],.055,edge,.055,5)
   }
   prev=row
  }
 }
 function retaining(points,h,thick=.36){
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-z),n=Math.ceil(len/1.6)
   for(let k=0;k<n;k++){
    const f=(k+.5)/n,a=x+(u-x)*f,d=z+(v-z)*f,t=height(a,d),rot=Math.atan2(z-v,u-x)
    b.box(a,t+h/2-.35,d,len/n+.025,h+.7,thick,0x887e71,rot)
    b.box(a,t+h,d,len/n+.035,.112,thick+.1,stone,rot)
   }
  }
 }
 for(const [x,z,w,n,d,r,y,swap] of flights){
  reserve(swap?[[z,x],[z-n*d,x]]:[[x,z],[x,z-n*d]],w+.4)
  const pt=(x,y,z)=>swap?new V(z,y,x):new V(x,y,z)
  const step=(x,y,z,w,h,d,color)=>swap?b.box(z,y,x,d,h,w,color):b.box(x,y,z,w,h,d,color)
  for(let j=0;j<n;j++){
   const a=z-d*(j+.5),t=y+r*(j+1)
   step(x,t-.45,a,w,.9,d+.002,j%2?0xbeb5a6:stone)
   step(x,t-.031,a+d*.48,w,.064,.056,edge)
  }
  for(let s of [-1,1]){
   const side=x+s*(w/2+.14)
   b.pole(pt(side,y+.1,z),pt(side,y+.1+n*r,z-n*d),.196,edge,.196,6)
  }
 }
 b.box(-148.2,4.74,32.5,5.38,1.02,4.86,stone)
 strip([[-139,32.5],[-141,32.5],[-143,32.5]],4.6,.057,stone,false)
 strip([[-139,51],[-142,44],[-148,40],[-149,34.6]],2.12)
 retaining([[-142,22],[-142,27],[-142,29.5]],.42)
 // The lecture halls face a level forecourt before the cross street.
 for(const [u,v,w] of [[854,705,31],[960,675,19],[1067,656,18]]){
  const [x,z]=map(u,v),y=height(x,z)
  if(u===854){
   b.box(x+13.55,y-.14,z,9.12,.38,59,0xbeb7aa)
   for(let j=-16;j<=16;j++)b.box(x+13.55,y+.054,z+j*1.74,9.12,.011,.058,0x867f75)
   for(let i=0;i<5;i++)b.box(x+9.7+i*1.86,y+.057,z,.056,.01,59,0x867f75)
   for(let s of [-1,1]){
    b.box(x+12,y+.12,z+s*19,5.54,.3,15.4,0x61753d)
    b.box(x+18,y-1.4,z+s*18.5,.44,2.85,22,0xbcb8ac)
   }
   for(let i=0;i<15;i++){
    const a=x+18.16+i*.29
    b.box(a,y-.18*i-.41,z, .3,.88,15.1,stone)
    b.box(a+.135,y-.18*i+.015,z,.064,.05,15.1,edge)
   }
   for(let f of [-1,1])b.pole(new V(x+18,y+.22,z+7.65*f),new V(x+22.36,y-2.38,z+7.65*f),.185,edge)
   continue
  }
  b.box(x+12,y-.097,z,9,.275,w,0xbaa994)
  for(let i=-4;i<=4;i++)b.box(x+12.3,y+.05,z+i*2,8.1,.019,.076,0x80796b)
  for(let i=0;i<4;i++)b.box(x+10+i*2,y+.05,z,.078,.021,w,0x82786d)
 }
 // Landings and rambling paths at the foot of the upper lawn.
 for(const [x,start,w,n,d,r,y] of flights.slice(0,5)){
  if(start!==-205)b.box(x,y-.22,start+1.31,w,.44,2.64,stone)
  const len=start===-199?1.32:start===-126?3.72:2.45
  b.box(x,y+n*r-.24,start-n*d-len/2,w,.48,len+.03,stone)
 }
 strip([[5,-79],[5,-92],[5,-104]],4.2)
 strip([[5,-109.32],[5,-116],[5,-124]],5.5)
 strip([[5,-140.5],[5,-157],[5,-176.5]],5.2,.063,stone,false)
 
 for(const s of [-1,1]){
  const p=(a,z)=>[5+a*s,z]
  strip([p(0,-103),p(8,-111),p(18,-119),p(20,-132),p(18,-145),p(13,-157),p(8,-166),p(0,-174)],2.05,.075)
  retaining([p(4,-124),p(4,-132),p(4,-140),p(7,-143)],.34)
  retaining([p(4,-103),p(4,-111)],.27)
 }
 for(const s of [-1,1]){
  const X=s>0?41:-33,z=s>0?-130:-126
  strip([[s>0?35:-32,z],[X,z],[s>0?43:-35,z]],4,.07,stone,false)
  strip([[5+s*19,-173],[s>0?35:-32,-169],[s>0?35:-32,-159]],3.36,.069,stone,false)
 }
 strip([[31,-196],[31,-198.7]],4)

 strip([[31,-209.31],[29,-216],[22,-220],[17,-221]],3.8)
 strip([[31,-196],[36,-204],[38,-221],[31,-232],[10,-238],[6,-254]],3.2)
 retaining([[28,-197],[28,-205],[28,-212]],.52)
 strip([[5,-80],[4,-69],[2,-59]],2.75,.079,0xbfb5a0,false)
 strip([[19,-42],[25,-37],[29,-25],[29,-4],[33.5,4]],2.78,.074,0xaaa594,false)
 strip([[19,-42],[19.8,-35],[17.5,-28],[7,-25.5],[-6,-24.9],[-17,-25.6],[-25,-25],[-35,-25]],1.54,.091,0xc9bca6,false)
 // Cover the wedge between the two angled end caps.
 b.box(0,height(0,66)+.017,66.19,1.36,.046,2.42,0x827e78)
 for(const s of [-1,1]){
  strip([[0,65],[s*12,62],[s*28,61],[s*33.6,56],[s*33.6,49]],4.7,.036,0x827e78,false)
  strip([[s*4.5,120],[s*20,120],[s*42,119+s*-1]],2.54,.059,0xaaa597,false)
  strip([[s*34,5],[s*35,-13],[s*35,-34],[s*35,-70],[s*34,-98]],4.45,.047,0x827e78,false)
  strip([[s*36,-45],[s*48,-45],[s*66,-45],[s*76,-46.3]],2.05,.056,0xc4bdab,false)
  strip([[s*35,33],[s*41,33],[s*44,33]],3.7,.057,0xc4bdab,false)
 }
 // Door landings meet the front steps and perimeter pavements.
 for(const s of [-1,1]){
  const x=s>0?63:-68,z=s>0?-.12:-.41
  strip([[s*35,4],[s*48,4],[x,4]],3.22,.041,0xaca291,false)
  strip([[x,5.54],[x,2],[x,z]],6.96,.062,0xbab1a0,false)
  strip([[s*35,-76],[s*47,-70],[s*64,-64]],2.52,.046,0xb6ac98,false)
  strip([[s*64,-66],[s*64,-56],[s*64,-45]],2.08,.052,0xc2bba8,false)
 }
 strip([[-95,-203],[-95,-169],[-95,-141],[-95,-121],[-94,-98],[-94,-46],[-97,-2]],5.74,.061,0x70706b,false)
 strip([[133,-192],[125,-192],[110,-193.4],[90,-195],[62,-197]],5.4,.061,0x797a78,false)
 strip([[68,-197],[68,-182],[68,-153],[68,-130],[68,-106],[68,-95],[61,-91],[49,-91],[35,-93]],5.7,.086,0x87857f,false)
 strip([[68,-130],[71,-130],[75,-130]],6.72,.093,0xb4aa9b,false)
 strip([[68,-181],[72,-181],[79.4,-181]],2.8,.071,0xb8ab94,false)
 strip([[98,-194],[98,-173],[102,-173]],2.59,.077,0xb8ab94,false)
 for(const f of [-1,1])strip([[f*8,200],[f*8,192],[f*7.9,188],[f*3.5,184]],2.76,.061,stone,false)
 strip([[-69,-90],[-71,-122],[-71,-156],[-70,-199]],2.5,.065,stone,false)
 for(const [u,v] of [[840,642],[924,634],[875,605]]){
  const [x,z]=map(u,v)
  strip([[-71,z],[x+3,z]],3.25,.08,stone,false)
 }
 strip([[4.2,155],[8,155],[11.6,155]],2.63,.053,stone,false)
 for(const x of [-2.24,0,2.24])b.pole(new V(x,0,70),new V(x,.78,70),.132,0x373a31)
 // Moon gates, an arched opening in each masonry screen.
 for(let i=0;i<3;i++){
  const z=-34-i*5,x=31.5
  for(let k=0;k<34;k++){
   const arch=(a,r)=>new V(x+r*Math.cos(a),1.49+r*Math.sin(a),z)
   const u=-.87+4.88*k/34,v=-.87+4.88*(k+1)/34
   b.face(arch(u,1.48),arch(v,1.48),arch(v,1.84),arch(u,1.84),0xe1d8bf)
   for(let a of [1.5,1.83])b.pole(arch(u,a),arch(v,a),.082,stone)
  }
  for(let s of [-1,1]){
   b.box(x+s*1.11,.22,z,.38,.51,.34,stone)
   for(let k=0;k<22;k++){
    const y=(k+.5)*.15,r=Math.sqrt(Math.max(0,1.68**2-(y-1.49)**2))
    b.box(x+s*(2.44+r)/2,y,z,2.44-r,.153,.14,0xe9dfc9)
   }
   b.box(x+s*2.4,1.65,z,.24,3.4,.29,stone)
  }
  b.box(x,3.36,z,5.2,.16,.52,0x525754)
  for(let j=-12;j<=12;j++)for(const s of [-1,1])b.pole(new V(x+j*.211,3.41,z+s*.36),new V(x+j*.211,3.63,z),.105,0x555959,.105,6)
 }
 strip([[29,-25],[31.5,-32],[31.5,-46],[33.5,-49]],1.97,.082,stone,false)
 strip([[-46,-190],[-46,-171],[-46,-150]],1.96,.076,stone,false)
 for(const chain of rim)for(let i=1;i<chain.length;i++){
  const [x,z,y]=chain[i-1],[u,v,h]=chain[i],n=Math.ceil(Math.hypot(x-u,z-v)/2.6)
  const point=k=>{
   const a=x+(u-x)*k/n,d=z+(v-z)*k/n
   let ground=height(a,d)
   if(y!==undefined&&k<3)ground+=(y-ground)*(1-k/3)
   if(h!==undefined&&n-k<3)ground+=(h-ground)*(1-(n-k)/3)
   return new V(a,ground+1.74,d)
  }
  for(let k=0;k<n;k++){
   const p=point(k),q=point(k+1)
   const depth=2.35+Math.abs(p.y-q.y)
   b.face(p,q,q.clone().add(new V(0,-depth,0)),p.clone().add(new V(0,-depth,0)),0xc3bba4)
   b.pole(p,q,.143,0x4e5453,.143,6)
   b.box(p.x,p.y-.91,p.z,.31,2.06,.31,0x98927f)
   barriers.push([p.x,p.z,q.x,q.z])
  }
 }
 for(let j=0;j<ends.length;j++)for(let i=0;i<2;i++){
  const [x,z]=ends[j][i],r=j?gates[j][2]:0,sign=i?1:-1,d=j?7.82:4.94
  barriers.push([x,z,x-sign*d*Math.cos(r),z+sign*d*Math.sin(r)])
 }
 b.mesh(surface('wall'),scene,false)
}
