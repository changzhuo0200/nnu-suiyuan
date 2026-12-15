import assert from 'node:assert/strict'
export default async p=>{
 await p.goto(new URL('index.html?verify',p.url()).href)
 await p.waitForTimeout(4200)
 await p.setViewportSize({width:960,height:640})
 const save=n=>p.screenshot({path:'test/v'+n+'.jpg',quality:91})
 const view=async i=>{
  await p.click('#view');await p.locator('#list button').nth(i).click()
  await p.waitForTimeout(3470)
 }
 await view(3)
 await p.mouse.move(493,350)
 for(let i=0;i<6;i++){await p.mouse.wheel(0,-640);await p.waitForTimeout(430)}
 await save('walls')
 await p.mouse.down()
 for(const [x,y] of [[30,654],[375,431],[900,20],[572,540],[289,106]])await p.mouse.move(x,y,{steps:8})
 await p.mouse.up()
 await p.click('#walk');await p.keyboard.down('w');await p.waitForTimeout(1140);await p.keyboard.up('w')
 await p.keyboard.press('Escape')
 for(let i of [41,11,8,1,39,5,16,35]){
  await view(i);await save('near'+i)
  if(i===8){
   await p.click('#walk');await p.keyboard.down('w');await p.waitForTimeout(4500);await p.keyboard.up('w')
   const pose=await p.locator('canvas').getAttribute('data-pose')
   console.log('Tian steps',pose);assert(+pose.split(',')[1]>6)
   await save('tianWalk')
   await p.keyboard.press('Escape')
  }
 }
 console.log('Camera sweep and approach OK')
}
