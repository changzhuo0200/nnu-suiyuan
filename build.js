import {surveyRow,toPlan,surveyFlights as flights} from './src/land.js'
import {route} from './src/route.js'
import {build} from 'esbuild'
import fs from 'node:fs'
const result=await build({entryPoints:['src/main.js'],define:{MOTTO_SOURCE:JSON.stringify('data:image/png;base64,'+fs.readFileSync('assets/motto.png').toString('base64')),GATE_SOURCE:JSON.stringify('data:image/png;base64,'+fs.readFileSync('assets/gate.png').toString('base64'))},bundle:true,minify:true,write:false,legalComments:'inline',target:'es2020'})
const license=fs.readFileSync('LICENSE','utf8')+'\nOriginal scene artwork and soundtrack © 2026 changzhuo0200 · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · See README for exceptions.\n'+fs.readFileSync('node_modules/three/LICENSE','utf8')
const html=fs.readFileSync('src/template.html','utf8').replace('/*bundle*/',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script'))
fs.writeFileSync('index.html',html.replace('<head>',()=>'<head>\n<!--'+license+'-->'))
import {studio,places,blocks,heritageSites,along} from './src/catalog.js'
import {diagram} from './diagram.js'
const plan=diagram()
const data=places.map(([n,u,v,w,r,desc])=>{
 const b=[...blocks,...heritageSites,studio].find(([x,y])=>u===x&&v===y)
 return [n,u,v,w,r,desc,b?.[3]||(u===783?16:0),(along-r)*180/Math.PI,...surveyRow([n,u,v,w,r,desc])]
})
fs.writeFileSync('平面核对.html',fs.readFileSync('src/compare.html','utf8').replace('PLAN_IMAGE',()=>plan).replace('LIST_DATA',()=>JSON.stringify(data))
 .replace('TRACK_DATA',route.map(p=>toPlan(p).join(',')).join(' '))
 .replace('STEP_DATA',flights.map(([x,z,w,n,d,,,swap])=>'M'+toPlan(swap?[z,x]:[x,z])+'L'+toPlan(swap?[z-n*d,x]:[x,z-n*d])).join(' ')))
