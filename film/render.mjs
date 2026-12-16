import {chromium} from 'playwright'
import {build} from 'esbuild'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const [task='proof',scale='1',...args]=process.argv.slice(2)
const tall=process.env.PORTRAIT==='1'
const read=file=>fs.readFileSync(file,'utf8'),dir='film/work/',file=dir+(tall?'vertical':'screen')+'.html'
fs.mkdirSync(dir,{recursive:true})
const main=read('src/main.js').split('function frame(t)')[0]
 .replace(/renderer.setPixelRatio\(.*?;renderer.setSize/,'renderer.setPixelRatio(devicePixelRatio);renderer.setSize')
 .replace('3072,3072','4096,4096')
const result=await build({plugins:[{name:"birds",setup(b){b.onLoad({filter:/birds\.js$/},({path})=>({contents:read(path).replace("height*(14+i*.91)","height*(12+i*.83)").replace(")*18,.22",")*11,.22").replace("o.scale.setScalar(Math.min(1,", "o.scale.setScalar(1.24*Math.min(1,")}))}}],stdin:{contents:main+read('film/shot.js'),resolveDir:process.cwd()+'/src'},bundle:true,write:false,define:Object.fromEntries(['gate','motto'].map(n=>[n.toUpperCase()+'_SOURCE',JSON.stringify('data:image/png;base64,'+fs.readFileSync('assets/'+n+'.png').toString('base64'))]))})
const html=read('src/template.html')
fs.writeFileSync(file,html.replace('/*bundle*/',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script')))
const browser=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await browser.newPage({viewport:tall?{width:720,height:1280}:{width:1280,height:720},deviceScaleFactor:+scale})
 p.on('pageerror',e=>console.log('ERROR',e.message))
 p.on('console',m=>console.log(m.text().slice(0,300)))
 await p.goto(pathToFileURL(process.cwd()+'/'+file).href)
 await p.waitForFunction(()=>window.exposeFrame!==undefined)
 await p.addStyleTag({content:'html,body{background:transparent}canvas{visibility:hidden}*{transition:none!important;animation:none!important}nav{visibility:hidden!important} nav>button,.round,#season{background:#201f1984}'})
 await p.evaluate(()=>document.fonts.ready)
 if(tall)await p.addStyleTag({content:'footer{display:flex;gap:12px}#tour,#walk,#grow,#reset{width:44px}#signature{bottom:25px;font-size:11px}#current{max-width:8em}'})
 const hud=[]
 for(let k=0;k<4;k++){
  await p.evaluate(k=>{
   for(const [id,state] of Object.entries({music:true,fall:k%2===0,snow:k%2===1,sunset:k>=2}))document.getElementById(id).setAttribute('aria-pressed',!!state)
   document.getElementById('current').textContent=''
  },k)
  hud.push((await p.screenshot({omitBackground:true})).toString('base64'))
 }
 await p.addScriptTag({content:read('film/titles.js')})
 await p.addScriptTag({content:read('film/composite.js')})
 await p.evaluate(images=>setup(images),hud)
 if(task==='social'){
  const folder=scale==='3'?'南师随园·小红书封面/':dir+'sample/'
  fs.mkdirSync(folder,{recursive:true})
  for(const js of ['posters','social'])await p.addScriptTag({content:read('film/'+js+'.js')})
  for(const [format,width,height] of [['3x4',960,1280],['9x16',720,1280],['16x9',1280,720]]){
   for(let i=0;i<3;i++){
    const {name,data}=await p.evaluate(([i,w,h])=>social(i,w,h),[i,width,height])
    fs.writeFileSync(folder+format+'-'+name+'.jpg',Buffer.from(data,'base64'))
   }
  }
 }else if(task==='posters'){
  const location='南师随园·4K宣传图/'
  fs.mkdirSync(location,{recursive:true})
  await p.addScriptTag({content:read('film/posters.js')})
  const n=await p.evaluate(()=>stills.length)
  for(let i=0;i<n;i++){
   const {name,data}=await p.evaluate(i=>paintStill(i),i)
   const target=scale==='3'?location:dir
   fs.writeFileSync(target+name+'.jpg',Buffer.from(data,'base64'))
  }
 }else if(task==='proof'){
  for(const t of (args.length?args.map(Number):[0,4.8,9,10,14.9,15,18.8,20.3,22.5,24,27,30,32,34.93,35,38,40,41.85,43.3,44.75,46.8,48.4,50.5,52.5,56.5,59.967])){
   let data=await p.evaluate(t=>still(t),t)
   fs.writeFileSync(dir+(tall?'vert':'shot')+t+'.jpg',Buffer.from(data,'base64'))
  }
 }else{
  const name=dir+task+'.264'
  fs.writeFileSync(name,'')
  await p.exposeFunction('save',bytes=>fs.appendFileSync(name,Buffer.from(bytes,'base64')))
  await p.evaluate(options=>exportMovie(...options),args.map(Number))
 }
}finally{await browser.close()}
