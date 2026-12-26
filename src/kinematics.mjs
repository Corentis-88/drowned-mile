// One clock for the visible action, contact poses and mechanism sounds.
// Input is simulation time so a pause or a weapon change never leaves a delayed sound behind.
export const clamp=x=>Math.min(1,Math.max(0,x));
export function ease(a,b,t){
 const x=clamp((t-a)/(b-a));return x*x*(3-2*x)
}
export function envelope(t,a,b,c,d){return ease(a,b,t)*(1-ease(c,d,t))}
export function pose(p,gun){
 const r=p.reload?clamp(1-p.reload/gun.reload):0;
 const t=p.cycle??9,i=gun.key,bow=i===3;
 const lift=envelope(r,.02,.25,.76,1);
 const open=envelope(r,.105,.305,.692,.88);
 const draw=envelope(r,.27,.42,.765,.95);
 const load=ease(.48,.675,r);
 const slide=envelope(t,.109,.264,.346,.53);
 const eject=clamp((r-.323)/.26),bolt=clamp((t-.218)/.34);
 const strike=Math.sin(Math.PI*clamp((p.swing||0)/.53));
 const string=bow?(p.rounds?0:1-ease(.23,.65,r)):0;
 const engaged=r>.655||(!!p.rounds&&(!r||r<.33));
 return {r,t,i,lift,open,draw,load,slide,eject,bolt,strike,string,engaged}
}
export const reloadCues=[[.15,"latch"],[.336,"brass"],[.645,"seat"],[.84,"latch"]];
