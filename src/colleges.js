import {V,Batch,surface,pi} from './world.js'
import {CircleGeometry,Matrix4} from 'three'
import {letters} from './landmarks.js'

export function college(g,w,d,h,type){
 const b=new Batch(),tian=type==='tian',z=d/2
 const pale=0xdbd7c8,trim=0xa6a5a1,glass=0x34525c,red=0xad7966
 const door=(x,y,dz,width,height,color)=>b.box(x,y,z+dz,width,height,.18,color)
 for(let i=-Math.floor(w/7.2);i<=Math.floor(w/7.2);i++){
  const x=i*3.42
  if(Math.abs(x)>w/2-1.8)continue
  if(!tian)b.box(x+1.56,h/2,z+.37,.51,h,.61,trim)
  for(let j=0;j<Math.round(h/3.33);j++){
   if(Math.abs(x)<(tian?10:5)&&j<2)continue
   const y=j*3.33+1.95
   b.pane(x,y,z+.21,2.54,1.85,.18,0x62808d)
   for(const s of [-1,1])door(x+s*.49,y,.32,.07,1.84,pale)
   door(x,y+.48,.32,2.59,.075,pale)
   if(i%2===0&&j>0){
    b.box(x,y-.8,z+.71,1.39,.82,.83,0x605f61)
    for(let k=0;k<6;k++)b.box(x,y-1.12+k*.13,z+1.14,1.39,.05,.065,0x8a8985)
   }
  }
 }
 for(let i=0;i<=Math.round(h/3.33);i++)b.box(0,i*3.33+.38,z+.22,w+.12,.22,.28,trim)
 b.box(0,h+.6,0,w+1.59,.34,d+1.48,0xe5e1d7)
 const stair=tian?1.38:1.46,width=tian?19.2:9
 for(let i=0;i<10;i++){
  const y=stair*(10-i)/10
  b.box(0,y/2-.5,z+4.55+i*.38,width,y+1,.39,0xc1b7a4)
 }
 b.box(0,stair/2,z+2.18,width,stair,4.45,0xb6ac9c)
 b.pane(0,stair+1.53,z+.55,width-1,3.18,.18,glass)
 for(let x=-width/2+1;x<width/2;x+=1.08)door(x,stair+1.53,.69,.073,3.18,pale)
 if(tian){
  for(let x of [-9,-3,3,9])b.box(x,4.5,z+3.78,.76,6.55,1.08,red)
  b.box(0,7.44,z+2.18,18.8,1.63,4.4,red)
  b.box(0,4.94,z+1.9,18,.61,3.24,pale)
  letters(g,'田家炳教育书院',0,7.47,z+4.43,8.3,1.41,'#dbc396',null)
 }else{
  for(const s of [-1,1]){
   const x=s*4.28
   b.pole(new V(x,1,z+4),new V(x,5.6,z+4),.46,0xc5bdac)
   b.box(x,1.55,z+4,1.2,1.73,1.16,trim)
   b.box(x,5.44,z+4,1.18,.34,1.13,trim)
   b.pole(new V(s*5.53,6.6,z+4.85),new V(0,8.96,z+4.85),.19,pale)
   b.box(s*4.68,.78,z+6,.44,1.74,4.17,trim)
  }
  b.box(0,6.07,z+2.33,10.78,1.1,4.95,0x918e88)
  b.box(0,6.66,z+2.38,11.13,.23,5.22,pale)
  for(let i=0;i<25;i++)b.box(0,6.77+i*.086,z+2.42,10.6-i*.422,.1,4.75,pale)
  b.pole(new V(0,7.55,z+4.78),new V(0,7.55,z+4.96),.52,0x516671,.52,16)
  b.geom(new CircleGeometry(.52,24),new Matrix4().makeTranslation(0,7.55,z+4.96),0x546877)
  for(const s of [-1,1]){
   const p=(x,y)=>new V(x*s,7.55+y,z+4.975)
   b.face(p(.02,-.22),p(.32,-.13),p(.32,.21),p(.02,.13),0xe2dcc9)
   b.pole(p(0,-.29),p(.36,-.18),.018,0xe2dcc9)
  }
  for(let j=0;j<12;j++){
   const v=i=>new V(.51*Math.cos(i*pi/6),7.55+.51*Math.sin(i*pi/6),z+4.99)
   b.pole(v(j),v(j+1),.049,0x7d8791)
  }
  letters(g,type==='press'?'新闻与传播学院':'心理学院',0,6.09,z+4.85,type==='press'?6.05:3.76,1.03,'#fff9e5',null)
 }
 b.mesh(surface('facade'),g)
}
