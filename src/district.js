import {Batch,V,growGroup,surface,pi,rand,pick} from './world.js'
import {block} from './landmarks.js'
const ivory=0xdcdad0,pale=0xc4c6c1,grey=0x92979a,deep=0x36434b,glass=0x405665,brick=0x985f48
export function district(u,v,x,z,w,d,n,a){
 const b=new Batch(),box=b.box.bind(b),f=d/2,m=w/2
 const gym=u===557,food=u===360,tower=u===337,book=u===875,annex=u===924&&v===634||u===840
 const h=gym?22.2:food?13.8:tower?45.9:book?7.3:n*3.54
 const body=tower?0x767f85:food?0xbbb9b0:book?0xc5b8a7:ivory
 box(0,h/2-.98,0,w,h+1.96,d,body,0,.12)
 box(0,.36,0,w+.31,.74,d+.34,grey)
 box(0,h+.1,0,w+.5,.28,d+.5,grey)
 box(0,h+.26,0,w-.57,.13,d-.57,0x555d60)
 for(let s of [-1,1]){
  box(0,h+.52,s*f,w+.29,.83,.23,ivory)
  box(s*m,h+.52,0,.23,.83,d+.11,ivory)
 }
 function pane(s,X,Y,W,H,off=.13){
  const p=s*(f+off)
  b.pane(X,Y,p,W,H,.18,pick([0x475a60,glass,deep,0x506671]))
  box(X,Y+H*.25,p+s*.11,W,.065,.075,pale)
  for(let j=-1;j<=1;j++)box(X+W*j/4,Y,p+s*.12,.058,H,.08,pale)
  box(X,Y-H*.5,p+s*.096,W+.12,.095,.32,ivory)
 }
 function entrance(s,width,color){
  b.pane(0,1.76,s*(f+.35),width,3.51,.6,deep)
  for(let i=-5;i<=5;i++)box(width*i*.097,1.73,s*(f+.681),.081,3.48,.07,pale)
  box(0,2.71,s*(f+.734),width,.13,.07,pale)
  box(0,3.51,s*(f+1.12),width+1.42,.42,2.81,color)
  for(const f1 of [-1,1])box(f1*(width*.5+.22),1.63,s*(f+1.96),.36,3.35,.36,color)
 }
 if(gym){
  for(let s of [-1,1]){
   box(0,11.27,s*(f+.4),w+1,10.6,1.01,0xd4d4cb)
   b.pane(0,18.08,s*(f+.21),w-.66,3.1,.31,glass)
   b.pane(0,3.21,s*(f+.22),w-1,4.28,.44,deep)
   for(let j=-15;j<=15;j++){
    box(j*1.46,18.08,s*(f+.41),.096,3.16,.16,grey)
    box(j*1.46,11.31,s*(f+.925),.08,10.34,.11,ivory)
    if(j%2===0)box(j*1.46,2.91,s*(f+.61),.81,5.9,1.25,pale)
   }
   for(let i=0;i<4;i++)box(0,7.3+i*2.61,s*(f+.92),w,.04,.077,grey)
   for(const y of [5.7,16.57,19.67,21.95])box(0,y,s*(f+.56),w+1.16,.34,1.24,ivory)
   for(let i=0;i<6;i++)box(s*(m+.082),2+i*3.85,0,.2,.13,d,grey)
   b.pane(s*(m+.09),4.44,0,.39,8.88,8.4,glass)
   for(let i=-2;i<=2;i++)box(s*(m+.32),4.44,i*2,.18,8.88,.144,pale)
   box(s*(m+1.23),4.79,0,3.27,.42,11.2,ivory)
  }
  for(let i=-10;i<=10;i++)box(i*2.1,h+.44,0,.18,.31,d-.82,pale)
 }else if(tower){
  // High-rise residence, glazed two-storey plinth and curved gallery returns.
  for(const s of [-1,1]){
   b.pane(0,4.92,s*(f+.21),w,9.94,.46,glass)
   for(let i=-27;i<=27;i++)box(i*1.24,5.02,s*(f+.49),.089,10.2,.14,pale)
   for(let j=0;j<14;j++){
    const y=j*3.27
    box(0,y+.56,s*(f+.57),w+.36,1.1,1.38,j<3?0x606d78:ivory)
    if(j>=3)for(let i=-7;i<=7;i++)pane(s,i*4.36,y+2.18,3.94,1.88,.15)
    for(let k=0;k<10;k++){
     const edge=(k,t,r)=>new V(-m+4-r*Math.sin(k*pi/20),y+t,s*(f-4+r*Math.cos(k*pi/20)))
     for(const [l,r,c,R] of [[.2,1.11,ivory,6.64],[1.11,3.47,glass,5.86]]){
      if(c===glass)b.markGlass(4)
      b.face(edge(k,l,R),edge(k+1,l,R),edge(k+1,r,R),edge(k,r,R),c)
      b.pole(edge(k,l,R),edge(k,r,R),.041,pale)
     }
    }
   }
   for(let i=-3;i<=3;i++){
    box(i*8.72-2.16,h*.5+1.72,s*(f+.93),.61,h-3,1.2,pale)
    box(i*8.72-2.16,h*.5+1.72,s*(f+1.56),.18,h-3,.14,grey)
   }
   box(m+1,h*.51,0,2.22,h*1.023,9.4,deep)
   b.pane(s*(m+.14),h*.52,0,.8,h*.96,7,glass)
   for(let i=0;i<14;i++){
    box(s*(m+.61),i*3.27+1,0,.16,.18,d-4,grey)
    b.pane(s*(m+.63),i*3.27+2.14,0,.18,1.72,4.28,0x526d79)
    box(s*(m+.78),i*3.27+2.14,0,.15,1.77,.073,pale)
   }
   entrance(s,15,grey)
   for(let i=-7;i<=7;i++)b.blob(i*1.23,3.03,s*(f+2.45),.263,.35,.26,0x953426)
  }
  for(let i=-5;i<=5;i++)box(i*5.88,h+1.85,0,.35,3.4,.44,ivory)
  box(0,h+3.61,0,w-6,.47,.76,ivory)
 }else{
  for(let s of [-1,1]){
   const N=food?12:book?20:8,span=(w-1)/N
   for(let i=0;i<N;i++){
    const X=(i+.5-N/2)*span
    for(let j=0;j<n;j++){
     if(j===0&&Math.abs(X)<5.15)continue
     const H=h/n
     pane(s,X,H*(j+.53),span*(food?.85:.71),H*(food?.72:.64),food?.22:.16)
     if(!food)box(X,H*(j+.85),s*(f+.27),span*.85,.15,.47,brick)
    }
    box(X-span/2,h*.5,s*(f+.29),food?.52:.35,h,.63,food?ivory:0xe1d6bd)
   }
   for(let j=1;j<=n;j++)box(0,j*h/n,s*(f+.31),w+.67,food?.72:.21,.84,food?ivory:pale)
   if(food){
    b.pane(0,2.22,s*(f+.32),w,4.5,.79,0x4c5454)
    for(let i=-5;i<=5;i++)box(i*4.46,2.2,s*(f+.78),.54,4.49,.44,pale)
   }
   entrance(s,food?10.7:7.33,food?deep:brick)
   for(let j=0;j<n;j++)for(let i=-1;i<=1;i++){
    b.pane(s*(m+.09),h/n*(j+.54),i*2.41,.19,2.1,1.63,glass)
    box(s*(m+.21),h/n*(j+.54),i*2.41,.085,2.15,.084,pale)
   }
   if(annex||book){
    const top=X=>new V(X,h+3.28,0),lip=X=>new V(X,h+.53,s*(f+.91))
    b.face(top(-m-.7),top(m+.7),lip(m+.7),lip(-m-.7),book?0x45464b:0xac6046)
    b.face(new V(m*s,h+.5,-f-.91),new V(m*s,h+.5,f+.91),top(m*s),top(m*s),0xebe3d9)
    for(let X=-m;X<m;X+=.37)b.pole(top(X),lip(X),.045,book?0x636566:0xc67a5e,.045,4)
    box(0,h+.52,s*(f+.86),w+1.4,.21,.22,ivory)
    box(s*(m+.12),h+1.79,0,.35,.56,.85,grey)
   }
  }
  if(food)for(let i=-2;i<=2;i++)box(i*6,h+.89,-3,4,1.5,3.15,grey)
 }
 block(x,z,w,d,a,h+(tower?4:3.3))
 b.mesh(surface('facade'),growGroup(x,z,a,.12))
}
