const hud=[],scale=devicePixelRatio,base=document.querySelector('canvas'),output=document.createElement('canvas')
const tall=innerHeight>innerWidth,W=innerWidth,H=innerHeight
output.width=W*scale;output.height=H*scale
const box=document.getElementById('current').getBoundingClientRect()
const ctx=output.getContext('2d',{alpha:false})
const font='"Kaiti SC",STKaiti,KaiTi,"FangSong",serif'
window.setup=async images=>{
 for(const data of images){
  let img=new Image();img.src='data:image/png;base64,'+data;await img.decode();hud.push(img)
 }
 console.log('source',base.width,base.height,'target',output.width,output.height)
}
function compose(t){
 const {tag,w,d,high,name}=exposeFrame(t)
 ctx.drawImage(base,0,0)
 ctx.drawImage(hud[Number(w>.45)+2*Number(d>.55)],0,0)
 ctx.save();ctx.scale(scale,scale)
 ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.font='15px '+font;ctx.fillStyle='#f5f1e9';ctx.fillText(name,box.x+box.width/2,box.y+box.height/2,box.width)
 if(high){
  ctx.shadowColor='#15171b';ctx.shadowBlur=2*scale
  ctx.font='10px Georgia,serif'
  ctx.fillText('© OpenStreetMap contributors · AWS Terrain Tiles',W/2,H-12)
 }
 for(const {strength,label,x,y,offset,dy} of tag){
  const a=x+offset,b=y+dy,dir=Math.sign(dy)
  ctx.save()
  ctx.globalAlpha=strength*Math.max(0,Math.min(1,(b-32)/45,(H-108-b)/30,(a-66)/42,(W-66-a)/42))
  ctx.font='16px '+font;ctx.letterSpacing='1px'
  const len=ctx.measureText(label).width+26
  if(a-len/2<308||a+len/2>W-305)ctx.globalAlpha*=Math.max(0,Math.min(1,(b-105)/22))
  ctx.lineWidth=1;ctx.shadowBlur=3*scale;ctx.shadowColor='#2219088c'
  ctx.strokeStyle='#fff9e7';ctx.fillStyle='#fff9e7'
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b-dir*13);ctx.stroke()
  ctx.beginPath();ctx.arc(x,y,2.8,0,2*Math.PI);ctx.fill()
  ctx.beginPath();ctx.roundRect(a-len/2,b-14,len,28,14)
  ctx.fillStyle='rgba(35,34,29,.78)';ctx.fill();ctx.shadowBlur=0
  ctx.strokeStyle='#fcf0ca91';ctx.lineWidth=.78;ctx.stroke()
  ctx.fillStyle='#fff9ed';ctx.fillText(label,a,b+.75)
  ctx.restore()
 }
 ctx.restore()
}
window.still=t=>{compose(t);return output.toDataURL('image/jpeg',.95).split(',')[1]}
window.exportMovie=async(start=0,end=2850)=>{
 const config={codec:'avc1.640033',width:output.width,height:output.height,bitrate:scale===3?67000000:36500000,framerate:30,latencyMode:'realtime',avc:{format:'annexb'}}
 if(!(await VideoEncoder.isConfigSupported(config)).supported)throw Error('unsupported encoder')
 const t0=performance.now()
 let count=0,write=Promise.resolve(),failure
 const encoder=new VideoEncoder({output:chunk=>{
  const data=new Uint8Array(chunk.byteLength)
  chunk.copyTo(data)
  if(chunk.timestamp!==Math.round(count*1e6/30))failure='timestamp mismatch '+count
  count++
  write=write.then(async()=>{
    const text=await new Promise(done=>{const r=new FileReader();r.onload=()=>done(r.result);r.readAsDataURL(new Blob([data]))})
    await save(text.split(',')[1])
  })
 },error:e=>failure=e.message})
 encoder.configure(config)
 for(let i=start;i<end;i++){
  if(failure)throw Error(failure)
  compose(i/30)
  const frame=new VideoFrame(output,{timestamp:Math.round((i-start)*1e6/30),duration:33333})
  encoder.encode(frame,{keyFrame:i%60===0||[450,600,825,900,1275,1425,1575,1725].includes(i)})
  frame.close()
  while(encoder.encodeQueueSize>2&&!failure)await new Promise(r=>setTimeout(r,3))
  if((i-start)%90===89){
   await write
   console.log(i+1,count,Math.round(performance.now()-t0)/1000+'s')
  }
 }
 await encoder.flush();await write;encoder.close()
 if(count!==end-start||failure)throw Error(failure||'frame count '+count)
 console.log('encoded',count,(performance.now()-t0)/1000)
}
