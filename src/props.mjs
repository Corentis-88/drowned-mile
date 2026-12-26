import * as T from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";
// One local GLB per type. Share geometry, cull distant groups and retain only current assets.
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const lib=new Map();
function asset(name){
 if(!lib.has(name)){
  const entry={time:performance.now()};
  entry.ready=loader.loadAsync("assets/props/"+name+".glb").then(g=>{
   const bounds=new T.Box3().setFromObject(g.scene);
   const size=bounds.getSize(new T.Vector3());
   g.scene.position.sub(bounds.getCenter(new T.Vector3()));g.scene.position.y+=size.y*.5;
   g.scene.traverse(o=>{if(o.isMesh){
    // The tiny lamp lenses otherwise trigger a second view of the entire
    // scene for transmission, repeated inside the water reflection as well.
    if(o.material.transmission>0){
     o.material.transmission=0;o.material.transparent=false;o.material.opacity=1;
     o.material.color.setHex(0xead7ae);o.material.emissive.setHex(0xffd292);
     o.material.emissiveIntensity=.63;o.material.metalness=.28;
     o.material.side=T.FrontSide
    }else o.material.side=T.DoubleSide;
    if(o.material.transparent){o.material.alphaTest=.38;o.material.transparent=false}
    o.material.roughness=Math.max(.26,o.material.roughness)
   }});
   return entry.data={model:g.scene,size}
  }).catch(err=>{lib.delete(name);console.warn("Prop unavailable",name,err);return null});
  lib.set(name,entry)
 }
 return lib.get(name).ready
}
function release(entry){
 entry.data?.model.traverse(o=>{
  if(!o.isMesh)return;
  for(let t of Object.values(o.material))if(t?.isTexture)t.dispose();
  o.material.dispose();o.geometry.dispose()
 })
}
export function detail(v,w,s){
 let L=w.level,R=w.c.width;
 const group=new T.Group(),pins=[],uses=[];
 v.scene.add(group);
 const tint=v.u.grade.value,light=new T.HemisphereLight(new T.Color(tint.x,tint.y,tint.z),0x616759,1.53);
 const sun=new T.DirectionalLight([4,7,8].includes(L)?0xffa469:0xfff0cc,1.57);
 sun.position.set(-4,8,-3);group.add(light,sun);
 const dark=[2,4,7,8,9].includes(L);if(dark){light.intensity=1.09;sun.intensity=.82}
 const fog=v.u.haze.value;v.scene.fog=new T.Fog(new T.Color(fog.x,fog.y,fog.z).convertSRGBToLinear(),12,40);
 function put(name,x,y,z,size,angle=0,depth=24,ref=null,aspect=null){
  uses.push({name,x,y,z,size,angle,depth,ref,aspect})
 }
 for(let a of w.items){
  const name=({switch:L===3?"portable_generator":"power_box_01",pump:"portable_generator",cool:"power_box_01",winch:"power_box_01",crane:"power_box_01",valve:"power_box_01",fuel:"metal_toolbox",keys:"metal_toolbox",chain:"metal_toolbox",flare:"metal_toolbox",flarelit:"portable_searchlight",beacon:"portable_searchlight"})[a.type];
  if(name)put(name,a.x+(a.x>0?-.99:.99),name==="metal_toolbox"?.733:.04,a.z,name==="metal_toolbox"?.77:1.57,0,28,a);
 }
 for(let q of w.blocks){
  const {x,z,type}=q;
  if(type==="rock")put("rock_moss_set_01",x,-.25,z,q.w*1.25,z*.31,32);
  if(type==="bed")put("fern_02",x,.68,z,3.22,z,23);
  if(type==="pine")put("fir_sapling",x,.01,z,5.53,z,23);
  if(type==="stall")put(L===8?"barrel_03":"plastic_crate_01",x+.56,.94,z,.92,x,16);
  if(type==="crate")put("wooden_crate_02",x,1.48,z,.71,x,14);
  if(type==="ice")put("plastic_crate_01",x,.92,z,1.05,x,16);
  if(type==="bar"&&L!==9)put("concrete_road_barrier",x,.01,z-.24,Math.min(q.w,4.5),0,19);
 }
 for(let i=0;i<5;i++){
  const side=i%2?1:-1,z=6+i*14;
  if(L===0){
   put("street_lamp_01",side*(R-1.24),0,z+1,6,side*1.57);
   put("grass_medium_01",side*(R-3),0,z,1.91,z,15)
  }
  if([0,1,3,7,9].includes(L))put("barrel_03",side*(R-.82),.01,z,1.14,z);
  if([1,8,9].includes(L))put("coast_rocks_05",-side*(R+1.7),-.6,z+1,5.6,z,37);
  if([1,8].includes(L))put("modular_wooden_pier",side*(R+3.43),-.65,z,6,0,30);
  if([1,8,7].includes(L))put("wooden_barrels_01",side*(R-1.1),.01,z+5,1.46,z,18);
  if([2,3].includes(L))put("hanging_industrial_lamp",side*3.25,4.6,z,1.65,0,27);
  if([2,4,7].includes(L))put("industrial_wall_lamp",side*(R-.42),2.2,z,.94,side*1.57,20);
  if([5,6].includes(L)){
   put("tree_stump_01",-side*(R-1.4),-.15,z+2,2.4,z,18);
   put("dead_tree_trunk",side*(R-2.12),-.34,z,4.6,z,19)
  }
  if(L===5)put("flower_ursinia",side*(R-3),.01,z,1.89,z,16)
 }
 if(L===5)put("flower_ursinia",10,.67,34,1.64,0,22);
 const need=new Set(uses.map(a=>a.name));
 for(let [k,e] of lib)if(!need.has(k)&&e.data){release(e);lib.delete(k)}
 const ready=Promise.all([...need].map(async name=>{
  const data=await asset(name);
  if(v.world!==w||!data)return;
  // Warm every material once, including prop types initially behind the camera.
  // A previously unseen surface otherwise compiles on the first step into view.
  data.model.traverse(m=>{
   if(!m.isMesh)return;
   for(const t of Object.values(m.material))if(t?.isTexture)v.renderer.initTexture(t);
  });
  v.renderer.setRenderTarget(v.target);
  v.renderer.compile(data.model,v.cam,v.scene);
  v.renderer.setRenderTarget(null);
  v.renderer.compile(data.model,v.cam,v.scene);
  for(let o of uses.filter(i=>i.name===name)){
   let m=new T.Group();m.add(data.model.clone(true));m.rotation.y=o.angle;
   m.position.set(o.x,o.y,-o.z);m.scale.setScalar(o.size/Math.max(...data.size.toArray()));
   group.add(m);pins.push({...o,m});
   if(o.ref)o.ref.upgraded=true;
  }
 }));
 return {group,ready,draw(p){
  for(let o of pins)o.m.visible=(!o.ref||!["chain","flare","fuel","keys"].includes(o.ref.type)||w.items.indexOf(o.ref)>=w.index)&&((p.x-o.x)**2+(p.z-o.z)**2<o.depth**2)
 }}
}