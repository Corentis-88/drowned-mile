import * as T from "three";
import {Batch,TAU} from "./mesh.mjs";
import {cartridge,count} from "./cartridge.mjs";
import {pose,ease,envelope} from "./kinematics.mjs";

const wood=0x985936,leather=0x69493b,sleeve=0xc69244,black=0x28292a,steel=0x737a79,brass=0xe2b55c,glove=0x3c3531;
const decoded=Uint8Array.from(atob(cartridge),c=>c.charCodeAt(0));
const pack=new DataView(decoded.buffer);
function round(b,x,y,z,k){
 const base=b.pos.length/3;
 for(let i=0;i<count;i++){
  const j=i*9,read=n=>pack.getInt16(j+n,true)*.00001;
  const X=read(0),Y=read(2),Z=read(4);
  b.v(x+X*k,y+Y*k,z+Z*k,decoded[j+6]*65536+decoded[j+7]*256+decoded[j+8],0,Math.atan2(Y,X)/TAU+.5,Z*10);
 }
 for(let i=count*9;i<decoded.length;i+=2)b.ids.push(base+pack.getUint16(i,true))
}
function palm(b,s){
 // A reinforced palm, four curled fingers, seams and an opposing thumb.
 b.rod([s*.174,-.46,-.206],[s*.02,-.031,-.033],.097,sleeve,0,22,.054);
 for(let j=0;j<6;j++){
  const u=j*.009;
  b.rod([s*(.02+u*.34),-.04-u,-.036-u*.4],[s*(.017+u*.34),-.028-u,-.031-u*.4],.054+u*.215,j===2?0xb98c5a:0x41332d,0,24)
 }
 b.oval(.018*s,.001,-.005,.041,.05,.057,glove,0,16,.013);
 b.oval(.043*s,.012,-.004,.02,.036,.048,leather,0,12,.01);
 for(let j=0;j<4;j++){
  const z=.047-.023*j,y=.042-j*.005;
  const c=j%2?0x55473e:0x665449;
  b.rod([s*.044,y-.027,z],[s*.04,y+.004,z],.014,c,0,10,.012);
  b.oval(s*.033,y+.005,z,.016,.016,.013,c,0,10);
  b.rod([s*.034,y+.009,z],[s*.004,y+.013,z],.012,c,0,10,.011);
  b.oval(s*.004,y+.012,z,.012,.012,.011,glove,0,10)
 }
 b.rod([-s*.003,.002,-.028],[-s*.039,.032,-.017],.022,glove,0,12,.017);
 b.oval(-s*.038,.043,.002,.017,.017,.039,leather,0,14,.013)
}
function make(i,mat){
 const root=new T.Group(),parts={root},revolver=i===0,shot=i===1,rifle=i===2,bow=i===3,flare=i===4;
 const piece=(name,fn,parent=root)=>{
  const b=new Batch(),bar=(x,y,z,Z,r,c,t=r,n=20)=>b.rod([x,y,z],[x,y,Z],r,c,0,n,t);
  fn(b,bar);
  const o=new T.Mesh(b.geo(),mat);o.frustumCulled=false;parent.add(o);parts[name]=o;return o
 };
 const hinge=parts.hinge=new T.Group();root.add(hinge);
 piece("body",(b,bar)=>{
  if(revolver||flare){
   b.rod([0,-.145,.087],[0,-.011,.157],.034,wood,0,18,.041);
   b.oval(0,-.028,.155,.043,.047,.055,black,0,18);
   b.block(0,-.037,.2,.041,.026,.084,steel);
   for(const side of [-1,1]){
    b.oval(side*.027,-.084,.115,.009,.056,.027,wood,0,14,.028);
    b.rod([side*.034,-.068,.13],[side*.037,-.068,.13],.007,brass,0,14)
   }
   if(revolver){
    bar(0,.017,.266,.535,.022,black,.019);
    bar(0,.017,.269,.309,.03,steel,.024);
    bar(0,.017,.505,.512,.021,steel);
    bar(0,-.014,.281,.437,.012,steel,.01);
    b.block(0,.037,.339,.019,.012,.395,steel);
    b.block(0,.048,.517,.007,.022,.022,black);
    b.block(0,.051,.514,.003,.01,.022,0xffc566);
    b.block(0,-.055,.241,.042,.014,.121,black);
    b.block(0,-.014,.287,.048,.082,.023,steel);
    b.oval(0,-.001,.164,.042,.047,.018,steel,0,24);
    for(let s of [-1,1]){
     b.block(s*.014,.045,.165,.015,.02,.044,black);
     b.block(s*.011,.049,.142,.003,.003,.003,0xe8cf9b);
     bar(.027*s,-.014,.135,.145,.005,brass)
    }
   }else{
    bar(0,0,.13,.175,.051,steel);
    bar(0,0,.127,.137,.042,black);bar(0,0,.126,.13,.023,brass);
    b.block(0,.04,.152,.022,.043,.026,black)
   }
   return
  }
  bar(0,-.067,-.072,.188,.068,wood,.046);
  bar(0,-.047,.16,shot?.33:.631,.045,wood,.029);
  b.block(0,-.01,.208,.061,.048,.148,black);
  for(const s of [-1,1]){
   b.block(s*.032,-.013,.219,.004,.036,.108,steel);
   for(const z of [.178,.231])b.rod([.034*s,-.01,z],[.037*s,-.01,z],.006,brass,0,10)
  }
  if(shot){
   b.block(0,.012,.211,.094,.036,.056,steel);
   for(const s of [-1,1]){
    b.block(s*.029,.035,.193,.011,.033,.017,black);
    bar(.029*s,.042,.179,.194,.004,brass)
   }
   b.block(.011,.034,.209,.012,.012,.064,brass)
  }
  if(rifle){
   bar(0,0,.165,.937,.024,black,.012);
   for(const z of [.291,.44])b.block(0,.025,z,.029,.082,.029,steel);
   bar(0,.066,.265,.582,.029,black);
   bar(0,.066,.228,.309,.036,steel,.029);
   bar(0,.066,.201,.248,.038,black);
   bar(0,.066,.2,.21,.031,0x315466);
   bar(0,.066,.199,.203,.024,0x1b2d32);
   bar(-.015,.078,.198,.201,.006,0x85bec5);
   bar(0,.066,.501,.571,.035,steel,.045);bar(0,.066,.56,.581,.047,black);
   b.rod([0,.066,.369],[.054,.066,.369],.016,steel,0,16);
   b.rod([0,.088,.369],[0,.11,.369],.021,black,0,16);
   b.block(0,.015,.922,.009,.026,.012,black);
   for(const z of [.263,.273,.282,.291,.487])bar(0,.066,z,z+.004,.035,black)
  }
  if(bow){
   b.block(0,-.003,.429,.06,.039,.525,steel);
   for(const s of [-1,1]){
    b.rod([0,-.016,.637],[s*.21,-.018,.683],.027,black,0,12,.016);
    b.rod([s*.21,-.018,.683],[s*.3,0,.54],.016,steel,0,10,.012);
    b.rod([s*.3,-.016,.54],[s*.3,.02,.54],.046,black,0,18);
    b.rod([s*.3,.018,.54],[s*.3,.026,.54],.017,brass,0,12);
    b.block(s*.027,.014,.45,.008,.018,.438,black);
    b.rod([s*.3,.006,.54],[s*.09,.003,.645],.003,leather)
   }
  }
 });
 if(revolver){
  piece("drum",(b,bar)=>{
   bar(0,0,0,.095,.045,steel);
   bar(0,0,-.002,.012,.046,black);
   bar(0,0,-.01,.005,.008,steel);
   for(let n=0;n<6;n++){
    let a=n*TAU/6;
    bar(.028*Math.sin(a),.028*Math.cos(a),-.003,0,.013,0x100e0a);
    b.oval(.042*Math.sin(a),.042*Math.cos(a),.062,.006,.006,.029,0x393e3d,0,10)
   }
  },hinge);
  piece("hammer",(b,bar)=>{
   b.rod([0,0,0],[0,.047,-.033],.012,black,0,12,.01);
   b.block(0,.046,-.034,.026,.011,.022,steel)
  })
 }
 if(shot||flare){
  piece("barrels",(b,bar)=>{
   if(shot){
    bar(0,-.018,.008,.262,.041,wood,.027);
    for(const s of [-1,1]){
     const x=.026*s;
     bar(x,.035,-.08,.59,.026,black,.017);
     bar(x,.035,-.08,.065,.027,steel,.025);
     bar(x,.035,.48,.488,.021,steel);
     bar(x,.035,-.081,-.078,.021,0x121616)
    }
    b.block(0,.052,.252,.008,.012,.67,steel);
    b.oval(0,.061,.567,.004,.007,.004,brass,0,9);
   }else{
    bar(0,.045,-.086,.169,.054,0xd54b1c,.041);
    bar(0,.045,-.086,-.041,.055,steel);
    bar(0,.045,-.087,-.08,.043,0x121617);
    bar(0,.045,.141,.169,.046,black);
    for(let n=0;n<6;n++)bar(0,.045,n*.018,.007+n*.018,.053-n*.0011,0xf98034);
    b.block(0,.093,.126,.011,.024,.016,black)
   }
  },hinge)
 }
 if(rifle){
  piece("bolt",(b,bar)=>{
   bar(0,0,-.078,.029,.02,steel);
   b.rod([0,0,0],[.081,-.035,-.017],.01,steel,0,12);
   b.oval(.081,-.035,-.017,.022,.021,.02,black,0,14)
  });
  piece("mag",(b)=>{b.block(0,0,0,.05,.118,.086,black);for(let j=-1;j<=1;j++)b.block(.025,0,j*.019,.003,.102,.007,steel)})
 }
 if(bow){
  piece("string",b=>{for(let s of [-1,1])b.rod([s*.3,.02,0],[0,.025,-.32],.0033,0xf2e1bc)});
  piece("arrow",(b,bar)=>{
   bar(0,0,0,.584,.006,brass);bar(0,0,.58,.636,.017,steel,.002);
   for(let s of [-1,1])b.block(s*.012,.006,.068,.008,.021,.089,0xd44623)
  })
 }
 piece("right",b=>palm(b,1));
 piece("left",b=>palm(b,-1));
 if(!bow){
  const bullets=(b,bar)=>{
   if(shot){for(const s of [-1,1])round(b,s*.026,0,0,1.38)}
   else if(flare)round(b,0,0,0,2.75);
   else for(let n=0;n<(rifle?1:6);n++){
    const rad=rifle?0:.028,x=rad*Math.sin(n*TAU/6),y=rad*Math.cos(n*TAU/6);
    bar(x,y,0,rifle?.065:.061,.011,brass,.01,12);
    bar(x,y,-.003,.001,.012,0xc99748,.012,12);
    bar(x,y,-.004,0,.005,0x745435,.005,10)
   }
  };
  if(!rifle)piece("ammo",bullets,hinge);
  piece("spent",bullets);
 }
 return parts
}
const vert=`attribute vec3 tint;varying vec3 c,p;varying vec2 st;
void main(){vec4 a=modelViewMatrix*vec4(position,1.);p=a.xyz;c=tint;st=uv;gl_Position=projectionMatrix*a;}`;
const frag=`varying vec3 c,p;varying vec2 st;uniform sampler2D patina;uniform vec3 ambientTint;uniform float fx;
void main(){
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 vec3 L=normalize(vec3(-.6,1.,-.3)),V=normalize(-p);
 float a=abs(dot(L,n)),h=pow(abs(dot(n,normalize(V+L))),22.);
 float rim=pow(1.-abs(dot(V,n)),3.);
 float t=texture2D(patina,.025+fract(st)*.445+vec2(0.,.5)).r;
 if(c.r>c.b*1.65&&c.r<.7)t+=.09*sin(st.x*97.+3.4*sin(st.y*11.+t*.9));
 float steel=1.-smoothstep(.05,.16,abs(c.r-c.b));
 float edge=1.-smoothstep(.0,.044,min(st.y,1.-st.y));
 float nick=smoothstep(.74,.92,texture2D(patina,.01+fract(st*vec2(7.,2.))*.45).r);
 vec3 metal=c*(.49+t)*(.46+.66*a)+vec3(.32,.39,.47)*(h+rim*.3)*(.24+t)*(.41+steel*.84);
 metal+=vec3(1.,.77,.48)*nick*.23;
 metal+=steel*edge*vec3(.24,.23,.21)*(.21+.55*t);
 float thin=texture2D(patina,.04+.4*fract(st*vec2(16.,3.))).g;
 metal+=vec3(1.,.91,.71)*smoothstep(.69,.95,thin)*.25;
 metal*=.7+.32*smoothstep(-.18,-.03,p.y);
 gl_FragColor=vec4(metal*ambientTint+vec3(1.,.5,.14)*fx*.32,1.);
}`;

const starts=[[0,.017,.535],[.026,.006,.909],[0,0,.936],[0,.02,.839],[0,0,.429]];
export class Arms{
 constructor(v){
  this.v=v;this.scene=new T.Scene();
  this.cam=new T.PerspectiveCamera(64,1,.033,3);
  this.u={patina:v.u.atlas,ambientTint:{value:new T.Vector3()},fx:{value:0}};
  this.mat=new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,uniforms:this.u,side:T.DoubleSide});
  this.items=[];this.select(0);this.tip=new T.Vector3()
 }
 select(i){
  if(this.parts===this.items[i]&&this.parts)return;
  if(this.parts)this.scene.remove(this.parts.root);
  this.parts=this.items[i]??=make(i,this.mat);
  this.parts.root.scale.z=-1;this.scene.add(this.parts.root)
 }
 draw(w,calm){
  const {v}=this,p=w.p,i=p.equipped,gun=w.gun;
  this.select(i);
  const a=this.parts,h=a.root,hand=a.left;
  const {r,t,lift,open,draw,load,slide,eject,bolt,strike,string,engaged}=pose(p,gun);
  const step=calm?0:Math.min(1,p.speed/3),kick=v.kick*(calm?.35:1);
  const lower=Math.max(0,p.lower||0),breathe=calm?0:Math.sin(w.now*2.1)*.0024;
  this.u.fx.value=p.flash*8;
  this.u.ambientTint.value.copy(v.u.grade.value).multiplyScalar(1.13+Math.min(.48,v.u.storm.value));
  this.cam.aspect=v.cam.aspect;this.cam.updateProjectionMatrix();
  const compact=i===0||i===4;
  h.position.set((i===3?.204:compact?.145:.166)+step*.01*Math.cos(p.walk)-lift*.023-strike*.083,
   (i===0?-.133:i===4?-.151:i===2?-.19:-.163)+step*.009*Math.sin(p.walk*2)+.022*lift+.018*kick+breathe-lower*.041+strike*.053,
   (compact?-.168:-.163)+kick*.036-lift*.161-strike*.122);
  h.rotation.set(.102+kick*[.147,.14,.088,.041,.127][i]-lift*(compact?.121:.072)-lower*.077,
   .18+lift*(i===0?-.42:i===2?.29:-.08)+strike*.44,-.04+lift*(i===2?.62:-.37)+step*.017*Math.sin(p.walk)+strike*.57);
  a.right.position.set(.014,compact?-.109:-.116,compact?.117:.153);
  a.right.rotation.x=compact?.28:0;
  hand.position.set(-.025,-.09,compact?.157:.467);
  if(compact)hand.rotation.x=.14;
  const offer=envelope(r,.09,.32,.7,.925),dip=envelope(r,.03,.24,.38,.59)+envelope(r,.651,.783,.79,.94);
  const fly=a.spent;
  if(i===0){
   a.hinge.position.set(-.098*open,-.002-.024*open,.176);
   a.drum.rotation.z=(6-p.rounds-ease(.125,0,t))*TAU/6;
   a.hammer.position.set(0,-.013,.144);a.hammer.rotation.x=.22-.67*envelope(t,0,.077,.152,.24);
   const next=envelope(r,.333,.375,.67,.7);
   const pass=next*(1-ease(.38,.504,r));
   a.ammo.visible=engaged||next>.02;
   a.ammo.position.set(-.164*pass,-.236*pass,-.004-(1-load)*next*.108);
   a.ammo.rotation.z=a.drum.rotation.z;
   hand.position.set(-.034-.093*offer-.164*pass,-.109-.105*dip*(1-next)+.043*draw-.236*pass,.14-.063*(1-load)*draw);
   fly.visible=eject>0&&eject<1;
   fly.position.set(-.104-eject*.38,-.02+eject*(.25-eject*.93),.174-eject*.185);
   fly.rotation.set(.5*eject,.87*eject,3.7*eject)
  }else if(i===1||i===4){
   const flare=i===4,base=flare?.26:.32,ax=flare?.042:.035,z=flare?-.092:-.084;
   a.hinge.position.set(0,flare?-.043:-.03,base);
   a.hinge.rotation.x=open*(flare?.68:.586);
   const entering=envelope(r,.329,.355,.651,.669);
   a.ammo.visible=engaged||entering>.02;
   const slideIn=1-ease(.355,.539,r),carry=entering*slideIn;
   const feed=z-(1-load)*entering*(flare?.117:.105);
   const phi=a.hinge.rotation.x;
   const ca=Math.cos(phi),sa=Math.sin(phi);
   const offset=-.29*carry;
   a.ammo.position.set(-.247*carry,ax+ca*offset,feed-sa*offset);
   const by=a.hinge.position.y+ca*ax-sa*feed+offset;
   const bz=base+sa*ax+ca*feed;
   const grip=envelope(r,.321,.38,.65,.79);
   hand.position.set(-.029-.012*offer-.247*carry-.07*dip*(1-grip),
    -.1+grip*(by+.047)-.15*dip*(1-grip),(flare?.16:.446)*(1-grip)+(bz+.013)*grip);
   hand.rotation.x=-.11*open;
   fly.visible=eject>0&&eject<1;
   fly.position.set(-.56*eject,.052+eject*(.38-eject*1.18),base-.042-eject*.251);
   fly.rotation.set(.58+eject*4,eject*1.6,-eject*3)
  }else if(i===2){
   a.bolt.position.set(0,.002,.332-slide*.124);
   a.bolt.rotation.z=1.09*envelope(t,.055,.167,.439,.554);
   a.mag.position.set(0,-.101-.103*draw,.345);
   hand.position.set(-.038,-.1-.016*offer-.103*draw,.469-.125*offer);
   a.right.position.set(.014+.062*slide,-.116+slide*.067,.153+.092*slide);
   fly.visible=bolt>0&&bolt<1;
   fly.position.set(.039+bolt*.394,.02+bolt*(.377-bolt*.61),.25-bolt*.189);
   fly.rotation.set(bolt*8,bolt*3,bolt)
  }else{
   a.string.position.z=.54;a.string.scale.z=Math.max(.035,1-string);
   a.arrow.visible=engaged||r>.43;
   a.arrow.position.set(0,.026+draw*.056*(1-load),.22+draw*.094*(1-load));
   hand.position.set(-.034,-.099+.079*offer,.458-.22*offer*(1-string))
  }
  const renderer=v.renderer;
  renderer.autoClear=false;renderer.clearDepth();renderer.render(this.scene,this.cam);renderer.autoClear=true;
  this.tip.fromArray(starts[i]).applyMatrix4(h.matrixWorld).project(this.cam)
 }
}
