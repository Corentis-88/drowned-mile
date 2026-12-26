import {prompts} from "./route.mjs";
import {dist,bearing,wrap,clamp} from "./world.mjs";
import {rng,TAU} from "./mesh.mjs";
export const $=id=>document.getElementById(id);
export function icon(id,s){let u=$(id).querySelector("use");if(u.getAttribute("href")!=="#"+s)u.setAttribute("href","#"+s)}
function wordmark(){
 const c=$("word").getContext("2d"),rand=rng(57);
 const paths={
  T:"M0 0H56V18H37V100H18V18H0Z",
  H:"M0 0H18V39H38V0H56V100H38V57H18V100H0Z",
  D:"M0 0H33Q56 0 56 23V76Q56 100 33 100H0ZM18 17V83H29Q38 83 38 74V26Q38 17 29 17Z",
  R:"M0 0H34Q56 0 56 22V41Q56 54 45 58L57 100H38L27 62H18V100H0ZM18 17V46H29Q38 46 38 38V25Q38 17 29 17Z",
  O:"M0 21Q0 -1 27 -1Q56 -1 56 21V79Q56 101 28 101Q0 101 0 79ZM18 25V75Q18 84 28 84Q38 84 38 75V25Q38 16 28 16Q18 16 18 25Z",
  W:"M0 0H17L21 68L30 0H44L53 67L57 0H74L64 100H45L37 43L29 100H10Z",
  N:"M0 100V0H17L40 58V0H56V100H39L16 43V100Z",
  E:"M0 0H50V17H18V40H45V57H18V83H50V100H0Z",
  M:"M0 100V0H22L35 56L48 0H70V100H53V38L42 80H28L17 38V100Z",
  I:"M0 0H19V100H0Z",L:"M0 0H18V83H49V100H0Z"
 };
 function row(text,x,y,sx,sy,gap){
  c.save();c.translate(x,y);c.scale(sx,sy);
  for(let ch of text){
   c.fill(new Path2D(paths[ch]),"evenodd");c.translate((({W:74,M:70,I:19,L:49,E:50})[ch]||56)+gap,0)
  }c.restore();
 }
 c.fillStyle="#f4efdd";row("THE",5,2,1.09,.78,11);row("DROWNED",3,104,2.403,2.17,6);row("MILE",3,344,2.403,2.21,6);
 c.fillStyle="#cda661";c.fillRect(238,44,836,4);c.fillRect(550,473,525,4);
 c.fillStyle="#f3e9d3";c.beginPath();c.moveTo(763,459);c.lineTo(834,459);c.lineTo(823,472);c.lineTo(771,472);c.fill();
 c.fillRect(785,444,23,15);c.fillRect(796,419,3,28);c.fillRect(777,453,46,2);
 c.globalCompositeOperation="destination-out";
 for(let i=0;i<24000;i++){
  c.fillStyle="rgba(0,0,0,"+rand(.68)+")";c.fillRect(rand(1080),rand(570),.5+rand(2.3),rand(3.6))
 }
 for(let i=0;i<275;i++){
  let x=rand(1080),y=rand(570);c.fillStyle="rgba(0,0,0,"+rand(.95)+")";
  for(let j=0;j<20;j++)c.fillRect(x+rand(11),y+rand(8),rand(3),rand(4))
 }
 c.globalCompositeOperation="source-over";
 const n=document.createElement("canvas");n.width=n.height=160;const t=n.getContext("2d");
 for(let i=0;i<25600;i++){let b=Math.floor(rand(255));t.fillStyle="rgb("+b+","+b+","+b+")";t.fillRect(i%160,Math.floor(i/160),1,1)}
 $("grain").style.backgroundImage="url("+n.toDataURL()+")"
}
export class Hud{
 constructor(){
  wordmark();this.c=$("fx").getContext("2d");this.size();this.msgTime=0;this.aim=0;this.cue=0;this.hit=0;
  this.rain=[];const r=rng(64);
  for(let i=0;i<186;i++)this.rain.push([r(),r(),.3+r(.78)])
 }
 size(){
  let ratio=Math.min(devicePixelRatio||1,1.65,1660/innerWidth);
  $("fx").width=innerWidth*ratio;$("fx").height=innerHeight*ratio;
  this.c.setTransform(ratio,0,0,ratio,0,0)
 }
 message(msg,time=2){this.msgTime=time;$("toast").textContent=msg}
 line(data){
  $("sub").hidden=!data;
  if(data){
   $("sub").firstElementChild.textContent=data.id.startsWith("l")?"LIV":"MARA";
   $("sub").lastElementChild.textContent=data.text
  }
 }
 ambient(now,reduced,light=false){
  const c=this.c,W=innerWidth,H=innerHeight;
  c.clearRect(0,0,W,H);
  if(reduced)return;
  c.beginPath();
  for(let [a,b,v] of this.rain){
   let x=(a-now*.073*v%1+1)%1*W,y=(b+now*.67*v)%1*H;
   c.moveTo(x,y);c.lineTo(x+v*2,y-12*v)
  }
  c.strokeStyle=light?"#d8eeeb14":"#d8eeeb33";c.lineWidth=.84;c.stroke()
 }
 play(w,v,dt,reduced,keyboard){
  const c=this.c,W=innerWidth,H=innerHeight,p=w.p,t=w.now,S=clamp(H/425,.84,1.85);
  c.clearRect(0,0,W,H);
  if([0,1,9].includes(w.level)&&!reduced)this.ambient(t,false,true);
  this.msgTime-=dt;this.hit-=dt;this.cue-=dt;
  if(this.msgTime<=0)$("toast").textContent="";
  $("task").firstElementChild.textContent=w.label;
  $("health").firstElementChild.style.width=p.hp+"%";$("health").firstElementChild.style.background=p.hp<36?"#fe7657":"";
  $("damage").style.opacity=clamp(p.hurt*1.55+(p.hp<32?.28+.09*Math.sin(t*5):0),0,1);
  $("low").classList.toggle("pressed",p.low);
  $("ear").lastElementChild.textContent=w.threat>.2?"Hunted":p.low?"Quiet":p.speed>1?"Moving":"Still";
  const ear=$("ear");
  for(let i=0;i<7;i++){let m=ear.children[i];m.style.height=(.22+.73*w.noise*Math.abs(Math.sin(i*.84+t*9)))*S*13+"px";m.style.background=w.danger>.16?"#ff9364":(w.noise*7>=i?"white":"#ffffff87")}
  $("ammo").querySelector("b").textContent=p.rounds;
  $("ammo").querySelector("span").textContent=p.reload?"···":"/ "+String(p.reserve).padStart(2,"0");
  $("heal").lastElementChild.textContent=p.meds;
  $("throw").lastElementChild.textContent=p.glass;
  const aim=w.target(),melee=aim&&dist(p,aim)<2.05;
  icon("attack",melee?"knife":"aim");
  $("attack").style.borderColor=aim?"#ffbb78":"";
  $("scope").hidden=p.equipped!==2;
  $("scope").classList.toggle("pressed",!!p.scoped);
  $("swap").hidden=w.rack.length<2;
  $("swap").textContent=w.gun.short+" ⇄";
  $("weapon").hidden=!!p.equipped;
  const walk=reduced?0:Math.min(1,p.speed*.26);
  const up=p.reload?Math.sin(p.reload/w.gun.reload*Math.PI):0;
  const x=Math.sin(p.walk)*walk*H*.017,y=H*(.012*Math.sin(t*2)+walk*Math.cos(p.walk*2)*.013+up*.34+(p.low?.041:0)+Math.max(0,this.cue)*.88);
  $("weapon").style.transform="translate("+x+"px,"+(y-v.kick*H*.092)+"px) rotate("+(-v.kick*11+up*19)+"deg)";
  $("weapon").style.filter=[2,4,8,9].includes(w.level)?"brightness(.57) saturate(.69)":"brightness(.86)";
  c.save();c.translate(W/2,H/2);c.scale(S,S);
  if(p.scoped){
   const R=H*.444/S;
   const a=c.createRadialGradient(0,0,R*.69,0,0,R*1.01);
   a.addColorStop(0,"#20352b04");a.addColorStop(.93,"#06141373");a.addColorStop(1,"#010805ea");
   c.fillStyle=a;c.fillRect(-W,-H,W*2,H*2);c.strokeStyle="#160e0bf0";c.lineWidth=3;
   c.beginPath();c.arc(0,0,R,0,TAU);c.stroke();
   c.fillStyle="#120f0ceb";
   for(let i=0;i<4;i++){
    c.rotate(Math.PI/2);c.fillRect(6,-.72,R-7,1.44);c.fillRect(R*.54,-2,R*.46,4);
    for(let j=1;j<6;j++)c.fillRect(j*R/11,-(j%2?3:5),1.32,j%2?6:10)
   }
  }
  c.shadowColor="#071615";c.shadowBlur=3;c.lineWidth=1.3;
  c.strokeStyle=aim?"#ffd07c":"#fffcefdf";
  for(let i=0;i<4;i++){
   c.rotate(Math.PI/2);
   let n=p.equipped===1?16:aim?5:8;c.beginPath();c.moveTo(n,0);c.lineTo(n+5+p.flash*60,0);c.stroke();
  }
  c.fillStyle=aim?"#ffd07c":"#fff";c.fillRect(-1,-1,2,2);
  if(this.hit>0){c.rotate(Math.PI/4);for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.fillStyle="#f49068";c.fillRect(8,0,7,2)}}
  if(p.reload>0){c.strokeStyle="#eadabe";c.beginPath();c.arc(0,0,19,-1.57,-1.57+TAU*(1-p.reload/w.gun.reload));c.stroke()}
  c.restore();
  if(p.flash>0){
   let X=W*.5+H*[.146,.034,.03,.05,.167][p.equipped]+x,Y=H*[.61,.543,.537,.575,.613][p.equipped]+(p.equipped?0:y)-v.kick*H*.083;
   if(p.scoped){X=W*.5;Y=H*.5}
   let g=c.createRadialGradient(X,Y,0,X,Y,H*.21);g.addColorStop(0,"#fffce7");g.addColorStop(.11,"#ffb252");g.addColorStop(1,"#ff832000");
   c.globalAlpha=p.flash*8;c.fillStyle=g;c.fillRect(0,0,W,H);c.globalAlpha=1
  }
  c.save();c.shadowColor="#08130c";c.shadowBlur=5;
  for(let o of v.markers){
   let item=o.item;if(item.taken||item.label||dist(p,item)>9.5||!w.clear(p,item))continue;
   let a=v.project(item.x,o.up+.26,item.z);if(!a.front)continue;
   c.fillStyle="#fff8dd";c.textAlign="center";c.font="bold "+(10*S)+"px sans-serif";
   c.fillText(({note:"LETTER",ammo:"ROUNDS",health:"DRESSING",bottle:"BOTTLES"})[item.type],a.x,a.y)
  }
  if(w.task&&!w.siege){
   let a=v.project(w.task.x,1.92,w.task.z),d=dist(p,w.task),delta=wrap(bearing(p,w.task)-p.yaw);
   let side=!a.front||a.x<.09*W||a.x>.91*W;
   $("goal").textContent=(side&&delta<0?"◀  ":"")+Math.ceil(d)+" M"+(side&&delta>0?"  ▶":"");
   if(!w.near){
    c.translate(side?(delta<0?32*S:W-32*S):a.x,side?H*.43:clamp(a.y-18*S,H*.22,H*.72));
    c.scale(S,S);c.strokeStyle="#ffcf7d";c.lineWidth=2;c.fillStyle="#0008";
    if(side){
     c.scale(Math.sign(delta),1);c.beginPath();c.moveTo(-5,-9);c.lineTo(5,0);c.lineTo(-5,9);c.stroke()
    }else{
     c.rotate(Math.PI/4);c.fillRect(-7,-7,14,14);c.strokeRect(-7,-7,14,14);c.fillStyle="#ffcf7d";c.fillRect(-2,-2,4,4)
    }
   }
  }else if(w.siege)$("goal").textContent=Math.ceil(w.siege)+" S";
  c.restore();
  for(let e of w.foes){
   if(e.hp<=0)continue;
   if(e.cast>0||e.charge>0||e.recover>0){
    let a=v.project(e.x,e.heavy?2.3:2.1,e.z);
    if(a.front&&w.clear(p,e,0,1)){
     c.save();c.textAlign="center";c.font="bold "+(12*S)+"px sans-serif";c.shadowColor="black";c.shadowBlur=4;
     c.fillStyle=e.recover?"#a9ffed":e.kind==="brine"?"#b4fa5c":"#ff9e63";
     c.fillText(e.recover?"STUNNED":e.heavy?"DODGE":e.kind==="brine"?"SPIT":"CALLING",a.x,clamp(a.y-4*S,H*.22,H*.65));c.restore()
    }
   }
   if(!e.anger||dist(e,p)>15)continue;
   const delta=wrap(bearing(p,e)-p.yaw);
   if(Math.abs(delta)<.75&&w.clear(p,e))continue;
   c.save();c.translate(W*.5,H*.5);c.rotate(delta);c.beginPath();
   c.arc(0,0,H*.24,-1.71,-1.43);c.lineWidth=3*S;c.strokeStyle="#ff8558c4";c.stroke();c.restore()
  }
  $("interact").hidden=!w.near;
  if(w.near)$("interact").textContent=(keyboard?"[E]  ":"")+(w.level===0&&w.task.type==='switch'?"Release lock":prompts[w.task.type]);
  let hint="";
  if(w.level===0&&!w.index){
   if(p.z<6)hint=keyboard?"WASD to move  ·  Drag to look":"Left thumb to move  ·  Right thumb to look";
   else if(p.z<12)hint=keyboard?"C to sneak  ·  B to throw a bottle":"Tap crouch to quiet your steps";
   else if(!w.stats.shots&&p.z<20)hint=keyboard?"Space to fire  ·  R to reload":"Aim at a threat and tap the crosshair";
  }
  if(w.near||!$("sub").hidden)hint="";
  $("tip").textContent=hint
 }
}