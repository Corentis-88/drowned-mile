import * as T from "three";
import {Batch} from "./mesh.mjs";
// Local first person rig. The action works in camera coordinates, isolated from world depth.
const wood=0x8c5732,leather=0x503d2d,sleeve=0xc6984b,black=0x292a28,steel=0x666965,brass=0xe1ac5c,glove=0x393730;
function model(i){
 const b=new Batch(),bar=(x,y,z,Z,r,c,t=r)=>b.rod([x,y,z],[x,y,Z],r,c,0,18,t);
 const wrist=(x,y,z,s)=>{
  b.rod([x+s*.06,y-.18,z-.14],[x,y,z],.068,sleeve,0,15,.046);
  b.rod([x+s*.009,y-.034,z-.036],[x,y,z],.054,leather,0,14,.051);
  b.oval(x,y+.018,z+.024,.049,.055,.063,glove,0,16,.012);
  for(let j=0;j<4;j++)b.oval(x+s*.027,y+.048,z-.006+j*.023,.026,.031,.013,j%2?0x49453f:0x3b3b36,0,12)
  b.oval(x-s*.025,y+.066,z+.008,.021,.02,.052,0x896950,0,10,.015)
 };
 wrist(.02,-.106,.172,1);
 if(i!==4)wrist(-.041,-.096,.456,-1);
 if(i===1){
  bar(0,-.052,-.12,.26,.072,wood,.041);bar(0,-.025,.27,.58,.046,wood,.031);
  for(let s of [-1,1]){
   bar(.026*s,.006,.243,.91,.027,black,.019);
   bar(.026*s,.006,.255,.36,.028,steel,.026);
   bar(.026*s,.006,.74,.753,.022,steel);
   b.oval(.026*s,.006,.238,.027,.027,.018,steel,0,16);
   b.block(.029*s,.032,.224,.01,.027,.013,black)
  }
  b.block(0,.026,.565,.008,.011,.67,steel);b.oval(0,.036,.89,.004,.006,.004,brass)
 }else if(i===2){
  bar(0,-.056,-.06,.612,.069,wood,.029);bar(0,0,.146,.957,.023,black,.012);
  for(let z of [.26,.41])b.block(0,.03,z,.029,.08,.028,steel);
  bar(0,.071,.219,.56,.028,black);bar(0,.071,.179,.267,.037,steel,.03);
  bar(0,.071,.174,.20,.034,black);bar(0,.071,.172,.175,.026,0x254b57);
  bar(0,.071,.48,.551,.036,steel,.049);bar(0,.071,.537,.559,.05,black);
  b.rod([0,.08,.35],[.052,.08,.35],.016,steel);b.rod([0,.106,.35],[0,.124,.35],.024,black);
  b.rod([0,0,.314],[.079,-.048,.272],.009,steel);b.oval(.079,-.048,.272,.019,.019,.019,black);
  b.block(0,.012,.936,.007,.025,.013,black)
 }else if(i===3){
  bar(0,-.055,-.12,.684,.069,wood,.034);
  b.block(0,-.005,.442,.058,.037,.514,steel);
  for(let s of [-1,1]){
   b.rod([0,-.016,.638],[s*.21,-.018,.684],.026,black,0,12,.016);
   b.rod([s*.21,-.018,.684],[s*.3,0,.54],.016,steel,0,10,.012);
   b.rod([s*.3,-.016,.54],[s*.3,.02,.54],.048,black,0,18);
   b.rod([s*.3,.006,.54],[0,.023,.22],.0035,0xd3c492);
   b.rod([s*.3,.006,.54],[-s*.3,.006,.54],.002,leather);
   b.block(s*.027,.014,.45,.008,.018,.438,black);
   b.block(s*.013,.028,.284,.009,.027,.084,0xb44224)
  }
  bar(0,.022,.214,.815,.006,brass);bar(0,.022,.813,.863,.018,steel,.002)
 }else{
  b.rod([0,-.134,.14],[0,0,.22],.039,black,0,12,.034);
  bar(0,0,.172,.418,.055,0xec5514,.045);bar(0,0,.179,.223,.055,steel);
  bar(0,0,.397,.426,.047,black);b.oval(0,0,.173,.055,.055,.014,steel,0,24);
  b.oval(0,0,.16,.041,.041,.008,black,0,20);
  b.oval(0,0,.152,.017,.017,.006,brass,0,18);
  b.block(0,.022,.145,.014,.078,.014,steel);
  for(let n=0;n<5;n++)bar(0,0,.273+n*.019,.28+n*.019,.054-n*.0005,0xe68134);
  b.block(0,.055,.38,.011,.021,.016,black);b.block(0,.047,.184,.029,.046,.021,steel)
 }
 return b.geo()
}
const vert=`attribute vec3 tint;varying vec3 c,p;varying vec2 st;
void main(){vec4 a=modelViewMatrix*vec4(position,1.);p=a.xyz;c=tint;st=uv;gl_Position=projectionMatrix*a;}`;
const frag=`varying vec3 c,p;varying vec2 st;uniform sampler2D patina;uniform vec3 ambientTint;uniform float fx;
void main(){
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 vec3 L=normalize(vec3(-.6,1.,-.3)),V=normalize(-p);
 float a=abs(dot(L,n)),h=pow(abs(dot(n,normalize(V+L))),22.);
 float t=texture2D(patina,.025+fract(st)*.445+vec2(0.,.5)).r;
 if(c.r>c.b*1.65&&c.r<.7)t+=.09*sin(st.x*97.+3.4*sin(st.y*11.+t*.9));
 vec3 metal=c*(.54+t)*(.48+.72*a)+vec3(.25,.31,.36)*h*(.4+t);
 gl_FragColor=vec4(metal*ambientTint+vec3(1.,.5,.14)*fx*.32,1.);
}`;
export class Arms{
 constructor(v){
  this.v=v;this.scene=new T.Scene();
  this.cam=new T.PerspectiveCamera(64,1,.033,3);
  this.u={patina:v.u.atlas,ambientTint:{value:new T.Vector3()},fx:{value:0}};
  const mat=new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,uniforms:this.u,side:T.DoubleSide});
  this.hand=new T.Mesh(model(1),mat);this.geo={1:this.hand.geometry};this.hand.scale.z=-1;this.hand.frustumCulled=false;this.scene.add(this.hand)
 }
 draw(w,calm){
  const {hand:h,v}=this,p=w.p,i=p.equipped;
  if(!i)return;
  h.geometry=this.geo[i]||(this.geo[i]=model(i));
  const lift=p.reload?Math.sin(p.reload/w.gun.reload*Math.PI):0;
  const step=calm?0:Math.min(1,p.speed/3);
  const kick=v.kick*(calm?.35:1);
  this.u.fx.value=p.flash*8;this.u.ambientTint.value.copy(v.u.grade.value);
  this.cam.aspect=v.cam.aspect;this.cam.updateProjectionMatrix();
  h.position.set((i===3?.22:i===4?.201:.192)+step*.009*Math.cos(p.walk),(i===4?-.144:-.179)+step*.008*Math.sin(p.walk*2)-.127*lift+.02*kick,-.168+kick*.037);
  h.rotation.set(.102+kick*(i===1?.128:.078)-lift*.32,.167,-.041-lift*.55);
  const r=v.renderer;r.autoClear=false;r.clearDepth();r.render(this.scene,this.cam);r.autoClear=true
 }
}