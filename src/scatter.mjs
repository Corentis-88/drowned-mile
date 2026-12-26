import * as T from "three";
import {rng} from "./mesh.mjs";

// One reusable draw for ballistic fragments. The simulation owns origins and timing.
// kind 0 water, 1 surface impact, 2 flare, 3 glass, 4 snow, 5 a submerged footstep.
export function scatter(view){
 const data=[],random=rng(4022);
 for(let slot=0;slot<6;slot++)for(let n=0;n<46;n++){
  const a=random(Math.PI*2),r=.28+random(.83);
  for(let end of [0,1])data.push(Math.sin(a)*r,random(),Math.cos(a)*r,slot,end,random(.12))
 }
 const geo=new T.BufferGeometry(),arr=new T.InterleavedBuffer(new Float32Array(data),6);
 geo.setAttribute("position",new T.InterleavedBufferAttribute(arr,3,0));
 geo.setAttribute("params",new T.InterleavedBufferAttribute(arr,3,3));
 const origin=Array.from({length:6},()=>new T.Vector4(0,0,0,-9));
 const kind=new Float32Array(6);
 const mat=new T.ShaderMaterial({uniforms:{origin:{value:origin},kind:{value:kind},grade:view.u.grade},
  transparent:true,depthWrite:false,vertexShader:`
  uniform vec4 origin[6];
  uniform float kind[6];
  uniform vec3 grade;
  attribute vec3 params;
  varying vec4 light;
  void main(){
   int i=int(params.x);
   vec4 o=origin[i];
   float f=kind[i],end=params.y;
   if(o.w<0.||o.w>1.28){gl_Position=vec4(2.,2.,2.,1.);light=vec4(0.);return;}
   bool spark=f>.5&&f<2.5;
   bool foot=f>4.5;
   float t=max(0.,o.w-end*(spark?.034:.014));
   float k=foot?.36:(f==2.?1.55:1.);
   vec3 p=o.xyz;
   p.xz+=position.xz*t*(spark?4.:2.2)*k;
   p.y+=k*(1.1+position.y*2.75)*t-5.25*t*t;
   float life=(1.-smoothstep(.014,.06+position.y,t))*smoothstep(-.06,.019,p.y);
   vec3 rgb=f==3.?vec3(.36,.97,.76):f>3.5&&f<4.5?vec3(1.):vec3(.76,.88,.98);
   light=vec4(spark?vec3(1.,.36+.53*position.y,.098):rgb*grade,(spark?.97:foot?.35:.7)*life*(1.-end*.65));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,fragmentShader:`
  varying vec4 light;
  void main(){gl_FragColor=light;}`});
 const obj=new T.LineSegments(geo,mat);
 obj.frustumCulled=false;
 view.root.add(obj);
 return w=>{
  for(let i=0;i<6;i++){
   const b=w.traces[i];
   if(!b){origin[i].w=-9;continue}
   origin[i].set(b.x,b.y,b.z,w.now-b.at);kind[i]=b.kind
  }
 }
}
