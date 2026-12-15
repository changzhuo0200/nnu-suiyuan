export default async p=>{
 await p.setViewportSize({width:1080,height:690})
 for(let i of process.argv.slice(4)){
 await p.click('#view');await p.locator('#list button').nth(Number(i)).click()
 await p.waitForTimeout(3370)
 await p.screenshot({path:'test/v'+i+'.jpg',quality:89})
 }
}
