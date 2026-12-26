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
export function hollow(kind){
 const big=kind==="diver",skit=kind==="skitter",bell=kind==="cantor",swamp=kind==="brine";
 const map=({listener:14,skitter:16,cantor:17,brine:18,diver:19})[kind];
 const b=new Batch(),rand=rng(big?90:45);
 const flesh=swamp?0x919e40:bell?0xb45a41:0x999078,coat=big?0xb58b58:bell?0x9d3725:swamp?0x546f28:0x464e44,wet=0x1f2b28,rag=0x313c32;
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
  b.v(side*width*(big?1.24:bell?1.21:1),1.602+y*.165+.029*Math.pow(v,6)*X-.039*side*side*Math.pow(v,4),.28+depth-.049*Math.pow(v,10), big?0xffdac1:0xf3f4ee,map,.006+u*.988,.009+v*.982,
   (.71+.32*X+.073*y-side*.143)*(.66+.34*Math.min(1,v*8)));
  if(i*j){let k=base+i*(cols+1)+j;b.ids.push(k,k-1,k-cols-1,k-1,k-cols-2,k-cols-1)}
 }
 // Barnacle ridges on the crown and kelp falling from the temples.
 for(let i=0;i<37;i++){
  const a=rand(TAU),r=.009+rand(.018),x=.126*Math.sin(a);
  const h=1.757+rand(.041)-.037*Math.abs(Math.sin(a));
  b.rod([x*.66,h-.074,.29+.068*Math.cos(a)],[x*.86,h,.296+.09*Math.cos(a)],r,0xa59978,10,6,r*.59);
 }
 for(let j=0;j<(big?0:17);j++){
  const a=rand(TAU),k=.06+rand(.049),x=k*Math.sin(a),z=.29+k*Math.cos(a);
  b.rod([x*.91,1.706,z],[x*1.24,1.756+rand(big?.126:.057),z-.054],.026,0x654e38,3,5,.002)
 }
 for(let s of [-1,1])for(let i=0;i<(big||skit?0:23);i++){
  const x=s*(.138+rand(.033)),z=.167+rand(.168),h=1.615+rand(.097),r=.006+rand(.015);
  const c=i%3?0x564628:0x39372e,t=[x*1.11,h-.123,z+.024];
  b.rod([x*.82,h,z],t,r,c,3,5,r*.81);
  b.rod(t,[x*1.34,h-.23-rand(.32),z+.1*rand()],r*.84,c,3,5,.0014)
 }
 for(let side of [-1,1]){
  if(big){
   b.rod([0,1.35,.12],[0,1.49,.13],.272,0xad7244,3,16,.224);
   b.rod([side*.205,1.14,-.18],[side*.205,1.76,-.18],.116,0x925736,3,10);
   b.rod([side*.19,1.58,.245],[side*.31,1.44,.16],.052,0x967447,3);
   b.oval(side*.34,1.41,.09,.17,.17,.2,0xa77141,3,12);
   b.rod([side*.19,1.4,.263],[side*.116,.976,.182],.036,0x372a20,10,8);
   b.block(side*.15,1.17,.24,.094,.071,.032,0x977149,3);
   b.oval(side*.199,1.491,.319,.042,.051,.069,0xcd893e,3,9);
   for(let i=0;i<6;i++)b.oval(side*(.09+i*.034),1.362,.373-i*.013,.011,.011,.014,0xd4b68b,3,6);
   if(side>0){
    b.oval(0,.993,0,.317,.068,.167,0x423522,3,14);
    b.block(0,.985,.175,.126,.077,.025,0xbb9155,3);
    b.oval(0,1.248,.215,.087,.093,.037,0x342c1d,3,13);
    b.oval(0,1.248,.248,.061,.061,.012,0xe1c291,3,14);
    b.rod([0,1.248,.263],[.03,1.286,.263],.008,0x2c2018,3,5)
   }
  }
  if(bell)for(let i=0;i<8;i++){
   const y=1.26+.055*i,tip=[side*(.57-.022*i),y+.22,.22];
   b.face([side*.1,1.33,.23],tip,[tip[0],tip[1]+.072,.17],[side*.13,1.63,.14],i%2?0xc54122:0x912015,10);
   b.rod([side*.06,1.3,.13],tip,.017,0xfca241,3,5,.004)
  }
  if(swamp)for(let i=0;i<22;i++){
   const rad=.035+rand(.067);
   b.oval(side*(.21+rand(.13)),1.25+rand(.41),rand(.25),rad,rad*1.45,rad,i%6?0x979831:0x96ad21,i%6?3:9,8)
  }
  const x=side*.113;
  b.joint=side;
  b.rod([x,.95,0],[x*1.21,.52,.046],.115,rag,10,9,.084);
  b.oval(x*1.21,.52,.046,.085,.09,.09,wet,10);
  b.rod([x*1.21,.52,.034],[x*1.37,.114,-.034],.088,wet,10,9,.061);
  b.oval(x*1.37,.093,.012,.081,.09,.167,0x262623,10);
  if(big){
   b.oval(x*1.2,.738,.049,.145,.268,.135,0x49423a,10,10);
   b.oval(x*1.26,.521,.11,.097,.117,.063,0x997548,3,9);
   b.rod([x*1.34,.354,.002],[x*1.35,.139,-.026],.107,0x453e36,3,9,.096)
  }
  b.joint=side*2;
  const sh=side*(big?.318:.249),el=side*.36;
  b.oval(sh,1.389,.12,.137,.141,.141,coat,10);
  b.rod([sh,1.39,.124],[el,1.032,.083],.114,coat,10,10,.078);
  b.rod([el,1.063,.083],[el*1.11,.703,.292],.089,flesh,10,10,.047);
  b.oval(el*1.11,.688,.3,.061,.094,.056,flesh,2);
  if(big){
   b.rod([el,1.07,.084],[el*1.11,.714,.286],.127,0x6e5132,10,12,.082);
   b.rod([el*1.08,.822,.22],[el*1.095,.772,.255],.106,0xab7741,3,12);
   b.oval(el*1.11,.663,.295,.083,.099,.066,0x3c3229,10)
  }
  for(let i=-2;i<=2;i++)b.rod([el*1.11+i*.019,.655,.314],[el*1.04+i*.03,.538+Math.abs(i)*.022,.34+rand(.06)],.013,flesh,10,5,.005);
  b.joint=0;
  for(let i=0;i<(big?5:bell?27:45);i++){
   let x=rand(.39)*side,z=.088+rand(.27),y=1.43+rand(.126)-Math.abs(x)*.33;
   if(i%4===0)b.oval(x,y,z,.069,.06,.067,0x544933,3,7);
   b.rod([x,y,z],[x*1.28,y-.1-rand(.62),z-.07],.007+rand(.028),i%2?0x3c3c2b:0x524932,3,4,.002)
  }
 }
 if(skit){
  // Weight-bearing forelegs, long back, low slung, mobile ears and whip tail.
  for(let i=0;i<b.pos.length;i+=3){
   let y=b.pos[i+1],z=b.pos[i+2],arm=Math.abs(b.info[2*i/3+1])>1.5;
   b.pos[i]*=arm?.57:.91;
   b.pos[i+1]=arm?(y-.53)*.655:y<.98?y*.52:.51+(y-.98)*.53;
   b.pos[i+2]=z*.82+(arm?.195:Math.min(1,Math.max(0,(y-.91)/.57))*.78-.48);
   if(!arm&&y>1.38)b.pos[i+1]+=(y-1.38)*.37;
  }
  b.joint=0;
  b.oval(0,.58,-.01,.204,.19,.61,0x41342d,3,13,.1);
  for(let s of [-1,1])b.rod([s*.103,.86,.46],[s*.185,1.13,.233],.071,0x492e24,3,6,.006);
  b.rod([0,.53,-.42],[0,.76,-.89],.053,0x342820,3,6,.008)
 }
 return b.geo()
}