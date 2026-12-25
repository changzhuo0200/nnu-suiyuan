import * as T from 'three'
import {scene,Batch,V,C,growGroup,pi,rand,surface,pick,texture,winter} from './world.js'
const red=0x933124,ox=0x582324,jade=0x246057,blue=0x307276,cream=0xf2d59f,band=0xdcb26a,stone=0xbcaa92,tile=0x384657,rim=0x586575,mat=surface('architecture')
export function roof(b,W,D,h,rise,detail=1){
 const w=W/2,d=D/2,hip=d*.52,breakAt=.49,lift=Math.min(1.04,d*.15),r=detail===2?.11:.072
 const point=(x,t,s)=>new V(x,h+rise*(.46*t+.54*t*t)+lift*Math.max(0,(Math.abs(x)-w+hip)/hip)**2*(1-t),s*d*(1-t))
 const span=t=>w-hip*Math.min(1,t/breakAt)
 const steps=detail?10:4
 for(let s of [-1,1]){
  for(let i=0;i<steps;i++){
   const u=i/steps,t=(i+1)/steps
   for(let k=-1;k<=1;k++){
    const x=(k,t)=>k===-1?-span(t):k===2?span(t):k===0?hip-w:w-hip
    b.face(point(x(k,u),u,s),point(x(k+1,u),u,s),point(x(k+1,t),t,s),point(x(k,t),t,s),tile)
   }
   for(let f of [-1,1]){
    let a=point(f*span(u),u,s),c=point(f*span(t),t,s)
    b.pole(a,c,r*1.45,rim,r*1.45,6)
    if(u<breakAt){
     b.face(a,c,new V(c.x,c.y,0),new V(a.x,a.y,0),tile)
    }else{
     b.face(a,c,new V(c.x,c.y,0),new V(a.x,a.y,0),red)
     b.pole(new V(a.x+f*.035,a.y-.08,a.z),new V(c.x+f*.035,c.y-.08,c.z),.14,ox)
    }
   }
  }
  const count=Math.floor(W/(detail===2?.205:detail?.32:1.2))
  for(let j=0;j<=count;j++){
   const x=(j/count*2-1)*w,end=Math.abs(x)>w-hip?(w-Math.abs(x))/hip*breakAt:1
   let a=point(x,0,s)
   if(detail){
    const n=detail===2?6:3
    const tone=new C(rim).multiplyScalar(rand(.8,1.35))
    for(let k=1;k<=n&&end>.001;k++){let c=point(x,k/n*end,s);b.pole(a,c,r*.71,tone,r*.71,5);a=c}
    a=point(x,0,s)
    b.pole(a,new V(x,a.y-.04,a.z+s*.115),r*.93,0x222e38,r*.93,7)
   }
   if(j<count){
    let c=point(x+W/count,0,s)
    b.pole(a,c,.16,0x27363c,.16,6)
    a.y-=.19;c.y-=.19;b.pole(a,c,.093,red,.093,5)
    if(detail)b.pole(a,new V(x,h-.5,s*(d-1.5)),.074,j%2?blue:jade,.074,5)
   }
  }
  // Uninterrupted tile lips on the gable return.
  const t=point(s*w,0,1)
  b.pole(t,new V(t.x,h+lift,-d),.16,rim)
  if(detail)for(let j=1;j<d*6;j++){
   let z=j/3-d
   for(let k=0;k<3;k++){
    const p=i=>{let u=(i/3)*Math.min(breakAt,1-Math.abs(z/d));let a=point(s*span(u),u,1);a.z=z;return a}
    b.pole(p(k),p(k+1),r*.75,rim,r*.75,5)
   }
  }
  let x=s*(w-hip),y=h+rise
  b.box(x,h+rise*.35,0,.35,.25,d*1.06,ox)
  b.box(x,h+rise*.55,0,.32,.23,d*.73,ox)
  for(let j=-5;j<=5;j++)b.box(x,h+rise*.445,j*d*.079,.27,rise*.17,.06*d,0x323136)
  b.pole(new V(x,y,0),new V(x+s*.38,y+.65,0),.23,rim,.13)
  b.blob(x+s*.25,y+.46,0,.26,.42,.27,0x35414a)
  if(detail){
   // Curled ridge ends and a raised back on the stone ridge.
   const crest=t=>new V(x+s*(.2+.37*t+.22*Math.sin(5*t)),y+.43+.46*t+.19*Math.cos(5*t),0)
   for(let j=0;j<8;j++)b.pole(crest(j/8),crest((j+1)/8),.13-j*.008,rim,.13-(j+1)*.008,6)
   for(const side of [-1,1]){
    const v=new V(x+s*.32,y+.47,.21*side)
    b.pole(v,v.clone().add(new V(0,0,.079*side)),.132,0x71808a,.084,8)
   }
  }
  for(let f of [-1,1]){let p=point(s*w,0,f);b.pole(p,p.clone().add(new V(s*.16,.4,f*.14)),.125,rim,.048)}
 }
 b.box(0,h+rise+.08,0,(w-hip)*2+.16,.34,.37,rim)
 b.box(0,h+rise+.28,0,(w-hip)*2+.32,.075,.42,0x85909a)
 b.box(0,h+.1,0,W-hip*1.4,.28,D-.45,jade)
}
export function hall(w=32,d=13,detail=2,entry=true,porch=false){
 const b=new Batch(),box=b.box.bind(b),N=Math.round(w/3.6),step=w/N
 box(0,.62,0,w+1.4,1.24,d+1.4,stone,0,.45)
 box(0,1.22,0,w+1.65,.17,d+1.65,0xedd9b7)
 box(0,2.95,0,w,3.4,d,0xd7b990)
 box(0,6.95,0,w,4.6,d,cream)
 for(let s of [-1,1]){
  let z=s*d/2
  box(0,4.67,z,w+.5,.22,.48,stone)
  for(let j=0;j<=N;j++){
   let x=j*step-w/2
   b.pole(new V(x,1.3,z+s*.57),new V(x,9.5,z+s*.57),.235,red,.2,12)
   box(x,1.53,z+s*.57,.6,.53,.61,stone)
   for(let [y,W,H,D,c] of [[4.8,.51,.15,.58,ox],[8.47,.48,.12,.5,band],[8.6,.58,.17,.59,blue],[8.85,.78,.28,.72,jade],[9.06,1.2,.18,.83,blue],[9.21,1.67,.14,.95,ox]])box(x,y,z+s*.59,W,H,D,c)
   if(j===N)break
   x+=step/2
   const door=s===1&&entry&&Math.abs(x)<step*1.1
   for(let k=0;k<2;k++){
    const y=k?6.94:door?2.85:3.1,h=k?2.87:door?3.13:2.39,a=step*(k?.86:door?.78:.65)
    box(x,y,z+s*.026,a+.21,h+.22,.105,ox)
    b.pane(x,y,z+s*.079,a,h,.066,pick([0x28363a,0x38464b,0x465054,0x444345]))
    let n=detail===2?6:4
    for(let i=0;i<=n;i++)box(x+a*(i/n-.5),y,z+s*.129,i%2?.043:.086,h,.065,0x512e29)
    for(let i=0;i<4;i++)box(x,y+h*[-.48,-.18,.2,.4][i],z+s*.135,a,.055,.05,ox)
    box(x,y+h*.51,z+s*.12,a+.23,.126,.19,red)
    if(k)for(let i=-1;i<=1;i++){
     box(x+i*a/3,5.09,z+s*.05,a*.31,.55,.12,0x91ae9e)
     box(x+i*a/3,5.09,z+s*.12,a*.26,.38,.062,cream)
    }
    if(!k&&door)box(x,1.82,z+s*.15,a,.88,.16,red)
   }
   // Sandstone sill and recessed spandrel between the two window rows.
   box(x,1.838,z+s*.14,step*.71,.106,.34,stone)
   box(x,5.46,z+s*.16,step*.91,.082,.28,0xe4c99b)
   if(detail===2){
    const center=new V(x,5.09,z+s*.17)
    for(const f of [-1,1])for(const k of [-1,1])
     b.pole(center.clone().add(new V(.38*f,0,0)),center.clone().add(new V(0,.15*k,0)),.029,jade,.032,5)
    b.box(x,5.09,z+s*.17,.14,.13,.08,blue)
    for(const f of [-1,1]){
     box(x+f*step*.45,7.02,z+s*.13,.11,3.04,.18,0x683629)
     box(x+f*step*.38,8.48,z+s*.18,.51,.073,.17,0xd6ba85)
    }
   }
   box(x,8.81,z+s*.46,step,.51,.46,ox)
   box(x,8.97,z+s*.71,step-.77,.14,.1,band)
   for(let i=-1;i<=1;i++)box(x+i*.29,8.73,z+s*.71,.14,.14,.1,blue)
  }
  for(let [y,t,c] of [[9.17,.25,jade],[9.36,.13,band],[9.5,.26,blue],[9.68,.13,ox]])box(0,y,z+s*.57,w+2,t,1,c)
  if(entry&&s===1){
   const reach=porch?4.67:1.5, half=porch?4.05:3.38
   box(0,.646,z+reach/2,half*2+.46,1.292,reach,stone)
   for(let j=0;j<9;j++){
    const y=.144*(9-j),q=z+reach+.168+j*.34
    box(0,y/2-.14,q,2*half,y+.28,.343,stone)
    box(0,y-.03,q+.145,2*half,.06,.07,0xddd3bb)
   }
   for(const f of [-1,1]){
    const X=f*(half+.18)
    for(let j=0;j<9;j++){
     const y=.144*(9-j)+.19
     box(X,y/2-.15,z+reach+.17+j*.34,.36,y+.3,.341,stone)
    }
    const a=z+reach-.03,c=a+3.15
    for(const dx of [-.227,.227])b.face(new V(X+dx,1.68,a),new V(X+dx,.34,c),new V(X+dx,.02,c),new V(X+dx,.02,a),stone)
    b.face(new V(X-.23,1.68,a),new V(X+.23,1.68,a),new V(X+.23,.34,c),new V(X-.23,.34,c),0xdcd2bd)
    box(X,.16,c,.46,.37,.12,stone)
   }
  }
  const a=s*w/2
  for(let i=-2;i<=2;i++){
   box(a,6.89,i*2.38,.2,2.82,1.84,ox);box(a+s*.1,6.89,i*2.38,.06,2.58,1.61,0x303d3e)
   for(let k=-1;k<=1;k++)box(a+s*.15,6.89,i*2.38+.4*k,.07,2.58,.06,ox)
   box(a,3.06,i*2.38,.17,2.5,1.32,0x343432)
  }
  for(let i=-2;i<=2;i++){
   const z=i*2.38
   for(let k=-1;k<=1;k++){
    box(a+s*.19,6.96+k*.85,z,.081,.072,1.76,ox)
    box(a+s*.12,3.08+k*.72,z,.086,.068,1.37,0x514131)
    box(a+s*.115,3.06,z+k*.34,.076,2.48,.058,0x473730)
   }
   box(a+s*.19,1.8,z,.46,.13,1.6,stone)
   box(a+s*.2,5.38,z,.47,.11,2,band)
   box(a+s*.115,5,z,.18,.46,1.85,0xe4c08a)
   for(let t of [-1,1])b.pole(new V(a+s*.235,5,z-.36),new V(a+s*.235,5+t*.18,z),.037,jade)
   for(let t of [-1,1])b.pole(new V(a+s*.235,5,z+.36),new V(a+s*.235,5+t*.18,z),.037,jade)
  }
  for(let i=-3;i<=3;i++){
   const z=i*(d-.32)/6
   b.pole(new V(a+s*.34,4.72,z),new V(a+s*.34,8.92,z),.18,red,.161)
   for(const [y,w,c] of [[8.36,.41,blue],[8.66,.59,band],[8.79,.74,jade],[9.27,1.16,blue]])
    box(a+s*.67,y,z,1.24,.17,w,c)
  }
  for(let [y,h,c] of [[4.64,.19,stone],[8.6,.46,ox],[9.2,.77,jade]])box(a,y,0,1.5,h,d+1.96,c)
 }
 roof(b,w+4.5,d+4.5,9.81,5.58,detail)
 for(let f of [-1,1])for(let i=0;i<=N*2;i++){
  let x=i*step*.5-w*.5,z=f*(d*.5+1.21)
  for(let side of [-1,1])for(let j=0;j<3;j++){
   b.box(x+side*(.13+j*.15),9.31+j*.155,z+f*j*.11,.32,.16,.37,j===1?0x397e79:0x1f544f)
   if(j===2)b.box(x+side*.43,9.73,z+f*.44,.145,.147,.16,0xf1c98b)
  }
 }
 return b.mesh(mat,new T.Group())
}
export function gallery(len,gap=null,open=false){
 const b=new Batch()
 b.box(0,.26,0,len,.52,2.54,stone)
 for(let s of [-1,1]){
  const railing=open?[]:gap===null?[[-len/2,len/2]]:[[-len/2,gap-1.5],[gap+1.5,len/2]]
  for(const [a,d] of railing){
   b.box((a+d)/2,.88,s,d-a,.117,.34,ox)
   b.box((a+d)/2,1.44,s,d-a,.104,.11,red)
   for(let i=a;i<d;i+=.36)b.box(i,1.16,s,.047,.51,.061,red)
  }
  if(gap!==null){
   b.box(gap,.17,s*1.45,2.85,.34,.39,stone)
   b.box(gap,.085,s*1.82,2.85,.17,.38,stone)
  }
  b.box(0,3.5,s,len,.36,.32,red)
  b.box(0,3.77,s,len,.21,.35,jade)
  for(let i=0;i<=Math.round(len/3);i++){
   const x=len*(i/Math.round(len/3)-.5)
   b.pole(new V(x,.5,s),new V(x,3.55,s),.143,red)
   b.box(x,.67,s,.4,.3,.4,stone)
   b.box(x,3.23,s,.59,.2,.43,blue)
  }
 }
 for(let x=1;x<len;x+=3){
  b.box(x-len/2,3.53,0,.19,.21,2.47,ox)
  if(!open)b.box(x-len/2,3.32,0,.29,.23,.29,0xd4bc93)
 }
 if(open){
  for(let i=-6;i<=6;i++){
   const h=3.81-i*i*.006
   b.box(0,h,i*.176,len,.12,.18,i%2?0x7cae9d:0x548980)
  }
  for(let s of [-1,1])b.box(0,3.46,s*.54,len,.16,.15,ox)
  for(let j=0;j<Math.ceil(len/.91);j++)b.box(j*.91-len/2,.522,0,.019,.012,2.51,0x908978)
 }else b.box(0,3.8,0,len,.12,2.2,0x46736d)
 roof(b,len+.64,3.87,3.97,1.23,1)
 return b.mesh(mat,new T.Group())
}
export function place(o,x,z,r=0,delay=.04,scale=1,y=0){
 const g=growGroup(x,z,r,delay),m=o.clone();g.position.y+=y;m.scale.setScalar(scale);g.add(m);return g
}
