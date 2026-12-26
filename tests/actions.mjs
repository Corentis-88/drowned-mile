import assert from "node:assert/strict";
import {World,newStory} from "../src/world.mjs";
import {pose,reloadCues} from "../src/kinematics.mjs";

const dt=1/60;
function fixture(gun){
 const events=[],w=new World({...newStory(),stage:8},false,(kind,data)=>events.push(kind));
 w.foes=[];w.blocks=[];w.supplies=[];
 w.p.x=0;w.p.z=2;w.p.yaw=0;w.p.pitch=0;
 w.equip(gun);w.p.cool=0;
 return {w,p:w.p,events}
}
function advance(w,n){
 for(let j=0;j<n;j++)w.update(dt,{});
}
for(let gun=0;gun<5;gun++){
 const {w,p,events}=fixture(gun),cap=w.gun.cap;
 assert.equal(p.rounds,cap);
 const total=p.rounds+p.reserve;
 w.fire();w.fire();w.reload();
 const ticks=Math.ceil(w.gun.reload/dt)+2;
 let peak=0;
 for(let j=0;j<ticks;j++){
  const action=pose(p,w.gun);
  assert.ok(Object.values(action).every(x=>typeof x==="boolean"||Number.isFinite(x)));
  peak=Math.max(peak,action.open);
  if(p.reload)w.fire();
  advance(w,1);
 }
 assert.equal(peak,1);assert.equal(p.reload,0);
 assert.equal(events.filter(x=>x==="fire").length,1);
 assert.equal(p.rounds+p.reserve,total-1);
 assert.equal(p.rounds,cap);
 assert.equal(events.filter(x=>x==="seat").length,1);
 assert.equal(events.filter(x=>x==="latch").length,2);
 assert.equal(pose(p,w.gun).open,0);
 for(const [progress] of reloadCues){
  const q=fixture(gun);
  q.w.fire();q.w.reload();advance(q.w,Math.floor(progress*q.w.gun.reload/dt));
  const keys=q.w.rack;
  q.w.equip((gun+1)%5);
  assert.equal(q.p.reload,0);
  const stashed=keys[gun].rounds+keys[gun].reserve;
  advance(q.w,130);
  assert.equal(keys[gun].rounds+keys[gun].reserve,stashed);
  assert.equal(q.events.filter(x=>x==="seat").length,progress>.65?1:0)
 }
}
{
 const {w,p,events}=fixture(2);
 w.add(0,7,0,7,1,"listener");
 const e=w.foes[0];
 p.pitch=Math.atan2(1.63-p.height,5);
 w.fire();
 assert.ok(e.hp<=0);
 const z=e.z;advance(w,44);
 assert.ok(e.z>z&&e.down>.25&&e.down<1);
 assert.ok(w.impact&&Number.isFinite(w.impact.at));
 assert.equal(events.filter(x=>x==="fallwater").length,1);
 advance(w,130);assert.equal(e.down,1);
 assert.ok(w.traces.length<=6);
}
{
 const {w,p,events}=fixture(1);
 p.pitch=-.37;w.fire();assert.ok(w.impact);
 w.throw();advance(w,50);assert.ok(events.includes("break"));
 assert.ok(w.traces.some(x=>x.kind===3));
}
console.log("Mechanism timing, manual fire, reload changes, displacement and surface events passed.");
