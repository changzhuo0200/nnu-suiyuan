import {auditTrees} from './clearance.js'
import {height, inPond,onBridge} from './land.js'
import {hitsTree} from './clearance.js'
import {solids} from './landmarks.js'
import {barriers} from './paths.js'
import {heritageSites,map} from './catalog.js'

const pillars=[]
for(const [u,v,,d,r,,style] of heritageSites){
 const [x,z]=map(u,v)
 if(style==='porch')for(const s of [-1,1]){
  pillars.push([x+s*3.22*Math.cos(r)+(d/2+4.06)*Math.sin(r),z-s*3.22*Math.sin(r)+(d/2+4.06)*Math.cos(r)])
 }
}
export function safe(x,z){
 if(x< -243||x>205||z< -548||z>219||inPond(x,z)&&!onBridge(x,z))return false
 if(Math.abs(z+12)<1.33&&Math.abs(x)>21.4&&Math.abs(x)<49.3){
  const len=x>0?25.66:27.79,dx=Math.abs(x)-21.49
  if(Math.abs(Math.abs(z+12)-1)<.29&&Math.abs(dx-Math.round(dx/(len/Math.round(len/3)))*(len/Math.round(len/3)))<.29)return false
 }
 if(Math.abs(x-12)<1.6&&Math.abs(z-155)<2.43)return false
 for(const z0 of [-34,-39,-44]){
  const a=Math.abs(x-31.5)
  if(Math.abs(z-z0)<.36&&a>1.05&&a<2.63)return false
 }
 if(Math.abs(z-51.16)<.81&&Math.abs(x)<4.9||Math.hypot(x,z-48.36)<.44)return false
 if(((x-9.7)/3.2)**2+((z-178)/2.48)**2<1)return false
 if(Math.abs(Math.abs(x-2)-2.38)<.38&&Math.abs(Math.abs(z+52)-1.53)<.38)return false
 if(Math.abs(z+23)<.72&&Math.abs(x-40)>1&&Math.abs(x-40)<3)return false
 if(pillars.some(([a,b])=>(x-a)**2+(z-b)**2<.52)||hitsTree(x,z))return false
 for(const b of solids){
  const dx=x-b.x,dz=z-b.z,c=Math.cos(b.a),s=Math.sin(b.a)
  if(Math.abs(dx*c-dz*s)<b.w+.55&&Math.abs(dx*s+dz*c)<b.d+.61)return false
 }
 for(const [a,b,c,d] of barriers){
  if(x<Math.min(a,c)-.41||x>Math.max(a,c)+.41||z<Math.min(b,d)-.41||z>Math.max(b,d)+.41)continue
  const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
  if(Math.hypot(x-a-u*t,z-b-v*t)<.41)return false
 }
 return true
}

// Project to the closest face and repeat for nested volumes, e.g. 100's wings.
// Keep roof and entablature clear when the camera descends onto a footprint.
export function clearEye(p){
 p.y=Math.max(height(p.x,p.z)+1.23,p.y)
 for(let i=0;i<5;i++){
  let corrected=false
  for(const b of solids){
   const h=b.h+3.45
   if(p.y>h||Math.abs(p.x-b.x)+Math.abs(p.z-b.z)>2*(b.w+b.d)+6)continue
   const c=Math.cos(b.a),s=Math.sin(b.a),x=(p.x-b.x)*c-(p.z-b.z)*s,z=(p.x-b.x)*s+(p.z-b.z)*c
   const pad=p.y>b.h-6?2.27:1.18,u=b.w+pad-Math.abs(x),v=b.d+pad-Math.abs(z)
   if(u<=0||v<=0)continue
   corrected=true
   if(h-p.y<Math.min(u,v)+.5||i===4)p.y=h+.02
   else{
    const a=u<v?Math.sign(x||1)*(u+.001):0,d=u<v?0:Math.sign(z||1)*(v+.001)
    p.x+=a*c+d*s;p.z+=d*c-a*s
   }
  }
  if(!corrected)break
 }
 p.y=Math.max(height(p.x,p.z)+1.23,p.y)
}

export function auditSafety(){
 const trees=auditTrees()
 for(const b of solids){
  const p={x:b.x,y:height(b.x,b.z)+1.67,z:b.z}
  if(safe(p.x,p.z))throw Error('步行可进入楼体 '+[p.x,p.z])
  clearEye(p)
  checkEye(p)
 }
 for(const x of [-8,0,8])for(let z=189;z<196;z+=.2)if(!safe(x,z))throw Error('校门通道阻塞 '+[x,z])
 console.info('校验通过',trees,'棵树和',solids.length,'个建筑体量')
}
export function checkEye(p){
 if(!Number.isFinite(p.x+p.y+p.z)||p.y<height(p.x,p.z)+1.08)throw Error('异常相机高度')
 for(const b of solids){
  if(p.y>b.h+.4)continue
  const dx=p.x-b.x,dz=p.z-b.z,c=Math.cos(b.a),s=Math.sin(b.a)
  if(Math.abs(dx*c-dz*s)<b.w&&Math.abs(dx*s+dz*c)<b.d)throw Error('相机进入楼体 '+[p.x,p.y,p.z])
 }
}
