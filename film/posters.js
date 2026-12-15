const hero={eye:[0,2.64,37],aim:[0,10.6,-12],fov:46}
const gate={eye:[0,8.2,227],aim:[0,7.8,192],fov:50}
const vertical={eye:[0,2.82,45],aim:[0,11,-12],fov:45}
window.stills=[
 ['01-晨入随园',.9],['02-雪夜校门',8.83],['03-百号楼灯火',20.47],['04-暮色飞鸟',25.74],
 ['05-银杏与飞檐',31.2],['06-大草坪',39.6],['07-德风园水榭',49.34],['08-临水双鸭',53.69],['09-雪映德风园',57.37],
 ['10-雪落中轴',57.8],['11-中轴秋色',61.26],['12-两季同框',26.58,hero,'split'],
 ['13-校训石夜雪',16.6],['14-德风园俯瞰',44.18],['15-银杏树下',28.67],
 ['封面A-两季同框',26.58,hero,'title'],
 ['封面B-灯影',20.6,{eye:[-1.5,2.3,43],aim:[-6.1,7,-12]},'side'],
 ['封面C-银杏书签',28.4,{},'bookmark'],['封面D-德风园',43.79,{},'garden'],
 ['16-竖版校门',2,{...gate,d:.05,w:0},'portrait'],['17-竖版百号楼',20.6,vertical,'portrait'],['18-竖版德风园',53.53,{aim:[-2,4.13,-16],fov:58},'portrait'],
 ['封面E-竖版校门',2,{...gate,d:.05,w:0},'gate'],
 ['封面F-竖版两季',26.58,vertical,'roman']
]
const paper='#fff4de',ink='#302825'
function letters(text,size,x,y,spacing,face=font,color=paper){
 ctx.font='400 '+size+'px '+face
 ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
 const glyphs=Array.from(text),widths=glyphs.map(s=>ctx.measureText(s).width)
 let pen=x-(widths.reduce((a,b)=>a+b)+spacing*(glyphs.length-1))/2
 glyphs.forEach((s,i)=>{ctx.fillText(s,pen+widths[i]*.5,y);pen+=spacing+widths[i]})
}
window.paintStill=i=>{
 const [name,s,o={},type]=stills[i],portrait=type==='gate'||type==='portrait'||type==='roman'
 if(portrait&&output.width>output.height){
   
   window.portraitMode()
   output.width=base.width;output.height=base.height
 }
 exposeFrame(s,o);ctx.drawImage(base,0,0)
 const W=output.width/scale,H=output.height/scale
 if(['split','title','roman'].includes(type)){
  exposeFrame(s,{...o,w:1,d:.98})
  const layer=document.createElement('canvas')
  layer.width=base.width;layer.height=base.height
  const c=layer.getContext('2d')
  c.drawImage(base,0,0)
  c.globalCompositeOperation='destination-in'
  const g=c.createLinearGradient(layer.width*.385,layer.height*.47,layer.width*.615,layer.height*.53)
  g.addColorStop(0,'#0000');g.addColorStop(.5,'#0008');g.addColorStop(1,'#000')
  c.fillStyle=g;c.fillRect(0,0,layer.width,layer.height);ctx.drawImage(layer,0,0)
 }
 ctx.save();ctx.scale(scale,scale)
 if(type==='title'||type==='roman'){
  const pos=portrait?184:105
  const g=ctx.createLinearGradient(0,0,0,pos*2.5)
  g.addColorStop(0,'#fff3de99');g.addColorStop(1,'#fff3de00');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
  const y=pos
  ctx.shadowBlur=12*scale;ctx.shadowColor='#fff8e599'
  letters('南师随园',portrait?51:45,W/2,y,7,font,ink)
  ctx.shadowBlur=0
  letters('秋去雪来',portrait?22:19,W/2,y+47,6,font,'#58382d')
  ctx.fillStyle='#765749a0'
  for(const x of [-103,64])ctx.fillRect(W/2+x,y+46,39,.85)
 }else if(type==='gate'){
  letters('南师随园',58,360,186,9,font,ink)
  letters('秋去雪来',23,360,246,7,font,ink)
  ctx.fillStyle='#58382890';ctx.fillRect(340,297,40,1)
 }else if(type==='side'){
  const g=ctx.createLinearGradient(0,0,480,0)
  g.addColorStop(0,'#0d1629ad');g.addColorStop(1,'#0d162900');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
  letters('SUIYUAN',12,116,78,6,'Baskerville,Georgia,serif')
  letters('南师随园',44,169,126,7)
  ctx.fillStyle='#f7e8c3bb';ctx.fillRect(71,165,189,.9)
  letters('秋去雪来',18,125,195,8)
 }else if(type==='bookmark'){
  ctx.fillStyle='#fff9eaed';ctx.fillRect(1064,0,114,287)
  for(let j=0;j<4;j++){
   letters('南师随园'[j],34,1140,58+44*j,0,font,ink)
   letters('秋去雪来'[j],17,1096,126+24*j,0,font,ink)
  }
  ctx.fillStyle='#943e30';ctx.fillRect(1131,237,18,18)
 }else if(type==='garden'){
  const g=ctx.createLinearGradient(0,H-248,0,H)
  g.addColorStop(0,'#0d141400');g.addColorStop(1,'#0d1414c9')
  ctx.fillStyle=g;ctx.fillRect(0,H-248,W,248)
  letters('南师大随园校区',35,214,621,5)
  letters('秋去雪来',18,125,663,7)
  ctx.fillStyle='#eee4cdba';ctx.fillRect(195,664,153,.8)
 }
 ctx.restore()
 return {name,data:output.toDataURL('image/jpeg',.979).split(',')[1]}
}
