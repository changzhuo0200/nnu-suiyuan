import {gates,map} from './catalog.js'
import {height} from './land.js'
export const outline=[[203,375],[236,263],[548,263],[879,298],[1439,289],[1369,807],[1264,794],[1185,882],[1124,838],[979,856],[947,820],[859,825],[743,878],[608,861],[451,780],[440,650],[440,622],[190,615],[201,582],[192,550],[162,532]]
 // Follow the outer wall in clockwise order. Each gate has two jambs.
 // Interpolate all the way to these anchors, including the return at the recessed gate.
export const ends=gates.map(([u,v,a],i)=>{
  const [x,z]=i?map(u,v):[0,192],len=i?11.24:15
  return [-1,1].map(f=>[x+Math.cos(a)*f*len,z-Math.sin(a)*f*len,height(x,z)])
 })
 const [east,middle,third,rear,fifth,west]=ends
export const rim=[
  [west[0],map(236,276),rear[1]],
  [rear[0],map(548,276),map(685,291),middle[1]],
  [middle[0],map(879,306),map(1439,299),east[1]],
  [east[0],third[1]],[third[0],fifth[1]],
  [fifth[0],...outline.slice(5).map(p=>map(...p)),west[1]]
 ]
