import assert from "node:assert/strict";
import {World,newStory,chapters} from "../src/world.mjs";
import {migrate} from "../src/route.mjs";
const chapter=stage=>new World({...newStory(),stage});
function range(weapon=0){
 const w=chapter(8);
 w.foes=[];w.blocks=[];w.equip(weapon);w.p.cool=0;w.p.guard=0;
 return w
}
function spawn(w,kind,z=7,x=0){
 w.add(x,z,x,z,100+w.foes.length,kind);return w.foes.at(-1)
}
function tick(w,count){for(let i=0;i<count;i++)w.update(1/60,{})}
assert.equal(chapters.length,10);
for(let i=0;i<10;i++)assert.equal(chapter(i).rack.length,1+Math.floor(i/2));
for(let i=0;i<4;i++)assert.equal(migrate({...newStory(),stage:i}).stage,[0,3,9,10][i]);
assert.deepEqual(migrate({...newStory(),stage:2,notes:[0,1,2]}).notes,[0,3,9]);
{
 const w=range();
 w.fire();tick(w,100);assert.equal(w.stats.shots,1);assert.equal(w.p.rounds,5);
 w.equip(1);tick(w,24);
 spawn(w,'listener',7,-1);spawn(w,'listener',7,1);w.fire();
 assert.equal(w.stats.kills,2);assert.equal(w.p.rounds,1);
 w.equip(2);w.p.scoped=true;
 tick(w,35);spawn(w,'diver',47);w.fire();assert.equal(w.stats.kills,3);
 w.equip(1);assert.equal(w.p.scoped,false);
 const retry=new World(w.serialize());
 assert.equal(retry.p.equipped,1);assert.equal(retry.p.rounds,1);
 retry.equip(2);assert.equal(retry.p.rounds,4);
 retry.equip(0);assert.equal(retry.p.rounds,5)
}
for(let i of [2,3]){
 const w=range(i),a=spawn(w,'listener',8),b=spawn(w,'skitter',9,6);
 w.fire();assert(a.hp<=0);assert.equal(!!b.anger,i===2);
 if(i===3){tick(w,100);assert.equal(w.p.rounds,1);assert.equal(w.p.reserve,8)}
}
{
 const w=range(4),a=spawn(w,'listener',10),b=spawn(w,'diver',11,3),c=spawn(w,'brine',17);
 w.fire();assert(a.hp<=0);assert.equal(b.hp,2);assert(b.freeze>2);assert.equal(c.hp,2)
}
{
 const w=range(),e=spawn(w,'cantor'),friend=spawn(w,'skitter',16);
 w.hear(w.p,7,4);tick(w,4);assert(e.cast>0);assert.equal(friend.anger,0);
 tick(w,80);assert(friend.anger>0);assert(w.siren>0)
}
for(let blocked of [true,false]){
 const w=range(),e=spawn(w,'brine',9);
 w.hear(w.p,9,4);tick(w,58);assert.equal(w.spit.length,1);
 if(blocked)w.blocks=[{l:-1,r:1,b:4,t:5,h:2}];
 tick(w,67);assert.equal(w.p.hp,blocked?100:76)
}
for(let dodge of [false,true]){
 const w=range(),d=spawn(w,'diver',9);
 w.hear(w.p,9,4);tick(w,62);assert(d.cast>0);
 if(dodge)w.p.x=3;
 tick(w,84);assert(d.recover>0);assert.equal(w.p.hp,dodge?100:62)
}
console.log("Weapon unlocks, spread, scope, blast radius, stealth, hearing, dodge, cover, saves and ammunition passed.");