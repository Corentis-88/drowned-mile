import {World,chapters,newStory,clamp,dist,wrap} from "./world.mjs";
import {View} from "./view.mjs";
import {Mix,lines,reels} from "./audio.mjs";
import {Hud,$,icon} from "./hud.mjs";

import {migrate} from "./route.mjs";
const key="corentis.drowned.43";
let settings={on:true,assist:false,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,story:null};
let stored=true;
try{
 const fresh=localStorage.getItem(key);
 if(fresh)Object.assign(settings,JSON.parse(fresh));
 else{
  const old=JSON.parse(localStorage.getItem("corentis.drowned.1")||"{}");
  Object.assign(settings,old,{story:migrate(old.story)});
 }
}catch{stored=false}
settings.best=Math.max(settings.best||0,settings.story?.classic?0:settings.story?.stage||0);
function save(){
 try{localStorage.setItem(key,JSON.stringify(settings))}catch{stored=false}
}
const hud=new Hud(),audio=new Mix(settings.on);
let w,v,mode="title",clock=0,modeTime=0,last=0,playingLine=null,cinema=-1,clip=0,returned,letter;
let stick=null,look=null,keyboard=navigator.maxTouchPoints===0,dx=0,dz=0,keys=new Set(),timeBuffer=0,stamp=0;
let staged=null,ready=false,seconds=0,frames=0,preview=null,director=null;
const px="px",mobile=()=>matchMedia("(orientation:portrait)").matches;
const progress=p=>{$("loading").firstElementChild.style.width=Math.round(p*100)+"%"};
const resetInput=()=>{
 keys.clear();stick=look=null;dx=dz=0;
 const joy=$("stick");joy.style.left=joy.style.top=joy.style.bottom=joy.firstElementChild.style.transform="";
};
function writeTitle(){
 let story=settings.story,finished=story?.stage===10;
 $("chapters").hidden=!ready||!settings.best;
 $("start").firstElementChild.textContent=ready?(story&&!finished?"Continue":finished?"Play again":"Begin"):"Loading";
 $("reset").hidden=!ready||!story||finished;
 $("loading").hidden=ready;
 $("start").disabled=!ready;
 icon("sound",settings.on?"volume":"quiet")
}
const film=$("face");
function stopFilm(){film.pause();film.hidden=true}
function screen(s,photo="mara"){
 stopFilm();
 mode=s;modeTime=0;resetInput();document.body.dataset.mode=s;
 $("still").style.backgroundImage="url(assets/"+photo+".webp)";
 $("still").style.backgroundPosition=photo==="rail"?"20% 50%":photo==="home"?"50% 45%":"75% 39%";
 $("still").hidden=!!w&&["play","pause","dead","note","guideGame","replay"].includes(s);
 $("title").hidden=s!=="title";$("hud").hidden=s!=="play";$("cinema").hidden=s!=="cut";
 $("panel").hidden=["play","title","cut"].includes(s);
 $("damage").style.opacity=0;
 $("fx").getContext("2d").clearRect(0,0,innerWidth,innerHeight);
 hud.line(null);
 if(s!=="play"&&s!=="cut"){audio.stopLine();playingLine=null}
 if(s==="title")writeTitle()
}
function menus(kicker,name,body,actions,options=false){
 const panel=$("panel");
 panel.innerHTML="<small>"+kicker+"</small><h2>"+name+"</h2>"+body;
 let row=document.createElement("div");row.className="actions";
 for(let [label,fn] of actions){
  let el=document.createElement("button");el.textContent=label;
  if(!row.firstChild)el.className="primary";
  el.onclick=()=>{audio.fx("click");fn()};row.append(el)
 }
 if(options){
  const bar=document.createElement("div");bar.className="options";
  for(let [key,label] of [["on","Audio"],["assist","Story assist"],["reduced","Reduce motion"]]){
   const el=document.createElement("button");
   const show=()=>{el.textContent=label+"   "+(settings[key]?"On":"Off");el.classList.toggle("accent",settings[key]);el.setAttribute("aria-pressed",String(settings[key]))};
   show();el.onclick=()=>{
    settings[key]=!settings[key];show();save();
    if(key==="on"){audio.start();audio.mute(settings.on);writeTitle()}
    if(w)w.assist=settings.assist
   };
   bar.append(el)
  }
  panel.append(bar)
 }
 panel.append(row)
}
function guide(back=false){
 screen(back?"guideGame":"guide");
 const mobileText=keyboard?[
  "Move with WASD. Drag to look or use the arrow keys. Hold Shift to run. E uses the gold marker.",
  "C toggles crouch. B throws a bottle towards the crosshair. A noise draws the blind to its source.",
  "Space fires or strikes up close. R reloads. Q or 1–5 switches weapons. Z toggles the scope.",
  "Walk over supplies. H uses a dressing. Esc pauses. Story assist adds aim support and reduces damage."
 ]:[
  "Move with your left thumb. Drag with your right to look. Follow the amber diamond and tap the prompt.",
  "Tap the crouching figure for quiet steps. Throw a bottle to lead the blind away from your route.",
  "Tap the crosshair to shoot or strike. Tap rounds to reload. Tap the weapon name to switch. 2.5× toggles the rifle scope.",
  "Walk over supplies. Tap the cross to heal. Story assist widens aim support and reduces damage."
 ];
 menus("Field guide","Crossing the mile",'<div class="manual">'+mobileText.map((v,i)=>"<div><b>"+["Find Liv","Listen","Fight","Survive"][i]+"</b>"+v+"</div>").join("")+"</div>",[["Back",()=>back?pause():screen("title")]],true)
}
function pause(){
 screen("pause");
 menus("Chapter "+w.c.number+"   /   "+w.c.time,w.c.name,"<p>"+w.label+" · "+w.stats.notes.length+" / 10 letters</p>",
 [["Resume",resume],["Guide",()=>guide(true)],...(w.rack.length>1?[["Weapons",kit]]:[]),["Restart",()=>confirmReset(false)],["Main menu",()=>screen("title")]],true)
}
function kit(){
 screen("guideGame");
 menus("Choose weapon","Field kit","<p>Tap a weapon to equip it. Each has its own ammunition.</p>",
 w.rack.map(g=>[g.short+"  "+(g===w.gun?w.p.rounds+w.p.reserve:g.rounds+g.reserve),()=>{w.equip(g.key);resume()}]).concat([["Back",pause]]))
}
function resume(){audio.start();screen("play")}
function confirmReset(all){
 screen(all?"restart":"replay");
 menus("Confirm",all?"Start again?":"Restart this chapter?","<p>"+(all?"Your current progress will be replaced.":"You will lose your current chapter checkpoint.")+"</p>",
 [["Cancel",()=>all?screen("title"):pause()],["Restart",()=>{
  if(all)begin(true);
  else{
   const earlier=w.stats.notes.filter(i=>i<w.level);
   settings.story={...newStory(),...(settings.story.entry||{}),stage:w.level,notes:earlier};
   save();launch()
  }
 }]])
}
function endCard(){
 screen("ending","rescue");
 let s=settings.story,time=Math.round(s.time),span=Math.floor(time/60)+"m "+time%60+"s";
 menus("Lantern Point  /  First light","Home.","<p>By dawn, the boat was close enough for Liv to read the name of their street on its hull.</p><p>"+span+"  ·  "+s.shots+(s.shots===1?" shot":" shots")+"  ·  "+s.notes.length+" of 10 letters<br>"+(s.kills===0?"You crossed without taking a life.":s.kills+" drowned put to rest.")+"</p>",[["Main menu",()=>screen("title")]])
}
function speak(id){
 const [a,b,text]=lines[id];playingLine={id,text,left:b-a+.28};
 audio.speak(id);hud.line(playingLine)
}
function prepare(story){
 const q=new World(story,settings.assist,s=>{if(s==="thunder")audio.fx(s)});
 q.arrival={...q.p};v.setup(q);return q
}
function cut(stage){
 cinema=stage;clip=0;director=null;preview=null;
 const c=chapters[stage];
 screen("cut",c?.photo||(c?"rail":"home"));
 // Stage each real level under its introduction. Hand control to the same scene,
 // preserving uploaded textures, compiled programs and in-flight prop requests.
 if(c){
  preview=staged?.level===stage&&staged.index===0&&!settings.story.index?staged:prepare(settings.story);
  staged=null;
  if(!c.photo)shot("ma");else v.draw(0,settings.reduced,true)
 }
 const slate=$("slate");
 slate.firstElementChild.textContent=c?"Chapter   "+c.number+"     /     "+c.time:"25 December   /   06.19";
 slate.querySelector("h2").textContent=c?.name||"First light";
 slate.lastElementChild.textContent=c?.place||"Lantern Point";
 slate.style.opacity=1;audio.stopLine();playingLine=null;
 const next=chapters[stage+1]?.photo||"home";
 for(const name of [next,...(stage===3?["liv","knit"]:stage===10?["rescue"]:["liv"])]){
  const pre=new Image();pre.src="assets/"+name+".webp"
 }
 if(stage===10&&audio.ctx)audio.burst(1.1,300,.22)
}
// Intercut the radio performances with live tracking shots of the playable maps.
function shot(id){
 const list={m0:"mara",l0:"liv",m1:"street",l1:"listener",m2:"rail",l2:"platform",m3:"knit",l3:"liv",m4:"coast",l4:"harbour",m6:"home",l6:"home",l7:"home",m7:"rescue"};
 const key=list[id]||(id[0]==="m"?"establish":"tracking");
 stopFilm();
 if(["street","listener","platform","harbour","establish","tracking"].includes(key)){
  director={key,at:modeTime};$("still").hidden=true;
 }else{
  director=null;$("still").hidden=false;$("still").style.backgroundImage="url(assets/"+key+".webp)";
  if(["m0","l0","l3","m4"].includes(id)&&!settings.reduced){
   film.src="assets/"+id+".mp4";film.muted=true;film.style.objectPosition=key==="liv"?"23% center":"75% 39%";
   film.play().then(()=>{if(mode==="cut"&&playingLine?.id===id)film.hidden=false}).catch(()=>{})
  }
  $("still").style.backgroundPosition=key==="liv"||key==="rail"?"23% center":key==="home"?"center":"75% 39%";
 }
}
function cameraRun(dt){
 const q=preview,p=q.p,f=settings.reduced?1.1:modeTime-director.at;
 if(director.key==="establish")Object.assign(p,{x:-1.35+.42*f,z:1.7+f*.61,yaw:.12-.038*f,height:.77+f*.19,pitch:cinema===2?.25:.09});
 if(director.key==="tracking"){
  const e=q.foes[0];
  Object.assign(p,{x:e.x-.85+.29*f,z:e.z-6+f*.54,yaw:.115-.042*f,height:.74+.042*f,pitch:e.kind==="skitter"?.018:.17})
 }
 if(director.key==="street")Object.assign(p,{x:-1.54+f*.28,z:4+f*.62,yaw:.104-.031*f,height:.86+.16*f,pitch:.009});
 if(director.key==="listener")Object.assign(p,{x:1.58-f*.125,z:15.84+f*.39,yaw:.083+f*.034,height:1.12,pitch:.083});
 if(director.key==="platform")Object.assign(p,{x:-1.9+f*.46,z:4+f*.8,yaw:.15-f*.056,height:1.2,pitch:.09});
 if(director.key==="harbour")Object.assign(p,{x:-4.7+f*.35,z:66+f*.86,yaw:.205-.014*f,height:1.46,pitch:.295});
 q.now+=dt;
 for(let e of q.foes){e.step+=dt*1.95;e.face=Math.PI+.38*Math.cos(e.step*.51)}
 v.draw(dt,settings.reduced,true);
}
function finishCut(){
 audio.stopLine();playingLine=null;hud.line(null);
 if(cinema===10)endCard();else launch()
}
function begin(fresh){
 if(!ready)return;
 if(fresh)staged=null;
 audio.start();audio.fx("click");
 const again=!fresh&&settings.story&&settings.story.stage<10;
 if(!again){settings.story=newStory();save()}
 if(again&&settings.story.index>0)launch();else cut(settings.story.stage)
}
function event(name,a){
 if(name==="msg"){hud.message(a);return}
 if(name==="voice"){speak(a);return}
 if(name==="note"){
  letter=a;screen("note");audio.fx("take");
  menus("Recovered letter   /   "+w.c.name,a.title,'<p class="letter">'+a.body+"</p>",[["Keep letter",resume]]);return;
 }
 if(name==="save"){
  settings.story=a;save();hud.message(stored?"Checkpoint saved":"Checkpoint in memory");return;
 }
 if(name==="next"){
  a.entry={...a};delete a.entry.entry;
  settings.story=a;settings.best=Math.max(settings.best,a.stage);save();cut(a.stage);return
 }
 if(name==="take")hud.message(a);
 if(name==="fire"){v.kick=1;v.shake=a===1?.46:a===3?.095:.25}
 if(name==="switchgun"){hud.cue=.21;v.kick=0}
 if(name==="strike"||name==="toss"||name==="use"){hud.cue=.51}
 if(name==="wound"||name==="fallen")hud.hit=.21;
 if(name==="hurt")v.shake=.88;
 if(name==="lit")v.light=.75;
 if(name==="empty")hud.message("No rounds · use the blade up close");
 if(name==="dead"){
  screen("dead");
  settings.story.falls++;save();
  menus(w.c.name,"Lost to the tide","<p>Break a bottle away from your route, then crouch and slip past.</p>",[["Retry checkpoint",launch],["Main menu",()=>screen("title")]],true)
 }
 audio.fx(name,w.p,a);
}
function launch(){
 if(staged&&staged.level===settings.story.stage&&staged.index===settings.story.index)preview=staged;
 staged=null;
 if(preview&&preview.level===settings.story.stage){
  w=preview;w.p=w.arrival;w.now=0;w.emit=event;w.assist=settings.assist;
  for(let e of w.foes){e.step=e.id;e.face=Math.PI}
  v.frames=0;v.light=0;v.stormAt=w.level===9?2.4:9;
 }else{
  w=new World(settings.story,settings.assist,event);v.setup(w)
 }
 frames=seconds=0;preview=null;director=null;hud.msgTime=0;hud.hit=0;hud.cue=0;timeBuffer=0;
 screen("play");v.draw(0,settings.reduced);
 if(!w.index&&w.level===0)hud.message("Find Liv before high tide",2.7);
 if(w.unlock)hud.message("New · "+w.gun.name+" · "+w.gun.tip,4);
 if(w.level===9&&w.index===3)hud.message("Keep moving until the light comes on",3);
 last=performance.now()
}
const actions={scope:()=>{if(w.gun.key===2){w.p.scoped=!w.p.scoped;audio.fx("switchgun",w.p)}},swap:()=>w.equip(),attack:()=>w.fire(),throw:()=>w.throw(),heal:()=>w.heal(),ammo:()=>w.reload(),
 low:()=>{w.p.low=!w.p.low;hud.message(w.p.low?"Crouching · quiet steps":"Standing",1.3)},
 interact:()=>w.use(),pause};
// A secondary finger may never dispatch click while the stick is held.
// Dispatch on contact. Suppress only the compatibility click for that button.
for(const id in actions){
 const button=$(id);
 let touchAt=-Infinity;
 button.addEventListener("pointerdown",e=>{
  if(mode!=="play"||e.pointerType==="mouse")return;
  e.preventDefault();e.stopPropagation();
  touchAt=performance.now();keyboard=false;
  actions[id]()
 });
 button.addEventListener("click",e=>{
  e.preventDefault();
  if(mode!=="play"||e.pointerType==="touch"||e.pointerType==="pen")return;
  if(e.detail&&performance.now()-touchAt<1200&&e.pointerType!=="mouse")return;
  actions[id]()
 })
}
$("start").onclick=()=>begin(false);$("skip").onclick=finishCut;
$("reset").onclick=()=>confirmReset(true);
$("guide").onclick=()=>guide(false);
$("sound").onclick=()=>{settings.on=!settings.on;audio.mute(settings.on);if(settings.on)audio.start();writeTitle();save()};
if(!document.documentElement.requestFullscreen)$("expand").hidden=true;
$("expand").onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}
};
function analog(x,y){
 const q=$("stick"),r=q.offsetWidth*.42;
 let X=x-stick.x,Y=y-stick.y,scale=Math.max(r,Math.hypot(X,Y));
 dx=X/scale;dz=-Y/scale;
 q.firstElementChild.style.transform="translate("+(dx*r)+px+","+(-dz*r)+px+")"
}
function drag(e){
 if(!look||look.id!==e.pointerId)return;
 let p=w.p;
 const s=(e.pointerType==="mouse"?1.93:2.53)/innerHeight/(p.scoped?2.5:1);
 p.yaw=wrap(p.yaw+(e.clientX-look.x)*s);p.pitch=clamp(p.pitch-(e.clientY-look.y)*s*.64,-1.12,1.16);
 look.x=e.clientX;look.y=e.clientY
}
window.addEventListener("pointerdown",e=>{
 if(e.pointerType==="touch")keyboard=false;
 if(mode!=="play"||e.target.closest("button"))return;
 e.preventDefault();document.body.setPointerCapture(e.pointerId);
 const x=e.clientX,y=e.clientY;
 if(e.button===2){w.fire();return}
 if(!stick&&e.pointerType!=="mouse"&&x<innerWidth*.45){
  stick={id:e.pointerId,x,y};
  const q=$("stick"),r=q.offsetWidth*.5,rect=$("safe").getBoundingClientRect();
  q.style.left=(x-r-rect.left)+px;q.style.top=(y-r-rect.top)+px;q.style.bottom="auto";
  analog(x,y)
 }else if(!look)look={id:e.pointerId,x,y}
});
window.addEventListener("pointermove",e=>{
 if(mode!=="play")return;
 if(stick&&e.pointerId===stick.id)analog(e.clientX,e.clientY);
 else drag(e)
});
function release(e){
 if(look?.id===e.pointerId)look=null;
 if(stick?.id===e.pointerId){
  stick=null;dx=dz=0;
  const q=$("stick");q.style.left=q.style.top=q.style.bottom=q.firstElementChild.style.transform=""
 }
}
for(let event of ["pointerup","pointercancel","lostpointercapture"])window.addEventListener(event,release);
window.addEventListener("contextmenu",e=>e.preventDefault());
$("chapters").onclick=()=>{
 screen("choose");
 const list=chapters.filter((_,i)=>i<=settings.best);
 menus("Revisit an unlocked chapter","The crossing","",list.map(c=>[c.number+"   "+c.name,()=>{
  menus("Chapter "+c.number,c.name,"<p>Start here with a fresh kit? This replaces your active checkpoint.</p>",[["Cancel",()=>screen("title")],["Start",()=>{
   staged=null;settings.story={...newStory(),stage:c.id};save();audio.start();cut(c.id)
  }]])
 }]).concat([["Back",()=>screen("title")]]))
};
const binds={KeyZ:"scope",KeyQ:"swap",Space:"attack",KeyF:"attack",KeyC:"low",KeyB:"throw",KeyH:"heal",KeyR:"ammo",KeyE:"interact",Escape:"pause",KeyP:"pause"};
window.addEventListener("keydown",e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.code==="Tab")return;
 keyboard=true;
 if(e.target.closest("button")&&e.code==="Enter"&&mode!=="play")return;
 if(e.code==="Space"||e.code.startsWith("Arrow"))e.preventDefault();
 if(e.repeat)return;
 if(mode==="play"){
  keys.add(e.code);if(/^Digit[1-5]$/.test(e.code))w.equip(Number(e.code.slice(-1))-1);
  if(binds[e.code]){e.preventDefault();actions[binds[e.code]]()}
 }else if(mode==="cut"&&["Space","Escape","Enter"].includes(e.code))finishCut();
 else if(mode==="title"&&(e.code==="Enter"||e.code==="Space"))begin(false);
 else if(["Enter","Escape"].includes(e.code))$("panel").querySelector(".primary")?.click()
});
window.addEventListener("keyup",e=>keys.delete(e.code));
function leave(){resetInput();if(mode==="play")pause()}
window.addEventListener("blur",leave);
document.addEventListener("visibilitychange",()=>{
 if(document.hidden){film.pause();leave();audio.ctx?.suspend().catch(()=>{})}
 else{if(!film.hidden)film.play().catch(()=>{});audio.ctx?.resume().catch(()=>{});last=performance.now()}
});
window.addEventListener("resize",()=>{hud.size();v?.resize();if(mobile()){film.pause();leave();audio.ctx?.suspend().catch(()=>{})}else if(mode==="cut"){if(!film.hidden)film.play().catch(()=>{});audio.ctx?.resume().catch(()=>{})}});
const held=code=>keys.has(code)?1:0;
function loop(now){
 let elapsed=(now-last)*.001,dt=clamp(elapsed,0,.1);last=now;
 if(!mobile()&&!document.hidden){
  clock+=dt;modeTime+=dt;
  if(playingLine&&(playingLine.left-=dt)<=0){playingLine=null;hud.line(null)}
  if(mode==="play"){
   let input={x:dx+held("KeyD")-held("KeyA"),z:dz+held("KeyW")-held("KeyS"),sprint:held("ShiftLeft"),turn:(held("ArrowRight")-held("ArrowLeft"))*2.04,tilt:(held("ArrowUp")-held("ArrowDown"))*1.12};
   timeBuffer+=dt;
   while(timeBuffer>=1/60&&mode==="play"){w.update(1/60,input);timeBuffer-=1/60}
   if(mode==="play"){
    v.draw(dt,settings.reduced);hud.play(w,v,dt,settings.reduced,keyboard);
    if(modeTime>.6&&elapsed>0){
     seconds+=elapsed;frames++;
     if(seconds>2.3){
      const fps=frames/seconds;frames=seconds=0;
      let quality=clamp(v.scale+(fps<29?-.13:fps>55?.05:0),.57,1);
      if(quality!==v.scale){v.scale=quality;v.resize()}
     }
    }
   }
  }else if(mode==="cut"){
   if(modeTime>.55&&!playingLine){
    const id=reels[cinema][clip++];
    if(id){shot(id);speak(id)}else finishCut()
   }
   $("slate").style.opacity=modeTime>4.9?0:1;
   if(mode==="cut"&&director)cameraRun(dt);
   if(mode==="cut"&&(cinema===0||cinema===9)&&!director)hud.ambient(clock,settings.reduced)
  }else if(mode==="title")hud.ambient(clock,settings.reduced,true);
  audio.tick(dt,mode,mode==="cut"?chapters[cinema]?{level:cinema}:{level:10}:w,!!playingLine)
 }
 requestAnimationFrame(loop)
}
async function bootstrap(){
 writeTitle();
 try{
  v=new View($("world"));v.resize();requestAnimationFrame(loop);
  let a=0,b=0;
  const update=()=>progress(.06+.54*a+.4*b);
  const picture=async name=>{let el=new Image();el.src="assets/"+name+".webp";await el.decode()};
  const sound=audio.load().catch(()=>{$("phones").textContent="Audio unavailable · captions on";audio.on=false;audio.files={}});
  await Promise.all([v.load(f=>{a=f;update()}),sound.then(()=>{b=1;update()}),picture("mara"),picture("weapon")]);
  // Compile the first playable view while the title still has a loading indicator.
  const initial=settings.story?.stage<10?settings.story:newStory();
  staged=prepare(initial);v.draw(0,settings.reduced,false);
  // Ask the browser to rasterise the actual controls during title loading.
  // A near-transparent, inert layer still gets composited on mobile browsers.
  const bars=$("hud"),overlay=$("fx");
  bars.inert=true;bars.hidden=false;bars.style.opacity=overlay.style.opacity=".005";
  hud.play(staged,v,0,settings.reduced,keyboard);
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  hud.c.clearRect(0,0,innerWidth,innerHeight);bars.hidden=true;bars.inert=false;
  bars.style.opacity=overlay.style.opacity="";
  ready=true;writeTitle()
 }catch(e){
  console.error(e);
  $("phones").textContent="Could not load the game. Check your connection and enable WebGL 2.";
  $("start").firstElementChild.textContent="Retry";$("start").disabled=false;$("start").onclick=()=>location.reload()
 }
}
bootstrap();