import {surveyRow,surveyFlights as flights,toPlan,bridge,onBridge} from '../src/land.js'
import {studio,places,blocks,map,heritageSites} from '../src/catalog.js'
import fs from 'node:fs'
const rows=places.map(([name,u,v,w,r,note],i)=>'| '+[i+1,name,u,v,...surveyRow([name,u,v,w,r,note]),note].join(' | ')+' |')
if(places.some(([n])=>!n)||new Set(places.map(p=>p[0])).size!==places.length)throw Error('索引重复或缺名')
fs.writeFileSync('校区对照表.md','# 随园校区图与模型对照\n\n按用户提供的 1585 像素宽平面图取点。横坐标向右，纵坐标向下，单位为原图像素。每行对应一个建模位置。楼翼、门和场地分列，行数不能视为独立楼宇总数。未标注名称的配楼用相对位置描述。\n\n建筑中心近似描取，屋檐与门廊会伸出建筑轮廓。卡通图用于补充体量和连接关系。没有照片的楼层、材质和立面采用推演。正面方向取模型局部正面最接近的八方位，次门按朝外方向，不能视为已核实的实际入口。高度单位为米，以大草坪为零，取模型中心地面，德风园取池面，均为视觉估值。\n\n|序号|对象|横坐标|纵坐标|模型朝向|相对高差|依据|\n|---:|---|---:|---:|---|---:|---|\n'+rows.join('\n')+'\n')
let bodies=[[769,358,16.3,20.9,0,0,"","电教楼南场"],...blocks,[...studio.slice(0,4),1,studio[4],'','泥蜂舍'],[776,317,16.3,28.2,0,0,'','电教楼篮球场'],...heritageSites.map(([u,v,w,d,r,n])=>[u,v,w,d,2,r,'',n]),[783,499,54,16,3,0,'','中大楼']]
function rect([u,v,w,d,,a,,n]){
 const [x,z]=map(u,v),c=Math.cos(a),s=Math.sin(a)
 return {x,z,n,vectors:[[c,-s],[s,c]],extent:(u,v)=>.5*(w*Math.abs(c*u-s*v)+d*Math.abs(s*u+c*v))}
}
for(let i=0;i<bodies.length;i++)for(let j=0;j<i;j++){
 let a=rect(bodies[i]),b=rect(bodies[j])
 const depth=Math.min(...[...a.vectors,...b.vectors].map(([u,v])=>a.extent(u,v)+b.extent(u,v)-Math.abs((a.x-b.x)*u+(a.z-b.z)*v)))
 if(depth>.05)throw Error(a.n+' 与 '+b.n+' 的主体重叠 '+depth.toFixed(2)+' 米')
}
console.log(places.length, 'entries')

for(const [u,v] of [...blocks,...heritageSites]){
 const [a,b]=toPlan(map(u,v))
 if(a!==u||b!==v)throw Error('底图反算失配')
}
for(const [x,z] of bridge)if(!onBridge(x,z))throw Error('折桥未接通')
fs.appendFileSync('校区对照表.md','\n## 模型梯段\n\n步数和高度为建模取值，坐标为底图像素。\n\n|分区|坡脚|坡顶|阶数|相对高度变化（米）|\n|---|---|---|---:|---:|\n'+flights.map(([x,z,w,n,d,r,y,swap])=>'| '+[swap?(n===15?'田家炳楼北前坪':'贻芳报告厅'):x===5?'中大楼前院':x===31?'西山坡道':'北廊',toPlan(swap?[z,x]:[x,z]),toPlan(swap?[z-n*d,x]:[x,z-n*d]),n,y.toFixed(2)+' → '+(y+n*r).toFixed(2)].join(' | ')+' |').join('\n')+'\n')

// Each wall terminates on one jamb, and the axis through the opening stays clear.
import {ends,rim} from '../src/perimeter.js'
import {gates} from '../src/catalog.js'
import {height} from '../src/land.js'
for(const anchor of ends.flat()){
 if(rim.flatMap(c=>[c[0],c.at(-1)]).filter(p=>p===anchor).length!==1)throw Error('墙端未闭合')
}
for(const [i,[u,v,a]] of gates.entries()){
 const [x,z]=i?map(u,v):[0,192]
 for(const chain of rim)for(let k=1;k<chain.length;k++){
  const [px,pz]=chain[k-1],[qx,qz]=chain[k]
  const dx=qx-px,dz=qz-pz
  const t=Math.max(0,Math.min(1,((x-px)*dx+(z-pz)*dz)/(dx*dx+dz*dz)))
  if(Math.hypot(px+t*dx-x,pz+t*dz-z)<10)throw Error((i+1)+'号门被围墙遮挡')
 }
}
for(const [u,v,width,depth,angle] of [[769,358,16,20.9,0],[776,317,16,28,0],[694,585,72,27.6,-Math.PI/2+Math.atan2(-.166,.986)]]){
 const [x,z]=map(u,v),y=height(x,z)
 for(let i=-width/2;i<=width/2;i+=.5)for(let j=-depth/2;j<=depth/2;j+=.5){
  const X=x+i*Math.cos(angle)+j*Math.sin(angle),Z=z-i*Math.sin(angle)+j*Math.cos(angle)
  if(Math.abs(height(X,Z)-y)>.04)throw Error('球场倾斜 '+[u,v,X,Z])
  if(u===776&&Z< -189)throw Error('球场侵入二号门道路')
 }
}
console.log('6 gates, 12 wall joints, all basketball areas checked')
