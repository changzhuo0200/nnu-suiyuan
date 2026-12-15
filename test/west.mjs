import assert from 'node:assert/strict'
export default async p=>{
 await p.setViewportSize({width:1000,height:725})
 const save=async n=>p.screenshot({path:'test/v'+n+'.jpg',quality:92})
 for(const i of [33,35,34,8,23,32,19,21]){
  await p.click('#view');await p.locator('#list button').nth(i).click();await p.waitForTimeout(3950)
  await save(i)
  if(i===35){await p.click('#snow');await p.waitForTimeout(3550);await save('westsnow');await p.click('#fall')}
  if(i===21){assert.match(await p.innerText('#nearby'),/外国语学院/);assert(await p.locator('#nearby.on').count())}
 }
}
