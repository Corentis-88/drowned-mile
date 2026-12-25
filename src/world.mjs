// All distances are metres. North is positive Z in the simulation.
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export const bearing=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const chapters=[
 {name:"The High Street",place:"St. Oran  /  Old town",time:"16.08",width:12,length:86,photo:"mara",
  items:[[-7,26,"keys","Find the station key"],[3,60,"switch","Release the flood lock"],[0,84,"end","Enter the station"]],
  supplies:[[2,9,"ammo"],[-9,17,"bottle"],[5,32,"health"],[-6,47,"ammo"],[8,65,"bottle"],[-6,74,"health"]],
  letter:[8,20,"The coat check","We pinned the children's names inside their coats before the boats came. Twenty-six coats went out that night. Today the skipper brought twenty-six safety pins back."],
  enemies:[[2,21,-1,27],[-5,42,3,35],[4,48,5,60],[-5,66,2,73],[7,79,0,77]],
  blocks:[
   ["car",-4,10,2.1,4.8],["bar",5,15,6,1],["car",-2,20,4.6,2.1],["crate",-9,23,2,2],
   ["car",8,26,2.1,5],["car",-5,31,4.7,2.1],["booth",.7,31,3,4],["bar",8,38,6,1],
   ["truck",-8,40,2.6,6],["car",.5,45,4.7,2.1],["bar",-6,52,7,1],["car",6,54,2.1,4.8],
   ["booth",0,58,3,4],["car",8,62,2.1,5],["car",-6,63,4.7,2.1],["crate",2,68,2,2],
   ["truck",-3,72,2.6,6],["bar",6,74,5,1],["bar",-7,79,6,1]]},
 {name:"The Glasshouse",place:"Oran Central  /  Platform four",time:"16.42",width:14,length:94,photo:"rail",
  items:[[10,28,"switch","Start the east generator"],[-11,63,"switch","Start the west generator"],[0,92,"end","Open the service gate"]],
  supplies:[[-4,9,"ammo"],[12,17,"bottle"],[-10,28,"health"],[1,41,"ammo"],[10,59,"bottle"],[-1,69,"health"],[10,78,"ammo"],[-10,83,"bottle"]],
  letter:[-11,44,"Final departure","Keep the engine warm until the second bell. My wife is walking in from the pier. She'll have a red umbrella. Please. She always runs late."],
  enemies:[[-5,15,3,15],[9,34,11,25],[0,38,-4,42],[-9,58,-10,51],[9,52,2,63],[-6,71,4,71],[10,84,0,82],[-8,88,-2,84]],
  blocks:[
   ["train",-7,16,3.2,17],["bench",5,11,4,.95],["train",6,24,3.2,17],["crate",1,22,2,2],
   ["bench",-4,30,4,1],["crate",10,31,2,2],["bar",0,35,5,1],["booth",-7,40,4,5],
   ["train",6,48,3.2,18],["crate",11,46,2,2],["bench",-1,48,4,1],["train",-6,58,3.2,16],
   ["crate",-1,57,2,2],["bench",5,64,5,1],["crate",-11,66,2,2],["booth",1,74,4,5],
   ["bench",-8,76,5,1],["train",7,81,3.2,15],["crate",-4,87,2,2]]},
 {name:"The Breakwater",place:"Lantern Point  /  North pier",time:"17.11",width:10,length:100,photo:"coast",
  items:[[6,33,"fuel","Collect the fuel can"],[-5,64,"pump","Prime the lighthouse pump"],[0,90,"beacon","Ignite the beacon"],[0,98,"end","Reach Liv"]],
  supplies:[[4,8,"health"],[-3,14,"ammo"],[8,23,"bottle"],[-5,35,"health"],[3,46,"ammo"],[-7,53,"bottle"],[6,66,"ammo"],[-6,75,"health"],[7,82,"ammo"],[-7,90,"ammo"]],
  letter:[-7,25,"Keep watch","If you see a light sweeping the water, light yours too. We've painted the name of every street on the hull. People stop being afraid when they see their address."],
  enemies:[[-1,21,5,24],[-7,32,-4,38],[6,39,-1,43],[3,57,8,66],[-7,59,-2,53],[1,71,-5,72],[4,84,-3,84]],
  blocks:[
   ["box",-5,9,2.6,6],["crate",5,14,2,2],["box",3,19,6,2.6],["bar",-6,20,5,1],
   ["box",-2,29,2.6,7],["crate",6,30,2,2],["box",2,38,2.6,7],["crate",-7,41,2,2],
   ["bar",-3,47,7,1],["box",6,49,2.6,7],["box",-3,59,2.6,6],["crate",2,63,2,2],
   ["box",6,70,5.5,2.6],["crate",-5,70,2,2],["box",-1,78,2.6,6],["bar",6,78,4,1],
   ["crate",5,88,2,2],["crate",-5,87,2,2],["bar",-8,96,3,1],["bar",8,96,3,1]]}
];
const heights={car:1.36,truck:2.7,bar:1.1,booth:3.3,crate:1.5,train:3.85,bench:1,box:2.7};
function nodes(c){
 return c.blocks.map(([type,x,z,w,d])=>({type,x,z,w,d,h:heights[type],l:x-w/2,r:x+w/2,b:z-d/2,t:z+d/2}));
}
function inside(x,z,q,r){return x>q.l-r&&x<q.r+r&&z>q.b-r&&z<q.t+r}
function intersects(a,b,q,r){
 let x=b.x-a.x||.0000001,z=b.z-a.z||.0000001;
 let x1=(q.l-r-a.x)/x,x2=(q.r+r-a.x)/x,z1=(q.b-r-a.z)/z,z2=(q.t+r-a.z)/z;
 return Math.max(0,Math.min(x1,x2),Math.min(z1,z2))<=Math.min(1,Math.max(x1,x2),Math.max(z1,z2));
}
export function newStory(){return {stage:0,index:0,bag:{rounds:6,reserve:8,meds:1,glass:3,hp:100},notes:[],kills:0,shots:0,falls:0,time:0}}
export class World{
 constructor(save,assist=false,emit=()=>{}){
  const {stage,index,bag}=structuredClone(save);
  this.c=chapters[stage];this.level=stage;this.blocks=nodes(this.c);
  this.emit=emit;this.assist=assist;this.stats=structuredClone(save);this.index=index;
  this.items=this.c.items.map(([x,z,type,label])=>({x,z,type,label}));
  const start=index?this.items[index-1]:{x:0,z:2};
  this.p={x:start.x,z:start.z,yaw:0,pitch:-.022,height:1.58,low:false,walk:0,speed:0,hurt:0,flash:0,stun:0,cool:0,reload:0,guard:2,sway:0,...bag};
  this.supplies=this.c.supplies.map(([x,z,type],i)=>({x,z,type,id:i,taken:!!save.taken?.includes(i)}));
  let [x,z,title,body]=this.c.letter;
  this.supplies.push({x,z,type:"note",title,body,id:99,taken:save.notes.includes(stage)});
  this.now=0;this.threat=0;this.siege=0;this.danger=0;this.nextStep=0;this.bottle=null;this.noise=0;this.nextCall=0;
  this.foes=[];this.ended=false;this.tips=new Set();
  this.graph=[];
  for(const q of this.blocks)for(const a of [q.l-.53,q.r+.53])for(const b of [q.b-.53,q.t+.53])if(this.free(a,b,.39))this.graph.push({x:a,z:b,links:[]});
  for(const a of this.graph)for(const b of this.graph)if(a!==b&&this.clear(a,b,.39))a.links.push([b,dist(a,b)]);
  this.c.enemies.forEach(([x,z,u,v],i)=>{if(!save.dead?.includes(i))this.add(x,z,u,v,i)});
  if(index===3&&stage===2)this.beginSiege();
 }
 add(x,z,u,v,id){
  const heavy=this.level>0&&(id===4||id===7);
  this.foes.push({x,z,id,home:[{x,z},{x:u,z:v}],dest:1,pace:0,hp:heavy?3:2,heavy,face:Math.PI,hit:0,anger:0,freeze:0,wind:0,step:id,down:0,chant:id*.3,alarm:0,route:0,focus:null})
 }
 clear(a,b,r=0,height=0){return !this.blocks.some(q=>q.h>=height&&intersects(a,b,q,r))}
 free(x,z,r=.4){return Math.abs(x)<this.c.width-r&&z>r&&z<this.c.length-r&&!this.blocks.some(q=>inside(x,z,q,r))}
 move(a,dx,dz){
  if(this.free(a.x+dx,a.z))a.x+=dx;
  if(this.free(a.x,a.z+dz))a.z+=dz;
 }
 // Visibility graph over expanded obstacle corners. A pursuer only knows a sound's last origin.
 path(a,b){
  if(this.clear(a,b,.39))return b;
  let open=[];
  for(const n of this.graph){n.cost=Infinity;n.visited=false}
  for(const n of this.graph)if(this.clear(a,n,.39)){n.cost=dist(a,n);n.first=n;open.push(n)}
  while(open.length){
   let k=0;
   for(let j=1;j<open.length;j++)if(open[j].cost+dist(open[j],b)<open[k].cost+dist(open[k],b))k=j;
   const v=open.splice(k,1)[0];v.visited=true;
   if(this.clear(v,b,.39))return v.first;
   for(const [n,w] of v.links)if(!n.visited&&v.cost+w<n.cost){
    if(n.cost===Infinity)open.push(n);
    n.cost=v.cost+w;n.first=v.first;
   }
  }
  return b;
 }
 get task(){return this.items[this.index]}
 get label(){return this.siege>0?"Survive until the lamp catches":this.task?.label||"Safe"}
 get near(){return this.task&&dist(this.task,this.p)<2.55&&!this.siege&&this.clear(this.p,this.task)}
 serialize(){
  return {...this.stats,index:this.index,bag:{hp:Math.max(65,this.p.hp),rounds:this.p.rounds,reserve:this.p.reserve,meds:this.p.meds,glass:this.p.glass},
   taken:this.supplies.filter(a=>a.taken).map(a=>a.id),
   dead:this.c.enemies.map((_,i)=>i).filter(i=>!this.foes.some(e=>e.id===i&&e.hp>0))};
 }
 beginSiege(){
  this.p.yaw=Math.PI;this.p.pitch=-.015;
  this.siege=this.assist?12:21;
  this.waves=[1,5,10,15].filter(t=>t<this.siege-2);
  this.held=0;this.p.reserve=Math.max(8,this.p.reserve);
 }
 use(){
  if(!this.near||this.ended)return;
  let item=this.task;
  this.index++;
  this.emit("use",item);
  if(item.type==="end"){
   this.ended=true;
   const bag=this.serialize().bag;
   bag.hp=100;bag.glass=Math.max(bag.glass,2);bag.meds=Math.max(bag.meds,1);
   bag.reserve=Math.max(9,bag.rounds+bag.reserve-2);bag.rounds=6;
   this.emit("next",{...this.stats,stage:this.level+1,index:0,dead:[],taken:[],bag});return;
  }
  if(item.type==="beacon"){this.beginSiege();this.emit("voice","l5")}
  if(item.type==="fuel")this.emit("voice","m5");
  if(item.type==="switch"||item.type==="pump")this.hear(item,13,4);
  this.emit("save",this.serialize());
 }
 heal(){
  let p=this.p;
  if(!p.meds||p.hp>=100){this.emit("msg",p.meds?"Already at full health":"No dressings left");return}
  p.meds--;p.hp=Math.min(100,p.hp+55);this.emit("take","Dressing applied")
 }
 reload(){
  const p=this.p;if(p.reload||p.rounds===6||!p.reserve)return;
  p.reload=1.6;this.emit("reload");
 }
 hear(a,r,seconds,lure=false){
  for(let e of this.foes)if(e.hp>0&&dist(a,e)<r){
   if(e.anger<=0)e.alarm=.8;
   e.anger=seconds;e.focus={x:a.x,z:a.z};e.route=0;e.lure=lure?2.6:0;
  }
 }
 throw(){
  let p=this.p;
  if(!p.glass){this.emit("msg","No bottles");return}
  if(this.bottle)return;
  p.glass--;
  let end={x:p.x,z:p.z};
  for(let n=0;n<35;n++){
   let x=end.x+Math.sin(p.yaw)*.36,z=end.z+Math.cos(p.yaw)*.36;
   if(!this.free(x,z,.45))break;
   end={x,z}
  }
  this.bottle={x:p.x,z:p.z,end,t:0};this.emit("toss")
 }
 // Target assist is restricted to the forward cone and never crosses solid cover.
 target(){
  const p=this.p;let best=null,score=1e9;
  for(let e of this.foes)if(e.hp>0){
   const d=dist(p,e),h=Math.abs(wrap(bearing(p,e)-p.yaw)),v=Math.abs(p.pitch-Math.atan2(1.32-p.height,d));
   if(d>35||h>.14+(this.assist?.19:0)+.62/(d+.2)||v>.22+1.2/(d+.15)||!this.clear(p,e,0,Math.min(p.height,1.29)))continue;
   const cost=h*10+d*.12+v;
   if(cost<score){best=e;score=cost}
  }
  return best;
 }
 fire(){
  const p=this.p;if(this.ended||p.cool>0||p.reload>0)return;
  let target=this.target(),melee=target&&dist(p,target)<2.05;
  if(!melee&&!p.rounds){
   if(p.reserve){this.reload();return}
   this.emit("empty");this.emit("msg","Empty · strike at close range");return;
  }
  if(!melee){p.rounds--;this.stats.shots++;p.flash=.12;this.hear(p,26,5);this.noise=1}
  p.cool=melee?.66:.32;
  this.emit(melee?"strike":"fire",target);
  if(target){
   const d=dist(p,target);
   const perfect=Math.abs(p.pitch-Math.atan2(1.63-p.height,d))<.044&&Math.abs(wrap(bearing(p,target)-p.yaw))*d<.34;
   target.hp-=(perfect&&!melee||melee&&!target.anger&&p.low)?2:1;
   target.hit=.32;target.freeze=.5;target.wind=0;target.anger=6;target.focus={x:p.x,z:p.z};target.route=0;
   if(target.hp<=0){this.stats.kills++;this.emit("fallen",target)}
   else this.emit("wound",target);
  }
  if(!p.rounds&&p.reserve&&!melee)this.reload();
 }
 enemy(e,dt){
  if(e.hp<=0){e.down=Math.min(1,e.down+dt*1.75);return}
  const p=this.p,d=dist(e,p);
  for(let k of ["freeze","hit","anger","route","lure","chant","alarm"])e[k]=Math.max(0,(e[k]||0)-dt);
  const heard=d<(p.speed>.3?(p.low?1.7:p.speed>4?12:7.7):1.15)*(this.assist?.72:1);
  if((heard&&(!e.lure||d<1.65))||this.siege>0||d<1.21){
   if(!e.anger)e.alarm=.75;
   e.anger=3.6;e.focus={x:p.x,z:p.z}
  }
  if(e.anger)this.threat=Math.max(this.threat,clamp((23-d)/16,0,1));
  if(d<13&&e.chant<=0&&this.nextCall<=0){e.chant=6;this.nextCall=2.4;this.emit(e.anger?"snarl":"groan",e)}
  if(e.freeze)return;
  if(e.wind>0){
   e.wind=Math.max(0,e.wind-dt);
   if(e.wind<=0){
    if(d<2.35&&p.guard<=0&&this.clear(p,e)){
     p.hp=Math.max(0,p.hp-(this.assist?14:e.heavy?40:29));p.guard=1.35;p.hurt=.55;this.emit("hurt",e);
     if(!p.hp){this.ended=true;this.emit("dead");return}
    }
    e.freeze=.85;
   }
   return;
  }
  if(e.anger&&d<1.62&&this.clear(p,e)){e.wind=.54;e.face=bearing(e,p);this.emit("snarl",e);return}
  const goal=e.anger?e.focus:e.home[e.dest];
  if(!goal)return;
  if(dist(e,goal)<.6){
   if(!e.anger)e.dest=1-e.dest;
   else e.anger=Math.min(e.anger,.75);
   e.route=0;return;
  }
  if(!e.way||e.route<=0||dist(e,e.way)<.22){e.route=.38;e.way=this.path(e,goal)}
  const a=bearing(e,e.way);
  e.face+=wrap(a-e.face)*Math.min(1,dt*6);
  const pace=e.anger?(this.assist?2:2.92)+(e.heavy?.4:0):.59;
  this.move(e,Math.sin(a)*pace*dt,Math.cos(a)*pace*dt);
  for(let b of this.foes)if(b!==e&&b.hp>0&&dist(e,b)<.79){
   const away=bearing(b,e);this.move(e,Math.sin(away)*dt,Math.cos(away)*dt)
  }
  e.step+=pace*dt*3.1;
 }
 update(dt,input){
  if(this.ended)return;
  let p=this.p;this.now+=dt;this.stats.time+=dt;this.nextCall-=dt;this.threat=0;
  for(let k of ["flash","guard","hurt","cool"])p[k]=Math.max(0,p[k]-dt);
  if(p.reload>0){
   p.reload=Math.max(0,p.reload-dt);
   if(!p.reload){let n=Math.min(6-p.rounds,p.reserve);p.rounds+=n;p.reserve-=n}
  }
  let {x=0,z=0,turn=0,tilt=0}=input;
  p.yaw=wrap(p.yaw+turn*dt);p.pitch=clamp(p.pitch+tilt*dt,-1.12,1.16);
  const v=p.low?1.93:input.sprint?5.2:3.72,m=Math.hypot(x,z);
  const dx=(x*Math.cos(p.yaw)+z*Math.sin(p.yaw))*v/Math.max(m,1);
  const dz=(z*Math.cos(p.yaw)-x*Math.sin(p.yaw))*v/Math.max(m,1);
  const old={x:p.x,z:p.z};this.move(p,dx*dt,dz*dt);p.speed=dist(p,old)/dt;
  p.height+=((p.low?1.04:1.58)-p.height)*Math.min(1,dt*8);
  p.walk+=p.speed*dt*2.7;this.nextStep-=p.speed*dt;
  if(this.nextStep<=0&&p.speed>.25){this.emit("step",p);this.nextStep=p.low?.96:1.26}
  this.noise=Math.max(this.noise-1.5*dt,p.speed/6*(p.low?.32:1));
  if(this.bottle){
   const b=this.bottle;b.t+=dt;
   if(b.t>.72){this.bottle=null;this.hear(b.end,19,5,true);this.emit("break",b.end)}
  }
  if(this.siege>0){
   this.held+=dt;this.siege=Math.max(0,this.siege-dt);
   if(this.waves.length&&this.held>this.waves[0]){
    this.waves.shift();let side=this.waves.length%2?1:-1;
    this.add(4*side,81,0,89,10+this.foes.length);
   }
   if(!this.siege){this.p.yaw=bearing(this.p,this.task);this.p.pitch=0;this.p.guard=3;this.emit("msg","The beacon is burning · go inside");this.emit("lit")}
  }
  for(let e of this.foes){this.enemy(e,dt);if(this.ended)return}
  this.danger+=(this.threat-this.danger)*Math.min(1,dt*(this.threat>this.danger?4:.6));
  for(let a of this.supplies)if(!a.taken&&dist(p,a)<1.85&&this.clear(p,a)){
   a.taken=true;
   if(a.type==="ammo"){p.reserve+=6;this.emit("take","+6 rounds");if(!p.rounds)this.reload()}
   if(a.type==="bottle"){p.glass+=2;this.emit("take","+2 glass bottles")}
   if(a.type==="health"){p.meds++;this.emit("take","+1 dressing")}
   if(a.type==="note"){this.stats.notes.push(this.level);this.emit("note",a)}
  }
 }
}
