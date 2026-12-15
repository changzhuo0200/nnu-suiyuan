import {studio,places,map,blocks,heritageSites} from './catalog.js'
import {height} from './land.js'
import {V} from './world.js'

// Measure to the oriented footprint, not just the building centre. A long
// facade still qualifies when its centre has gone out of the field of view.
export function captions(){
 const label=document.getElementById('nearby'),direction=new V()
 const footprints=[...blocks,...heritageSites,studio]
 const sites=places.flatMap(([name,u,v,w,r,type])=>{
  if(type==='场地'&&!/德风园|篮球场|清饮台|敬文园|贻芳园|陶苑/.test(name))return []
  const [x,z]=map(u,v)
  const d=footprints.find(([a,b])=>a===u&&b===v)?.[3]??(u===783?16:type==='场地'?20:3)
  return [{name:name.replace(' 号','号'),x,z,w:w*.5,d:d*.5,c:Math.cos(r),s:Math.sin(r),limit:type==='场地'?6:26}]
 })
 sites.push({name:'随园石',x:9.7,z:178,w:2,d:1,c:1,s:0,limit:14},{name:'校训石',x:0,z:51.16,w:4.6,d:.5,c:1,s:0,limit:13},{name:'金陵女子大学旧址',x:12,z:155,w:1,d:2,c:1,s:0,limit:15},
            {name:'紫藤阁',x:40,z:-23,w:2.5,d:.5,c:1,s:0,limit:9})
 let previous='',candidate='',since=0,last=-1
 return (cam,t,hide)=>{
  if(t-last<.08)return
  last=t
  const p=cam.position
  cam.getWorldDirection(direction)
  let best='',min=42
  if(!hide&&p.y-height(p.x,p.z)<16&&Math.abs(direction.y)<.84){
   const a=Math.hypot(direction.x,direction.z),X=direction.x/a,Z=direction.z/a
   for(const {x,z,w,d,c,s,limit,name} of sites){
    const dx=x-p.x,dz=z-p.z
    const edge=Math.hypot(Math.max(0,Math.abs(dx*c-dz*s)-w),Math.max(0,Math.abs(dx*s+dz*c)-d))
    if(edge>limit)continue
    const front=dx*X+dz*Z
    const off=Math.max(0,Math.abs(dx*Z-dz*X)-.8*(Math.abs(c*Z+s*X)*w+Math.abs(s*Z-c*X)*d))
    if((front<0||off>front*.66)&&edge>.1)continue
    const score=edge+off*1.9+5*(1-front/Math.max(.1,Math.hypot(dx,dz)))-(name===previous?3:0)
    if(score<min){min=score;best=name}
   }
  }
  if(!hide&&Math.abs(p.z+12)<1.5&&Math.abs(p.x)>21.5&&Math.abs(p.x)<47&&p.y<4)best=p.x>0?'100号楼 · 外院连廊':'100号楼 · 历史文博学院连廊'
  if(best!==candidate){candidate=best;since=t;label.classList.remove('on')}
  if(t-since>.32&&best!==previous){
   previous=best
   label.textContent=best
  }
  label.classList.toggle('on',!!best&&best===previous&&t-since>.32&&t-since<5)
 }
}
