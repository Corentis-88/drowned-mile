import * as T from "three";
export const TAU=Math.PI*2;
export function rng(seed){
 return (n=1)=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return n*seed/4294967296}
}
const vec=a=>new T.Vector3(...a);
const defaultUV=[0,0,1,0,1,1,0,1];
// Material slots: paint, brick, concrete, steel, timber, moss, canopy, shrubs,
// stencils, light, corroded paint, glazing. Batch opaque surfaces into one draw.
export class Batch{
 constructor(){this.pos=[];this.col=[];this.st=[];this.info=[];this.ids=[];this.joint=0}
 v(x,y,z,c,t,u,v,k=1){
  this.pos.push(x,y,z);this.col.push((c>>16)*k/255,((c>>8)&255)*k/255,(c&255)*k/255);
  this.st.push(u,v);this.info.push(t,this.joint)
 }
 face(a,b,c,d,C,t=0,uv=defaultUV,k=1){
  let j=this.pos.length/3;
  for(const [i,p] of [a,b,c,d].entries())this.v(...p,C,t,uv[i*2],uv[i*2+1],k);
  this.ids.push(j,j+1,j+2,j,j+2,j+3)
 }
 block(x,y,z,w,h,d,c,t=0,rep=0){
  let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,u=y+h/2,f=y-h/2;
  let uv=(w,h)=>rep?[0,0,w/rep,0,w/rep,h/rep,0,h/rep]:defaultUV;
  this.face([a,f,l],[b,f,l],[b,u,l],[a,u,l],c,t,uv(w,h),.91);
  this.face([b,f,r],[a,f,r],[a,u,r],[b,u,r],c,t,uv(w,h),.76);
  this.face([a,f,r],[a,f,l],[a,u,l],[a,u,r],c,t,uv(d,h),.84);
  this.face([b,f,l],[b,f,r],[b,u,r],[b,u,l],c,t,uv(d,h),.69);
  this.face([a,u,l],[b,u,l],[b,u,r],[a,u,r],c,t,uv(w,d),1.23);
  if(f>.02)this.face([b,f,l],[a,f,l],[a,f,r],[b,f,r],c,t,uv(w,d),.52)
 }
 rod(A,B,r,c,t=0,n=6,end=r){
  const a=vec(A),b=vec(B),d=b.clone().sub(a).normalize();
  let u=new T.Vector3(0,1,0);if(Math.abs(d.y)>.96)u.set(1,0,0);
  let v=d.clone().cross(u).normalize();u=v.clone().cross(d);
  let j=this.pos.length/3;
  for(let i=0;i<=n;i++){
   let q=i*TAU/n,m=u.clone().multiplyScalar(Math.cos(q)).addScaledVector(v,Math.sin(q));
   const light=.80+.24*m.y-.11*m.x;
   this.v(...a.clone().addScaledVector(m,r).toArray(),c,t,i/n,0,light);
   this.v(...b.clone().addScaledVector(m,end).toArray(),c,t,i/n,1,light);
   if(i>0){let k=j+i*2;this.ids.push(k-2,k,k+1,k-2,k+1,k-1);if(i>1)this.ids.push(j,k-2,k,j+1,k+1,k-1)}
  }
 }
 oval(x,y,z,w,h,d,c,t=0,n=9,lean=0){
  let k=this.pos.length/3,m=Math.max(4,n>>1);
  for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
   let a=i*Math.PI/m,b=j*TAU/n,X=Math.cos(b)*Math.sin(a),Z=Math.sin(b)*Math.sin(a),Y=-Math.cos(a);
   this.v(x+w*X,y+h*Y,z+d*Z+Y*lean,c,t,j/n,i/m,.81+.28*Y-.18*X-.08*Z);
   if(j*i){let l=k+i*(n+1)+j;this.ids.push(l,l-1,l-n-1,l-1,l-n-2,l-n-1)}
  }
 }
 geo(){
  const g=new T.BufferGeometry();
  for(const [name,data,itemSize] of [["position",this.pos,3],["tint",this.col,3],["uv",this.st,2],["info",this.info,2]])
   g.setAttribute(name,new T.Float32BufferAttribute(data,itemSize));
  g.setIndex(this.ids);g.computeBoundingSphere();return g
 }
}
export function hollow(big){
 const b=new Batch(),rand=rng(big?90:45);
 const flesh=0x999078,coat=big?0x71543b:0x464e44,wet=0x1f2b28,rag=0x313c32;
 b.oval(0,.91,0,.206,.245,.146,wet,10);
 b.oval(0,1.21,.045,big?.361:.243,.373,.17,coat,10,14,.076);
 b.oval(0,1.39,.12,.3,.18,.18,rag,5,12);
 b.rod([0,1.4,.14],[0,1.56,.23],.1,flesh,2,9,.08);
 // Broad bone brow, hollow eye sockets, inset jaws. The mouth opens on a lunge.
 b.oval(0,1.612,.257,.156,.189,.17,0x665540,3,20,.037);
 const base=b.pos.length/3,cols=24,rows=20;
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
  const u=j/cols,v=i/rows,a=(u-.5)*3.47,y=v*2-1,X=Math.cos(a);
  const side=Math.sin(a),eye=Math.exp(-Math.pow((Math.abs(u-.5)-.209)*10,2)-Math.pow((v-.715)*13,2)),
    hollow=Math.exp(-Math.pow((u-.5)*7,2)-Math.pow((v-.279)*10,2)),
    nose=Math.exp(-Math.pow((u-.5)*14,2)-Math.pow((v-.562)*8,2));
  const width=.158*(1-.12*y*y-.28*Math.pow(Math.min(0,y),2)-.28*Math.pow(Math.max(0,y),6));
  const depth=.178*Math.sqrt(1-.6*y*y)*X-.032*eye-.036*hollow+.022*nose+.004*Math.sin(a*14+y*6);
  b.v(side*width,1.602+y*.165+.029*Math.pow(v,6)*X-.039*side*side*Math.pow(v,4),.28+depth-.049*Math.pow(v,10), big?0xffdac1:0xf3f4ee,14,.006+u*.988,.009+v*.982,
   (.71+.32*X+.073*y-side*.143)*(.66+.34*Math.min(1,v*8)));
  if(i*j){let k=base+i*(cols+1)+j;b.ids.push(k,k-1,k-cols-1,k-1,k-cols-2,k-cols-1)}
 }
 // Barnacle ridges on the crown and kelp falling from the temples.
 for(let i=0;i<37;i++){
  const a=rand(TAU),r=.009+rand(.018),x=.126*Math.sin(a);
  const h=1.757+rand(.041)-.037*Math.abs(Math.sin(a));
  b.rod([x*.66,h-.074,.29+.068*Math.cos(a)],[x*.86,h,.296+.09*Math.cos(a)],r,0xa59978,10,6,r*.59);
 }
 for(let j=0;j<17;j++){
  const a=rand(TAU),k=.06+rand(.049),x=k*Math.sin(a),z=.29+k*Math.cos(a);
  b.rod([x*.91,1.706,z],[x*1.24,1.756+rand(big?.126:.057),z-.054],.026,0x654e38,3,5,.002)
 }
 for(let s of [-1,1])for(let i=0;i<23;i++){
  const x=s*(.138+rand(.033)),z=.167+rand(.168),h=1.615+rand(.097),r=.006+rand(.015);
  const c=i%3?0x564628:0x39372e,t=[x*1.11,h-.123,z+.024];
  b.rod([x*.82,h,z],t,r,c,3,5,r*.81);
  b.rod(t,[x*1.34,h-.23-rand(.32),z+.1*rand()],r*.84,c,3,5,.0014)
 }
 for(let side of [-1,1]){
  const x=side*.113;
  b.joint=side;
  b.rod([x,.95,0],[x*1.21,.52,.046],.115,rag,10,9,.084);
  b.oval(x*1.21,.52,.046,.085,.09,.09,wet,10);
  b.rod([x*1.21,.52,.034],[x*1.37,.114,-.034],.088,wet,10,9,.061);
  b.oval(x*1.37,.093,.012,.081,.09,.167,0x262623,10);
  b.joint=side*2;
  const sh=side*(big?.318:.249),el=side*.36;
  b.oval(sh,1.389,.12,.137,.141,.141,coat,10);
  b.rod([sh,1.39,.124],[el,1.032,.083],.114,coat,10,10,.078);
  b.rod([el,1.063,.083],[el*1.11,.703,.292],.089,flesh,10,10,.047);
  b.oval(el*1.11,.688,.3,.061,.094,.056,flesh,2);
  for(let i=-2;i<=2;i++)b.rod([el*1.11+i*.019,.655,.314],[el*1.04+i*.03,.538+Math.abs(i)*.022,.34+rand(.06)],.013,flesh,10,5,.005);
  b.joint=0;
  for(let i=0;i<45;i++){
   let x=rand(.39)*side,z=.088+rand(.27),y=1.43+rand(.126)-Math.abs(x)*.33;
   if(i%4===0)b.oval(x,y,z,.069,.06,.067,0x544933,3,7);
   b.rod([x,y,z],[x*1.28,y-.1-rand(.62),z-.07],.007+rand(.028),i%2?0x3c3c2b:0x524932,3,4,.002)
  }
 }
 return b.geo()
}