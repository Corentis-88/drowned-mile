// Surface colour is graded in display space, shared by the water and scene passes.
export const common=`
uniform float uTime, chapter, zone, flash, storm, beacon;
uniform vec3 haze, grade, eye;
uniform vec4 flareLight;
float signalGlow(vec3 point){
 vec3 q=point-flareLight.xyz;
 return flareLight.w/(1.+dot(q,q)*.285);
}
uniform vec2 size;
uniform sampler2D ground, shadeMap, clouds;
float hash(vec2 p){
 vec3 t=fract(p.xyx*.1031);t+=dot(t,t.yzx+33.33);
 return fract((t.x+t.y)*t.z);
}
float lightShaft(vec3 pt){
 vec2 q=vec2(pt.x+pt.y*.6,pt.z+pt.y*.22);
 return .32+.68*smoothstep(-.44,.77,sin(q.x*.88+sin(q.y*.27))+cos(q.y*.52)+sin(q.y*2.09+q.x*.27)*.31);
}
float fog(vec3 p){
 float z=length(p-eye);
 float f=(chapter==1.? .023:chapter==2.?.023:.032);
 return min(.985,1.-exp(-max(0.,z-3.)*f*(.8+.33*exp(-max(0.,p.y)*.42))));
}
vec3 air(vec3 col,vec3 p){
 float f=fog(p);
 vec3 mist=haze*(.76+.24*min(p.y*.26+0.28,1.));
 if(chapter==1.)mist*=.89+.23*lightShaft(p);
 return mix(col,mist,f)+vec3(.7,.83,1.)*storm*(.18+f*.56);
}
float occlusion(vec3 p){return texture2D(shadeMap,clamp((p.xz+vec2(18.,5.))/vec2(36.,112.),0.,1.)).r;}
`;
export const buildingVert=`
attribute vec3 tint;
attribute vec2 info;
varying vec3 colour,pos;
varying vec2 st;
varying float mat;
uniform vec4 actor;
uniform float strike, animal;
void main(){
 vec3 p=position;
 #ifdef PERFORMER
 float id=info.y;
 float side=sign(id);
 float wave=sin(actor.x)*actor.y;
 float drop=actor.w;
 float effort=1.-drop;
 if(abs(id)>.1){
  bool leg=abs(id)<1.5;
  bool low=animal>.5;
  vec2 pivot=leg?vec2(.94,0.):vec2(1.4,.12);
  vec2 hinge=leg?vec2(.52,.034):vec2(1.046,.083);
  if(low){
   pivot=leg?vec2(.49,-.46):vec2(.57,.29);
   hinge=leg?vec2(.27,-.448):vec2(.336,.263);
  }
  // Blend rotations at the knee or elbow, then follow the hip or shoulder.
  float phase=actor.x+float(side<0.)*3.141593+(leg?0.:3.141593);
  float lift=max(0.,cos(phase))*actor.y;
  float bend=leg?.78*lift:-.39*lift;
  if(!leg&&!low)bend-=.19*actor.y+.35*strike+.12*sin(uTime*2.+side);
  bend=bend*effort+(leg?.88:-.71)*drop;
  float weight=1.-smoothstep(hinge.x-.085,hinge.x+.048,p.y);
  p.yz=mix(p.yz,hinge+mat2(cos(bend),sin(bend),-sin(bend),cos(bend))*(p.yz-hinge),weight);
  float a=(leg?-.43:.48)*side*wave;
  if(leg)a-=.39*lift;
  else if(!low)a-=.37*actor.y+strike*(.99+.24*side);
  else a+=.19*lift+.34*strike;
  a=a*effort+(leg?-.43:.18*side)*drop;
  p.yz=pivot+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.yz-pivot);
  p.y+=.052*lift*effort*weight;
 }else{
  if(info.x>13.5){
   float jaw=1.-smoothstep(.05,.38,uv.y);
   p.y-=jaw*(.008+.007*sin(3.*actor.x)+strike*.036);
   p.z+=jaw*strike*.02;
  }
  p.x+=.027*sin(actor.x)*max(0.,p.y-.82);
  p.z+=.038*sin(uTime*3.+actor.x)*max(0.,p.y-.8);
 }
 p.y+=(.031*cos(actor.x*2.)*actor.y+.008*sin(uTime*3.))*effort;
 if(animal>.5&&p.z<-.43)p.x+=.52*(-.43-p.z)*sin(actor.x+uTime*1.7);
 p.y-=drop*.13*smoothstep(.5,1.3,p.y);
 #endif
 #ifdef LEAVES
 p.x+=sin(uTime*1.48+p.z*.34+p.x*.87)*(.008+.009*max(p.y,0.))*uv.y;
 #endif
 vec4 q=modelMatrix*vec4(p,1.);
 pos=q.xyz;pos.z=-pos.z;
 colour=tint;st=uv;mat=info.x;
 gl_Position=projectionMatrix*viewMatrix*q;
}
`;
export const buildingFrag=`
varying vec3 colour,pos;
varying vec2 st;
varying float mat;
uniform sampler2D atlas,brick,trees,fern,signage,objects,storefront,wrack,saloon,tideborn,places;
uniform vec4 actor;
vec3 tex(vec2 offset,vec2 uv){
 return texture2D(atlas,(offset+.018+.964*fract(uv))*.5).rgb;
}
void main(){
 vec3 c=colour;
 #ifdef LEAVES
 vec4 leaf=mat<6.5?texture2D(trees,st):texture2D(fern,st);
 if(leaf.a<.46)discard;
 c*=leaf.rgb*1.49;
 c*=.61+.42*smoothstep(.01,1.1,pos.y);
 #else
 if(mat<.5){}
 else if(mat>19.5){
   vec3 tile=texture2D(places,st).rgb;
   c*=tile*(mat>20.5?1.86:1.34);
   if(mat>20.5)c+=tile*tile*.44;
  }
 else if(mat>15.5){
  float slot=floor(mat+.1)-16.;
  vec3 texel=texture2D(tideborn,(vec2(mod(slot,2.),1.-floor(slot*.5))+st)*.5).rgb;
  c=texel*1.53+texel*texel*.38;
 }
 else if(mat>14.5)c*=texture2D(saloon,st).rgb*1.31;
 else if(mat>13.5)c*=texture2D(wrack,st).rgb*1.49;
 else if(mat>12.5)c=texture2D(storefront,st).rgb*1.13;
 else if(mat>11.5)c=texture2D(objects,st).rgb*1.19;
 else if(mat<1.5)c*=texture2D(brick,st).rgb*1.45;
 else if(mat<2.5)c*=tex(vec2(0.,1.),st)*1.44;
 else if(mat<3.5)c*=tex(vec2(1.),st)*1.53;
 else if(mat<4.5)c*=tex(vec2(0.),st)*1.47;
 else if(mat<5.5)c*=tex(vec2(1.,0.),st)*1.87;
 else if(mat<8.5)c=texture2D(signage,st).rgb;
 else if(mat<9.5){gl_FragColor=vec4(mix(c*1.45,haze,fog(pos)*.83),1.);return;}
 else if(mat<10.5){
  vec3 g=tex(vec2(0.,1.),st);
  c*=.52+g; c=mix(c,vec3(.16,.081,.043),smoothstep(.19,.32,.5-g.r)*.72);
 }else{
  c*=.7+tex(vec2(0.,1.),st)*.85;
  c+=vec3(.05,.065,.07)*smoothstep(.38,.78,st.y);
 }
 #endif
 float d=distance(eye,pos);
 float a=mix(occlusion(pos),1.,smoothstep(0.,2.,pos.y));
 float side=chapter==1.? .6+.91*lightShaft(pos):.71+.25*smoothstep(.2,10.,pos.y);
 c=c*grade*side*mix(.36,1.,a);
 c+=vec3(.003,.008,.009);
 #ifdef PERFORMER
 vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
 vec3 V=normalize(eye-pos);
 float edge=1.-abs(dot(N,V));
 c=c*1.14+vec3(.15,.2,.205)*edge*edge*(.3+.7*abs(N.y));
 c+=vec3(.44,.115,.06)*actor.z;
 #endif
 if(zone==4.||zone==7.){float e=length(eye-pos);
    c+=vec3(.62,.55,.47)*max(0.,1.-e*.094)*(.15+c);
    c+=vec3(.33,.037,.008)*pow(.5+.5*cos(pos.z*.67+uTime*.44),6.);
 }
 if(zone==2.||zone==8.)c+=vec3(.25,.096,.02)*max(0.,1.-abs(pos.y-1.)*.33)*smoothstep(.57,1.,sin(pos.z*1.3));
 c+=vec3(1.,.225,.051)*signalGlow(pos)*(.28+c*1.69);
 c+=vec3(1.,.59,.28)*flash*max(0.,1.-d*.16)*.81;
 if(chapter==2.)c+=beacon*vec3(.7,.38,.13)*max(0.,1.-length(pos.xz-vec2(0.,96.))*.094);
 gl_FragColor=vec4(air(c,pos),1.);
}
`;
export const floorVert=`
varying vec3 pos;
void main(){
 pos=position;
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
}
`;
export const floorFrag=`
varying vec3 pos;
uniform sampler2D reflected;
uniform float edge;
uniform vec3 feet[12];
uniform vec3 wash;
vec2 wave(vec2 q,float t){
 vec2 cell=floor(q);float v=hash(cell);float time=fract(v*7.+t);
 vec2 p=fract(q)-.25-.5*vec2(v,fract(v*56.));
 float d=length(p)-time*.32;
 return p*(sin(d*91.)*max(0.,1.-abs(d)*14.)*(1.-time));
}
void main(){
 vec2 xz=pos.xz;
 vec2 uv=gl_FragCoord.xy/size;uv.y=1.-uv.y;
 float d=length(eye-pos);
 vec3 rock=texture2D(ground,xz/7.).rgb;
 vec3 mud=texture2D(ground,xz/17.3+.25).rgb;
 float wet=1.-smoothstep(.178,.39,mud.r*.6+rock.g*.4);
 float sea=step(edge,abs(pos.x));
 if(chapter!=2.&&zone!=8.&&zone!=1.)sea=0.;
 float amount=mix(chapter==1.?.16:.41,chapter==1.?.68:.95,wet);
 float t=uTime;
 vec2 ripple=wave(xz*1.3,t*1.11)+wave(xz*2.1,t*.84);
 if(zone==2.||zone==4.||zone==3.||zone==6.||zone==7.)ripple*=0.;
 float ring=0.;
 if(wash.z<1.3&&zone!=6.){
  vec2 offset=xz-wash.xy;
  float radius=length(offset);
  float front=radius-wash.z*1.64;
  ring=(1.-smoothstep(.01,.4,abs(front)))*(1.-wash.z/1.3);
  ripple+=offset/max(.01,radius)*ring*.56*sin(41.*front);
 }
 vec2 q=xz*vec2(.6,1.26);
 vec2 warp=texture2D(ground,q*.08+vec2(.024*t,.035*t)).rg-.18;
 float chop=sin(q.y*2.4+t+warp.x*7.)+sin(q.y*4.-t*1.8+q.x*1.7);
 uv+=vec2(.04,.092)*((.46+.55*sea)*warp+(rock.gr-.21)*.16+ripple*.89+vec2(.016,.046)*chop*(1.+4.*sea));
 vec3 reflection=texture2D(reflected,clamp(uv,.001,.999)).rgb;
 float shadow=occlusion(pos);
 for(int i=0;i<12;i++){
  vec3 p=feet[i];vec2 delta=xz-p.xy;
  shadow*=1.-max(0.,1.-dot(delta,delta)*1.2)*p.z;
 }
 float mask=chapter==1.? .61+lightShaft(pos):1.;
 vec3 c=(.76*rock+.24*mud)*grade*mask*.94;
 float fresnel=1.-clamp(eye.y/max(d,.5),0.,1.);
 c=air(c,pos);
 c=mix(c,reflection*vec3(.89,.96,.96),amount*(.48+.51*fresnel));
 if(zone==6.){
  float snow=smoothstep(.15,.295,.32*rock.r+.68*mud.g+.065*sin(.66*pos.x));
  c=mix(c,air(vec3(.58,.66,.76)*(.68+.47*rock.r+.24*mud.g),pos),.18+.8*snow);
 }
 if(zone==2.)c+=vec3(.02,.015,.09)+vec3(.26,.05,.015)*smoothstep(.8,1.,sin(pos.x*.92+pos.z*.76))*max(0.,1.-d*.085);
 if(zone==7.||zone==4.)c+=vec3(.28,.039,.014)*pow(.5+.5*cos(pos.z*.67+uTime*.44),5.);
 c*=mix(.39,1.,shadow);
 c+=vec3(.51,.62,.68)*ring*(.18+rock.r*.61);
 c+=length(ripple)*.27+sea*vec3(.02,.05,.06);
 c+=vec3(1.,.18,.024)*signalGlow(pos)*(.37+wet*.8+chop*.065);
 c+=flash*vec3(1.,.63,.24)*max(0.,1.-d/4.)*.35;
 gl_FragColor=vec4(c,1.);
}
`;
export const skyVert=`
varying vec3 d;
void main(){
 d=position;
 vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
 gl_Position=p.xyww;
}
`;
export const skyFrag=`
varying vec3 d;
void main(){
 vec3 n=normalize(d);
 float y=max(0.,n.y);
 vec2 uv=vec2(atan(n.x,-n.z)/3.14159+.63+uTime*.00045,.052+.91*y);
 vec3 cloud=texture2D(clouds,uv).rgb;
 vec3 a=(chapter==2.?vec3(.39,.54,.64):chapter==1.?vec3(1.25,1.18,1.03):vec3(.89,1.,1.05));
 vec3 c=mix(haze,cloud*a,smoothstep(.0,.28,y)*.93);
 if(zone==1.||zone==5.||zone==8.||zone==7.||zone==6.){
  c=mix(haze*1.12,cloud*grade,smoothstep(0.,.67,y));
  if(zone==8.){
   vec3 lunar=normalize(vec3(-.45,.32,-.9));
   float r=length(n-lunar);
   vec3 veil=texture2D(clouds,(n.xy-lunar.xy)*3.+.55).rgb;
   float disk=1.-smoothstep(.057,.061,r);
   float bloom=.26*exp(-r*8.)+.23*exp(-r*19.);
   c+=vec3(.97,.85,.69)*(bloom+disk*(.38+veil.r*.4+.15*(n.y-lunar.y)/.06))*(1.-.42*cloud.r);
  }
  if(zone==7.)c+=vec3(.71,.16,.015)*pow(max(0.,1.-y),7.);
 }
 c+=vec3(.73,.86,1.)*storm*(.36+cloud.b);
 gl_FragColor=vec4(c,1.);
}
`;
