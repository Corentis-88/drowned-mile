import {scatter} from "./scatter.mjs";
import {Arms} from "./arms.mjs";
import {detail} from "./props.mjs";
import * as T from "three";
import {hollow, Batch,rng} from "./mesh.mjs";
import {town} from "./scenery.mjs";
import * as sh from "./shaders.mjs";
import {clamp,dist} from "./world.mjs";
const quad=new T.PlaneGeometry(1,1);
function paint(w,h,draw){
 const el=document.createElement("canvas");el.width=w;el.height=h;
 const c=el.getContext("2d");draw(c,w,h);const t=new T.CanvasTexture(el);return t;
}
function shadows(shade){
 return paint(512,1536,(c,w,h)=>{
  c.fillStyle="white";c.fillRect(0,0,w,h);
  c.scale(w/36,-h/112);c.translate(18,-107);
  for(let {x,z,w,d,a} of shade){
   for(let i=0;i<5;i++){
    let pad=i*.13;
    c.fillStyle="rgba(0,0,0,"+a*.205+")";
    c.fillRect(x-w/2-pad,z-d/2-pad,w+pad*2,d+pad*2)
   }
  }
 })
}
function words(){
 return paint(512,1024,(c,w)=>{
  const rand=rng(994);
  ["H A R B O U R","COLD STORAGE","HOTEL  ●  ORAN","TICKETS","CLOSED","PHARMACY","ORAN CENTRAL","SERVICE  →"].forEach((l,i)=>{
   let y=i*128;
   c.fillStyle=i===4?"#613228":"#193834";c.fillRect(0,y,512,128);c.strokeStyle="#beaa89";c.lineWidth=3;c.strokeRect(10,y+10,492,108);
   c.fillStyle="#f4ebce";c.font="bold 58px Georgia";c.textAlign="center";c.fillText(l,256,y+84,450);
   c.fillStyle="#15191266";
   for(let j=0;j<500;j++)c.fillRect(rand(w),y+rand(128),rand(8),rand(5))
  })
 })
}
const vec=(x,y,z)=>new T.Vector3(x,y,z);
const colours=[[.556,.666,.665],[.82,.727,.526],[.28,.414,.494]];
const grades=[[1.08,1.14,1.05],[1.28,1.16,.88],[.65,.84,1.06]];
const palette=[
 [colours[0],grades[0]],[[.80,.64,.49],[1.23,1.03,.86]],[[.25,.29,.43],[.7,.76,1.02]],
 [colours[1],grades[1]],[[.28,.15,.14],[.58,.57,.58]],[[.62,.76,.51],[1.07,1.18,.86]],
 [[.57,.67,.79],[.78,.94,1.14]],[[.51,.218,.109],[1.19,.69,.45]],[[.126,.175,.30],[.62,.74,.96]],
 [colours[2],grades[2]]
];
export class View{
 constructor(canvas){
  this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:devicePixelRatio<1.55,powerPreference:"high-performance",preserveDrawingBuffer:false});
  this.renderer.autoClear=true;this.cam=new T.PerspectiveCamera(61,2,.055,174);this.mirror=this.cam.clone();
  this.target=new T.WebGLRenderTarget(512,256,{depthBuffer:true});
  this.skyGeo=new T.BoxGeometry(1,1,1);this.canvas=canvas;this.scale=1;this.frames=0;
  this.u={};
  for(let k of ["flash","storm","chapter","zone","uTime","strike","beacon"])this.u[k]={value:0};
  for(let k of ["haze","grade","eye"])this.u[k]={value:vec(0,0,0)};
  this.u.actor={value:new T.Vector4()};this.u.size={value:new T.Vector2()};
  this.u.flareLight={value:new T.Vector4(0,0,0,0)};
  this.u.wash={value:vec(0,0,9)};
  this.u.feet={value:Array.from({length:12},()=>vec(0,0,0))};
  this.u.reflected={value:this.target.texture};this.u.signage={value:words()};
  this.glowTex=paint(128,128,c=>{
   const g=c.createRadialGradient(64,64,0,64,64,64);
   for(let [k,v] of [[0,1],[.08,.7],[.23,.29],[.55,.075],[1,0]])g.addColorStop(k,"rgba(255,255,255,"+v+")");
   c.fillStyle=g;c.fillRect(0,0,128,128)
  });
  this.actorGeo=Object.fromEntries(["listener","skitter","cantor","brine","diver"].map(k=>[k,hollow(k)]));
  this.rate=0;this.shake=0;this.kick=0;this.light=0;
 }
 async load(ready){
  let count=0;
  await Promise.all(["road","atlas","trees","fern","brick","sky","objects","storefront","wrack","saloon","places","tideborn"].map(async name=>{
   const tex=await new T.TextureLoader().loadAsync("assets/"+name+".webp");
   tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=name==="road"?4:2;
   this.u[({road:"ground",sky:"clouds"})[name]||name]={value:tex};
   ready(++count/12)
  }));this.weapon=new Arms(this);
  await this.renderer.compileAsync(this.weapon.scene,this.weapon.cam)
 }
 resize(){
  let w=innerWidth,h=innerHeight;
  let ratio=Math.min(window.devicePixelRatio||1.25,1540/w,824/h,2)*this.scale;
  this.cam.aspect=w/h;this.cam.fov=clamp(64-(this.cam.aspect-1.8)*7,55,73);this.cam.updateProjectionMatrix();
  this.renderer.setSize(w*ratio,h*ratio,false);
  this.renderer.getDrawingBufferSize(this.u.size.value);
  this.target.setSize(Math.round(w*ratio*.42),Math.round(h*ratio*.42));
 }
 mesh(geo,mat,parent=this.root){
  let a=new T.Mesh(geo,mat);parent.add(a);return a
 }
 make(v,f,defines={},props={}){
  return new T.ShaderMaterial({vertexShader:sh.common+v,fragmentShader:sh.common+f,uniforms:{...this.u,...props},defines,side:T.DoubleSide})
 }
 glow(x,y,z,size,col,amount=.84){
  let a=new T.Sprite(new T.SpriteMaterial({map:this.glowTex,color:col,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:amount}));
  a.scale.set(size,size,1);a.position.set(x,y,z);this.root.add(a);
  return a
 }
 marker(item){
  let b=new Batch(),{x,z,type}=item,up=.74,C=0xc98a46;
  if(item.label&&type!=="end")x+=x>0?-.99:.99;
  if(type==="end"){up=2.36}
  else if(["keys","note","health","bottle","ammo","fuel","chain","flare"].includes(type)){
   const task=!!item.label;
   if(!task)b.block(x,.15,z,.74,.3,.52,0x655d49,4);
   let y=task?.956:.49;
   if(type==="bottle"){
    b.rod([x,y-.19,z],[x,y+.11,z],.094,0x425c42,11);
    b.rod([x,y+.11,z],[x,y+.24,z],.044,0x507457,11)
   }else if(type==="note")b.block(x,y-.154,z,.38,.044,.28,0xfff4c3,2);
   else{
    b.block(x,y,z,.57,task?.42:.32,.38,type==="health"?0x9e352d:type==="ammo"?0x66714d:C,10);
    b.block(x,y+.18,z,.61,.05,.4,0x373a31,10);
    b.block(x,y+.258,z,.255,.083,.11,0x595648,10);
    if(type==="health"){
     b.block(x,y,z,.077,.22,.394,0xfafff4);
     b.block(x,y,z,.24,.076,.4,0xfafff4)
    }
   }
   up=y+.4
  }else if(type==="candle"){
   b.block(x,.62,z,.59,1.24,.59,0x674533,4);b.rod([x,1.25,z],[x,1.85,z],.23,0xffb763,9,10);
   b.block(x,1.86,z,.54,.061,.54,0x40312b);up=2.12
  }else if(type==="rope"){
   b.rod([x,0,z],[x,7,z],.063,0xc8a97a,4);b.oval(x,1.25,z,.13,.23,.13,0xc8893e,4);up=1.7
  }else{
   b.block(x,.53,z,1.12,1.05,.72,0x787d73,3);
   b.block(x,1.25,z,.93,.46,.59,0xd09642,10);
   for(let s of [-1,1]){
    for(let d of [-1,1])b.rod([x+s*.594,0,z+d*.4],[x+s*.594,1.5,z+d*.4],.038,0x272a25);
    b.block(x,1.28,z+s*.294,.621,.243,.016,0x252d29);
    b.block(x,1.27,z+s*.306,.45,.034,.012,0xffb134,9)
   }
   up=1.79;
  }
  const model=this.mesh(b.geo(),this.mat);
  const light=this.glow(x,up-.055,z,item.label?.83:.46,item.label?0xffae42:0xc2fff1);
  // A supply box sits on a separate plinth. Keep the support when a
  // detailed model arrives and retire the marker without removing machinery.
  if(["chain","flare","fuel","keys"].includes(type)){
   const base=new Batch();base.block(x,.365,z,1.26,.735,.77,0x90785b,4);
   this.mesh(base.geo(),this.mat)
  }
  return {item,model,light,up}
 }
 setup(w){
  if(this.scene){
   if(this.props)this.scene.remove(this.props.group);
   let keep=[quad,this.skyGeo,...Object.values(this.actorGeo)],mats=new Set();
   this.scene.traverse(a=>{if(a.material)mats.add(a.material);if(a.geometry&&!a.isSprite&&!keep.includes(a.geometry))a.geometry.dispose()});
   for(let m of mats)m.dispose();
   this.u.shadeMap.value.dispose()
  }
  this.world=w;this.scene=new T.Scene();this.root=new T.Group();this.root.scale.z=-1;this.scene.add(this.root);
  let id=w.level,L=id===3?1:id===9?2:0,s=town(w);this.u.zone.value=id;
  this.u.chapter.value=L;this.u.grade.value.set(...palette[id][1]);this.u.haze.value.set(...palette[id][0]);
  this.u.shadeMap={value:shadows(s.shade)};this.u.edge={value:w.c.width};
  this.mat=this.make(sh.buildingVert,sh.buildingFrag);
  this.mesh(s.solid,this.mat);
  this.mesh(s.green,this.make(sh.buildingVert,sh.buildingFrag,{LEAVES:1}));
  this.sky=this.mesh(this.skyGeo,this.make(sh.skyVert,sh.skyFrag),this.scene);
  this.sky.material.depthWrite=false;this.sky.frustumCulled=false;this.sky.renderOrder=-1;
  let B=new Batch();B.face([-127,0,-85],[127,0,-85],[127,0,192],[-127,0,192],0xffffff);
  this.floor=this.mesh(B.geo(),this.make(sh.floorVert,sh.floorFrag));this.floor.renderOrder=2;
  for(let {x,y,z,size,col} of s.lamps)this.glow(x,y-.145,z,size,col);
  this.markers=w.items.concat(w.supplies).map(a=>this.marker(a));
  this.people=new Map();
  this.beam=this.glow(0,26.26,102.6,14,0xffc884,0);
  this.flare=this.glow(0,0,0,1,0xff9a43,0);
  let ball=new Batch();
  const glass=(a,b,r,c,t=r,mat=11)=>ball.rod([0,a,0],[0,b,0],r,c,mat,16,t);
  glass(-.112,.061,.044,0x2b6848);
  glass(-.108,-.096,.046,0x233c35);
  glass(-.066,.022,.0446,0xd9c69b,.0446,2);
  glass(.003,.018,.045,0x9b3927,.045,0);
  glass(.061,.099,.044,0x568468,.017);
  glass(.099,.157,.017,0x61966b);
  glass(.151,.166,.021,0xa6b8a4,.021,3);
  this.glass=this.mesh(ball.geo(),this.mat);
  this.props=detail(this,w,s);
  this.spheres=Array.from({length:6},()=>{const a=new Batch();a.oval(0,0,0,.149,.126,.149,0xcefc48,9,8);return [this.mesh(a.geo(),this.mat),this.glow(0,0,0,1.28,0xb5ff21)]});
  this.ember=this.glow(0,0,0,6,0xff4a16,0);
  this.drawScatter=scatter(this);
  this.weather(L);this.resize();this.frames=0;this.shake=this.kick=this.light=0;this.stormAt=L===2?2.4:9;
 }
 weather(L){
  const r=rng(708),pts=[];
  for(let i=0;i<([2,3,4,5,7,8].includes(this.world.level)?560:L===0?2600:4320);i++){
   let x=r(29),y=r(10),z=r(29);pts.push(x,y,z,x+.0001,y,z)
  }
  let g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pts,3));
  let mat=new T.ShaderMaterial({uniforms:this.u,transparent:true,depthWrite:false,
   vertexShader:`
   uniform float chapter,uTime,zone;
   uniform vec3 eye;
   varying float alpha;
   void main(){
    vec3 p=position;
    float f=mod(float(gl_VertexID),2.);
    if(zone==6.){
      p+=vec3(1.3*uTime+sin(uTime+p.y),-2.8*uTime,.57*uTime);p.y+=f*.056;p.x-=f*.034;
    }else if(zone==7.){
      p.y+=uTime*2.+f*.15;p.x+=sin(p.z+uTime)*.68+uTime+f*.038;
    }else if(zone!=0.&&zone!=1.&&zone!=9.){
      p+=vec3(sin(p.y+uTime*.7),-.31*uTime,sin(uTime*.43+p.x));
      p.y+=f*.021;
    }else{
      p+=vec3(-3.8,-13.5,.79)*(uTime+f*.013);
    }
    p=mod(p-eye+vec3(14.5,5.,14.5),vec3(29.,10.,29.))-vec3(14.5,5.,14.5);
    alpha=(1.-smoothstep(3.,13.7,length(p)))*smoothstep(.36,1.5,length(p));
    p+=eye;p.z=-p.z;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
   fragmentShader:`uniform float chapter,zone;varying float alpha;
   void main(){gl_FragColor=zone==7.?vec4(1.,.49,.12,alpha):zone==6.?vec4(.92,.97,1.,alpha):zone!=0.&&zone!=1.&&zone!=9.?vec4(1.,.9,.6,alpha*.85):vec4(.78,.87,.93,alpha*.195);}`});
  this.drops=new T.LineSegments(g,mat);this.drops.frustumCulled=false;this.scene.add(this.drops);
  // Soft shafts of light break through the railway canopy.
  if([3,5].includes(this.world.level)){
   let beam=new Batch();
   for(let j=0;j<32;j++){
    let x=r(23)-13,z=7+r(89),w=r(3)+1;
    beam.face([x-w,0,z],[x+w,0,z],[x+8+w*.41,13,z+2],[x+8-w*.41,13,z+2],0xffffff)
   }
   const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v;varying float d;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader:`varying vec2 v;varying float d;void main(){float a=sin(v.x*3.14159);gl_FragColor=vec4(1.,.81,.49,a*a*.158*smoothstep(1.,7.,d)*(.2+v.y));}`});
   this.mesh(beam.geo(),m)
  }
 }
 person(e){
  const mat=this.make(sh.buildingVert,sh.buildingFrag,{PERFORMER:1},{actor:{value:new T.Vector4()},strike:{value:0},animal:{value:e.kind==="skitter"?1:0}});
  let obj=this.mesh(this.actorGeo[e.kind],mat);
  this.people.set(e,obj);return obj
 }
 project(x,y,z){
  let q=vec(x,y,-z).project(this.cam);
  return {x:(.5+q.x*.5)*innerWidth,y:(.5-q.y*.5)*innerHeight,front:q.z>0&&q.z<1}
 }
 draw(dt,reduced,cinematic=false){
  let {cam,world:w,renderer:r,mirror:m,scene,u}=this;
  let p=w.p,t=w.now;this.frames++;
  let zoom=p.scoped?2.5:1;
  if(cam.zoom!==zoom){cam.zoom=zoom;cam.updateProjectionMatrix()}
  this.light=Math.max(0,this.light-dt*1.65);
  if([0,1,9].includes(w.level)&&t>=this.stormAt){this.stormAt=t+11+Math.random()*16;this.light=.52;w.emit("thunder")}
  this.shake=Math.max(0,this.shake-dt*2);this.kick=Math.max(0,this.kick-dt*5.4);
  let bob=reduced?0:Math.min(1,p.speed/3.3);
  let a=reduced?0:this.shake;
  cam.position.set(p.x,p.height+Math.sin(p.walk*2)*.031*bob+.006*Math.cos(t*3.6),-p.z);
  cam.rotation.order="YXZ";
  cam.rotation.set(p.pitch+this.kick*(reduced?.01:.067)+a*.086*Math.sin(66*t),-p.yaw+a*.05*Math.cos(42*t),Math.sin(p.walk)*.013*bob+a*.07*Math.sin(27*t));
  cam.updateMatrixWorld();
  u.eye.value.set(p.x,p.height,p.z);u.uTime.value=t;u.storm.value=this.light;u.flash.value=p.flash*8;
  u.beacon.value=w.level===9&&w.index===3&&!w.siege?1:0;this.beam.material.opacity=u.beacon.value;
  this.flare.position.set(p.x+Math.sin(p.yaw+.17)*1.6,p.height-.16,p.z+Math.cos(p.yaw+.17)*1.6);
  this.flare.material.opacity=p.flash*8;
  this.props.draw(p);
  for(let [i,[a,s]] of this.spheres.entries()){
   const ball=w.spit[i];s.visible=a.visible=!!ball;
   if(ball){a.position.set(ball.x,ball.y,ball.z);s.position.copy(a.position)}
  }
  this.drawScatter(w);
  this.ember.visible=!!w.spark;
  if(w.spark)u.flareLight.value.set(w.spark.x,1.09,w.spark.z,Math.min(1,w.spark.time*1.92)*(.91+.09*Math.cos(t*43)));
  else u.flareLight.value.w=0;
  if(w.spark){this.ember.position.set(w.spark.x,1,w.spark.z);this.ember.material.opacity=Math.min(1.6,w.spark.time*2)}
  for(let o of this.markers){
   let a=o.item,lit=a.type==="candle"&&w.items.indexOf(a)<w.index;
   o.model.visible=!a.upgraded&&!cinematic&&!a.taken&&(!a.label||lit||w.items.indexOf(a)>=w.index);
   o.light.visible=!cinematic&&!a.taken&&(!a.label||a===w.task||lit);
   if(lit)o.light.scale.setScalar(3.2+.21*Math.sin(t*5+a.z));
   o.light.material.opacity=lit?.96+.07*Math.sin(t*6+a.z):.67+.29*Math.sin(t*4+a.z)
  }
  this.glass.visible=!!w.bottle;
  if(w.bottle){
   let b=w.bottle,f=b.t/.72;
   const arc=1-f,x=b.x+Math.sin(b.yaw)*.56-Math.cos(b.yaw)*.217,z=b.z+Math.cos(b.yaw)*.56+Math.sin(b.yaw)*.217;
   this.glass.position.set(x*arc+b.end.x*f,(b.height-.104)*arc+.05*f+6*f*arc,z*arc+b.end.z*f);
   this.glass.rotation.set(.34+f*12,b.yaw,-.21-f*3.6,"YXZ")
  }
  if(w.impact)u.wash.value.set(w.impact.x,w.impact.z,w.now-w.impact.at);
  else u.wash.value.z=9;
  for(let x of u.feet.value)x.z=0;
  w.foes.forEach((e,i)=>{
   const a=this.people.get(e)||this.person(e);
   a.visible=e.down<1&&dist(e,p)<(p.scoped?60:49);
   if(a.visible){
    const fall=Math.min(1,e.down*3.8),kneel=Math.sin(fall*Math.PI);
    const sink=Math.max(0,(e.down-.59)/.41);
    const flop=fall*fall*(2.8-1.8*fall);
    const sway=e.heavy?.027:e.kind==="cantor"?.123:.065;
    a.position.set(e.x,-.055+flop*.16-kneel*.17-sink*sink*.99,e.z);a.rotation.order="YXZ";
    a.rotation.set(.05-flop*1.59-e.hit*.77+e.wind*.54+(e.charge?.29:e.cast?-.13:0),e.face,
      sway*Math.sin(t*3+e.id)*(1-fall)+e.hit*.4+flop*(e.id%2?.46:-.46));
    a.scale.setScalar(e.heavy?1.22:e.kind==="brine"?.94:1.04);
    a.material.uniforms.actor.value.set(e.step,e.freeze?0:e.anger?1:.45,e.hit+(e.cast?(.54+.36*Math.sin(t*20)):0),fall);
    a.material.uniforms.strike.value=e.wind>0?Math.sin(3.14*e.wind/.54):0;
    if(i<12)u.feet.value[i].set(e.x-Math.sin(e.face)*flop*.71,e.z-Math.cos(e.face)*flop*.71,.82*(1-sink))
   }
  });
  if(this.frames%2===1||Math.abs((this.lastYaw||0)-p.yaw)>.012||this.scale>.87){
   this.lastYaw=p.yaw;
   m.copy(cam);m.position.y*=-1;m.rotation.x*=-1;m.rotation.z*=-1;
   this.floor.visible=this.drops.visible=false;
   r.setRenderTarget(this.target);r.render(scene,m);r.setRenderTarget(null);
   this.floor.visible=this.drops.visible=true
  }
  r.render(scene,cam);if(!cinematic&&!p.scoped)this.weapon.draw(w,reduced)
 }
}
