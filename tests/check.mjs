import {World,chapters,newStory,bearing,wrap,dist} from "../src/world.mjs";
import assert from "node:assert/strict";
for(let i=0;i<chapters.length;i++){
 let w=new World({...newStory(),stage:i});
 for(const obj of [...w.supplies,...w.items,...w.foes.flatMap(e=>e.home)])assert(w.free(obj.x,obj.z),i+" blocked "+JSON.stringify(obj));
 for(const item of [...w.items,...w.supplies]){
  let a={x:0,z:2};
  for(let frame=0;frame<2600&&dist(a,item)>1;frame++){
   let aim=w.path(a,item),yaw=bearing(a,aim);
   w.move(a,Math.sin(yaw)*.13,Math.cos(yaw)*.13)
  }
  assert(dist(a,item)<1.01,i+" unreachable "+JSON.stringify(item));
 }
}
export function cross(assist,detour=false){
 let save=newStory();
 for(let stage=0;stage<chapters.length;stage++){
  let ended=false,found=false;
  const w=new World(save,assist,(name,event)=>{
   if(name==="save"){
    const checkpoint=new World(event,assist);
    assert.equal(event.index,w.index);assert.equal(checkpoint.label,w.label);
    assert(checkpoint.free(checkpoint.p.x,checkpoint.p.z));
   }
   if(name==="note")found=true;
   if(name==="next"){save=event;ended=true}
  });
  let p=w.p,goal=null,way;
  for(let i=0;i<60*260&&!w.ended;i++){
   let b=detour&&!found&&w.index===1?w.supplies.at(-1):w.task;
   const e=w.foes.filter(e=>e.hp>0&&dist(p,e)<(w.siege?10:4.55)&&w.clear(p,e,0,1)).sort((a,b)=>dist(p,a)-dist(p,b))[0];
   p.low=!w.siege;
   if(!way||goal!==b||i%17===0||dist(p,way)<.2){goal=b;way=w.path(p,b)}
   const move=bearing(p,way);
   let facing=e?bearing(p,e):move;
   p.yaw+=Math.max(-.14,Math.min(.14,wrap(facing-p.yaw)));
   p.pitch=e?Math.atan2((e.kind==='skitter'?.75:1.56)-p.height,dist(p,e)):0;
   if(e&&w.target()&&!p.cool)w.fire();
   if(p.hp<61&&p.meds)w.heal();
   if(!e&&p.rounds<4)w.reload();
   if(w.near&&goal===w.task)w.use();
   const diff=move-p.yaw,hold=w.siege||e&&dist(p,e)<1.8;
   w.update(1/60,hold?{}:{x:Math.sin(diff),z:Math.cos(diff)});
  }
  console.log(w.c.name,{assist,detour,hp:p.hp,shots:w.stats.shots,seconds:w.now.toFixed(1),goal:w.label,letters:w.stats.notes.length});
  assert(ended,"Stuck at "+JSON.stringify([stage,w.label,p.x,p.z,w.siege]));
 }
 assert.equal(save.stage,chapters.length);if(detour)assert.equal(save.notes.length,chapters.length)
}
cross(false);cross(true,true);
{
 let checkpoint,dead=false;
 let w=new World(newStory(),false,(event,obj)=>{if(event==="save")checkpoint=obj;if(event==="dead")dead=true});
 w.p.x=-7;w.p.z=26;w.use();
 w.p.x=w.foes[0].x;w.p.z=w.foes[0].z;
 for(let i=0;i<1080;i++)w.update(1/60,{});
 assert(dead);let retry=new World(checkpoint);
 assert.equal(retry.index,1);assert.equal(retry.p.hp,100);
 assert.equal(retry.p.z,26);assert.equal(retry.p.x,-7)
}
console.log("Routes, supplies, checkpoints, death and both campaigns passed.");