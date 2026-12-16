import {track} from '../film/track.js'
const screens=[[0,0,169,102],[0,0,-3,112],[-25,0,-156,503],[0,0,106,167]]
let prev=-1
growth.value=1
for(const {g} of groups)g.scale.y=1
growTrees(1)
birds.fly(46.95,new V(5,0,24),1.8)
window.exposeFrame=(s,overrides)=>{
 const {eye,aim,up,clock,shadow,w,d,fov,tag,name}={...track(s,innerHeight>innerWidth),...overrides}
 time.value=clock
 camera.position.fromArray(eye);camera.up.fromArray(up);controls.target.fromArray(aim);camera.lookAt(controls.target)
 camera.fov=fov;camera.near=Math.max(.27,eye[1]*.017);camera.far=1700;camera.updateProjectionMatrix();camera.updateMatrixWorld()
 winter.value=w;dusk.value=d
 const evening=smooth(d),high=smooth((eye[1]-26)/132)
 sun.color.copy(autumn).lerp(ice,w);sun.intensity=(3.65-w*1.92)*(1-.905*evening)
 hemi.intensity=(1.42+.35*w)*(1-.553*evening);hemi.color.set(0xdeeaff).lerp(new C(0x8198cd),evening)
 scene.background.copy(sky).lerp(ice,w)
 scene.fog.color.copy(gold).lerp(fog,w).lerp(new C(0x746975),evening)
 scene.fog.density=fogDensity.value=(.00535+w*.00355)/(1+eye[1]*.014+high*13+Math.max(0,eye[1]-165)*.025)
 if(prev!==shadow){
  const [x,y,z,span]=screens[shadow]
  sun.target.position.set(x,y,z);sun.target.updateMatrixWorld()
  sun.position.set(46,35,16).multiplyScalar(span/45).add(sun.target.position)
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,far:span*3.6})
  sun.shadow.camera.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true;prev=shadow
 }
 animateLake?.(clock);birds.update(clock);draw(controls.getDistance())
 for(const label of tag){
  const [,u,v]=places[label.id], [x,z]=map(u,v)
  const p=new V(x,label.h,z).project(camera)
  label.x=(1+p.x)*innerWidth/2;label.y=(1-p.y)*innerHeight/2
 }
 return {tag,name,w,d,high:eye[1]>113}
}

// The waving cloth uses the scene's original geometry and wind deformation.
scene.traverse(o=>{
 if(o.geometry?.type!=='PlaneGeometry'||o.geometry.parameters.width!==3.34)return
 const c=document.createElement('canvas');c.width=900;c.height=600
 const g=c.getContext('2d');g.fillStyle='#c62824';g.fillRect(0,0,900,600)
 g.fillStyle='#f8cc48'
 for(const [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
   const a=r===3?-Math.PI/2:Math.atan2(5-y,5-x)
   g.beginPath()
   for(let k=0;k<10;k++){
    const rad=r*(k%2?.382:1),u=a+k*Math.PI/5
    g.lineTo(900-(x+rad*Math.cos(u))*30,(y+rad*Math.sin(u))*30)
   }
   g.closePath();g.fill()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 o.material.color.set(0xffffff);o.material.map=tex;o.material.needsUpdate=true
})
window.portraitMode=()=>{
 renderer.setSize(720,1280);camera.aspect=9/16;camera.updateProjectionMatrix()
}
window.frameSize=(width,height)=>{
 renderer.setSize(width,height)
 camera.aspect=width/height
 camera.updateProjectionMatrix()
}
