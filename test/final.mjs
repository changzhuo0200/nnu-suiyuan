import assert from 'node:assert/strict'
export default async p=>{
 const save=async(n,t=0)=>{await p.waitForTimeout(t);await p.screenshot({path:'test/v'+n+'.jpg',quality:91})}
 await p.screenshot({path:'preview.jpg',quality:94})
 const fps=await p.evaluate(async()=>{let t=performance.now();for(let i=0;i<45;i++)await new Promise(requestAnimationFrame);return 45000/(performance.now()-t)})
 console.log('fps',fps)
 await p.click('#music')
 await p.mouse.move(612,501);await p.mouse.down()
 for(let j=0;j<4;j++){
  await p.mouse.move(612+j*61,501+j*16,{steps:7})
  if(j>0)await save('rot'+j)
 }
 await p.mouse.up(); await p.mouse.wheel(0,-230);await save('zoom',500)
 await p.click('#reset');await p.waitForTimeout(2450);await p.mouse.click(630,563);await save('leaf',560)
 await p.click('#music')
 for(let i of [1,8,11,20,3,4,15]){
  await p.click('#view');await p.locator('#list button').nth(i).click();await save(i,3450)
  if(i===3){await p.click('#sunset');await save('eve',2150)}
  if(i===4){await p.mouse.click(611,585);await save("ring",420);await p.click('#sunset');await p.waitForTimeout(2210)}
 }
 await p.setViewportSize({width:393,height:852})
 await p.click('#reset');await p.waitForTimeout(3410);await p.click('#snow');await save('mobile',3900)
 await p.setViewportSize({width:1340,height:850});await p.goto(new URL('平面核对.html',p.url()).href);await save('plan',320)
 assert.equal(await p.locator('g').count(),115)
 await p.uncheck('#track')
 assert.equal(await p.locator('#overlay').isVisible(),false)
 await p.check('#track')
 assert.equal(await p.locator('#overlay polyline').isVisible(),true)
 await p.fill('input[type=search]','文学院')
 await p.locator('button:visible').first().click()
 await p.check('#shell');assert.match(await p.locator('a').getAttribute('href'),/buildings/);await p.uncheck('#shell');await p.locator('a').click();await save('linked',5400)
 assert.match(await p.innerText('#current'),/文学院/)
}
