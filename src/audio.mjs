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
export const reels=[["m0","l0","m1","l1"],["m2","l2","m3","l3"],["m4","l4"],["m6","l6","l7","m7"]];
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
  await Promise.all(["storm","tide","dread","mvoice","lvoice","foley","crack"].map(async k=>{
   const response=await fetch("assets/"+k+".mp3");
   if(!response.ok)throw Error("Missing soundtrack");
   this.files[k]=await ctx.decodeAudioData(await response.arrayBuffer())
  }))
 }
 start(){
  if(!this.ctx||!this.files.storm)return;
  this.ctx.resume().catch(()=>{});
  if(this.channels.tide)return;
  for(let k of ["storm","tide","dread"]){
   let a=this.ctx.createBufferSource(),g=this.ctx.createGain();
   g.gain.value=0;a.buffer=this.files[k];a.loop=true;a.connect(g).connect(this.out);
   a.start(0,k==="tide"?3:0);this.channels[k]=g.gain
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
  let v={tide:(mode==="ending"?.72:.55)*(1-danger*.94),storm:world?.level===1?.105:.35,dread:.48*danger};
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
  g.gain.linearRampToValueAtTime(volume,t+.009);g.gain.setValueAtTime(volume,t+duration/rate-.095);
  g.gain.linearRampToValueAtTime(0,t+duration/rate);
  chain.connect(g).connect(this.out);a.start(t,at,duration);return a
 }
 stopLine(){if(this.talk){this.talk.stop();this.talk=null}}
 speak(id){
  this.stopLine();
  let [a,b]=bank[id],radio=id[0]==="l"&&+id[1]<6;
  if(radio)this.burst(.09,2200,.085);
  this.talk=this.clip(id[0]+"voice",a,b-a,radio?1.05:.95,1,0,radio)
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
  if(name==="thunder"){this.burst(1.83,142,.67,.7);this.burst(1.7,83,.78,1.12);return}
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
  if(name==="reload")rate=1.63;
  if(name==="step"){level*=p.low?.31:.7;rate=1.23+Math.random()*.19}
  this.clip("foley",offset,len,level,rate,pan)
 }
}