import * as T from 'three'
import {V,C,Batch,growGroup,texture,scene,rand,pick,pi,cos,sin,tau,surface} from './world.js'
import {roof,hall,gallery,place} from './architecture.js'
import {map,blocks,along} from './plan.js'
import {height,sideLinks} from './land.js'
import {studio,heritageSites,gates} from './catalog.js'
export const solids=[]
export function block(x,z,w,d,rot,tall){
 solids.push({x,z,a:rot,w:w/2+.33,d:d/2+.33,h:tall+height(x,z)})
}
const mat=surface('architecture'),brick=surface('masonry')
function inscription(g){
 const image=new Image()
 image.onload=()=>{
  const tex=new T.CanvasTexture(image)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping
  const sign=new T.Mesh(new T.PlaneGeometry(7.04,1.266),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
  sign.position.set(0,6.51,1.61);g.add(sign)
 }
 image.src=GATE_SOURCE
}
export function letters(g,text,x,y,z,w,h,color='#e0ca9f',bg='#6e3631',rot=0){
 const scale=576/Math.max(w,h)
 const tex=texture(Math.round(w*scale),Math.round(h*scale),(c,W,H)=>{
  const ratio=W/1536
  c.scale(ratio,ratio);W/=ratio;H/=ratio
  if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=color;c.lineWidth=4;c.strokeRect(10,10,W-20,H-20)}
  c.textAlign='center';c.textBaseline='middle'
  c.font='normal '+Math.floor(Math.min(.84*H,.92*W/text.length))+'px "Kaiti SC",STKaiti,KaiTi,serif'
  c.shadowBlur=2*ratio;c.shadowOffsetX=1.3*ratio;c.shadowOffsetY=2.6*ratio;c.shadowColor='#473624b8'
  c.fillStyle=color
  for(let i=0;i<text.length;i++){
   const px=W*(.03+.94*(i+.5)/text.length)
   c.fillText(text[i],px,H*.526)
  }
 })
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:!bg,depthWrite:!!bg}))
 o.position.set(x,y,z);o.rotation.y=rot;g.add(o)
}
function relief(b,x,y,z,s,color){
 for(let k=0;k<4;k++){
  let previous
  for(let j=0;j<=20;j++){
   const t=j/20*tau,a=k*pi*.5
   const u=.38+.27*cos(t),v=.14*sin(t)*(1+.34*cos(t*3))
   const pt=new V(x+s*(u*cos(a)-v*sin(a)),y+.52*s*(v*cos(a)+u*sin(a)),z)
   if(previous)b.pole(previous,pt,.026*s,color,.026*s,5)
   previous=pt
  }
 }
 b.blob(x,y,z,.125*s,.103*s,.063*s,color)
}
function entrance(){
 const g=growGroup(0,192,0,.04),b=new Batch(),m=new Batch()
 const stone=0x65717f,gold=0xe7bd68,cream=0xffde95,white=0xeae9db,dark=0x253441
 for(let f of [-1,1]){
  const x=f*5.1
  block(x,192,2.94,3.38,0,8)
  for(let [y,w,h,d,c] of [[.13,3.36,.3,3.9,cream],[.73,3.1,1.03,3.66,gold],[1.28,3.36,.23,3.82,cream],[1.46,3.54,.16,4,cream],[1.63,3.1,.19,3.6,gold],[6.54,3.15,1.39,3.64,gold],[7.57,2.73,.68,3.21,stone],[7.96,2.96,.16,3.49,dark],[8.13,3.28,.2,3.8,stone],[8.27,3.46,.13,3.91,white]])
   b.box(x,y,0,w,h,d,c)
  m.box(x,3.78,0,2.78,4.24,3,stone)
  for(let j of [-1,1]){
   m.box(x+j*1.04,3.77,0,.79,4.24,3.45,stone)
   b.box(x,3.79,j*1.536,1.34,4.14,.1,dark)
   for(let k of [-1,1]){
    b.box(x+k*.615,3.76,j*1.662,.095,4.11,.14,white)
    b.box(x,3.79+k*1.96,j*1.667,1.23,.17,.14,white)
   }
   for(let k=0;k<6;k++){
    let y=1.92+k*.622,r=k%2?-1:1
    b.box(x+r*.195,y,j*1.66,.82,.095,.15,white)
    b.box(x-r*.185,y+.19,j*1.66,.096,.46,.15,white)
    b.box(x+r*.18,y+.45,j*1.66,.096,.43,.15,white)
    b.box(x-r*.398,y+.32,j*1.66,.43,.098,.15,white)
   }
   b.box(x,6.53,j*1.84,2.53,1.04,.08,dark)
   b.box(x,6.53,j*1.895,2.42,.96,.05,0x748295)
   relief(b,x,6.53,j*1.948,1.11,0x46556b)
   for(let a of [-1,1]){
    relief(b,x+a*.61,6.53,j*1.955,.62,0x455976)
    for(let f of [-1,1]){
     b.box(x+a*1.06,6.53+.36*f,j*1.951,.21,.039,.047,0x344d62)
     b.box(x+a*1.15,6.53+.28*f,j*1.951,.039,.18,.047,0x344d62)
    }
   }
   for(let k=0;k<34;k++){
    let u=k*.0559
    b.box(f*(3.59-u),5.52+.236*Math.sin(u*1.36),j*1.17,.059,.82-.42*sin(u*1.36),.42,gold)
   }
  }
  // Tile rolls over a short, concave red canopy
  for(let i=-11;i<=11;i++){
   const u=i*.201,base=8.42+.49*Math.pow(u/2.22,4)
   for(let j of [-1,1]){
    b.pole(new V(x+u,base-.18,j*2.37),new V(x+u,8.12,j*1.48),.077,white)
    b.pole(new V(x+u,base,j*2.39),new V(x+u,base+.13,j*1.32),.124,0x8c302b,.124,9)
    b.pole(new V(x+u,base+.13,j*1.32),new V(x+u,8.95,0),.12,0xb24a35)
    b.blob(x+u,base,j*2.4,.112,.106,.068,0x8d4136)
   }
  }
  for(let k of [-1,1])b.pole(new V(x+2.22*k,8.9,-2.4),new V(x+2.22*k,8.9,2.4),.13,0x933321)
  b.box(f*8.25,3.87,0,4.3,.64,1.77,gold)
  block(f*12.6,192,5.1,4.14,0,4.89)
  b.box(f*12.6,1.9,0,5.1,3.85,4.14,gold)
  b.pane(f*12.6,2.15,2.09,3.72,1.83,.1,0x324c50)
  for(let i=-3;i<=3;i++)b.box(f*12.6+i*.59,2.15,2.18,.055,1.9,.1,white)
  b.box(f*12.6,3.89,0,5.72,.24,4.75,cream)
  for(let i=-14;i<=14;i++)for(let j of [-1,1])b.pole(new V(f*12.6+i*.203,4.12,j*2.51),new V(f*12.6+i*.203,4.89,0),.127,0x9f3925)
  for(let k=0;k<9;k++){
   b.box(f*2.7,.071,3.7+k*.34,.21,.145,.29,k%2?0x282628:0xffbf35)
  }
  b.box(f*3.08,.83,.95,.49,1.67,.57,0x364348)
  b.box(f*2.95,1.03,1,.2,.115,.105,white)
  for(let k=0;k<9;k++)b.box(f*3,1.65+.33*k,1,.115,.33,.105,k%2?white:0xa83523)
 }
 b.box(0,6.53,0,7.2,1.38,3.15,gold);b.box(0,5.81,0,7.6,.12,2.94,0x68503d)
 inscription(g)
 b.mesh(mat,g);m.mesh(brick,g)
}
function portal(g,w,d,label,style){
 const b=new Batch(),z=d/2+.84,red=0x8b3025,teal=0x27786e,gold=0xeac68c
 if(style==='stone'){
  for(const s of [-1,1]){
   b.box(s*1.93,3.25,z,.65,4.21,.91,0xb2ada3)
   b.box(s*.82,2.99,z+.32,1.55,3.46,.19,0x522922)
   b.pane(s*.82,3.19,z+.43,1.24,2.12,.07,0x334243)
   b.box(s*2.64,3.17,z-.19,.26,.68,.28,0x62504a)
  }
  b.box(0,5.07,z,4.6,1.09,.96,0xa5a094)
  b.box(0,5.46,z,5.2,.25,1.54,0xbdb5a7)
  for(let j=-13;j<=13;j++)b.pole(new V(.19*j,5.63,z+.76),new V(.19*j,5.98,z-.64),.108,0x3a4244)
  for(let j=-1;j<=1;j++)b.box(1.03*j,5.02,z+.51,.98,.49,.08,0xc6ad82)
  b.mesh(mat,g);return
 }
 b.box(0,4.98,z,5.28,7.54,.34,0x65a293)
 b.box(0,2.92,z+.21,2.96,3.22,.19,0x462020)
 for(let f of [-1,1]){
  b.box(f*1.9,4.98,z+.21,1.13,6.95,.12,0x462725)
  for(let i=-1;i<=1;i++){
   let y=6.56+i*1.12
   b.pane(f*1.9,y,z+.28,.88,.98,.064,0x38464b)
   for(let j=-2;j<=2;j++)b.box(f*1.9+.16*j,y,z+.34,.035,.96,.05,teal)
  }
  b.pane(f*.69,3.12,z+.35,1.14,1.89,.08,0x28363a)
  for(let i=-1;i<=1;i++)b.box(f*.69+.23*i,3.12,z+.41,.052,1.9,.05,red)
  b.box(f*.71,2.79,z+.46,.067,.69,.064,0xeeb35b)
 }
 b.pane(0,6.72,z+.24,2.47,2.48,.2,0x38464b)
 for(let j=-7;j<=7;j++)for(let k of [-1,1]){
  let a=j*.33,l=1.19-Math.abs(a)*.5
  b.pole(new V(-l+a*.5,6.72+(l+a*.5)*k,z+.36),new V(l+a*.5,6.72+(-l+a*.5)*k,z+.36),.036,0x774928)
 }
 if(style==='porch'){
  for(let f of [-1,1]){
   b.box(f*3.22,1.79,z+3.22,.98,1.27,.98,0x9f9786)
   b.pole(new V(f*3.22,2.28,z+3.22),new V(f*3.22,5.51,z+3.22),.339,red)
   b.box(f*3.22,5.28,z+3.22,.85,.26,.85,teal)
  }
  b.box(0,5.95,z+1.93,8.3,1.12,4.26,gold)
  b.box(0,6.58,z+1.93,8.58,.16,4.38,0xffd98f)
  relief(b,0,5.98,z+4.11,.98,teal)
  for(let f of [-1,1])relief(b,f*3,5.98,z+4.11,.71,teal)
 }else{
  b.box(0,4.94,z+.56,5.92,.43,1.63,0x673025)
  for(let i=-15;i<=15;i++)b.pole(new V(i*.197,5.02,z+1.51),new V(i*.197,5.55,z+.22),.107,0x384456)
 }

 b.mesh(mat,g)
}
function heritage(x,z,w,d,r,name,style='standard'){
 const g=place(hall(w,d,style==='wings'?2:1,style!=='attic',style==='porch'),x,z,r,.1)
 if(style==='attic'){
  const podium=new Batch()
  podium.box(0,1.62,0,w,3.24,d,0xb3a490)
  for(let s of [-1,1])for(let i=-w/2+1.8;i<w/2;i+=3){
   podium.pane(i,1.73,s*d/2,1.51,1.95,.14,0x33424a)
   podium.box(i,1.73,s*(d/2+.09),.07,1.93,.05,0x847966)
  }
  const front=d/2
  podium.box(0,2.2,front+.38,4.7,4.58,.98,0x998d7e)
  podium.box(0,2.1,front+.87,3.37,3.85,.14,0x422121)
  for(let i=-1;i<=1;i++){
   podium.pane(i,1.99,front+.97,.89,1.42,.09,0x374447)
   podium.pane(i,2.89,front+.97,.89,.25,.09,0x374447)
   podium.box(i+.39,1.67,front+1.04,.044,.43,.062,0xc19b50)
  }
  for(let s of [-1,1])podium.box(s*1.98,2.41,front+.97,.55,4.28,.42,0xc3b9ab)
  podium.box(0,4.49,front+.92,4.6,.46,.54,0xc3b9ab)
  podium.box(0,3.66,front+1,3.36,.89,.15,0x32251f)
  if(name.includes('8'))letters(g,'国际文化教育学院',0,3.7,front+1.095,3.05,.61,'#dac197',null)
  for(let i=0;i<4;i++)podium.box(0,.068*(4-i),front+1.12+i*.39,5.49,.136*(4-i),.4,0xc0b8ab)
  g.children[0].position.y=3.22;podium.mesh(mat,g)
  block(x,z,w,d,r,17);return g
 }
 block(x,z,w,d,r,15)
 if(style!=='attic')portal(g,w,d,name,style)
 if(style==='wings'){
  const rear=new Batch()
  // Narrow ridge vent on the pond side, with a raised red frame.
  const roofY=z=>9.81+5.58*(.46*(1+z/9.75)+.54*(1+z/9.75)**2)+.19
  const tip=(x,z)=>new V(x,roofY(z),z)
  for(let i=0;i<20;i++){
   const x=-3+i*.3
   rear.face(tip(x,-1.77),tip(x+.3,-1.77),tip(x+.3,-.39),tip(x,-.39),0x465557)
   rear.pole(tip(x,-1.77),tip(x,-.39),.042,0x934334)
  }
  for(const z of [-1.77,-.39])rear.pole(tip(-3.14,z),tip(3.14,z),.095,0xa44633)
  for(let i=0;i<6;i++){
   const x=(i-2.5)*w/6
   for(let k=-6;k<=6;k++)for(const f of [-1,1]){
    const dx=.22*k,L=Math.min(1.39,1.48-Math.abs(dx))
    rear.pole(new V(x+dx-L,6.94-f*L,-7.69),new V(x+dx+L,6.94+f*L,-7.69),.023,0x272e2e,.023,4)
   }
   for(let f of [-1,1])rear.box(x+f*1.53,6.92,-7.73,.11,2.94,.14,0x39342a)
  }
  // Paired green jambs, bronze door pulls and the short eave above the main entry.
  for(const f of [-1,1]){
   const z=d/2+.84
   rear.box(f*1.49,2.97,z+.415,.13,3.28,.21,0x326b60)
   rear.box(f*1.49,1.49,z+.45,.3,.4,.3,0xbdac93)
   rear.box(f*.68,1.72,z+.37,1.15,.64,.07,0x672921)
   rear.box(f*.68,1.72,z+.42,.94,.46,.046,0x522520)
   rear.box(f*.105,2.84,z+.5,.043,.44,.064,0xc3a367)
   for(let j=-6;j<=6;j++){
    const u=f*1.9+j*.074
    rear.box(u,3.14,z+.314,.035,1.81,.098,0x71513b)
   }
   for(let j=-3;j<=3;j++)rear.box(f*1.9,3.14+j*.292,z+.36,1,.04,.065,0x633c31)
   for(let j=0;j<3;j++)rear.box(f*2.5,4.48+j*.135,z+.61,.23+j*.14,.132,.41+j*.29,0x336157)
  }
  for(let j=-15;j<=15;j++){
   const a=new V(j*.197,5.02,d/2+2.35)
   rear.pole(a,a.clone().add(new V(0,-.024,.116)),.093,0x56606a,.084,8)
  }
  rear.mesh(mat,g)
  for(let f of [-1,1]){
   let wing=hall(11.6,12,1,false);wing.position.set(f*(w/2+5.28),0,0);wing.scale.y=.84;g.add(wing)
  }
  block(x,z,w+22,12,r,13)
 }
 return g
}
function arts(){
 const g=growGroup(...map(783,499),0,.14),b=new Batch()
 block(g.position.x,g.position.z,54,16,0,15)
 b.box(0,-1,0,54,2,16,0x7c7568);b.box(0,2.83,0,54,5.73,16,0xb9ad98);b.box(0,9.06,0,54,6.81,16,0xf2cd86)
 for(let s of [-1,1]){
  let z=s*8
  for(let x=-24;x<=24;x+=4){
   b.box(x,9.14,z,.43,6.7,.7,0x8b3529)
   if(x===24)continue
   for(let y of [3.04,8.67]){
    for(let f of [-1,1]){
     let a=x+2+f*.745
     b.pane(a,y,z,1.38,3.53,.29,0x2e4146)
     b.box(a,y,z+s*.182,.056,3.5,.09,0x142527)
     for(let k=-1;k<=1;k++)b.box(a,y+k*.86,z+s*.186,1.41,.064,.109,0x1a2828)
    }
    b.box(x+2,y-1.84,z,3.15,.149,.6,0xc7bfae)
   }
  }
  for(let [y,c] of [[.72,0x82756a],[5.74,0xd3c4aa],[11.44,0x69251f],[12,0x307061]])b.box(0,y,z,54.6,.43,.97,c)
 }
 roof(b,57.8,19.4,12.62,5.6,1)
 for(let f of [-1,1]){
  b.box(f*3.01,3.12,8.46,.73,6.22,1.08,0xaaa290)
  b.box(f*1.36,2.06,8.46,2.68,4.13,.68,0x812a23)
  for(let j=-1;j<=1;j++)b.pane(f*1.36+j*.71,2.47,8.86,.57,2.64,.09,0x253339)
 }
 b.box(0,5.46,8.66,6.85,2.31,1.48,0xb6af9c)
 b.box(0,6.59,8.67,7.5,.37,2.18,0x847c70)
 for(let i=-19;i<=19;i++)b.pole(new V(i*.19,6.88,9.86),new V(i*.19,7.35,8.02),.11,0x354453)
 letters(g,'文学院',0,5.34,9.43,4.15,1.35)
 b.mesh(mat,g)
}
function natureStudio(){
 const [x,z]=map(...studio),g=growGroup(x,z,studio[4],.17),b=new Batch()
 block(x,z,16,8,studio[4],5)
 b.box(0,1.65,0,16,4.36,8,0xd8ccba)
 b.box(0,3.88,0,16.48,.28,8.46,0xe4dfcd)
 b.box(0,4.18,-1,5.4,.65,1.85,0x6c8179)
 for(const s of [-1,1]){
  b.box(s*2.16,1.86,4.36,1.33,3.88,.8,0x975135)
  for(let i=0;i<3;i++){
   const u=s*(3.47+i*1.66)
   b.pane(u,2,4.05,1.36,2.09,.12,0x435154)
   b.box(u,2.4,4.14,1.4,.066,.08,0xe4dfcd)
   b.box(u,2,4.14,.06,2.11,.08,0xe4dfcd)
  }
  b.box(s*.45,1.6,4.23,.9,2.54,.37,0x62675f)
  b.pane(s*.45,1.6,4.43,.81,2.42,.04,0x283234)
 }
 for(let i=-18;i<18;i++){
  const h=i>=-7&&i<7?2.86:.26
  const point=(j,y)=>new V(1.52*sin(j*pi/36),y,4.22+1.52*cos(j*pi/36))
  b.face(point(i,h),point(i+1,h),point(i+1,4.52),point(i,4.52),0xece7db)
  b.face(point(i,4.52),point(i+1,4.52),new V(0,4.52,4.22),new V(0,4.52,4.22),0xd6d5c8)
  if(h>2)b.face(point(i,h),point(i+1,h),point(i+1,h).setZ(4.2),point(i,h).setZ(4.2),0xe0dcd2)
 }
 for(let s of [-1,1])b.box(s*.897,1.56,4.82,.09,2.63,1.27,0xe1ddd1)
 for(let i=0;i<3;i++){
  b.box(0,.06*(3-i),5.4+i*.4,3.54+i*.46,.12*(3-i),2.03,0xb1ada4)
  letters(g,'泥蜂舍'[i],0,4.24-i*.43,5.765,.367,.44,'#3c403b',null)
 }
 b.mesh(surface('facade'),g)
}
export function landmarks(){
 natureStudio()
 entrance();arts()
 for(let [u,v,w,d,a,name,style] of heritageSites)heritage(...map(u,v),w,d,a,name,style)
 for(let [u,v,a] of gates.slice(1)){
  const g=growGroup(...map(u,v),a,.14)
  const b=new Batch()
  for(let f of [-1,1]){
   b.box(4.1*f,1.93,0,1.25,3.9,1.64,0xb8a073)
   b.box(4.1*f,3.95,0,1.62,.29,1.92,0x364442)
   b.box(8*f,.59,0,6.75,3.24,.41,0xbdafa2)
   b.box(11.23*f,.6,0,.6,3.44,.65,0xafa48e)
   b.box(11.23*f,2.36,0,.73,.16,.76,0x4e5453)
   b.box(8*f,2.26,0,6.95,.19,.55,0x414743)
  }
  block(g.position.x-7*cos(a),g.position.z+7*sin(a),4,3.36,a,4.74)
  b.box(-7,1.7,0,4,3.45,3.36,0xdeb47b);b.pane(-7,1.98,1.72,3.26,1.61,.18,0x384b4b)
  const top=new Batch();roof(top,5,4.3,3.71,1.03,0);top.mesh(mat,g).position.x=-7
  b.mesh(mat,g)
 }

 // North/south galleries terminate inside matching end portals.
 for(const [a,b,f] of [[21.49,47.15,1],[-21.49,-49.28,-1]]){
  const len=Math.abs(b-a)
  place(gallery(len,null,true),(a+b)*.5,-12,0,.16)
  for(const [x,dir] of [[a,f],[b,-f]]){
   const door=growGroup(x,-12,dir*pi/2,.14),u=new Batch()
   u.box(0,2.21,.49,3.21,3.64,1.16,0x5a2921)
   for(let k of [-1,1]){
    u.box(.56*k,1.92,1.11,1.02,2.73,.11,0x3a1b18)
    u.box(.56*k,2.25,1.18,.85,1.52,.05,0x263634)
    u.box(.11*k,1.76,1.254,.038,.45,.05,0xe4bd6b)
    for(let j=-1;j<=1;j++)u.box(.56*k+.21*j,2.25,1.23,.04,1.55,.06,0x4c2820)
   }
   u.box(0,3.37,1.14,2.44,.52,.13,0x263c37)
   if(x< -40)letters(door,'历史文博学院',0,3.38,1.22,2.25,.49,'#dbc392',null)
   u.mesh(mat,door)
  }
  // Two cross streets pass through the open bays below the roof.
  for(let x of [29,35])for(let side of [-1,1]){
   const p=new Batch()
   p.box(f*x,.17,-12+side*1.44,2.71,.34,.4,0xbcb5a8)
   p.box(f*x,.085,-12+side*1.84,2.71,.17,.42,0xbcb5a8)
   p.mesh(mat,scene)
  }
 }
 place(gallery(22,null,true),40,-34,pi/2,.16)
 // Side links on the north and south courtyards follow the red plan lines.
 for(const [x,z0,z1] of sideLinks){
  place(gallery(z1-z0,null,true),x,(z0+z1)*.5,pi/2,.18)
 }
}
