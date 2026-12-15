// Original 38-bar score. Time, echo taps and late reflections wrap on the same sample.
import {writeFileSync} from 'node:fs'
const R=48000,N=95*R,T=2*Math.PI,H=2.5/6
const L=new Float32Array(N),B=new Float32Array(N)
let state=73
function rand(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
const chord={
 D:[38,45,54,57,64],A:[33,40,52,59,61],b:[35,42,50,54,61],G:[31,38,50,57,59],e:[40,47,55,59,62],
 f:[30,37,49,54,57],S:[33,40,50,57,59],C:[37,45,52,57,59],X:[42,45,52,57,62]
}
const theme='DCbG eSDA bGDA eS GXDf GbGA DbeS DA'.replaceAll(' ','')

const phrases=[
 [69,0,74,76,0,78],[76,0,0,71,0,69],[66,0,69,74],[71,0,0,0,69],
 [67,0,71,76,0,78],[76,0,74,71],[69,0,0,66,69,74],[73,0,0,0,69],
 [71,0,74,78,0,81],[79,0,78,74],[76,0,74,69,0,66],[64,0,69,73,0,76],
 [79,0,78,76,0,71],[69,0,71,74],
 [71,0,0,0,69],[66,0,69,74,0,76],[78,0,0,74],[73,0,0,69],
 [71,0,74,79,0,78],[74,0,78,81],[83,0,81,79,0,74],[76,0,0,73,0,69],
 [74,0,76,78,0,76],[74,0,0,69,0,66],[67,0,71,76],[74,0,71,69],
 [66,0,69,62],[64,0,0,0,0,0]
]
const indices=[0,1,2,3,4,5,6,7,3,6,7,8,9,10,11,12,13,14,15,14,15,16,17,18,19,20,21,22,23,24,25,8,9,10,11,25,26,27]
const bars=indices.map(i=>theme[i])
const motif=indices.map(i=>phrases[i])
function voice(at,key,vol,type=0,pan=0,span=4.6){
 const f=440*2**((key-69)/12),n=Math.round((at+95)*R)%N
 const a=(1-pan)**.5*vol,b=(1+pan)**.5*vol
 const cents=.0016+rand()*.0015,phase=T*rand(),z=f*T/R
 const total=span*R
 for(let i=0,k=n;i<total;i++,k=(k+1)%N){
   const t=i/R,x=z*i,release=Math.min(1,(total-i)/6400)
   let v
   if(type===1){
     const bow=x+.17*Math.sin(29*t+phase)*Math.min(1,t*.83)
     v=(Math.sin(bow)*.63+Math.sin(bow*(1+cents)+phase)*.33+.19*Math.sin(2*bow)+.09*Math.sin(3*bow+phase)+.04*Math.sin(4*bow))*Math.sin(Math.PI*t/span)**1.6
   }else if(type===2){
     v=(Math.sin(x)*.82+Math.sin(x*2.007)*.11+Math.sin(x*3.94)*.07)*Math.exp(-1.68*t)*Math.min(1,t*92)
   }else{
     const env=Math.exp(-t*(.83+f/1250)),hit=Math.exp(-t*4.4)
     v=(Math.sin(x)*.79+Math.sin(x*(1+cents))*.21+(.225+.126*hit)*Math.sin(2.00068*x)*env+(.081+.145*hit)*Math.sin(3.0027*x)*env+.096*hit*Math.sin(4.009*x)+.037*hit*Math.sin(6.031*x))*env*(1+.87*hit)*(1-Math.exp(-t*177))
   }
   L[k]+=a*v*release;B[k]+=b*v*release
 }
}
for(let bar=0;bar<38;bar++){
 const base=bar*2.5,notes=chord[bars[bar]],lake=bar===19||bar===20,full=bar>9&&bar<17||bar>=23&&bar<29
 const density=lake?.59:full?1.15:.87
 voice(base-.012,notes[0],.117*density,0,-.14,5.9)
 voice(base-.56,notes[0]+12,.067*density,1,-.27,4.28)
 voice(base-.36,notes[2],.037*density,1,.32,4.04)
 if(full)voice(base+.21,notes[3],.036,1,.09,3.77)
 for(const i of [0,2,3,5]){
  if(i===5&&!full||bar===37&&i>0||lake&&i===2)continue
  voice(base+H*i+.013+rand()*.019,notes[[1,0,2,3,0,4][i]],(i?.047:.072)*density,0,-.29+rand()*.45)
 }
 for(let i=0;i<6;i++){
   const key=motif[bar][i]
   if(!key)continue
   const at=base+H*i+.033+.011*Math.sin((bar*6+i)*.903)
   voice(at,key,(i===0?.115:.091)*(.95+rand()*.1),0,.16)
   if(!i&&bar%2===0||key>=81)voice(at+.036,key+12,.026,2,-.43)
   if(i===3&&full&&bar%2===1)voice(at+.058,notes[2]+12,.033,0,-.26)
 }
}
for(const [t,key] of [[2.62,90],[3.07,86],[6.03,83],[10,86],[18.1,90],[35.22,86],[36,81],[41.72,85],[42.27,88],[45.1,86],[58.75,90],[62.51,86],[65.16,81]])voice(t+(t>=62.5?22.5:t>=35?12.5:t>=18?5:0),key,.021,2,rand()-.5)
const l=new Float32Array(L),r=new Float32Array(B)
// Stereo diffusion. Pre-roll all delays for an entire period to settle the tail.
for(let i=0;i<10;i++){
 const delay=Math.floor(R*(.047+.0097*i+rand()*.005)),decay=Math.exp(-delay/(R*.49))
 const buf=new Float32Array(delay)
 let lp=0
 for(let j=-R*6;j<N;j++){
  const k=(j+N)%N,f=(j+N)%delay
  lp+=.27*(buf[f]-lp)
  buf[f]=.7*(i%2?r:l)[k]+.3*(i%2?l:r)[k]+lp*decay*(i%3?-1:1)
  if(j>=0)(i%2?L:B)[k]+=.115*lp
 }
}
let peak=0,power=0
for(let i=0;i<N;i++){
 peak=Math.max(peak,Math.abs(L[i]),Math.abs(B[i]))
 power+=L[i]**2+B[i]**2
}
const g=Math.min(.91/peak,.118/Math.sqrt(power/N/2)),out=new Float32Array(2*N)
for(let i=0;i<N;i++){out[2*i]=L[i]*g;out[2*i+1]=B[i]*g}
console.log({peak:peak*g,rms:Math.sqrt(power/N/2)*g})
writeFileSync('film/work/score.f32',Buffer.from(out.buffer))
