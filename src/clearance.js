// Sample the same alignments used by both paving renderers, including their
// round ends. A spatial index keeps queries local even in the western woods.
const bins=new Map(),cell=x=>Math.floor(x/8),key=(x,z)=>x*4096+z
export function reserve(line,width){
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i],a=u-x,b=v-z,r=width*.5
  const segment={x,z,a,b,r,k:1/(a*a+b*b||1)},e=r+3
  for(let j=cell(Math.min(x,u)-e);j<=cell(Math.max(x,u)+e);j++)
   for(let l=cell(Math.min(z,v)-e);l<=cell(Math.max(z,v)+e);l++){
    const id=key(j,l)
    if(!bins.has(id))bins.set(id,[])
    bins.get(id).push(segment)
   }
 }
}
export function onPath(x,z,extra=0){
 return bins.get(key(cell(x),cell(z)))?.some(p=>{
  const dx=x-p.x,dz=z-p.z,t=Math.max(0,Math.min(1,(dx*p.a+dz*p.b)*p.k))
  return (dx-t*p.a)**2+(dz-t*p.b)**2<(p.r+extra)**2
 })||false
}
const trunks=[]
export function trunk(x,z,r){trunks.push([x,z,r+.29])}
export function auditTrees(){
 for(const [x,z,r] of trunks)if(onPath(x,z,r-.29))throw Error('树干侵入已登记道路 '+[x,z])
 return trunks.length
}
export function hitsTree(x,z){return trunks.some(([a,b,r])=>Math.abs(x-a)<r&&(x-a)**2+(z-b)**2<r*r)}
