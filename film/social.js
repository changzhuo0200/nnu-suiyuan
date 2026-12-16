// Each plate gets two exposures from the exact same camera and animation clock.
window.social=(i,width,height)=>{
 const portrait=height>width,narrow=width===720
 const [name,s,day,night,framing]=[
  ['01-银杏长椅',28.4,.02,.66,{fov:narrow?69:61,aim:[-6,7,-5]}],
  ['02-初雪迎面',11.73,.06,.09,{fov:narrow?62:54,aim:[-.31,narrow?3.7:5.95,30]}],
  ['03-校训石灯火',16.6,.69,.99,{eye:[-.28,2.07,72.45],aim:[0,10.3,-10],fov:narrow?54:52}]
 ][i]
 const camera=portrait?framing:{}
 frameSize(width,height)
 output.width=base.width;output.height=base.height
 exposeFrame(s,{...camera,w:0,d:day})
 ctx.drawImage(base,0,0)
 exposeFrame(s,{...camera,w:1,d:night})
 const layer=document.createElement('canvas')
 layer.width=base.width;layer.height=base.height
 const c=layer.getContext('2d')
 c.drawImage(base,0,0)
 c.globalCompositeOperation='destination-in'
 c.scale(scale,scale)
 const x=width*[.52,.44,.51][i],y=height/2
 const half=width*(portrait?.18:.135)
 const g=c.createLinearGradient(x-half,y-half*.21,x+half,y+half*.21)
 for(let k=0;k<=20;k++){
   let u=k/20
   g.addColorStop(u,'rgba(0,0,0,'+u*u*(3-2*u)+')')
 }
 c.fillStyle=g;c.fillRect(0,0,width,height)
 ctx.drawImage(layer,0,0)
 ctx.save();ctx.scale(scale,scale)
 typeset(i,width,height)
 ctx.restore()
 return {name,data:output.toDataURL('image/jpeg',.98).split(',')[1]}
}

function typeset(i,w,h){
 const vertical=h>w
 const s=vertical?w/960:1
 const song='"Songti SC",STSong,"Noto Serif CJK SC",serif'
 const bright='#fff8e9',dark='#1b2632'
 function shade(g,from,to){
  g.addColorStop(0,from);g.addColorStop(1,to)
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 }
 function title(text,size,x,y,gap,color){
  ctx.font='600 '+size+'px '+song
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  Array.from(text).forEach((c,j)=>ctx.fillText(c,x+(j-(text.length-1)/2)*(size+gap),y))
 }
 if(i===0){
  const x=w-(vertical?139*s:113),y=vertical?(w===720?h*.118:h*.093):92
  const a=vertical?102*s:64
  shade(ctx.createRadialGradient(x,y+a,0,x,y+a,5.1*a),'#101d31db','#0f152300')
  ctx.shadowColor='#0a1020bc';ctx.shadowBlur=9*scale
  for(let j=0;j<4;j++){
   title('南师随园'[j],a,x,y+j*1.13*a,0,bright)
   title('秋去雪来'[j],a*.5,x-a*.99,y+.14*a+j*.66*a,0,bright)
  }
  seal(x-.99*a,y+3.03*a,a*.96)
 }else{
  const upper=i===1
  const x=w/2,y=upper?(vertical?h*.115:0):h*(vertical?.805:.798)
  const color=upper?dark:bright
  const a=vertical?120*s:70
  if(upper&&!vertical){
   shade(ctx.createLinearGradient(0,h,0,h*.765),'#f5f2e7f9','#f5f2e700')
  }else if(upper){
   shade(ctx.createLinearGradient(0,0,0,h*.32),'#fffaecf2','#fff8eb00')
  }else{
   shade(ctx.createLinearGradient(0,h,0,h*.68),'#0a1931f4','#0a162800')
  }
  const cy=upper&&!vertical?h*.849:y
  ctx.shadowColor=upper?'#fff9ea9e':'#11192899';ctx.shadowBlur=7*scale
  title('南师随园',a,x-.13*a,cy,.115*a,color)
  seal(x+2.36*a,cy-.025*a,.83*a)
  const sy=cy+a*.978
  title('秋去雪来',a*.43,x,sy,a*.19,color)
  ctx.globalAlpha=.74
  for(const dx of [-2.02,1.36])ctx.fillRect(x+dx*a,sy-.025*a,.66*a,a*.014)
 }
}
