import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage()
 await p.goto(pathToFileURL(process.cwd()+'/随园·循环播放.html').href)
 await p.waitForFunction(()=>document.querySelector('video').currentTime>.08)
 console.log(await p.evaluate(async()=>{
  const v=document.querySelector('video')
  const w=v.videoWidth,h=v.videoHeight
  v.currentTime=v.duration-.44
  await new Promise(r=>v.onseeked=r)
  await new Promise(r=>{v.ontimeupdate=()=>{if(v.currentTime>0&&v.currentTime<2)r()}})
  return {w,h,loop:v.loop,t:v.currentTime,duration:v.duration,playing:!v.paused}
 }))
}finally{await b.close()}
