// One geometry batch per material family, even for hundreds of lanterns, ribs or petals.
import {TAU} from "./mesh.mjs";
export function district(L,W,Z,b,blocks,r,plant,lamp,wire,shadow){
 const iron=0x384447,red=0xaa3929,ivory=0xb0a695,timber=0x855036;
 const pair=[-1,1];
 function art(tile,x,y,z,w,h,a=0,bright=false){
  const u=tile%3/3+.004,v=1-(1+Math.floor(tile/3))/3+.004,c=.325;
  let X=Math.cos(a)*w/2,D=Math.sin(a)*w/2;
  b.face([x-X,y,z-D],[x+X,y,z+D],[x+X,y+h,z+D],[x-X,y+h,z-D],0xffffff,bright?21:20,[u,v,u+c,v,u+c,v+c,u,v+c])
 }
 const beam=(a,d,n=.068,c=iron,t=3)=>b.rod(a,d,n,c,t,6);
 function span(x,y,z,rise,width,segments=12,rad=.18){
  const at=a=>[x+Math.cos(a)*width,y+Math.sin(a)*rise,z];
  for(let i=0;i<segments;i++)beam(at(i*Math.PI/segments),at((i+1)*Math.PI/segments),rad,L===2?0x877666:iron,2)
 }
 function light(x,y,z,k=1,c=0xffbc69){
  b.rod([x,y-.21*k,z],[x,y+.21*k,z],.14*k,c,9,9);
  for(let j of pair)b.block(x,y+j*.22*k,z,.34*k,.047*k,.34*k,iron);
  lamp(x,y,z,k*1.92,c,.76)
 }
 function string(z,h,side=0){
  const a=side?side*(W-.4):-W,d=side?0:W;
  wire(a,h,z,d,h,z+2,1.54,.021);
  for(let i=1;i<14;i++){
   let f=i/14,x=a+(d-a)*f,y=h-6.16*f*(1-f),Z=z+2*f;
   if(L===1){
    b.face([x-.41,y,Z],[x+.41,y,Z],[x+.082,y-.83,Z-.34],[x-.05,y-.85,Z-.34],i%3===1?red:i%3?0x579096:0xd8ab61,10)
   }else{
    beam([x,y,Z],[x,y-.23,Z],.012);light(x,y-.42,Z,.84,i%3?0xff9b32:0xffce73)
   }
  }
 }
 function roof(x,y,z,w,d,c){
  for(const s of pair){
   const p=x+w*.59*s;
   b.face([x,y+1,z-d*.64],[p,y,z-d*.64],[p,y,z+d*.64],[x,y+1,z+d*.64],c,10);
   b.face([x,y+1,z-d*.64],[p,y,z-d*.64],[x,y,z-d*.64],[x,y,z-d*.64],timber,4)
  }
 }
 function cabin(x,z,w,d){
  b.block(x,1.66,z,w,3.3,d,0x584937,4,2.1);
  for(const s of pair){
   art(L===6?7:8,x,0,z+s*(d*.5+.017),w,3.38,0,true);
   art(L===6?7:8,x+s*(w*.5+.015),.03,z,d,3.36,1.57,true)
  }
  roof(x,3.28,z,w,d,L===6?0xd6e3ea:0x544542);b.block(x+.28*w,4.27,z,.57,1.54,.64,0x754233,1);
  lamp(x,2,z-d*.51,3,0xffaa4f)
 }
 function blaze(x,z,Y=1){
  for(let i=0;i<19;i++){
   const h=.56+r(2.2);
   b.rod([x+r(1.5)-.75,Y,z+r(1.33)],[x+r(1.18)-.3,Y+h,z+.35],.16+r(.3),i%3?0xff600e:0xffb42a,9,6,.01)
  }
  lamp(x,Y+.75,z,6,0xff7521)
 }
 for(const q of blocks){
  const {x,z,w,d,type}=q;
  if(type==='ice'||type==='stall'){
   b.block(x,.47,z,w,.92,d,type==='stall'?0x965137:0x3f6364,type==='stall'?4:10,2);
   for(let i=0;i<11;i++)b.oval(x+r(w*.86)-w*.43,1,z+r(d*.7)-d*.35,.28,.18,.57,type==='stall'?0x997b43:0x91aebb,3,6);
   if(type==='stall'){
    for(let s of pair)for(let k of pair)beam([x+s*w*.48,0,z+k*d*.48],[x+s*w*.48,3,z+k*d*.48],.078,timber,4);
    for(let i=0;i<10;i++){
     let l=x+(i/10-.5)*w,W=w*.1,C=i%2===0?0xb6a887:L===1?(x>0?0x337880:red):0x8b382e;
     b.face([l,3.29,z+d*.58],[l+W,3.29,z+d*.58],[l+W,2.81,z-d*.65],[l,2.81,z-d*.65],C,10);
     b.block(l+W*.5,2.68,z-d*.65,W,.28,.03,C,10)
    }
    light(x,2.17,z-.6,1.08)
   }
  }
  if(type==='pillar')b.rod([x,0,z],[x,9,z],w*.56,0x968675,2,14,w*.4);
  if(type==='altar'){
   b.block(x,.7,z,w,1.4,d,ivory,2);b.block(x,1.41,z,w+.3,.18,d+.28,0xc9b390,2);
   for(let i=0;i<11;i++){const X=x+r(w)-w*.5;b.rod([X,1.48,z],[X,1.82,z],.051,ivory,3);b.oval(X,1.86,z,.025,.068,.025,0xffad3a,9,6)}
   lamp(x,1.8,z,2.6)
  }
  if(type==='bed'){
   b.block(x,.37,z,w,.74,d,0x947453,1);
   for(let i=0;i<27;i++)plant(x+r(w)-w/2,.66,z+r(d)-d/2,.9+r(2),i%3);
   for(let i=0;i<48;i++)b.oval(x+r(w)-w/2,1.36+r(.57),z+r(d)-d/2,.123,.123,.084,i%2?0xd65025:0xffbec1,10,5)
  }
  if(type==='fountain'){
   for(const [y,r,h] of [[0,2.53,.59],[.6,.46,1.5],[2,1.5,.29],[2.3,.22,.83],[3,.75,.21]])b.rod([x,y,z],[x,y+h,z],r,ivory,2,20);
   for(let i=0;i<30;i++)beam([x+Math.cos(i)*1.41,2.19,z+Math.sin(i)*1.41],[x+Math.cos(i)*1.52,.56,z+Math.sin(i)*1.52],.021,0x9bc0be)
  }
  if(type==='cabin')cabin(x,z,w,d);
  if(type==='pine'||type==='rock'){
   b.oval(x,.26,z,w*.5,type==='pine'?.76:1.85,d*.5,0x7c8289,2);
   b.oval(x,.54,z,w*.48,type==='pine'?.63:1.61,d*.46,0xc5ced4,2);
   if(type==='pine')for(let k=0;k<3;k++)plant(x+r(1.5),0,z+r(1.4),10+r(9),4)
  }
 }
 if(L===1||L===8){
  for(let s of pair)for(let j=-1;j<10;j++){
   const z=4+j*9;
   b.block(s*W,.11,z,.51,.25,9.1,0x58482f,4);
   if(L===1){
    const x=s*(W+4.5),h=4+r(4);
    b.block(x,h/2,z,9,h,8.98,0x71614c,4,3);
    art(3,x-s*4.55,.04,z,8.92,h,Math.PI*.5);roof(x,h,z,9,9,0x844432)
   }else{
    if(j%3!==1)cabin(s*(W+3.5),z,6.4,7.4);
    const x=s*(W+7+r(7));b.oval(x,-.2,z,1.49,.92,3.7,0x714229,10);
    beam([x,0,z],[x,8,z],.055);wire(x,7,z,x,1,z+3,.21,.018)
   }
   beam([s*W,0,z],[s*W,6,z],.09,timber,4);
   if(s>0)string(z,5.91);
   if(L===8)for(let i=0;i<4;i++)light(s*(W+.4+r(2)),.37+r(.23),z+r(8),.87);
   if(L===1)for(let k=0;k<5;k++)b.oval(s*(W-.4),1+r(2),z+k*.21,.18,.34,.18,k%2?0xc9551e:0x236968,10);
  }
  if(L===8)for(let i=0;i<65;i++){let x=r(76)-38;light(x,9+r(22),r(85),1.12)}
 }
 if(L===2){
  b.block(0,17,Z/2,23,1,Z+16,0x544540,2,6);
  for(let j=0;j<10;j++){
   let z=j*8;span(0,8,z,9.9,8.3,18,.38);
   for(let s of pair){
    let x=s*(W+.42);b.block(x,8.13,z,1.05,16.24,8.02,0x594c46,1,3);
    art(1,x-s*.62,2.13,z,5.16,10.3,Math.PI/2,true);
    b.rod([s*9.4,0,z+4],[s*9.4,10,z+4],.63,0xaa9676,2,14,.37);
    b.block(x-s*.56,1.63,z,.4,.36,8.01,0x999687,2);
    light(s*8.8,1.86,z+2,1.21);lamp(s*9,6.13,z,6,0x426aff)
   }
   if(j%2===1){
    beam([0,16,z],[0,7,z],.044);
    for(let i=0;i<12;i++){
     let a=i*TAU/12,X=Math.cos(a)*1.81,D=z+Math.sin(a)*1.81;
     beam([0,7,z],[X,6.1,D],.057);light(X,6.25,D,.54)
    }
   }
  }
  for(let s of pair){beam([s*7,14,22],[s*7,.9,22],.043,0xa87c42,4);b.rod([s*7,7.5,22],[s*7,8.7,22],1.3,0xb78334,3,15,.52)}
  b.block(0,10.8,Z+.9,21,12,1,0x514138,1,4);
  art(0,0,5.56,Z+.17,10.6,10.6,0,true);art(2,0,.02,Z,4.5,5.56);lamp(0,10,Z-1,13,0x7387ff)
 }
 if(L===4){
  b.block(0,6.6,Z*.5,20,1,Z+16,0x4f4a42,2,4);
  for(let s of pair){
   for(let j=-1;j<17;j++){
    let z=6*j,X=s*W;art(4,X,0,z,6.04,5.8,Math.PI/2);
    b.block(X-s*.15,5.75,z,.47,.89,6.2,iron,10);
    b.block(X-s*.25,1.19,z,.34,.26,6.1,red,10);
    beam([X*.68,5.39,z-3.07],[X*.68,5.39,z+3.07],.37,0x905140,10);
    b.block(X*.61,5,z,.25,.11,3.9,j%3?0xff2914:0xafdae9,9);
    lamp(X*.61,4.95,z,5,j%3?0xff2804:0xd2ffff);
    b.block(X*.97,2.6,z+.32,.4,5.9,.22,0x735244,10);
    b.block(s*2,.025,z,.11,.018,2.56,ivory,2)
   }
  }
 }
 if(L===5){
  for(let j=0;j<14;j++){
   const z=j*6;
   for(let s of pair){
    art(6,s*W,0,z,6.05,6.8,Math.PI/2,true);
    beam([s*W,0,z+3],[s*W,7,z+3],.145);
    for(let k=0;k<16;k++)plant(s*(W-r(1.84)),0,z+r(6)-3,1+r(3.6),k%3);
    for(let k=0;k<2;k++)plant(s*(W-r(2)),0,z+r(6)-3,9+r(7),3+k*2);
    beam([s*W,6.5,z],[0,13.5,z],.094);
    for(let k=0;k<8;k++){
     let X=s*k*1.9,y=13.5-k*.88;
     beam([X,y,z],[X,y,z+6],.053);
     if(r()>.32)b.face([X,y,z],[X+s*1.89,y-.87,z],[X+s*1.89,y-.87,z+6],[X,y,z+6],0x668d71,11)
    }
    plant(s*5,5,z+r(2),3.5,1);wire(s*W,7,z,s*3,11,z,4,.064)
   }
  }
 }
 if(L===6){
  for(let s of pair)for(let j=-1;j<27;j++){
   let z=4*j,x=s*(W+4);
   b.oval(x,-1,z,6,3+r(2.87),5,0xc8d5df,2,8);
   for(let k=0;k<6;k++)plant(s*(W+r(13)),.4,z+r(4),12+r(15),4);
   plant(s*(W-1.2),0,z,3.1,2);
   if(j%3===1){b.block(s*W,1.46,z,.2,3,.2,timber,4);light(s*W,3.1,z,1.34)}
  }
  b.oval(0,-5,Z+24,55,25,15,0x9faebe,2,17)
 }
 if(L===7){
  for(let s of pair)for(let j=0;j<10;j++){
   const z=j*10;
   let x=s*(W+4),h=8+r(8);
   b.block(x,h/2,z,7.9,h,10.05,0x5f4839,3);
   art(5,s*W,0,z,10.1,h,Math.PI/2);
   for(let i=0;i<3;i++)beam([s*W,h,z+i],[s*W,h+6+i,z+i],.35,0x82583e,10);
   if((j+s)%3===0)blaze(s*(W-.5),z,0);
   if(j%3===1){
    let a=s*(W-1);b.block(a,10,z,.83,20,.76,red,3);
    b.block(0,15,z,2*W,1.12,.94,0xac6836,10);
    beam([a,19,z],[0,15,z],.064);
    for(let k=0;k<7;k++)beam([a,8+1.5*k,z],[a*.74,9.5+1.5*k,z],.11,red);
    if(s===1){beam([1,15,z],[1,6.3,z],.09);b.block(1,6.3,z,2,.61,1.67,0xb88234,3);lamp(1,6,z,4,0xff7719)}
   }
  }
 }
 if(![2,4,7,8].includes(L))for(let i=0;i<56;i++)plant((r(2)-1)*W,0,Z+r(5)+2,8+r(10),L===6?4:3);
 for(let s of pair)shadow(s*W,Z/2,5,Z,.36)
}