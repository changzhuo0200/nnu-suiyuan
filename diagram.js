import {roads} from './src/roads.js'
import {outline} from './src/perimeter.js'
import {toPlan,bridge,pondEdge} from './src/land.js'
const pts=rows=>rows.map(row=>row.join(',')).join(' ')
const plot=(points,fill)=>'<polygon fill="'+fill+'" points="'+pts(points)+'"/>'
const line=(points,width,stroke)=>'<polyline stroke="'+stroke+'" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+width+'" points="'+pts(points)+'"/>'
export function diagram(){
 return [
  '<rect width="1585" height="963" fill="#f2efe7"/>',
  plot(outline,'#dfe8d9'),
  ...roads.map(([w,...p])=>line(p,w*1.73,w>8?'#c5c7c0':'#fffdf9')),
  plot([[1106,399],[1183,388],[1201,500],[1124,509]],'#aec899'),
  plot(pondEdge.map(toPlan),'#82b3bf'),line(bridge.map(toPlan),4,'white'),
  '<rect x="638" y="614" width="132" height="234" rx="66" stroke="#cb8a70" fill="#b3caa1" stroke-width="13"/>',
  '<path fill="#40544f" d="M110 250l12 -37 12 37 -12 -9z"/><text x="122" y="205" text-anchor="middle" font-size="21">N</text>',
  ...[[700,744,'田径场'],[1150,458,'大草坪'],[1007,491,'德风园'],[1000,263,'汉口西路'],[1445,555,'宁海路'],[472,743,'体育馆'],[625,538,'图书馆'],[745,321,'2号门'],[1424,365,'1号门'],[430,247,'4号门']].map(([x,y,n])=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="16" fill="#445b52">'+n+'</text>')
 ].join('')
}
