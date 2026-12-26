import {clamp,dist,bearing} from "./world.mjs";
const bank={
 m0:[.14,5.19,"Liv? It's Mara. Can you hear me?"],
 m1:[5.84,10.37,"Stay up there. I'm coming to get you."],
 m2:[11.32,16.08,"I'm at the station. Where's the night train?"],
 m3:[17.32,22.98,"You know that stupid Santa hat you made me? I'm wearing it."],
 m4:[23.76,29.79,"Liv, talk to me. Please. Say something."],
 m5:[30.89,36.05,"Got the fuel. I'm gonna light the beacon."],
 m6:[37.21,41.37,"Hey, little sister."],
 m7:[42.22,46.11,"I said I'd wear it home."],
 l0:[.19,5.56,"Mara? I'm in the lighthouse. The tide's coming in."],
 l1:[6.58,12.19,"Those things in the water… they're blind. They hear everything."],
 l2:[13.31,18.78,"Train's gone. Get the power back on and take the service gate."],
 l3:[19.72,24.03,"You kept it? After all this time?"],
 l4:[25.18,30,"The boat's out there. They can't see us."],
 l5:[31,35.74,"They're on the stairs. Mara, hurry!"],
 l6:[36.96,41.27,"I knew you'd come."],
 l7:[42.32,46.26,"Oh, that awful hat."]
};
const classic=[["m0","l0","m1","l1"],["m2","l2","m3","l3"],["m4","l4"],["m6","l6","l7","m7"]];
const middle={"mara":["The fish market's flooded. I can hear claws on the ice.","Is that the chapel bell? Liv, who’s ringing it?","I can't see a thing down here. Just the brake lights.","Mum's roses. They're still growing, Liv.","I'm at the cabin. The snow's covering my tracks.","The shipyard's on fire. I can feel it through my coat.","They hung a lantern for every boat that never came back."],"liv":["Get above the ice. Those little ones are fast.","Nobody. It learned to make that sound.","Look for the red valves. Don't breathe the mist.","She made me promise I'd come back to water them.","You know the path. You used to carry me up it.","Stay away from the diving suits. There's something inside.","Light one for Dad. He'd want to see you coming."]};
for(let i=0;i<7;i++){
 bank["ma"+i]=[6*i,6*i+5.96,middle.mara[i]];
 bank["li"+i]=[6*i,6*i+5.96,middle.liv[i]]
}
export const reels=[classic[0],0,1,classic[1],2,3,4,5,6,classic[2],classic[3]].map(r=>Array.isArray(r)?r:["ma"+r,"li"+r]);
export const lines=bank;
const samples={
 step:[.96,.77,.2],take:[26.04,.88,.33],reload:[13.48,2.66,.43],use:[29.4,3.28,.53],snarl:[21.54,2.94,.38],groan:[16.95,2.72,.48],
 break:[4.97,2.1,.52],fire:[9.12,1.9,.9],strike:[31.87,.8,.72],hurt:[3.93,.85,.52],empty:[15.67,.46,.4],toss:[28.2,.68,.24],fallen:[2.97,.87,.42],wound:[4.01,.83,.31],click:[15.73,.31,.25]
};
export class Mix{
 constructor(on){this.on=on;this.files={};this.channels={};this.lastRoar=-20;this.elapsed=0;this.locked=false}
 async load(){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return;
  this.ctx=new Context();const ctx=this.ctx;
  this.out=ctx.createGain();this.out.gain.value=this.on?.87:0;
  this.out.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
  this.noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
  const s=this.noise.getChannelData(0);for(let i=0;i<s.length;i++)s[i]=Math.random()*2-1;
  await Promise.all(["storm","tide","dread","mvoice","lvoice","foley","crack","fm","fl","winter","creatures","kit","latch","seat","brass","receiver"].map(async k=>{
   const response=await fetch("assets/"+k+(["latch","seat","brass","receiver"].includes(k)?".wav":".mp3"));
   if(!response.ok)throw Error("Missing soundtrack");
   this.files[k]=await ctx.decodeAudioData(await response.arrayBuffer())
  }))
 }
 start(){
  if(!this.ctx||!this.files.storm)return;
  this.ctx.resume().catch(()=>{});
  if(this.channels.tide)return;
  for(let k of ["storm","tide","dread","winter"]){
   let a=this.ctx.createBufferSource(),g=this.ctx.createGain();
   g.gain.value=0;a.buffer=this.files[k];a.loop=true;a.connect(g).connect(this.out);
   if(k==="winter")a.loopEnd=67.7;a.start(0,k==="tide"?3:0);this.channels[k]=g.gain
  }
 }
 mute(on){
  this.on=on;if(this.ctx)this.out.gain.setTargetAtTime(on?.87:0,this.ctx.currentTime,.035)
 }
 tick(dt,mode,world,duck){
  if(!this.ctx||!this.channels.tide)return;
  this.elapsed+=dt;
  if(this.elapsed<.1)return;
  this.elapsed=0;
  let danger=mode==="play"?Math.max(world.danger,world.siege?.82:0):0;
  let cut=duck?.58:1,level=mode==="pause"?.28:mode==="dead"?.12:1;
  const L=world?.level||0,quiet=[2,5,6,8,10].includes(L)||mode==="ending";
  let v={tide:quiet?0:.55*(1-danger*.94),winter:quiet?.61*(1-danger*.88):0,storm:[3,4,2,6,5,7].includes(L)?.078:.31,dread:.48*danger};
  if(mode==="play"&&this.elapsedWind!==L){this.elapsedWind=L;this.airAt=0}
  if(mode==="play"&&this.ctx.currentTime>(this.airAt||0)){
   this.airAt=this.ctx.currentTime+7+Math.random()*6;
   if(L===6)this.fx("wind");if(L===2||L===8)this.fx("bell");if(L===7)this.burst(2.2,135,.43);if(L===4)this.fx("steam")
  }
  for(let k in v)this.channels[k].setTargetAtTime(v[k]*cut*level,this.ctx.currentTime,k==="dread"?.32:.61)
 }
 clip(key,at,duration,volume,rate=1,pan=0,radio=false){
  const ctx=this.ctx;if(!ctx||!this.files[key])return;
  let a=ctx.createBufferSource(),g=ctx.createGain(),chain=a;
  a.buffer=this.files[key];a.playbackRate.value=rate;
  if(radio){
   let high=ctx.createBiquadFilter(),low=ctx.createBiquadFilter();
   high.type="highpass";high.frequency.value=290;low.type="lowpass";low.frequency.value=3600;
   chain=chain.connect(high).connect(low)
  }
  if(pan&&ctx.createStereoPanner){let p=ctx.createStereoPanner();p.pan.value=pan;chain=chain.connect(p)}
  const t=ctx.currentTime;g.gain.setValueAtTime(0,t);
  g.gain.linearRampToValueAtTime(volume,t+Math.min(.009,duration/rate*.15));g.gain.setValueAtTime(volume,t+duration/rate-Math.min(.095,.35*duration/rate));
  g.gain.linearRampToValueAtTime(0,t+duration/rate);
  chain.connect(g).connect(this.out);a.start(t,at,duration);return a
 }
 stopLine(){if(this.talk){this.talk.stop();this.talk=null}}
 speak(id){
  this.stopLine();
  let [a,b]=bank[id],radio=id[0]==="l"&&(id[1]==="i"||+id[1]<6);
  if(radio){this.burst(.09,2200,.085);this.fx("receiver")};
  this.talk=this.clip(id.length>2?"f"+id[0]:id[0]+"voice",a,b-a,radio?1.05:.95,1,0,radio)
 }
 burst(sec,freq,vol,delay=0){
  let c=this.ctx;if(!c)return;
  let a=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  a.buffer=this.noise;f.type="lowpass";f.frequency.value=freq;
  let t=c.currentTime+delay;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+sec);
  a.connect(f).connect(g).connect(this.out);a.start(t,0,sec)
 }
 fx(name,p,a){
  if(!this.ctx||!this.on)return;
  let t=this.ctx.currentTime;
  const cue=({skitter:[0,1.46,.32],cantor:[5,3.35,.18],brine:[10,3.5,.33],diver:[15,2.95,.68],bell:[19.95,4.7,.32],steam:[25,3.25,.22],wind:[35,4.9,.47]})[name];
  if(["seat","latch","brass","receiver"].includes(name)){
   const sample=this.files[name];if(!sample)return;
   const rate=({latch:.96,seat:.74,brass:1.09,receiver:1})[name]*(a===1?.88:a===4?.73:1);
   this.clip(name,0,sample.duration,name==="receiver"?.125:name==="brass"?.106:.33,rate,name==="brass"?.36:-.13);return
  }
  if(name==="fallwater"){
   const level=clamp(4/(1+dist(a,p)),.18,1),pan=clamp(Math.sin(bearing(p,a)-p.yaw),-.9,.9);
   this.clip("foley",.96,.77,.41*level,.73,pan);this.burst(.41,376,.26*level);return
  }
  if(name==="warn"){this.burst(.27,445,.24);return}
  if(cue){
   const close=p&&a?clamp(5/(1+dist(a,p)),.33,1):1;
   this.clip("creatures",cue[0],cue[1],cue[2]*close,.9+Math.random()*.12,p&&a?Math.sin(bearing(p,a)-p.yaw)*.89:0);return
  }
  if(name==="thunder"){this.burst(1.83,142,.67,.7);this.burst(1.7,83,.78,1.12);return}
  if(name==="switchgun"){this.clip("foley",13.5,.41,.34,1.34);return}
  if(name==="fire"&&a){
   this.clip("kit",(a-1)*6,[0,3.7,3.7,1.2,4.6][a],a===3?.57:.79,.96+Math.random()*.06);
   if(a===3)this.burst(.19,3300,.127);
   else{this.burst(.78,a===2?560:241,.66);this.burst(.29,1960,.34)}
   return
  }
  if(name==="fire"){
   this.burst(.85,413,.94);this.burst(.33,3600,.58);this.burst(.77,223,.43,.155);this.clip("crack",0,2.51,.84,.94+Math.random()*.1);return
  }
  if(name==="step")this.burst(.29,3100,p.low?.02:.069,.05);
  if(name==="dead"){this.burst(1.9,194,1.12);return}
  let s=samples[name];if(!s)return;
  let [offset,len,level]=s,rate=.94+Math.random()*.12,pan=0;
  if(["groan","snarl","break","fallen","wound"].includes(name)&&a){
   pan=clamp(Math.sin(bearing(p,a)-p.yaw),-.85,.85);level*=clamp(4/(1+dist(a,p)),.22,1);
   if(name==="snarl"||name==="groan"){
    if(t-this.lastRoar<1.9)return;
    this.lastRoar=t;rate=.75+Math.random()*.26;
   }
  }
  if(name==="reload"){rate=1.63;level*=p.equipped===3?.2:.6}
  if(name==="step"){level*=p.low?.31:.7;rate=1.23+Math.random()*.19}
  this.clip("foley",offset,len,level,rate,pan)
 }
}
