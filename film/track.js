// One turn is 38 bars of 6/8. Time on the gate track is continuous across the splice.
const mix=(a,b,q)=>a+(b-a)*q
const ramp=(t,a,b)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)}
const arc=t=>.37*t+.63*ramp(t,0,1)
export function track(s){
 const t=s>=87.5?s-95:s>=57.5?s-22.5:s>=47.5?s-12.5:s>=30?s-7.5:s>=20?s-5:s
 let eye,aim,fov=43,w=0,d=0,name='100 号楼',up=[0,1,0],shadow=1
 const tag=[]
 const mark=(start,end,points)=>{
   let strength=Math.min(ramp(t,start,start+.59),1-ramp(t,end-.53,end))
   if(strength>0)for(let [id,label,h,offset=0,dy=-28] of points)tag.push({strength,id,label,h,offset,dy})
 }
 if(t<10){
  name='1 号门';shadow=0
  const u=arc((t+7.5)/17.5)
  eye=[mix(-2.5,10,u),mix(9.3,14.1,u),mix(241,224,u)]
  aim=[mix(-.5,1.25,u),mix(5.8,6.62,u),191.9]
  w=1-ramp(t,-4.8,-.57)+ramp(t,2.1,5.69)
  d=.96*(1-ramp(t,-6.2,-2.6))+.99*ramp(t,6,9.34)
 }else if(s>=75){
  // Spherical boom: rotate out of the north-up map, then descend along the avenue.
  const q=(s-75)/12.5,p=ramp(q,0,1),pan=ramp(q,.025,.805)
  const yaw=-Math.PI/2*(1-pan)+Math.atan2(-2,49.1)*pan
  const tilt=mix(Math.atan(.202),Math.atan2(Math.hypot(2,49.1),3.5),ramp(q,.22,1))
  const radius=Math.hypot(566,566*.202)*Math.pow(Math.hypot(2,49.1,3.5)/Math.hypot(566,566*.202),p)
  aim=[mix(-26,-.5,p),5.8*p,mix(-159,191.9,ramp(q,0,.843))]
  const flat=radius*Math.sin(tilt)
  eye=[aim[0]+flat*Math.sin(yaw),aim[1]+radius*Math.cos(tilt),aim[2]+flat*Math.cos(yaw)]
  up=[-Math.sin(yaw),.001,-Math.cos(yaw)]
  fov=mix(52,43,p);w=1;d=.96*ramp(q,.46,.945);shadow=q<.62?2:0
  name=q<.27?'随园全景':q<.52?'随园中轴':'1 号门'
 }else if(t<15){
  const q=arc((t-10)/5)
  eye=[mix(1.4,2.3,q),mix(28.7,22,q),mix(78,58,q)]
  aim=[0,mix(7.4,5.25,q),-11];w=1;d=.99
 }else if(s<20){
  const q=arc((s-15)/5)
  eye=[mix(-.48,.38,q),mix(1.95,1.81,q),mix(73.6,72.85,q)]
  aim=[0,3.97,-10];name='校训石';fov=38;w=1;d=.99
 }else if(s>=27.5&&s<30){
  const q=arc((s-27.5)/2.5)
  eye=[14.45-q*.65,2.39,60.7-q];aim=[-1,6,-5];name='大草坪'
 }else if(t<22.5){
  const q=arc((t-15)/7.5)
  eye=[mix(-2,4,q),mix(2.4,3.15,q),mix(42,32,q)]
  aim=[mix(-1,.4,q),mix(7.24,8.27,q),-12]
  w=1-ramp(t,15.88,19.5);d=.99-.67*ramp(t,19.8,22.8)
  }else if(s>=42.5&&s<47.5){
  const q=arc((s-42.5)/5)
  eye=[mix(15,9,q),mix(49,41,q),mix(1,-8,q)]
  aim=[1,0,-45];name='德风园 · 俯瞰';fov=48
 }else if(s>=47.5&&s<57.5){
  name='德风园'
  if(t<40){
   const q=arc((t-35)/5)
   eye=[mix(16,11.5,q),mix(2.55,1.79,q),mix(-43,-41,q)]
   aim=[mix(1,-2,q),1.18,-50]
  }else{
   const q=arc((t-40)/5)
   eye=[mix(-8,-3,q),mix(1.73,3.1,q),-58]
   aim=[0,mix(4.7,4.2,q),-16]
   w=ramp(t,41.3,44.85)
  }
 }else if(t<35){
  const q=(t-22.5)/12.5,a=mix(.775,-.88,arc(q)),r=mix(43,77,q*q)
  eye=[Math.sin(a)*r,10.5+7*q+54*q*q,Math.cos(a)*r-10+q*14]
  aim=[0,7-4*q,-10+q*q*24]
  d=.27*(1-ramp(t,22.5,24.4))
  fov=43+10*q
  w=0
 }else{
  shadow=2;name=t<39?'大草坪':t<45?'随园中轴':'随园全景'
  const q=ramp(t,37,51.7),trail=ramp(t,37.2,49),yaw=-Math.PI/2*ramp(t,42.5,51.6)
  const a=mix(38,-159,trail),x=-26*q,h=142+424*q,dist=h*(.012+.19*trail)
  eye=[x+Math.sin(yaw)*dist,h,a+Math.cos(yaw)*dist]
  aim=[x,0,a];up=[-Math.sin(yaw),.001,-Math.cos(yaw)]
  fov=49+3*q
  w=1-ramp(t,35.64,38.7)+ramp(t,48.5,52.45)
  mark(35.08,39.5,[[0,'100 号楼',14,0,33],[1,'200 号楼',10],[2,'300 号楼',10],[3,'华夏图书馆',9,0,-31],[4,'随园音乐厅',9,0,-31]])
  mark(39.5,42.6,[[101,'德风园',0],[5,'外国语学院',11,22,35],[7,'历史文博学院',11,-20,35],[8,'600 号楼',10,0,32],[6,'700 号楼',10,0,32]])
  mark(42.6,46.05,[[16,'文学院',25,12,33],[9,'北大楼',17,32,-25],[10,'南大楼',15,-25,32],[62,'教育科学学院',29,-43,35],[54,'电教楼',21,26,29]])
  mark(46.55,49.4,[[52,'体育馆',28,-32,28],[53,'图书馆',24,8,-36],[102,'田径场',7,12,34],[103,'篮球场',7,41,25]])
  mark(49.4,52.48,[[94,'1 号门',6],[0,'100 号楼',14,0,-35],[16,'文学院',24,-20,-33],[102,'田径场',7,0,30],[53,'图书馆',25,-13,-30],[58,'音乐学院',19,0,32],[17,'学生食堂',20,0,33]])
 }
 return {eye,aim,fov,w,d,name,up,shadow,tag,clock:s<10?s+60:s>=57.5?s-35:s+25}
}
