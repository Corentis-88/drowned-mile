import {district} from "./districts.mjs";
import {Batch,rng,TAU} from "./mesh.mjs";
const iron=0x434440,stain=0x938a74,steel=0x899489,black=0x181f1e,rust=0x995235,ivory=0xddd6b9;
export function town(world){
 const {level:id,c,blocks}=world,L=id===0?0:id===3?1:id===9?2:3,W=c.width,Z=c.length;
 let b=new Batch(),plants=new Batch(),lamps=[],shade=[],rand=rng(541+L);
 function shadow(x,z,w,d,a=.95){shade.push({x,z,w,d,a})}
 function bush(x,y,z,s,type=0){
  let tree=type>=3,id=type%3,H=s,WW=H*(tree?[.57,.711,.627][id]:[1.36,1.19,1.38][id]),phi=rand(Math.PI);
  const u=(tree?[.012,.293,.679]:[.003,.339,.653])[id],v=(tree?[.294,.68,.999]:[.338,.651,.999])[id];
  const uv=[u,tree?.01:.277,v,tree?.01:.277,v,tree?1:.749,u,tree?1:.749];
  const tint=(tree?0xcad0b7:0xc3c9ac);
  for(let i=0;i<2;i++){
   const a=phi+i*Math.PI/2,dx=Math.cos(a)*WW*.5,dz=Math.sin(a)*WW*.5;
   plants.face([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+H,z+dz],[x-dx,y+H,z-dz],tint,tree?6:7,uv,.77+rand(.31));
  }
  if(y<.2)shadow(x,z,WW*.66,WW*.65,tree?.55:.48)
 }
 function lamp(x,y,z,size=2,col=0xffb56d){
  lamps.push({x,y,z,size,col});b.oval(x,y,z,.10,.11,.10,0xffdf9b,9,6);
 }
 function wire(x,y,z,X,Y,Z,sag=1,r=.023){
  let prev=[x,y,z];
  for(let j=1;j<=10;j++){
   let f=j/10,pt=[x+(X-x)*f,y+(Y-y)*f-4*f*(1-f)*sag,z+(Z-z)*f];
   b.rod(prev,pt,r,black,0,3);prev=pt
  }
 }
 function sign(x,y,z,width,i,angle=0){
  const h=width*.253,d=Math.cos(angle)*width*.5,l=Math.sin(angle)*width*.5;
  const f=(i+.03)/8,t=(i+.97)/8;
  b.face([x-d,y-h/2,z-l],[x+d,y-h/2,z+l],[x+d,y+h/2,z+l],[x-d,y+h/2,z-l],0xffffff,8,[0,1-t,1,1-t,1,1-f,0,1-f])
 }
 function panel(x,y,z,w,h,angle,tile){
  let dx=Math.cos(angle)*w/2,dz=Math.sin(angle)*w/2;
  let store=tile>3, l=store?.005:.5*(tile%2)+.006,r=l+(store?.99:.488),f=store?(tile-4)/3:Math.floor(tile/2)*.5,u=1-f-.005,v=1-f-(store?.329:.495);
  b.face([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],0xffffff,store?13:12,[l,v,r,v,r,u,l,u])
 }
 function car(q,van){
  const {x,z,w,d}=q,H=van?2.63:1.49,C=[0x866c54,0x6f8383,0xa29d7d,0x6f473c][Math.floor(rand(4))];
  const point=(a,h,l)=>w>d?[x+w*l,h,z-a*d]:[x+a*w,h,z+l*d];
  const block=(a,h,l,A,B,D,c,m=0)=>b.block(...point(a,h,l),w>d?D*w:A*w,B,w>d?A*d:D*d,c,m);
  if(!van){
   // Fit three orthographic projections to the body, bonnet, boot, glass and wheels.
   const paint=[0xe3e6df,0xd4e5e9,0xd7d2b5,0xe2aea0][[0x866c54,0x6f8383,0xa29d7d,0x6f473c].indexOf(C)];
   const uv=(...q)=>q.flatMap(([x,y])=>[x/1254,1-y/1254]);
   const panel=(A,B,D,F,coords,k=1)=>b.face(point(...A),point(...B),point(...D),point(...F),paint,15,coords,k);
   const roof=.33,mid=.454,edge=.49;
   for(let s of [-1,1]){
    const e=edge*s,t=mid*s,r=roof*s;
    panel([e,.2,-.48],[e,.2,.48],[e,.811,.48],[e,.811,-.48],uv([32,474],[1222,474],[1222,302],[32,302]),.85);
    panel([e,.811,-.48],[e,.811,.48],[t,.97,.48],[t,.97,-.48],uv([32,302],[1222,302],[1217,281],[45,293]));
    panel([t,.97,-.217],[t,.97,.338],[r,1.47,.226],[r,1.47,-.079],uv([370,256],[1050,256],[919,120],[528,120]));
    block(s*.477,1.07,-.144,.104,.103,.038,0x4b4a44,10);
    for(let m of [-.319,.3]){
     b.rod(point(.39*s,.277,m),point(.502*s,.277,m),.356,0x212120,3,21);
     const start=b.pos.length/3;
     for(let i=0;i<25;i++){
      const a=TAU*i/24,U=Math.cos(a),V=Math.sin(a);
      b.v(...point(.504*s,.277+.355*V,m+.355*U/Math.max(w,d)),0xbdbeb9,15,(230+98*U)/1254,1-(463-98*V)/1254);
      if(i>1)b.ids.push(start,start+i-1,start+i)
     }
    }
    const z=.48*s,f=s<0?-.217:.338,y=s<0?-.079:.226;
    const off=s<0?0:625;
    const rect=(a,c,d,h)=>uv([off+a,h],[off+625-a,h],[off+625-c,d],[off+c,d]);
    panel([-.49,.2,z],[.49,.2,z],[.49,.81,z],[-.49,.81,z],rect(29,17,932,1147));
    panel([-.49,.81,z],[.49,.81,z],[.454,.97,z],[-.454,.97,z],rect(17,52,883,932));
    panel([-.454,.97,z],[.454,.97,z],[.454,.97,f],[-.454,.97,f],rect(52,54,840,883),1.04);
    panel([-.454,.97,f],[.454,.97,f],[.33,1.47,y],[-.33,1.47,y],rect(54,142,683,840),1.09);
    block(0,.445,.482*s,1,.093,.026,0x3f3e37,10);
    b.rod(point(.457*s,.95,-.224),point(.337*s,1.47,-.08),.021,C,10);
   }
   block(0,1.477,.073,.683,.047,.33,C,10);
   block(0,.22,0,.931,.09,.933,black);
   return
  }
  block(0,.53,0,1,.595,1,0xb3ad8c,10);
  block(0,.841,0,.97,.175,.988,van?ivory:C,10);
  block(0,.47,-.508,.99,.135,.045,0x393c36,10);
  block(0,.63,-.51,.52,.22,.02,black,2);
  if(van){
   block(0,1.67,.086,.994,1.85,.81,0xb4b39f,10);
   block(0,1.51,.086,1,.154,.8,0x913a2b,10)
  }
  const f=van?-.468:-.337,l=van?-.306:-.19,r=van?.48:.409,u=van?.48:.25;
  b.face(point(-.48,.91,f),point(.48,.91,f),point(.4,H,l),point(-.4,H,l),0x3c5152,11);
  b.face(point(.48,.91,r),point(-.48,.91,r),point(-.4,H,u),point(.4,H,u),0x273635,11);
  block(0,H,(u+l)/2,.848,.069,u-l+.02,van?ivory:C,10);
  for(let j of [-1,1]){
   b.face(point(.485*j,.9,f),point(.485*j,.9,r),point(.4*j,H,u),point(.4*j,H,l),0x243535,11);
   for(let [s,t] of [[f,l],[r,u],[.058,.058]])
    b.rod(point(.487*j,.86,s),point(.404*j,H,t),.049,C,10);
   block(.48*j,1.04,l,.129,.111,.049,C,10);
   block(.39*j,.738,-.508,.186,.132,.02,0xc5c8ad,2);
   block(.38*j,.73,.508,.2,.168,.03,0x903122,10);
   for(let m of [-.323,.323]){
    b.rod(point(.383*j,.349,m),point(.535*j,.349,m),.36,black,10,12);
    b.rod(point(.528*j,.349,m),point(.543*j,.349,m),.213,0x5c6058,10,10);
    b.rod(point(.537*j,.349,m),point(.551*j,.349,m),.076,black);
   }
  }
  for(let i=-2;i<=2;i++)block(.078*i,.645,-.524,.02,.168,.018,0x676965,10);
  block(0,.408,-.532,.26,.115,.018,0xc1c4b6,10);
  for(let i of [-1,1]){
   block(.481*i,.73,.14,.054,.037,.053,0x242720);
   block(.381*i,.728,-.522,.156,.09,.018,0x989d83,10);
   b.rod(point(-.021,.97,f),point(.39*i,1.035,f+.04),.016,black);
  }
  for(let j=0;j<3;j++)bush(...point(-.4,.8,j*.23-.39),.32+rand(.34),2);
 }
 function container(x,y,z,w,h,d,c){
  b.block(x,y+h/2,z,w,h,d,c,3);
  for(let side of [-1,1]){
   if(w<d)panel(x,y,z+side*(d*.5+.11),w,h,side===1?Math.PI:0,2);
   else panel(x+side*(w*.5+.11),y,z,d,h,side*Math.PI/2,2)
  }
  for(let i of [-1,1]){
   for(let j of [-1,1])b.block(x+w*.5*i,y+h*.5,z+d*.5*j,.1,h,.1,c,10);
   for(let Y of [y+.08,y+h-.08]){
    b.block(x,Y,z+i*d*.5,w,.09,.065,iron,10);
    b.block(x+i*w*.5,Y,z,.07,.09,d,iron,10)
   }
   b.block(x+i*.48,y+h/2,z-d*.5-.025,.048,h,.055,steel,10)
  }
 }
 function train(q){
  const {x,z,d,w}=q;
  for(let side of [-1,1]){
   panel(x,.15,z+side*(d/2+.134),3.24,3.59,side===1?Math.PI:0,0);
   const span=d/5;
   for(let i=0;i<5;i++)panel(x+side*(w/2+.092),.18,z-d/2+(i+.5)*span,span,3.57,side*Math.PI/2,1)
  }
  b.block(x,1.92,z,w,3.14,d,0x944331,10);
  b.block(x,3.52,z,w+.1,.27,d+.11,0x474943,10);
  b.block(x,1.56,z,w+.045,.14,d+.04,0xc7b387,10);
  b.block(x,2.98,z,w+.05,.12,d+.04,0xdbc797,10);
  for(let i of [-1,1]){
   let u=x+i*(w/2+.025),v=z+d*.5*i;
   for(let j=-d/2+1;j<d/2-.2;j+=1.88){
    b.block(u,2.31,z+j,.06,1.08,1.54,steel,10);
    b.block(u,2.31,z+j,.085,.96,1.43,0x1c2826,11);
    b.block(u,2.55,z+j,.1,.049,1.52,black);
    if(rand()>.43)bush(u,3.6,z+j,.6+rand(.9),2)
   }
   b.block(x+i*.705,2.29,z-d/2-.03,1.24,1.1,.052,0x26312e,11);
   b.rod([x+i,1.02,z-d/2],[x+i,1.02,z-d/2-.11],.212,steel,10,10);
   b.block(x,.4,v,2.5,.64,.36,iron);
  }
 }
 function crate(x,z,h){
  b.block(x,h/2,z,2,h,2,stain,4);
  for(let i of [-1,1])panel(x,0,z+1.054*i,1.87,h,i>0?Math.PI:0,3);
  for(let i of [-1,1])for(let j of [-1,1]){
   b.block(x+i*.96,h/2,z+j*.96,.14,h+.04,.14,iron,10);
   b.block(x,h/2+j*h*.42,z+i,2,.12,.07,iron,10);b.block(x+i,h/2+j*h*.42,z,.07,.12,2,iron,10)
  }
 }
 for(let q of blocks){
  let {x,z,w,d,h,type}=q;shadow(x,z,w*1.14,d*1.11);
  if(type==="car"||type==="truck")car(q,type==="truck");
  if(type==="box")container(x,0,z,w,h,d,rand()>.5?0x966652:0x879196);
  if(type==="crate")crate(x,z,h);
  if(type==="train")train(q);
  if(type==="booth"){
   b.block(x,h/2,z,w,h,d,0x909178,2);
   b.block(x,1.9,z,w+.05,1.12,d+.05,0x25352f,11);
   b.block(x,h,z,w+.42,.19,d+.42,iron,10);
   sign(x,h-.38,z-d/2-.04,w*.8,4);
   for(let i of [-1,1])for(let j of [-1,1])b.block(x+i*w/2,h/2,z+j*d/2,.15,h,.15,rust,10)
  }
  if(type==="bench"){
   for(let i=0;i<5;i++)b.block(x,.44,z+i*.18-.36,w,.104,.173,stain,4);
   for(let i=0;i<3;i++)b.block(x,.625+i*.17,z+.38,w,.15,.1,stain,4);
   for(let i of [-1,1])b.block(x+i*w*.38,.27,z,.12,.54,.86,iron)
  }
  if(type==="bar"){
   b.block(x,.27,z,w,.48,1,0xb8b09b,2,3);b.block(x,.76,z,w,.64,.45,ivory,2,3);
   for(let j=0;j<w-.4;j+=.8)b.block(x-w/2+.4+j,.965,z,.37,.15,.47,rust,10);
  }
  for(let j=0;j<(L===3?(id===5?9:0):L===2?2:9);j++){
   let side=j%2?1:-1;
   bush(x+(j%3===0?side*w/2:rand(w)-w/2),0,z+(j%3?side*d*.5:rand(d)-d/2),.34+rand(.95),j%3);
  }
 }
 if(L===3)district(id,W,Z,b,blocks,rand,bush,lamp,wire,shadow);
 // Lamp standards, drooping wires, ivy and streetside shop windows.
 for(let side of [-1,1]){
  if(L===3)break;
  let edge=side*(W+.2);
  if(L!==2){
   b.block(edge+side*5,6,Z*.5,10,13,Z+28,0x6b6855,2,9);
   for(let i=-1;i<Z/12+1;i++){
    let x=edge+side*(4.02+rand(.13)),z=12*i+3,y=3.63,H=L===1?9.1:10+rand(6);
    b.block(x,y+H/2,z,8,H,11.98,rand()>.45?0xd0ccbd:0xaaa99d,1);
    b.block(x,1.82,z,8,3.65,11.98,ivory,2,5);
    b.block(x,3.8,z,8.6,.36,12.1,0x716b55,10);
    b.block(x,y+H,z,8.55,.43,12.2,steel,2);
    panel(x-side*4.15,.022,z,11.98,3.637,-side*Math.PI/2,4+(i+4+side)%3);
    for(let j of [-4,0,4]){
     const X=x-side*4.03;
     b.block(X,1.71,z+j,.07,2.89,3.22,black,11);
     b.block(X,2.12,z+j,.14,.1,3.3,stain);
     for(let k=-1;k<=1;k++)b.block(X,1.66,z+j+k*1.05,.1,2.77,.055,iron);
     if(j===0)b.block(X-side*.14,3.63,z,.5,.105,11.94,0x4d4d43,10);
     if(rand()>.56)bush(X,3.83,z+j,1.8,2);
     if(rand()>.46)b.rod([X,0,z+j+1.78],[X,y+H,z+j+1.78],.088,rust,10);
    }
    for(let j=0;j<16;j++)bush(edge-side*rand(1.8),0,z+rand(11)-5,.65+rand(1.65),j%3);
    if(L===0||i%2===0)bush(edge-side*.35,-.1,z,8+rand(12),3+Math.floor(rand(3)));
    shadow(edge,z,5,13,.46);
   }
  }
  for(let z=1;z<Z;z+=11){
   const x=edge-side*.31,Y=L===1?5.5:7.4;
   b.rod([x,0,z],[x,Y,z],.126,iron,10,8,.082);
   b.rod([x,Y-.2,z],[x-side*1.7,Y-.58,z],.059,iron);
   b.rod([x,Y-1.6,z],[x-side*1.4,Y-.52,z],.058,iron);
   b.block(x-side*1.72,Y-.59,z,.56,.16,.49,black);
   if(rand()<.73)lamp(x-side*1.72,Y-.76,z,3.4);
   if(z+11<=Z){
    wire(x,Y,z,x,Y,z+11,1.2);wire(x,Y-.27,z,x,Y-.27,z+11,1.77);
    if(side===1&&rand()>.25)wire(x,Y,z,-x,Y,z+11,2.26)
   }
  }
 }
 if(L===0){
  for(let i=0;i<23;i++)bush(rand(40)-20,0,Z+3+rand(8),9+rand(12),i%2+3);
  for(let i=2;i<Z;i+=4)b.block(0,.017,i,.11,.01,1.7,0x8a8669,2);
 }
 if(L===1){
  for(let i of [-7,6])for(let j of [-1,1])b.block(i+j*.856,.04,Z/2,.096,.093,Z,0x6f6454,10);
  for(let z=1;z<Z;z+=.92)for(let x of [-7,6])b.block(x,.02,z,2.46,.045,.24,0x554c3c,4);
  for(let j=-1;j<12;j++){
   let z=j*9;
   for(let s of [-1,1])b.block(s*14,4,z,.37,8,.34,iron,10);
   const arch=a=>[Math.cos(a)*14,8+Math.sin(a)*6.1,z];
   for(let i=0;i<16;i++){
    let a=arch(i*Math.PI/16),k=arch((i+1)*Math.PI/16);
    b.rod(a,k,.145,iron,10);
    b.rod(a,[a[0],a[1],z+9],.077,iron);
    if(rand()>.27)b.face(a,k,[k[0],k[1],z+9],[a[0],a[1],z+9],0x98a298,2);
    if(rand()<.28)bush(a[0],a[1]-.5,z,1.9,2);
    if(i%2)for(let d=0;d<6;d++)b.rod([a[0]+rand(.4),a[1],z+d*.12],[a[0]+rand(1),a[1]-rand(4),z+d*.12],.071,0x354623,5,4,.01)
   }
   b.rod([-14,8,z],[14,8,z],.135,iron);
   b.rod([0,8,z],[0,14,z],.12,iron);
   if(j%3===2){sign(0,7.15,z,4.9,6);lamp(0,6.5,z,2.1)}
  }
 }
 if(L===2){
  for(let i of [-1,1]){
   b.block(i*W,.21,Z*.5,.43,.41,Z,0xa6a293,2,4);
   for(let j=0;j<Z;j+=4){
    b.rod([i*W,0,j],[i*W,1.04,j],.075,rust,10);
    if(j%12)wire(i*W,1,j,i*W,1,j+4,.33,.039);
    if(j%8===0)b.oval(i*(W+1),.1,j,1.55,1.35,2.52,iron,2,7)
   }
   for(let j=0;j<31;j++){
    let x=i*(48+rand(30)),z=rand(160)-40;
    b.oval(x,-2,z,7+rand(13),rand(14)+2,12,0x47565b,2,7);
   }
   for(let j of [25,69]){
    let x=i*42,z=j+i*3;
    b.block(x,7,z,1,16,1,rust,10);
    b.rod([x-10,14,z],[x+10,14,z],.46,rust,10);
    wire(x-10,14,z,x,16,z,.11);wire(x+10,14,z,x,16,z,.11);
    b.rod([x+9,14,z],[x+9,8,z],.055,black);
    lamp(x,16,z,2,0xff4322)
   }
  }
 }
 const z=Z+1;
 if(L!==2){
  for(let i of [-1,1])b.block(i*(W/2+1),4,z,W-2,8,1,steel,3);
  b.block(0,2.3,z,4,4.6,.45,0x787463,3);
  b.block(0,6.1,z,4.6,3.85,1,stain,2);
  if(id!==2)sign(0,5.7,z-.53,4.8,L===0?2:7);
 }else{
  const u=z+4;
  for(let i=0;i<6;i++)b.rod([0,i*4.05,u],[0,(i+1)*4.05,u],5.3-i*.46,i%2?0xb25541:0xfff5d7,2,28,5.3-(i+1)*.46);
  b.rod([0,24,u],[0,24.52,u],3.44,iron,10,28);
  b.rod([0,24.5,u],[0,28,u],2.1,steel,11,18);
  b.rod([0,28,u],[0,30,u],3.1,iron,10,24,.2);
  b.block(0,1.75,z-1.37,3.27,3.64,.42,0x654e3d,2);
  b.block(0,1.65,z-1.61,2.54,3.34,.13,0x724837,4);
  for(let side of [-1,1]){
   b.block(1.32*side,1.68,z-1.73,.165,3.4,.16,iron,10);
   b.block(1.17*side,1.3,z-1.74,.115,.37,.15,stain,10);
   b.block(side*1.69,4.1,z-1.45,.1,8.2,.1,iron,10);
   for(let k=0;k<3;k++)b.block(0,k*1.36+.35,z-1.715,2.6,.117,.08,iron,10)
  }
  b.block(0,3.53,z-1.71,3.3,.22,.84,0x181e1a,10);
  sign(0,2.39,z-1.75,1.95,7);
  lamp(0,3.38,z-1.94,5);
  for(let a=0;a<22;a++){
   let f=a*TAU/22,j=(a+1)*TAU/22;
   let point=(a,h)=>[3.36*Math.cos(a),h,u+3.36*Math.sin(a)];
   b.rod(point(f,24.4),point(f,25.4),.057,iron);
   b.rod(point(f,25.4),point(j,25.4),.053,iron)
  }
 }
 lamp(0,3.92,z-.93,4);
 b.block(0,4,-4,W*2,8,2,stain,3);
 for(let i=0;i<46;i++)bush(rand(W*2)-W,0,-1.6,1+rand(3),i%3);
 // Debris, grasses and scattered leaves break up the wet surface.
 for(let i=0;i<(L===3&&id!==5?0:L===2?52:245);i++){
  let x=rand(2*W)-W,z=rand(Z);
  if(Math.abs(x)<1.3&&z<16)continue;
  bush(x,-.04,z,.22+rand(.66),1)
 }
 for(let i=0;i<([4,6].includes(id)?75:975);i++){
  let x=rand(W*2)-W,z=rand(Z),a=rand(TAU),s=.026+rand(.11);
  b.face([x,.014,z],[x+Math.cos(a)*s,.022,z+Math.sin(a)*s],[x+s,.02,z+s],[x+.022,.018,z+.093],rand()>.56?0x7f552d:0x5a5436,0)
 }
 return {solid:b.geo(),green:plants.geo(),lamps,shade}
}