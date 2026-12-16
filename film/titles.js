// The first and last cues meet across the 95 s loop. Times are in screen seconds.
const itinerary=[
 [-11.7,'一号门','Gate 1'],
 [3.45,'梧桐大道','Plane Tree Avenue'],
 innerWidth<innerHeight ? [8.25,'校训石','Motto Stone'] : [8.25,'随园音乐厅 · 华夏图书馆','Suiyuan Music Hall  ·  Huaxia Library'],
 [11.15,'中央大草坪','Central Lawn'],
 [15,'校训石','Motto Stone'],
 [20,'100 号楼','Building 100'],
 [27.5,'中央大草坪','Central Lawn'],
 [30,'100 号楼','Building 100'],
 [38.85,'中央大草坪','Central Lawn'],
 [42.5,'德风园','Defeng Garden'],
 [47.5,'德风园 · 曲桥','Defeng Garden  ·  Zigzag Bridge'],
 [52.5,'100 号楼','Building 100'],
 [57.5,'200 号楼 · 300 号楼','Buildings 200 & 300'],
 [62,'随园中轴','Central Axis'],
 [65.1,'北大楼 · 南大楼','North & South Buildings'],
 [69.05,'体育馆 · 田径场','Gymnasium  ·  Athletics Track'],
 [71.9,'随园全景','Suiyuan Campus'],
 [78.4,'随园中轴','Central Axis'],
 [81.1,'8 号楼 · 9 号楼','Buildings 8 & 9'],
 [83.3,'一号门','Gate 1']
]
function locationTitle(t){
 const i=itinerary.findLastIndex(([start])=>start<=t)
 const [start,zh,en]=itinerary[i],end=itinerary[i+1]?.[0]??98.45
 const smooth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
 const appear=smooth((t-start)/.42),opacity=appear*smooth((end-t)/.32)
 const x=W*(tall?.062:.047),y=H*(tall?.765:.785),size=tall?43:36
 ctx.save()
 ctx.globalAlpha=opacity
 const shade=ctx.createRadialGradient(x,y+99,30,x,y+99,tall?555:515)
 shade.addColorStop(0,'#08111eb3');shade.addColorStop(.42,'#0b16225e');shade.addColorStop(1,'#10172300')
 ctx.fillStyle=shade;ctx.fillRect(0,0,W,H)
 ctx.translate(x,y+7*(1-appear))
 ctx.shadowColor='#0a0e18a6';ctx.shadowBlur=4*scale
 ctx.fillStyle='#f2b657';ctx.fillRect(0,0,8,4)
 ctx.fillStyle='#feefd5';ctx.fillRect(12,1.5,42,1)
 ctx.textAlign='left';ctx.textBaseline='alphabetic'
 ctx.letterSpacing='2px';ctx.font='500 '+size+'px "Songti SC",STSong,serif'
 ctx.fillStyle='#fffdf6';ctx.fillText(zh,0,tall?68:56)
 ctx.font=(tall?'17':'13.5')+'px "Helvetica Neue",Arial,sans-serif'
 ctx.letterSpacing=tall?'2.25px':'1.8px'
 ctx.fillStyle='#fff2d9';ctx.fillText(en.toUpperCase(),1,tall?104:86)
 ctx.restore()
}
