import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1360,height:840}})
p.on('console',m=>console.log(m.text().slice(0,1500)))
p.on('pageerror',e=>{console.error(e);process.exitCode=1})
p.on('console',m=>{if(m.type()==='error')process.exitCode=1})
const pageURL=pathToFileURL(process.cwd()+'/index.html')
if(process.argv[3]==='shells')pageURL.search='?buildings'
await p.goto(pageURL.href)
await p.waitForTimeout(+process.argv[2]||1150)
if(process.exitCode)throw Error('页面初始化失败')
await p.screenshot({path:'test/a.png'})
if(process.argv[3])await (await import('./'+process.argv[3]+'.mjs')).default(p)
}finally{await b.close()}
