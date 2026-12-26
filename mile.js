(()=>{var Mr=i=>Math.min(1,Math.max(0,i));function ki(i,e,t){let n=Mr((t-i)/(e-i));return n*n*(3-2*n)}function gn(i,e,t,n,s){return ki(e,t,i)*(1-ki(n,s,i))}function zu(i,e){let t=i.reload?Mr(1-i.reload/e.reload):0,n=i.cycle??9,s=e.key,r=s===3,a=gn(t,.02,.25,.76,1),o=gn(t,.105,.305,.692,.88),c=gn(t,.27,.42,.765,.95),l=ki(.48,.675,t),u=gn(n,.109,.264,.346,.53),h=Mr((t-.323)/.26),f=Mr((n-.218)/.34),p=Math.sin(Math.PI*Mr((i.swing||0)/.53)),b=r?i.rounds?0:1-ki(.23,.65,t):0,x=t>.655||!!i.rounds&&(!t||t<.33);return{r:t,t:n,i:s,lift:a,open:o,draw:c,load:l,slide:u,eject:h,bolt:f,strike:p,string:b,engaged:x}}var Gu=[[.15,"latch"],[.336,"brass"],[.645,"seat"],[.84,"latch"]];var Vu=[0,3,9,10],Hu={listener:{name:"Listener",hp:2,pace:2.78,hearing:1,tip:"Crouch before you get close."},skitter:{name:"Skitter",hp:1,pace:4.35,hearing:.87,tip:"Low and fast. Aim low or strike."},cantor:{name:"Cantor",hp:2,pace:1.68,hearing:1.34,tip:"Stop the red throat before it calls the pack."},brine:{name:"Brinejaw",hp:2,pace:2.02,hearing:1.14,tip:"Sidestep the green spit. Cover blocks it."},diver:{name:"Iron Diver",hp:4,pace:1.76,hearing:.94,tip:"Step aside when the helmet glows. Strike after its rush."}},Zp=[{name:"The Salt Exchange",place:"St. Oran   /   Fish auction",time:"16.21",width:13,length:79,items:[[8,23,"chain","Find the winch handle"],[-9,51,"winch","Lift the market grille"],[0,77,"end","Follow the bells"]],supplies:[[-3,6,"ammo"],[-9,20,"bottle"],[6,40,"health"],[-3,43,"ammo"],[5,56,"bottle"],[9,70,"ammo"]],letter:[10,33,"Night shift","I put your little green boat back in the window. That way when the water goes down you'll remember which stall is ours."],enemies:[[-2,20,-2,28,"skitter"],[6,31,9,40],[-8,40,-5,39,"skitter"],[0,55,1,60],[7,66,2,66,"skitter"],[-5,71,-8,68]],blocks:[["stall",-7,12,7,3],["stall",6,15,6,3],["ice",2,25,3,5],["crate",-8,26,2,2],["stall",-4,34,9,3],["ice",6,35,3,5],["stall",5,46,8,3],["stall",-7,45,5,3],["ice",-4,56,2,5],["stall",6,61,8,3],["crate",-7,63,2,2],["ice",-1,69,3,5]]},{name:"The Sunken Nave",place:"Saint Agnes   /   West transept",time:"16.35",width:10,length:70,items:[[-7,22,"rope","Cut the left bell rope"],[7,22,"rope","Silence the other bell"],[0,54,"seal","Recover the vestry key"],[0,68,"end","Exit through the sacristy"]],supplies:[[5,5,"bottle"],[-8,13,"ammo"],[0,24,"ammo"],[-7,37,"health"],[8,46,"ammo"],[-4,58,"bottle"]],letter:[-8,50,"The ninth peal","The last bell rang at half past five. When it rang again I nearly ran out to greet the old man. He's been gone three winters now."],enemies:[[0,18,-3,17,"cantor"],[8,26,7,33],[-7,30,-8,42,"skitter"],[1,38,0,47],[5,49,7,56,"cantor"],[-4,61,2,60]],blocks:[...Array.from({length:5},(i,e)=>[-1,1].map(t=>["bench",t*4,10+8*e,4.3,1])).flat(),["pillar",0,30,2.4,2.4],["altar",0,50,6,1.6],["altar",-6,56,2,3],["pillar",6,62,2,2]]},{name:"The Red Line",place:"Road tunnel   /   East bore",time:"17.18",width:9,length:92,items:[[-6,27,"valve","Shut the first steam valve"],[6,58,"valve","Shut the second valve"],[-6,76,"switch","Power the extraction fan"],[0,90,"end","Find the surface hatch"]],supplies:[[5,10,"ammo"],[-4,20,"health"],[7,34,"bottle"],[-7,50,"ammo"],[-5,67,"health"],[6,79,"ammo"]],letter:[-7,40,"Mileage","We crawled two hundred yards in four hours. A woman came down the tunnel passing out tea in her best china cups. Nobody had the heart to tell her."],enemies:[[2,18,3,21,"brine"],[-4,32,-5,37],[6,38,7,46,"skitter"],[-3,48,1,52,"brine"],[0,62,-6,62],[-1,71,3,72,"cantor"],[4,82,0,84]],blocks:[["car",-3,12,2.1,5],["car",5,16,2,5],["truck",1,27,2.6,6],["bar",-5,24,5,1],["car",-3,41,2,5],["car",2,44,2,5],["bar",5,52,6,1],["car",-4,57,2,5],["truck",4,67,2.6,6],["car",-2,76,2.1,5],["bar",-5,84,5,1]]},{name:"Winter Gardens",place:"The palm house   /   Mother's glass",time:"17.49",width:15,length:75,items:[[10,34,"seed","Take a cutting from the rose"],[-9,18,"pump","Restore the irrigation line"],[-11,59,"switch","Unlock the north greenhouse"],[0,73,"end","Take the pine trail"]],supplies:[[-4,9,"bottle"],[8,12,"ammo"],[11,26,"health"],[3,41,"ammo"],[-10,49,"bottle"],[9,57,"health"],[-6,65,"ammo"]],letter:[12,48,"A small thing","I know you said no more presents. So I gave your name to a rose. When it blooms it is the exact red of that ridiculous hat."],enemies:[[-2,21,4,22,"cantor"],[10,30,9,39,"brine"],[-9,26,-10,31],[0,36,-4,40,"skitter"],[6,49,4,53,"brine"],[-7,58,-6,61],[2,65,3,59,"skitter"]],blocks:[["bed",3,13,5,6],["bed",-6,13,5,4],["bed",-5,28,4,8],["bed",6,27,4,5],["fountain",0,31,5,5],["bed",-10,39,5,6],["bench",5,39,5,1],["bed",-2,47,6,6],["bed",9,47,3,6],["fountain",0,57,5,5],["bed",9,65,6,5],["bed",-11,68,4,4]]},{name:"Blackpine",place:"Old coast road   /   North ridge",time:"18.22",width:16,length:96,items:[[-10,27,"flare","Find the ranger's flare"],[11,61,"flarelit","Mark the ridge for the lifeboat"],[0,94,"end","Descend into the shipyard"]],supplies:[[5,8,"health"],[-6,16,"ammo"],[0,26,"bottle"],[12,38,"ammo"],[-10,47,"health"],[6,54,"ammo"],[-12,69,"bottle"],[2,77,"ammo"]],letter:[12,70,"Forty-one steps","Forty-one steps to the ridge on your shoulders. I know because I counted. I could walk by then. I just liked being that tall."],enemies:[[-1,17,2,25,"skitter"],[4,20,8,24,"skitter"],[-10,36,-4,40,"cantor"],[6,36,0,42,"brine"],[1,54,-4,51],[9,60,12,68,"skitter"],[-5,73,-4,79,"skitter"],[4,84,-2,81,"cantor"]],blocks:[["rock",-6,10,6,5],["pine",6,15,4,5],["cabin",-10,21,8,6],["rock",6,30,6,4],["pine",-3,33,5,6],["pine",10,44,5,6],["rock",-7,45,4,7],["rock",1,48,6,4],["pine",-8,57,5,6],["pine",12,54,4,5],["cabin",1,65,10,7],["rock",-10,79,6,7],["pine",9,80,5,6],["pine",-3,89,5,4]]},{name:"Dry Dock Nine",place:"The foundry   /   Keel blocks",time:"19.06",width:14,length:88,items:[[10,24,"cool","Start the fire main"],[-10,55,"crane","Swing the crane clear"],[9,73,"pump","Flood the burning slip"],[0,86,"end","Cross to Old Harbour"]],supplies:[[-7,9,"ammo"],[8,16,"bottle"],[-10,28,"health"],[5,36,"ammo"],[-3,43,"bottle"],[11,49,"ammo"],[4,63,"health"],[-8,69,"ammo"],[2,78,"ammo"]],letter:[10,43,"Depth test","We threw his diving suit into the dock. I heard his boots on the ladder half an hour later. If it runs at you, wait until it lowers its head and step aside."],enemies:[[0,21,5,21,"diver"],[-9,32,-8,39,"skitter"],[6,39,7,32,"brine"],[0,46,-3,51,"cantor"],[-7,57,-5,53,"diver"],[7,58,11,55],[3,73,3,67,"brine"],[-6,76,0,82,"diver"]],blocks:[["box",-6,14,7,3],["box",5,12,3,6],["box",1,27,6,3],["crate",-9,22,2,2],["box",10,34,3,7],["bar",-3,36,7,1],["box",-8,46,3,7],["box",4,48,6,3],["crate",-4,60,2,2],["box",1,58,3,6],["box",9,65,6,3],["box",-6,66,6,3],["bar",0,71,4,1],["box",-8,82,3,6]]},{name:"The Lantern Walk",place:"Old Harbour   /   Memorial quay",time:"19.41",width:11,length:76,items:[[-8,20,"candle","Light a lantern for Dad"],[8,41,"candle","Guide the lifeboat past the wreck"],[-7,62,"candle","Light the harbour entrance"],[0,74,"end","Reach Lantern Point"]],supplies:[[5,9,"ammo"],[-6,13,"health"],[0,19,"bottle"],[5,26,"ammo"],[-7,31,"bottle"],[5,46,"health"],[-5,49,"ammo"],[6,59,"ammo"],[-3,68,"health"]],letter:[9,53,"Unsent","Dad, you left the kitchen light on every night I worked late. I never once thanked you. Tonight the whole harbour gets to see you home."],enemies:[[0,14,4,12,"cantor"],[-5,22,-8,27,"skitter"],[5,30,7,24,"brine"],[-6,36,-5,42,"diver"],[1,42,2,48,"skitter"],[6,51,6,45,"cantor"],[-4,60,-7,64,"brine"],[4,68,0,69,"diver"]],blocks:[["bench",-4,9,4,1],["stall",6,17,6,4],["crate",-4,18,2,2],["stall",-1,26,6,4],["crate",-9,34,2,2],["stall",5,35,6,4],["bench",-1,40,5,1],["stall",-7,46,6,4],["crate",3,53,2,2],["stall",-2,55,5,4],["stall",7,64,6,4],["bench",-5,69,4,1]]}];function Wu([i,e,t]){i.items[2][3]="Enter the market",i.time="15.58",e.time="16.58",e.enemies[2][4]="cantor",e.enemies[0][4]="skitter",e.enemies[6][4]="brine",t.time="20.03",t.enemies[1][4]="skitter",t.enemies[3][4]="brine",t.enemies[4][4]="cantor",t.enemies[6][4]="diver";let[n,s,r,a,o,c,l]=Zp;return[i,n,s,e,r,a,o,c,l,t].map((u,h)=>({...u,id:h,number:String(h+1).padStart(2,"0")}))}function qu(i){if(!i)return null;let e=n=>({...n,stage:Vu[n.stage],notes:n.notes.map(s=>Vu[s]),...n.stage===3?{classic:!0}:{}}),t=e(i);return i.entry&&(t.entry=e(i.entry)),t}var Ku={keys:"Take key",switch:"Start power",end:"Enter",fuel:"Take fuel",pump:"Prime pump",beacon:"Ignite lamp",chain:"Take handle",winch:"Turn winch",rope:"Cut rope",seal:"Take key",valve:"Turn valve",seed:"Take cutting",flare:"Take flare",flarelit:"Fire flare",cool:"Open main",crane:"Move crane",candle:"Light lantern"};var Dt=(i,e,t)=>Math.max(e,Math.min(t,i)),nt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Zt=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),Xn=i=>Math.atan2(Math.sin(i),Math.cos(i)),ws=Wu([{name:"The High Street",place:"St. Oran  /  Old town",time:"16.08",width:12,length:86,photo:"mara",items:[[-7,26,"keys","Find the station key"],[3,60,"switch","Release the flood lock"],[0,84,"end","Enter the station"]],supplies:[[2,9,"ammo"],[-9,17,"bottle"],[5,32,"health"],[-6,47,"ammo"],[8,65,"bottle"],[-6,74,"health"]],letter:[8,20,"The coat check","We pinned the children's names inside their coats before the boats came. Twenty-six coats went out that night. Today the skipper brought twenty-six safety pins back."],enemies:[[2,21,-1,27],[-5,42,3,35],[4,48,5,60],[-5,66,2,73],[7,79,0,77]],blocks:[["car",-4,10,2.1,4.8],["bar",5,15,6,1],["car",-2,20,4.6,2.1],["crate",-9,23,2,2],["car",8,26,2.1,5],["car",-5,31,4.7,2.1],["booth",.7,31,3,4],["bar",8,38,6,1],["truck",-8,40,2.6,6],["car",.5,45,4.7,2.1],["bar",-6,52,7,1],["car",6,54,2.1,4.8],["booth",0,58,3,4],["car",8,62,2.1,5],["car",-6,63,4.7,2.1],["crate",2,68,2,2],["truck",-3,72,2.6,6],["bar",6,74,5,1],["bar",-7,79,6,1]]},{name:"The Glasshouse",place:"Oran Central  /  Platform four",time:"16.42",width:14,length:94,photo:"rail",items:[[10,28,"switch","Start the east generator"],[-11,63,"switch","Start the west generator"],[0,92,"end","Open the service gate"]],supplies:[[-4,9,"ammo"],[12,17,"bottle"],[-10,28,"health"],[1,41,"ammo"],[10,59,"bottle"],[-1,69,"health"],[10,78,"ammo"],[-10,83,"bottle"]],letter:[-11,44,"Final departure","Keep the engine warm until the second bell. My wife is walking in from the pier. She'll have a red umbrella. Please. She always runs late."],enemies:[[-5,15,3,15],[9,34,11,25],[0,38,-4,42],[-9,58,-10,51],[9,52,2,63],[-6,71,4,71],[10,84,0,82],[-8,88,-2,84]],blocks:[["train",-7,16,3.2,17],["bench",5,11,4,.95],["train",6,24,3.2,17],["crate",1,22,2,2],["bench",-4,30,4,1],["crate",10,31,2,2],["bar",0,35,5,1],["booth",-7,40,4,5],["train",6,48,3.2,18],["crate",11,46,2,2],["bench",-1,48,4,1],["train",-6,58,3.2,16],["crate",-1,57,2,2],["bench",5,64,5,1],["crate",-11,66,2,2],["booth",1,74,4,5],["bench",-8,76,5,1],["train",7,81,3.2,15],["crate",-4,87,2,2]]},{name:"The Breakwater",place:"Lantern Point  /  North pier",time:"17.11",width:10,length:100,photo:"coast",items:[[6,33,"fuel","Collect the fuel can"],[-5,64,"pump","Prime the lighthouse pump"],[0,90,"beacon","Ignite the beacon"],[0,98,"end","Reach Liv"]],supplies:[[4,8,"health"],[-3,14,"ammo"],[8,23,"bottle"],[-5,35,"health"],[3,46,"ammo"],[-7,53,"bottle"],[6,66,"ammo"],[-6,75,"health"],[7,82,"ammo"],[-7,90,"ammo"]],letter:[-7,25,"Keep watch","If you see a light sweeping the water, light yours too. We've painted the name of every street on the hull. People stop being afraid when they see their address."],enemies:[[-1,21,5,24],[-7,32,-4,38],[6,39,-1,43],[3,57,8,66],[-7,59,-2,53],[1,71,-5,72],[4,84,-3,84]],blocks:[["box",-5,9,2.6,6],["crate",5,14,2,2],["box",3,19,6,2.6],["bar",-6,20,5,1],["box",-2,29,2.6,7],["crate",6,30,2,2],["box",2,38,2.6,7],["crate",-7,41,2,2],["bar",-3,47,7,1],["box",6,49,2.6,7],["box",-3,59,2.6,6],["crate",2,63,2,2],["box",6,70,5.5,2.6],["crate",-5,70,2,2],["box",-1,78,2.6,6],["bar",6,78,4,1],["crate",5,88,2,2],["crate",-5,87,2,2],["bar",-8,96,3,1],["bar",8,96,3,1]]}]),$p=[{name:"Revolver",short:"Revolver",key:0,at:0,cap:6,stock:8,gap:.32,reload:1.6,tip:"Six shots"},{name:"Double barrel",short:"Shotgun",key:1,at:2,cap:2,stock:10,gap:.48,reload:1.74,tip:"Hits a group up close"},{name:"Lookout rifle",short:"Rifle",key:2,at:4,cap:5,stock:12,gap:.86,reload:1.92,tip:"Long range \xB7 2.5\xD7 scope"},{name:"Crossbow",short:"Crossbow",key:3,at:6,cap:1,stock:9,gap:.7,reload:1.41,tip:"A quiet bolt keeps the others away"},{name:"Flare pistol",short:"Flare",key:4,at:8,cap:1,stock:5,gap:.68,reload:1.85,tip:"Bursts on impact and stuns a group"}],em={stall:1.34,ice:1.2,pillar:7,altar:1.4,bed:1.5,pine:3,cabin:4,fountain:1.42,rock:2.7,car:1.36,truck:2.7,bar:1.1,booth:3.3,crate:1.5,train:3.85,bench:1,box:2.7};function tm(i){return i.blocks.map(([e,t,n,s,r])=>({type:e,x:t,z:n,w:s,d:r,h:em[e],l:t-s/2,r:t+s/2,b:n-r/2,t:n+r/2}))}function nm(i,e,t,n){return i>t.l-n&&i<t.r+n&&e>t.b-n&&e<t.t+n}function im(i,e,t,n){let s=e.x-i.x||1e-7,r=e.z-i.z||1e-7,a=(t.l-n-i.x)/s,o=(t.r+n-i.x)/s,c=(t.b-n-i.z)/r,l=(t.t+n-i.z)/r;return Math.max(0,Math.min(a,o),Math.min(c,l))<=Math.min(1,Math.max(a,o),Math.max(c,l))}function Sr(){return{stage:0,index:0,bag:{rounds:6,reserve:8,meds:1,glass:3,hp:100},notes:[],kills:0,shots:0,falls:0,time:0}}var wr=class{constructor(e,t=!1,n=()=>{}){let{stage:s,index:r,bag:a}=structuredClone(e);this.c=ws[s],this.level=s,this.blocks=tm(this.c),this.emit=n,this.assist=t,this.stats=structuredClone(e),this.index=r,this.items=this.c.items.map(([b,x,m,g])=>({x:b,z:x,type:m,label:g}));let o=r?this.items[r-1]:{x:0,z:2};this.p={x:o.x,z:o.z,yaw:0,pitch:-.022,height:1.58,low:!1,walk:0,speed:0,hurt:0,flash:0,stun:0,cool:0,reload:0,guard:2,cycle:9,swing:0,lower:0,sway:0,...a},this.rack=$p.filter(b=>s>=b.at).map(b=>({...b,rounds:b.cap,reserve:b.stock,...a.kit?.[b.key]||{}}));let c=this.rack.at(-1);a.kit||(this.rack[0].rounds=a.rounds,this.rack[0].reserve=a.reserve),this.unlock=s>0&&s===c.at&&!a.kit?.[c.key];let l=this.unlock?c:this.rack[a.equipped]||this.rack[0];Object.assign(this.p,{rounds:l.rounds,reserve:l.reserve,equipped:l.key}),this.spark=null,this.supplies=this.c.supplies.map(([b,x,m],g)=>({x:b,z:x,type:m,id:g,taken:!!e.taken?.includes(g)}));let[u,h,f,p]=this.c.letter;this.supplies.push({x:u,z:h,type:"note",title:f,body:p,id:99,taken:e.notes.includes(s)}),this.traces=[],this.now=0,this.threat=0,this.siege=0,this.danger=0,this.nextStep=0,this.bottle=null,this.noise=0,this.nextCall=0,this.foes=[],this.ended=!1,this.tips=new Set,this.graph=[],this.spit=[],this.specialTime=0,this.signal=0,this.identify=0,this.warden=!1,this.siren=0;for(let b of this.blocks)for(let x of[b.l-.53,b.r+.53])for(let m of[b.b-.53,b.t+.53])this.free(x,m,.39)&&this.graph.push({x,z:m,links:[]});for(let b of this.graph)for(let x of this.graph)b!==x&&this.clear(b,x,.39)&&b.links.push([x,nt(b,x)]);this.c.enemies.forEach(([b,x,m,g],_)=>{e.dead?.includes(_)||this.add(b,x,m,g,_)}),r===3&&s===9&&this.beginSiege()}add(e,t,n,s,r,a=this.c.enemies[r]?.[4]||"listener"){let o=a==="diver",c=Hu[a];this.foes.push({x:e,z:t,id:r,home:[{x:e,z:t},{x:n,z:s}],dest:1,pace:0,hp:c.hp,kind:a,type:c,heavy:o,skill:0,recover:0,charge:0,cast:0,form:"",seen:!1,face:Math.PI,hit:0,anger:0,freeze:0,wind:0,step:r,down:0,chant:r*.3,alarm:0,route:0,focus:null})}clear(e,t,n=0,s=0){return!this.blocks.some(r=>r.h>=s&&im(e,t,r,n))}free(e,t,n=.4){return Math.abs(e)<this.c.width-n&&t>n&&t<this.c.length-n&&!this.blocks.some(s=>nm(e,t,s,n))}move(e,t,n){this.free(e.x+t,e.z)&&(e.x+=t),this.free(e.x,e.z+n)&&(e.z+=n)}path(e,t){if(this.clear(e,t,.39))return t;let n=[];for(let s of this.graph)s.cost=1/0,s.visited=!1;for(let s of this.graph)this.clear(e,s,.39)&&(s.cost=nt(e,s),s.first=s,n.push(s));for(;n.length;){let s=0;for(let a=1;a<n.length;a++)n[a].cost+nt(n[a],t)<n[s].cost+nt(n[s],t)&&(s=a);let r=n.splice(s,1)[0];if(r.visited=!0,this.clear(r,t,.39))return r.first;for(let[a,o]of r.links)!a.visited&&r.cost+o<a.cost&&(a.cost===1/0&&n.push(a),a.cost=r.cost+o,a.first=r.first)}return t}get task(){return this.items[this.index]}get label(){return this.siege>0?"Survive until the lamp catches":this.task?.label||"Safe"}get near(){return this.task&&nt(this.task,this.p)<2.55&&!this.siege&&this.clear(this.p,this.task)}get gun(){return this.rack[this.p.equipped]}stow(){Object.assign(this.gun,{rounds:this.p.rounds,reserve:this.p.reserve})}equip(e){let t=this.p;if(this.ended||this.rack.length<2)return;let n=e??(t.equipped+1)%this.rack.length;if(!this.rack[n]||n===t.equipped)return;this.stow(),t.scoped=!1;let s=this.rack[n];t.equipped=n,t.rounds=s.rounds,t.reserve=s.reserve,t.cool=Math.max(.17,t.cool),t.reload=0,t.cycle=9,t.lower=1,this.emit("switchgun"),this.emit("msg",s.name+" \xB7 "+s.tip),t.rounds===0&&t.reserve&&this.reload()}restock(){this.stow();for(let e of this.rack)e.reserve=Math.min(54,e.reserve+[6,3,4,2,1][e.key]);this.p.reserve=this.gun.reserve}serialize(){return this.stow(),{...this.stats,index:this.index,bag:{equipped:this.p.equipped,kit:this.rack.map(({rounds:e,reserve:t})=>({rounds:e,reserve:t})),hp:Math.max(65,this.p.hp),rounds:this.p.rounds,reserve:this.p.reserve,meds:this.p.meds,glass:this.p.glass},taken:this.supplies.filter(e=>e.taken).map(e=>e.id),dead:this.c.enemies.map((e,t)=>t).filter(e=>!this.foes.some(t=>t.id===e&&t.hp>0))}}beginSiege(){this.p.yaw=Math.PI,this.p.pitch=-.015,this.siege=this.assist?12:21,this.waves=[1,5,10,15].filter(e=>e<this.siege-2),this.held=0,this.restock(),this.restock()}use(){if(!this.near||this.ended)return;let e=this.task;if(this.index++,this.emit("use",e),e.type==="end"){this.ended=!0;let t=this.serialize().bag;t.hp=100,t.glass=Math.max(t.glass,2),t.meds=Math.max(t.meds,1),t.reserve=Math.max(9,t.rounds+t.reserve-2),t.rounds=6;for(let n of this.rack){let s=t.kit[n.key];s.reserve=Math.max(s.reserve+s.rounds-n.cap,[9,6,6,5,3][n.key]),s.rounds=n.cap}this.emit("next",{...this.stats,stage:this.level+1,index:0,dead:[],taken:[],bag:t});return}if(e.type==="beacon"&&(this.beginSiege(),this.emit("voice","l5")),e.type==="fuel"&&this.emit("voice","m5"),["switch","pump","winch","valve","cool","crane","flarelit"].includes(e.type)&&(this.hear(e,e.type==="flarelit"?35:14,5),this.signal=2.3,this.emit(e.type==="flarelit"?"thunder":e.type==="winch"?"diver":"steam",e)),e.type==="rope"&&(this.emit("bell",e),this.hear(e,17,4,!0)),e.type==="candle"){this.emit("bell",e),this.signal=3.5;for(let t of this.foes)nt(t,e)<12&&(t.freeze=3.5)}e.type==="seed"&&(this.emit("take","Rose cutting \xB7 +1 dressing"),this.p.meds++),this.emit("save",this.serialize())}heal(){let e=this.p;if(!e.meds||e.hp>=100){this.emit("msg",e.meds?"Already at full health":"No dressings left");return}e.meds--,e.hp=Math.min(100,e.hp+55),this.emit("take","Dressing applied")}reload(){let e=this.p;e.reload||e.rounds===this.gun.cap||!e.reserve||(e.reload=this.gun.reload,this.emit("reload"))}hear(e,t,n,s=!1){for(let r of this.foes)r.hp>0&&nt(e,r)<t&&(r.anger<=0&&(r.alarm=.8),r.anger=n,r.focus={x:e.x,z:e.z},r.route=0,r.lure=s?2.6:0)}throw(){let e=this.p;if(!e.glass){this.emit("msg","No bottles");return}if(this.bottle)return;e.glass--;let t={x:e.x,z:e.z};for(let n=0;n<35;n++){let s=t.x+Math.sin(e.yaw)*.36,r=t.z+Math.cos(e.yaw)*.36;if(!this.free(s,r,.45))break;t={x:s,z:r}}this.bottle={x:e.x,z:e.z,end:t,t:0,yaw:e.yaw,height:e.height},this.emit("toss")}target(){let e=this.p,t=null,n=1e9;for(let s of this.foes)if(s.hp>0){let r=nt(e,s),a=Math.abs(Xn(Zt(e,s)-e.yaw)),o=Math.abs(e.pitch-Math.atan2((s.kind==="skitter"?.76:s.heavy?1.59:1.32)-e.height,r));if(r>(this.gun.key===1?14:this.gun.key===2?56:35)||a>(this.gun.key===1?.27:e.scoped?.045:.14)+(this.assist?e.scoped?.046:.19:0)+.62/(r+.2)||o>(e.scoped?.073:.23)+1.34/(r+.15)||!this.clear(e,s,0,Math.min(e.height,1.29)))continue;let c=a*10+r*(e.scoped?.013:.12)+o;c<n&&(t=s,n=c)}return t}scatter(e,t,n){if(!Number.isFinite(e.x+e.z+t))return;let s=this.level===6&&(n===0||n===5)?4:n;this.traces.unshift({x:e.x,z:e.z,y:t,kind:s,at:this.now}),this.traces.length>6&&this.traces.pop(),(n===0&&t<.1||n===3)&&(this.impact={x:e.x,z:e.z,at:this.now})}miss(){let e=this.p,t=Math.sin(e.yaw),n=Math.cos(e.yaw),s=Math.tan(e.pitch);for(let r=.48;r<=31;r+=.26){let a=e.x+t*r,o=e.z+n*r,c=e.height+s*r;if(c>4.8)return;if(c<.065){this.scatter({x:a,z:o},.035,0);return}if(c<2.3&&!this.free(a,o,.04)){this.scatter({x:a-.12*t,z:o-.12*n},c,1);return}}}fire(){let e=this.p;if(this.ended||e.cool>0||e.reload>0)return;let t=this.target(),n=t&&nt(e,t)<2.05;if(!n&&!e.rounds){if(e.reserve){this.reload();return}this.emit("empty"),this.emit("msg","Empty \xB7 strike at close range");return}n||(e.rounds--,this.stats.shots++,e.flash=this.gun.key===3?0:.12,this.hear(e,[26,32,35,1.3,24][this.gun.key],5),this.noise=this.gun.key===3?.08:1),n?e.swing=.53:e.cycle=0,e.cool=n?.66:this.gun.gap,this.emit(n?"strike":"fire",this.gun.key);let s=n?-1:this.gun.key,r=t;if(!t&&s!==4&&s!==3&&this.miss(),s===4){if(!r){r={x:e.x,z:e.z};for(let a=0;a<50;a++){let o=r.x+Math.sin(e.yaw)*.34,c=r.z+Math.cos(e.yaw)*.34;if(!this.free(o,c,.12))break;r={x:o,z:c}}}this.scatter(r,1.05,2),this.spark={x:r.x,z:r.z,time:1.3},this.hear(r,22,3,!0)}for(let a of this.foes)if(a.hp>0){let o=nt(e,a),c=Math.abs(Xn(Zt(e,a)-e.yaw)),l=s===1&&o<10&&c<.32&&Math.abs(e.pitch)<.59&&this.clear(e,a,0,1),u=s===4&&nt(r,a)<5.4&&this.clear(r,a);if(a!==t&&!l&&!u)continue;let h=Math.abs(e.pitch-Math.atan2((a.kind==="skitter"?.76:a.heavy?1.8:1.63)-e.height,o))<.044&&c*o<.34,f=s===1?o<7?3:o<11?2:1:s===2?h?5:3:s===3||s===4||h&&!n||n&&!a.anger&&e.low||a.recover>0?2:1;a.hp-=f,a.cast=0,a.charge=0,a.skill=1.7;let p=(n?2.3:s===1?5:s===4?4:s===2?3.4:1.55)*(a.heavy?.5:1),b=Zt(u&&a!==r?r:e,a);a.pushX=Math.sin(b)*p,a.pushZ=Math.cos(b)*p,!n&&!u&&this.scatter(a,a.kind==="skitter"?.71:a.heavy?1.62:1.33,a.heavy?1:0),a.hit=.32,a.freeze=s===4?2.6:.5,a.wind=0,a.anger=6,a.focus={x:e.x,z:e.z},a.route=0,a.hp<=0?(this.stats.kills++,this.emit("fallen",a)):this.emit("wound",a)}!e.rounds&&e.reserve&&!n&&this.reload()}damage(e,t){let n=this.p;n.guard>0||this.ended||(n.hp=Math.max(0,n.hp-Math.round(this.assist?e*.46:e)),n.guard=this.assist?1.76:1.35,n.hurt=.55,this.emit("hurt",t),n.hp||(this.ended=!0,this.emit("dead")))}special(e,t,n){let s=this.p;if(e.charge>0){let r=e.x,a=e.z;return e.charge-=t,this.move(e,Math.sin(e.face)*t*8.2,Math.cos(e.face)*t*8.2),n<1.6&&this.clear(e,s)&&(this.damage(38,e),e.charge=0),(Math.hypot(e.x-r,e.z-a)<t*5||e.charge<=0)&&(e.charge=0,e.freeze=e.recover=1.93,this.emit("diver",e)),e.step+=t*12,!0}return e.cast>0?(e.cast=Math.max(0,e.cast-t),e.cast||(e.kind==="cantor"?(this.emit("cantor",e),this.hear(e.focus||e,26,5),this.siren=1.6):e.kind==="brine"?(this.emit("brine",e),this.spit.push({x:e.x,z:e.z,y:1.35,angle:e.face,t:2.3})):e.heavy&&(e.charge=1.03,this.emit("diver",e)),e.skill=e.kind==="cantor"?8:4.9),!0):e.anger&&!e.skill&&n<15&&this.clear(s,e,0,1)&&!e.lure&&(e.kind==="cantor"&&(e.cast=1.26),e.kind==="brine"&&n>3.1&&(e.cast=.92),e.heavy&&n>3.3&&n<10&&(e.cast=1.17),e.cast)?(e.face=Zt(e,s),this.emit("warn",e),this.specialTime||(this.emit("msg",e.heavy?"Sidestep the charge":e.kind==="cantor"?"Silence the Cantor":"Dodge the green spit"),this.specialTime=3.5),!0):!1}enemy(e,t){if(Math.abs(e.pushX||0)+Math.abs(e.pushZ||0)>.035){this.move(e,e.pushX*t,e.pushZ*t);let l=Math.exp(-t*8);e.pushX*=l,e.pushZ*=l}if(e.hp<=0){e.hit=Math.max(0,e.hit-t);let l=e.down;e.down=Math.min(1,e.down+t*.51),l<.264&&e.down>=.264&&(this.scatter(e,.04,0),this.emit("fallwater",e));return}let n=this.p,s=nt(e,n);for(let l of["freeze","hit","anger","route","lure","chant","alarm","skill","recover"])e[l]=Math.max(0,(e[l]||0)-t);if((s<(n.speed>.3?n.low?1.7:n.speed>4?12:7.7:1.15)*e.type.hearing*(this.assist?.72:1)&&(!e.lure||s<1.65)||this.siege>0||s<1.21)&&(e.anger||(e.alarm=.75),e.anger=3.6,e.focus={x:n.x,z:n.z}),!e.seen&&s<14&&this.clear(e,n,0,1.2)&&Math.abs(Xn(Zt(n,e)-n.yaw))<.85&&(e.seen=!0,!this.tips.has(e.kind)&&!this.identify&&(this.tips.add(e.kind),this.identify=4,this.emit("msg",e.type.name+" \xB7 "+e.type.tip))),e.anger&&(this.threat=Math.max(this.threat,Dt((23-s)/16,0,1))),s<13&&e.chant<=0&&this.nextCall<=0&&(e.chant=6,this.nextCall=2.4,this.emit(e.kind==="listener"||e.kind==="cantor"?e.anger?"snarl":"groan":e.kind,e)),e.freeze||!e.wind&&this.special(e,t,s))return;if(e.wind>0){e.wind=Math.max(0,e.wind-t),e.wind<=0&&(s<2.35&&n.guard<=0&&this.clear(n,e)&&this.damage(e.heavy?39:e.kind==="skitter"?19:28,e),e.freeze=.85);return}if(e.anger&&s<1.62&&this.clear(n,e)){e.wind=e.kind==="skitter"?.36:.54,e.face=Zt(e,n),this.emit("snarl",e);return}let a=e.anger?e.focus:e.home[e.dest];if(!a)return;if(nt(e,a)<.6){e.anger?e.anger=Math.min(e.anger,.75):e.dest=1-e.dest,e.route=0;return}(!e.way||e.route<=0||nt(e,e.way)<.22)&&(e.route=.38,e.way=this.path(e,a));let o=Zt(e,e.way);e.face+=Xn(o-e.face)*Math.min(1,t*6);let c=e.anger?e.type.pace*(this.assist?.72:1):e.kind==="skitter"?1.13:.59;this.move(e,Math.sin(o)*c*t,Math.cos(o)*c*t);for(let l of this.foes)if(l!==e&&l.hp>0&&nt(e,l)<.79){let u=Zt(l,e);this.move(e,Math.sin(u)*t,Math.cos(u)*t)}e.step+=c*t*3.1}update(e,t){if(this.ended)return;let n=this.p;this.now+=e,this.spark&&(this.spark.time-=e)<=0&&(this.spark=null);for(let p of["siren","signal","specialTime","identify"])this[p]=Math.max(0,this[p]-e);for(let p=this.spit.length-1;p>=0;p--){let b=this.spit[p];b.t-=e,b.x+=Math.sin(b.angle)*e*7.4,b.z+=Math.cos(b.angle)*e*7.4,b.y=1.1+.18*Math.cos(b.t*3),(!this.free(b.x,b.z,.08)||b.t<=0||nt(b,n)<.74)&&(nt(b,n)<.74&&this.clear(b,n)&&this.damage(24,b),this.spit.splice(p,1))}if(this.ended)return;this.stats.time+=e,this.nextCall-=e,this.threat=0;for(let p of["flash","guard","hurt","cool"])n[p]=Math.max(0,n[p]-e);if(n.lower=Math.max(0,(n.lower||0)-e*4.4),n.swing=Math.max(0,(n.swing||0)-e),n.equipped===2&&n.cycle<.28&&n.cycle+e>=.28&&this.emit("brass",2),n.cycle=(n.cycle??9)+e,n.reload>0){let p=1-n.reload/this.gun.reload;n.reload=Math.max(0,n.reload-e);for(let[b,x]of Gu)p<b&&1-n.reload/this.gun.reload>=b&&!(x==="brass"&&n.equipped>=2)&&this.emit(x,n.equipped);if(!n.reload){let b=Math.min(this.gun.cap-n.rounds,n.reserve);n.rounds+=b,n.reserve-=b}}let{x:s=0,z:r=0,turn:a=0,tilt:o=0}=t;n.scoped&&(a*=.4,o*=.4),n.yaw=Xn(n.yaw+a*e),n.pitch=Dt(n.pitch+o*e,-1.12,1.16);let c=n.low?1.93:t.sprint?5.2:3.72,l=Math.hypot(s,r),u=(s*Math.cos(n.yaw)+r*Math.sin(n.yaw))*c/Math.max(l,1),h=(r*Math.cos(n.yaw)-s*Math.sin(n.yaw))*c/Math.max(l,1),f={x:n.x,z:n.z};if(this.move(n,u*e,h*e),n.speed=nt(n,f)/e,n.height+=((n.low?1.04:1.58)-n.height)*Math.min(1,e*8),n.walk+=n.speed*e*2.7,this.nextStep-=n.speed*e,this.nextStep<=0&&n.speed>.25&&(this.emit("step",n),n.low||this.scatter({x:n.x+Math.sin(n.yaw)*.54,z:n.z+Math.cos(n.yaw)*.54},.025,5),this.nextStep=n.low?.96:1.26),this.noise=Math.max(this.noise-1.5*e,n.speed/6*(n.low?.32:1)),this.bottle){let p=this.bottle;p.t+=e,p.t>.72&&(this.scatter(p.end,.08,3),this.bottle=null,this.hear(p.end,19,5,!0),this.emit("break",p.end))}if(this.siege>0){if(this.held+=e,this.siege=Math.max(0,this.siege-e),this.waves.length&&this.held>this.waves[0]){this.waves.shift();let p=this.waves.length%2?1:-1,b=["diver","cantor","skitter","listener"][this.waves.length];this.add(4*p,81,0,89,10+this.foes.length,b)}this.siege||(this.p.yaw=Zt(this.p,this.task),this.p.pitch=0,this.p.guard=3,this.emit("msg","The beacon is burning \xB7 go inside"),this.emit("lit"))}for(let p of this.foes)if(this.enemy(p,e),this.ended)return;this.danger+=(this.threat-this.danger)*Math.min(1,e*(this.threat>this.danger?4:.6));for(let p of this.supplies)!p.taken&&nt(n,p)<1.85&&this.clear(n,p)&&(p.taken=!0,p.type==="ammo"&&(this.restock(),this.emit("take",this.rack.length>1?"Ammunition \xB7 all weapons":"+6 rounds"),n.rounds||this.reload()),p.type==="bottle"&&(n.glass+=2,this.emit("take","+2 glass bottles")),p.type==="health"&&(n.meds++,this.emit("take","+1 dressing")),p.type==="note"&&(this.stats.notes.push(this.level),this.emit("note",p)))}};var Of=0,Wl=1,zf=2;var la=1,Gf=2,cr=3,In=0,hn=1,Gt=2,gs=0,lr=1,hr=2,ql=3,Kl=4,Vf=5;var bs=100,Hf=101,Wf=102,qf=103,Kf=104,Xf=200,Qf=201,Jf=202,jf=203,Xl=204,Ql=205,Yf=206,Zf=207,$f=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,bo=0,Ao=1,xo=2,Ws=3,_o=4,vo=5,yo=6,Mo=7,Jl=0,ad=1,od=2,ii=0,jl=1,Yl=2,Zl=3,$l=4,eh=5,th=6,nh=7,Ll="attached",cd="detached",ih=300,Ci=301,Wi=302,ha=303,ua=304,Yn=1e3,En=1001,qs=1002,ut=1003,ur=1004;var fa=1005;var Ut=1006,Vo=1007;var si=1008;var mn=1009,sh=1010,rh=1011,fr=1012,Ho=1013,Gn=1014,un=1015,Vn=1016,Wo=1017,qo=1018,As=1020,ah=35902,oh=35899,ch=1021,lh=1022,Pn=1023,Zn=1026,ri=1027,Ko=1028,Xo=1029,qi=1030,Qo=1031;var Jo=1033,da=33776,pa=33777,ma=33778,ga=33779,jo=35840,Yo=35841,Zo=35842,$o=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,ba=37490,rc=37491,ac=37808,oc=37809,cc=37810,lc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,bc=37819,Ac=37820,xc=37821,_c=36492,vc=36494,yc=36495,Mc=36283,wc=36284,Aa=36285,Sc=36286;var ss=2300,rs=2301,mo=2302,Bl=2303,Dl=2400,kl=2401,Nl=2402,ld=2500;var hh=0,xa=1,dr=2,hd=3200;var Tc=0,ud=1,Ii="",kt="srgb",rn="srgb-linear",Gr="linear",it="srgb";var go=7680;var fd=519,dd=512,pd=513,md=514,uh=515,gd=516,bd=517,fh=518,dh=519,ph=35044;var mh="300 es",Rn=2e3,Ks=2001;function sm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rm.Float16Array=Float16Array);function am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Xs("canvas");return i.style.display="block",i}var Xu={},Qs=null;function Vr(...i){let e="THREE."+i.shift();Qs?Qs("log",e,...i):console.log(e,...i)}function xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=xd(i);let e="THREE."+i.shift();if(Qs)Qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=xd(i);let e="THREE."+i.shift();if(Qs)Qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cn(...i){let e=i.join(" ");e in Xu||(Xu[e]=!0,Ie(...i))}function _d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[bo]:bo,[xo]:yo,[_o]:_o,[Ws]:vo,[Ao]:Ao,[yo]:xo,[Mo]:Mo,[vo]:Ws},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,Or=Math.PI/180,as=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function om(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cm(i,e,t){return i!==e?(t-i)/(e-i):0}function zr(i,e,t){return(1-t)*i+t*e}function lm(i,e,t,n){return zr(i,e,1-Math.exp(-t*n))}function hm(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pm(i,e){return i+Math.random()*(e-i)}function mm(i){return i*(.5-Math.random())}function gm(i){i!==void 0&&(Qu=i);let e=Qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(i){return i*Or}function Am(i){return i*as}function xm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _m(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function _a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*b,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*b,o*l);break;case"ZYZ":i.set(c*b,c*p,o*u,o*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Rc={DEG2RAD:Or,RAD2DEG:as,generateUUID:ai,clamp:je,euclideanModulo:gh,mapLinear:om,inverseLerp:cm,lerp:zr,damp:lm,pingpong:hm,smoothstep:um,smootherstep:fm,randInt:dm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:bm,radToDeg:Am,isPowerOfTwo:xm,ceilPowerOfTwo:_m,floorPowerOfTwo:_a,setQuaternionFromProperEuler:vm,normalize:Ah,denormalize:bh},Mh=class Mh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var De=Mh,xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],b=r[a+2],x=r[a+3];if(h!==x||c!==f||l!==p||u!==b){let m=c*f+l*p+u*b+h*x;m<0&&(f=-f,p=-p,b=-b,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,c=c*g+f*o,l=l*g+p*o,u=u*g+b*o,h=h*g+x*o}else{c=c*g+f*o,l=l*g+p*o,u=u*g+b*o,h=h*g+x*o;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],b=r[a+3];return e[t]=o*b+u*h+c*p-l*f,e[t+1]=c*b+u*f+l*h-o*p,e[t+2]=l*b+u*p+o*f-c*h,e[t+3]=u*b-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),p=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*b,this._y=l*p*h-f*u*b,this._z=l*u*b+f*p*h,this._w=l*u*h-f*p*b;break;case"YXZ":this._x=f*u*h+l*p*b,this._y=l*p*h-f*u*b,this._z=l*u*b-f*p*h,this._w=l*u*h+f*p*b;break;case"ZXY":this._x=f*u*h-l*p*b,this._y=l*p*h+f*u*b,this._z=l*u*b+f*p*h,this._w=l*u*h-f*p*b;break;case"ZYX":this._x=f*u*h-l*p*b,this._y=l*p*h+f*u*b,this._z=l*u*b-f*p*h,this._w=l*u*h+f*p*b;break;case"YZX":this._x=f*u*h+l*p*b,this._y=l*p*h+f*u*b,this._z=l*u*b-f*p*h,this._w=l*u*h-f*p*b;break;case"XZY":this._x=f*u*h-l*p*b,this._y=l*p*h-f*u*b,this._z=l*u*b+f*p*h,this._w=l*u*h+f*p*b;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wh=class wh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wh.prototype.isVector3=!0;var U=wh,rl=new U,Ju=new xn,Sh=class Sh{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],b=n[8],x=s[0],m=s[3],g=s[6],_=s[1],M=s[4],E=s[7],C=s[2],R=s[5],d=s[8];return r[0]=a*x+o*_+c*C,r[3]=a*m+o*M+c*R,r[6]=a*g+o*E+c*d,r[1]=l*x+u*_+h*C,r[4]=l*m+u*M+h*R,r[7]=l*g+u*E+h*d,r[2]=f*x+p*_+b*C,r[5]=f*m+p*M+b*R,r[8]=f*g+p*E+b*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,b=t*h+n*f+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(e,t)),this}rotate(e){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-e)),this}translate(e,t){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;var Oe=Sh,al=new Oe,ju=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let i={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===it&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rn]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:ju,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:ju,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var Ke=ym();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Xs("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mm=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var wm=0,cl=new U,Ot=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=Ut,a=si,o=Pn,c=mn,l=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ai(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=ih;Ot.DEFAULT_ANISOTROPY=1;var Th=class Th{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],b=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(b-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(b+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,E=(p+1)/2,C=(g+1)/2,R=(u+f)/4,d=(h+x)/4,A=(b+m)/4;return M>E&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=d/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=R/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=d/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-b)*(m-b)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-b)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Th.prototype.isVector4=!0;var Xe=Th,So=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Go=class Go{constructor(e,t,n,s,r,a,o,c,l,u,h,f,p,b,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,p,b,x,m)}set(e,t,n,s,r,a,o,c,l,u,h,f,p,b,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=b,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,b=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+b*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=b+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,b=l*u,x=l*h;t[0]=f+x*o,t[4]=b*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-b,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,b=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=b+p*o,t[1]=p+b*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,b=o*u,x=o*h;t[0]=c*u,t[4]=b*l-p,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=p*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,b=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=b*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+b,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,p=a*l,b=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=p*h-b,t[2]=b*h-p,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,Tm)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ni.crossVectors(n,bn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ni.crossVectors(n,bn)),Ni.normalize(),ka.crossVectors(bn,Ni),s[0]=Ni.x,s[4]=ka.x,s[8]=bn.x,s[1]=Ni.y,s[5]=ka.y,s[9]=bn.y,s[2]=Ni.z,s[6]=ka.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],b=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],E=n[11],C=n[15],R=s[0],d=s[4],A=s[8],y=s[12],v=s[1],S=s[5],L=s[9],I=s[13],B=s[2],D=s[6],O=s[10],z=s[14],X=s[3],W=s[7],Y=s[11],$=s[15];return r[0]=a*R+o*v+c*B+l*X,r[4]=a*d+o*S+c*D+l*W,r[8]=a*A+o*L+c*O+l*Y,r[12]=a*y+o*I+c*z+l*$,r[1]=u*R+h*v+f*B+p*X,r[5]=u*d+h*S+f*D+p*W,r[9]=u*A+h*L+f*O+p*Y,r[13]=u*y+h*I+f*z+p*$,r[2]=b*R+x*v+m*B+g*X,r[6]=b*d+x*S+m*D+g*W,r[10]=b*A+x*L+m*O+g*Y,r[14]=b*y+x*I+m*z+g*$,r[3]=_*R+M*v+E*B+C*X,r[7]=_*d+M*S+E*D+C*W,r[11]=_*A+M*L+E*O+C*Y,r[15]=_*y+M*I+E*z+C*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],b=e[3],x=e[7],m=e[11],g=e[15],_=c*p-l*f,M=o*p-l*h,E=o*f-c*h,C=a*p-l*u,R=a*f-c*u,d=a*h-o*u;return t*(x*_-m*M+g*E)-n*(b*_-m*C+g*R)+s*(b*M-x*C+g*d)-r*(b*E-x*R+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],b=e[12],x=e[13],m=e[14],g=e[15],_=t*o-n*a,M=t*c-s*a,E=t*l-r*a,C=n*c-s*o,R=n*l-r*o,d=s*l-r*c,A=u*x-h*b,y=u*m-f*b,v=u*g-p*b,S=h*m-f*x,L=h*g-p*x,I=f*g-p*m,B=_*I-M*L+E*S+C*v-R*y+d*A;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/B;return e[0]=(o*I-c*L+l*S)*D,e[1]=(s*L-n*I-r*S)*D,e[2]=(x*d-m*R+g*C)*D,e[3]=(f*R-h*d-p*C)*D,e[4]=(c*v-a*I-l*y)*D,e[5]=(t*I-s*v+r*y)*D,e[6]=(m*E-b*d-g*M)*D,e[7]=(u*d-f*E+p*M)*D,e[8]=(a*L-o*v+l*A)*D,e[9]=(n*v-t*L-r*A)*D,e[10]=(b*R-x*E+g*_)*D,e[11]=(h*E-u*R-p*_)*D,e[12]=(o*y-a*S-c*A)*D,e[13]=(t*S-n*y+s*A)*D,e[14]=(x*M-b*C-m*_)*D,e[15]=(u*C-h*M+f*_)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,b=r*h,x=a*u,m=a*h,g=o*h,_=c*l,M=c*u,E=c*h,C=n.x,R=n.y,d=n.z;return s[0]=(1-(x+g))*C,s[1]=(p+E)*C,s[2]=(b-M)*C,s[3]=0,s[4]=(p-E)*R,s[5]=(1-(f+g))*R,s[6]=(m+_)*R,s[7]=0,s[8]=(b+M)*d,s[9]=(m-_)*d,s[10]=(1-(f+x))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),c=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let l=1/a,u=1/o,h=1/c;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Rn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),b,x;if(c)b=r/(a-r),x=a*r/(a-r);else if(o===Rn)b=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ks)b=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Rn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),b,x;if(c)b=1/(a-r),x=a/(a-r);else if(o===Rn)b=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ks)b=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Go.prototype.isMatrix4=!0;var Ge=Go,Ts=new U,kn=new Ge,Sm=new U(0,0,0),Tm=new U(1,1,1),Ni=new U,ka=new U,bn=new U,Zu=new Ge,$u=new xn,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $u.setFromEuler(this),this.setFromQuaternion($u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,ef=new U,Es=new xn,fi=new Ge,Na=new U,Tr=new U,Rm=new U,Cm=new xn,tf=new U(1,0,0),nf=new U(0,1,0),sf=new U(0,0,1),rf={type:"added"},Im={type:"removed"},Rs={type:"childadded",child:null},ll={type:"childremoved",child:null},hl=!0,ul=!0,_t=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new xi,n=new xn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Oe}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=hl,this.matrixWorldAutoUpdate=ul,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(sf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Tr,Na,this.up):fi.lookAt(Na,Tr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(fi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rf),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rf),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul=e}};_t.DEFAULT_UP=new U(0,1,0);var Nt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,b=.005;l.inputState.pinching&&f>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=gh(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fl(a,r,e+1/3),this.g=fl(a,r,e),this.b=fl(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ke.workingToColorSpace(en.copy(this),e),Math.round(je(en.r*255,0,255))*65536+Math.round(je(en.g*255,0,255))*256+Math.round(je(en.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=kt){Ke.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL($i),Nn.s===0&&(Nn.h=$i.h),$i.s===0&&($i.h=Nn.h);let n=zr(Nn.h,$i.h,t),s=zr(Nn.s,$i.s,t),r=zr(Nn.l,$i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Le;Le.NAMES=yd;var qr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new U,di=new U,dl=new U,pi=new U,Cs=new U,Is=new U,af=new U,pl=new U,ml=new U,gl=new U,bl=new Xe,Al=new Xe,xl=new Xe,Ys=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),di.subVectors(n,t),dl.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(di),c=Fn.dot(dl),l=di.dot(di),u=di.dot(dl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,b=(a*u-o*c)*f;return r.set(1-p-b,b,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(a,pi.y),c.addScaledVector(o,pi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return bl.setScalar(0),Al.setScalar(0),xl.setScalar(0),bl.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),di.subVectors(e,t),Fn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Fn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Is.subVectors(r,n),pl.subVectors(e,n);let c=Cs.dot(pl),l=Is.dot(pl);if(c<=0&&l<=0)return t.copy(n);ml.subVectors(e,s);let u=Cs.dot(ml),h=Is.dot(ml);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Cs,a);gl.subVectors(e,r);let p=Cs.dot(gl),b=Is.dot(gl);if(b>=0&&p<=b)return t.copy(r);let x=p*l-c*b;if(x<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(Is,o);let m=u*b-p*h;if(m<=0&&h-u>=0&&p-b>=0)return af.subVectors(r,s),o=(h-u)/(h-u+(p-b)),t.copy(s).addScaledVector(af,o);let g=1/(m+x+f);return a=x*g,o=f*g,t.copy(n).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Ua.subVectors(this.max,Er),Ps.subVectors(e.a,Er),Ls.subVectors(e.b,Er),Bs.subVectors(e.c,Er),!_l(Lm,Ps,Ls,Bs,Ua)))return!1;Fi.subVectors(Ls,Ps),Ui.subVectors(Bs,Ls),es.subVectors(Ps,Bs);let t=[0,-Fi.z,Fi.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Fi.z,0,-Fi.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Fi.y,Fi.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return _l(t,Ps,Ls,Bs,Ua)?(Oa.crossVectors(Fi,Ui),t=[Oa.x,Oa.y,Oa.z],_l(t,Ps,Ls,Bs,Ua)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new U,new U,new U,new U,new U,new U,new U,new U],Un=new U,Fa=new on,Ps=new U,Ls=new U,Bs=new U,Fi=new U,Ui=new U,es=new U,Er=new U,Ua=new U,Oa=new U,ts=new U,Lm=[1,0,0,0,1,0,0,0,1];function _l(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ct=new U,za=new De,Bm=0,Qt=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.array)}};var Zs=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $s=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ft=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=new on,Rr=new U,vl=new U,dn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(vl)),this.expandByPoint(Rr.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},km=0,Tn=new Ge,yl=new _t,Ds=new U,An=new on,Cr=new on,Qn=new U,Ga=new U,Va=new U,St=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sm(e)?$s:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,An.min),Va.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ga.addVectors(An.min,Cr.min),Va.addVectors(An.max,Cr.max),An.expandByPoint(Ga),An.expandByPoint(Va)):(An.expandByPoint(Cr.min),An.expandByPoint(Cr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Qn.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(e,l),Qn.add(Ds)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)o[y]=new U,c[y]=new U;let u=new U,h=new U,f=new U,p=new De,b=new De,x=new De,m=new U,g=new U;function _(y,v,S){l[y]=l[v]=l[S]=1,u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,S),p.fromBufferAttribute(r,y),b.fromBufferAttribute(r,v),x.fromBufferAttribute(r,S),h.sub(u),f.sub(u),b.sub(p),x.sub(p);let L=1/(b.x*x.y-x.x*b.y);isFinite(L)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-b.y).multiplyScalar(L),g.copy(f).multiplyScalar(b.x).addScaledVector(h,-x.x).multiplyScalar(L),o[y].add(m),o[v].add(m),o[S].add(m),c[y].add(g),c[v].add(g),c[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let y=0,v=M.length;y<v;++y){let S=M[y],L=S.start,I=S.count;for(let B=L,D=Math.min(e.count,L+I);B<D;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new U,C=new U,R=new U,d=new U;function A(y){R.fromBufferAttribute(s,y),d.copy(R);let v=o[y];E.copy(v),E.sub(R.multiplyScalar(R.dot(v))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),C.crossVectors(d,v);let L=C.dot(c[y])<0?-1:1;a.setXYZW(y,E.x,E.y,E.z,L)}for(let y=0,v=n.count;y<v;++y)l[y]&&A(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let b=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,b=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let g=0;g<u;g++)f[b++]=l[p++]}return new Qt(f,u,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=of(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function of(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var sn=new U,zn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.data.array)}},Ml=new U,Nm=new U,Fm=new Oe,On=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(Nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Um=0,cn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=lr,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=Ql,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},er=class extends cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ks,Ir=new U,Ns=new U,Fs=new U,Us=new De,Pr=new De,Md=new Ge,Ha=new U,Lr=new U,Wa=new U,cf=new De,wl=new De,lf=new De,Kr=class extends _t{constructor(e=new er){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _i(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new zn(n,3,0,!1)),ks.setAttribute("uv",new zn(n,2,3,!1))}this.geometry=ks,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;qa(Ha.set(-.5,-.5,0),Fs,a,Ns,s,r),qa(Lr.set(.5,-.5,0),Fs,a,Ns,s,r),qa(Wa.set(.5,.5,0),Fs,a,Ns,s,r),cf.set(0,0),wl.set(1,0),lf.set(1,1);let o=e.ray.intersectTriangle(Ha,Lr,Wa,!1,Ir);if(o===null&&(qa(Lr.set(-.5,.5,0),Fs,a,Ns,s,r),wl.set(0,1),o=e.ray.intersectTriangle(Ha,Wa,Lr,!1,Ir),o===null))return;let c=e.ray.origin.distanceTo(Ir);c<e.near||c>e.far||t.push({distance:c,point:Ir.clone(),uv:Ys.getInterpolation(Ir,Ha,Lr,Wa,cf,wl,lf,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function qa(i,e,t,n,s,r){Us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*Us.x-s*Us.y,Pr.y=s*Us.x+r*Us.y):Pr.copy(Us),i.copy(e),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(Md)}var gi=new U,Sl=new U,Ka=new U,Xa=new U,cs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(Sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ka),o=Xa.dot(this.direction),c=-Xa.dot(Ka),l=Xa.lengthSq(),u=Math.abs(1-a*a),h,f,p,b;if(u>0)if(h=a*c-o,f=a*o-c,b=r*u,h>=0)if(f>=-b)if(f<=b){let x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-b?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=b?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sl).addScaledVector(Ka,f),p}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,b=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,E=Math.abs(c),C=Math.abs(l),R=Math.abs(u),d,A,y,v,S,L,I,B,D,O,z,X;if(E>=C&&E>=R?(y=c,L=h,D=b,X=g,c>=0?(d=l,A=u,v=f,S=p,I=x,B=m,O=_,z=M):(d=u,A=l,v=p,S=f,I=m,B=x,O=M,z=_)):C>=R?(y=l,L=f,D=x,X=_,l>=0?(d=u,A=c,v=p,S=h,I=m,B=b,O=M,z=g):(d=c,A=u,v=h,S=p,I=b,B=m,O=g,z=M)):(y=u,L=p,D=m,X=M,u>=0?(d=c,A=l,v=h,S=f,I=b,B=x,O=g,z=_):(d=l,A=c,v=f,S=h,I=x,B=b,O=_,z=g)),y===0)return null;let W=d/y,Y=A/y,$=1/y,ie=v-W*L,Se=S-Y*L,K=I-W*D,ce=B-Y*D,_e=O-W*X,Ae=z-Y*X,se=_e*ce-Ae*K,Ce=ie*Ae-Se*_e,dt=K*Se-ce*ie;if(s){if(se<0||Ce<0||dt<0)return null}else if((se<0||Ce<0||dt<0)&&(se>0||Ce>0||dt>0))return null;let we=se+Ce+dt;if(we===0)return null;let Ye=$*(se*L+Ce*D+dt*X);return(we>0?Ye<0:Ye>0)?null:this.at(Ye/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hf=new Ge,ns=new cs,Qa=new dn,uf=new U,Ja=new U,ja=new U,Ya=new U,ff=new U,df=new U,pf=new U,Za=new De,$a=new De,eo=new De,Tl=new Xe,to=new Xe,mf=new U,no=new U,zt=class extends _t{constructor(e=new St,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){to.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(Tl.fromBufferAttribute(a[l],t),o?to.addScaledVector(Tl,h):to.addScaledVector(Tl.sub(n),h))}n.add(to)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Qa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Qa,uf)===null||ns.origin.distanceToSquared(uf)>(e.far-e.near)**2))&&(hf.copy(r).invert(),ns.copy(e.ray).applyMatrix4(hf),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,x=f.length;b<x;b++){let m=f[b],g=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let E=_,C=M;E<C;E+=3){let R=o.getX(E),d=o.getX(E+1),A=o.getX(E+2);s=io(this,g,e,n,l,u,h,R,d,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=b,g=x;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),E=o.getX(m+2);s=io(this,a,e,n,l,u,h,_,M,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,x=f.length;b<x;b++){let m=f[b],g=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let E=_,C=M;E<C;E+=3){let R=E,d=E+1,A=E+2;s=io(this,g,e,n,l,u,h,R,d,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=b,g=x;m<g;m+=3){let _=m,M=m+1,E=m+2;s=io(this,a,e,n,l,u,h,_,M,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Om(i,e,t,n,s,r,a,o){let c;if(e.side===hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===In,o),c===null)return null;no.copy(o),no.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(no);return l<t.near||l>t.far?null:{distance:l,point:no.clone(),object:i}}function io(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ja),i.getVertexAttribute("position",c,ja),i.getVertexAttribute("position",l,Ya);let u=Om(i,e,t,n,Ja,ja,Ya,mf);if(u){let h=new U;Ys.getBarycoord(mf,Ja,ja,Ya,h),s&&(i.getVertexAttribute("uv",o,Za),i.getVertexAttribute("uv",c,$a),i.getVertexAttribute("uv",l,eo),u.uv=new De().addScaledVector(Za,h.x).addScaledVector($a,h.y).addScaledVector(eo,h.z)),r&&(i.getVertexAttribute("uv1",o,Za),i.getVertexAttribute("uv1",c,$a),i.getVertexAttribute("uv1",l,eo),u.uv1=new De().addScaledVector(Za,h.x).addScaledVector($a,h.y).addScaledVector(eo,h.z)),a&&(i.getVertexAttribute("normal",o,ff),i.getVertexAttribute("normal",c,df),i.getVertexAttribute("normal",l,pf),u.normal=new U().addScaledVector(ff,h.x).addScaledVector(df,h.y).addScaledVector(pf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Ys.getNormal(Ja,ja,Ya,f.normal),u.face=f,u.barycoord=h}return u}var Br=new Xe,gf=new Xe,bf=new Xe,Af=new Xe,Dr=new Xe,so=new U,El=new dn,xf=new Ge,Rl=new cs,Xr=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ll,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,so),this.boundingBox.expandByPoint(so)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,so),this.boundingSphere.expandByPoint(so)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(s),e.ray.intersectsSphere(El)!==!1&&(xf.copy(s).invert(),Rl.copy(e.ray).applyMatrix4(xf),!(this.boundingBox!==null&&Rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Dr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Dr),n.x=Dr.x,n.y=Dr.y,n.z=Dr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;gf.fromBufferAttribute(s.attributes.skinIndex,e),bf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Br.copy(t),t.set(0,0,0,0)):(Br.set(t.x,t.y,t.z,1),t.set(0,0,0)),Br.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=bf.getComponent(r);if(a!==0){let o=gf.getComponent(r);Af.copy(Br).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Af,a)}}return t.isVector4&&(t.w=Br.w),t.applyMatrix4(this.bindMatrixInverse)}},tr=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},nr=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,c,l=ut,u=ut,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_f=new Ge,zm=new Ge,Qr=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:zm;_f.multiplyMatrices(o,t[r]),_f.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nr(t,e,e,Pn,un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new tr),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},vi=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new Ge,vf=new Ge,ro=[],yf=new on,Gm=new Ge,kr=new zt,Nr=new dn,Jr=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),yf.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Nr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),vf.multiplyMatrices(n,Os),kr.matrixWorld=vf,kr.raycast(e,ro);for(let a=0,o=ro.length;a<o;a++){let c=ro[a];c.instanceId=r,c.object=this,t.push(c)}ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,Ko,un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new dn,Vm=new De(.5,.5),ao=new U,Gi=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],b=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],E=r[14],C=r[15];if(s[0].setComponents(l-a,p-u,g-b,C-_).normalize(),s[1].setComponents(l+a,p+u,g+b,C+_).normalize(),s[2].setComponents(l+o,p+h,g+x,C+M).normalize(),s[3].setComponents(l-o,p-h,g-x,C-M).normalize(),n)s[4].setComponents(c,f,m,E).normalize(),s[5].setComponents(l-c,p-f,g-m,C-E).normalize();else if(s[4].setComponents(l-c,p-f,g-m,C-E).normalize(),t===Rn)s[5].setComponents(l+c,p+f,g+m,C+E).normalize();else if(t===Ks)s[5].setComponents(c,f,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Vm.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ao.x=s.normal.x>0?e.max.x:e.min.x,ao.y=s.normal.y>0?e.max.y:e.min.y,ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new Ge,Eo=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ir=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ro=new U,Co=new U,wf=new Ge,Fr=new cs,oo=new dn,Cl=new U,Sf=new U,ls=class extends _t{constructor(e=new St,t=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ro.fromBufferAttribute(t,s-1),Co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ro.distanceTo(Co);e.setAttribute("lineDistance",new Ft(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,e.ray.intersectsSphere(oo)===!1)return;wf.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(wf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),b=Math.min(u.count,a.start+a.count);for(let x=p,m=b-1;x<m;x+=l){let g=u.getX(x),_=u.getX(x+1),M=co(this,e,Fr,c,g,_,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(b-1),m=u.getX(p),g=co(this,e,Fr,c,x,m,b-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),b=Math.min(f.count,a.start+a.count);for(let x=p,m=b-1;x<m;x+=l){let g=co(this,e,Fr,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=co(this,e,Fr,c,b-1,p,b-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function co(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ro.fromBufferAttribute(o,s),Co.fromBufferAttribute(o,r),t.distanceSqToSegment(Ro,Co,Cl,Sf)>n)return;Cl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cl);if(!(l<e.near||l>e.far))return{distance:l,point:Sf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Tf=new U,Ef=new U,yi=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tf.fromBufferAttribute(t,s),Ef.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tf.distanceTo(Ef);e.setAttribute("lineDistance",new Ft(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jr=class extends ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},sr=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rf=new Ge,Fl=new cs,lo=new dn,ho=new U,Yr=class extends _t{constructor(e=new St,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;Rf.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(Rf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let b=f,x=p;b<x;b++){let m=l.getX(b);ho.fromBufferAttribute(h,m),Cf(ho,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,x=p;b<x;b++)ho.fromBufferAttribute(h,b),Cf(ho,b,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cf(i,e,t,n,s,r,a){let o=Fl.distanceSqToPoint(i);if(o<t){let c=new U;Fl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zr=class extends Ot{constructor(e=[],t=Ci,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$r=class extends Ot{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends Ot{constructor(e,t,n=Gn,s,r,a,o=ut,c=ut,l,u=Zn,h=1){if(u!==Zn&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ea=class extends Mi{constructor(e,t=Gn,n=Ci,s,r,a=ut,o=ut,c,l=Zn){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vi=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function b(x,m,g,_,M,E,C,R,d,A,y){let v=E/d,S=C/A,L=E/2,I=C/2,B=R/2,D=d+1,O=A+1,z=0,X=0,W=new U;for(let Y=0;Y<O;Y++){let $=Y*S-I;for(let ie=0;ie<D;ie++){let Se=ie*v-L;W[x]=Se*_,W[m]=$*M,W[g]=B,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=R>0?1:-1,u.push(W.x,W.y,W.z),h.push(ie/d),h.push(1-Y/A),z+=1}}for(let Y=0;Y<A;Y++)for(let $=0;$<d;$++){let ie=f+$+D*Y,Se=f+$+D*(Y+1),K=f+($+1)+D*(Y+1),ce=f+($+1)+D*Y;c.push(ie,Se,ce),c.push(Se,K,ce),X+=6}o.addGroup(p,X,y),p+=X,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hs=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],b=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*f-a;for(let M=0;M<l;M++){let E=M*h-r;b.push(E,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let M=_+l*g,E=_+l*(g+1),C=_+1+l*(g+1),R=_+1+l*g;p.push(M,E,R),p.push(E,C,R)}this.setIndex(p),this.setAttribute("position",new Ft(b,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(If(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function If(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var wd={clone:xs,merge:tn},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Io=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},us=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends us{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Po=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Km(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Xm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=e,o=2*t-n;break;case Nl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,c=2*n-t;break;case Nl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,b=(n-t)/(s-t),x=b*b,m=x*b,g=-f*m+2*f*x-f*b,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*b+1,M=(-1-p)*m+(1.5+p)*x+.5*b,E=p*m-p*x;for(let C=0;C!==o;++C)r[C]=g*a[u+C]+_*a[l+C]+M*a[c+C]+E*a[h+C];return r}},Do=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},ko=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},No=class extends ti{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let b=(n-t)/(s-t),x=1-b;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*b;return r}let f=o*2,p=e-1;for(let b=0;b!==o;++b){let x=a[l+b],m=a[c+b],g=p*f+b*2,_=h[g],M=h[g+1],E=e*f+b*2,C=u[E],R=u[E+1],d=Jm(n,t,_,C,s);r[b]=Sd(d,x,M,R,m)}return r}};function Sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Sd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Qm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zi(t,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zi(e.times,Array),values:zi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ur(e.settings)&&(n.settings={inTangents:zi(e.settings.inTangents,Array),outTangents:zi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new No(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ss:t=this.InterpolantFactoryMethodDiscrete;break;case rs:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ss;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ur(this.settings)&&(Lf(this.settings.inTangents,e),Lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ur(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&am(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,f=h-n,p=h+n;for(let b=0;b!==n;++b){let x=t[h+b];if(x!==t[f+b]||x!==t[p+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=rs;var wi=class extends pn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=ss;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};na.prototype.ValueTypeName="color";var Si=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};Si.prototype.ValueTypeName="number";var Fo=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)xn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ti=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};Ti.prototype.ValueTypeName="quaternion";Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends pn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ss;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};Hi.prototype.ValueTypeName="vector";var ia=class{constructor(e="",t=-1,n=[],s=ld){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ym(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Km(c);c=Pf(c,1,u),l=Pf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Si(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function jm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return na;case"quaternion":return Ti;case"bool":case"boolean":return wi;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ym(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jm(i.type);if(i.times===void 0){let n=[],s=[];Xm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ur(i.settings)&&(t.settings={inTangents:zi(i.settings.inTangents,Float32Array),outTangents:zi(i.settings.outTangents,Float32Array)}),t}var jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Df(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Df(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Df(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Uo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],b=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new Uo,ni=class{constructor(e){this.manager=e!==void 0?e:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},Ul=class extends Error{constructor(e,t){super(e),this.response=t}},rr=class extends ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=jn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:s});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=bi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,b=p!==0,x=0,m=new ReadableStream({start(g){_();function _(){h.read().then(({done:M,value:E})=>{if(M)g.close();else{x+=E.byteLength;let C=new ProgressEvent("progress",{lengthComputable:b,loaded:x,total:p});for(let R=0,d=u.length;R<d;R++){let A=u[R];A.onProgress&&A.onProgress(C)}g.enqueue(E),_()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Ul(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(b=>p.decode(b))}}}).then(l=>{jn.add(`file:${e}`,l);let u=bi[e];delete bi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=bi[e];if(u===void 0)throw this.manager.itemError(e),l;delete bi[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zs=new WeakMap,Oo=class extends ni{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=zs.get(a);h===void 0&&(h=[],zs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Xs("img");function c(){u(),t&&t(this);let h=zs.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}zs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),jn.remove(`image:${e}`);let f=zs.get(this)||[];for(let p=0;p<f.length;p++){let b=f[p];b.onError&&b.onError(h)}zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jn.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var fs=class extends ni{constructor(e){super(e)}load(e,t,n,s){let r=new Ot,a=new Oo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ds=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sa=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Il=new Ge,kf=new U,Nf=new U,ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uo=new U,fo=new xn,Jn=new U,ra=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uo,fo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Oi=new U,Ff=new De,Uf=new De,wt=class extends ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Uf),t.subVectors(Uf,Ff)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ol=class extends ar{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=as*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},aa=class extends ds{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ol}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zl=class extends ar{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0}},oa=class extends ds{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ps=class extends ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=class extends ar{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Gl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ri=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pl=new WeakMap,ca=class extends ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=jn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Pl.has(a)===!0?(s&&s(Pl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return jn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Pl.set(c,l),jn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gs=-90,Vs=1,or=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wt(Gs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new wt(Gs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new wt(Gs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new wt(Gs,Vs,e,t);o.layers=this.layers,this.add(o);let c=new wt(Gs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new wt(Gs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},zo=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",Zm=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",$m="[^"+_h.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",vh),tg=/(WCOD+)?/.source.replace("WCOD",$m),ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),sg=new RegExp("^"+eg+tg+ng+ig+"$"),rg=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],Vl=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(t.objectIndex)||po.includes(s)||po.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Vl;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var Eh=class Eh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Eh.prototype.isMatrix2=!0;var Hl=Eh;function yh(i,e,t,n){let s=ag(n);switch(t){case ch:return i*e;case Ko:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case qi:return i*e*2/s.components*s.byteLength;case Qo:return i*e*2/s.components*s.byteLength;case lh:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Jo:return i*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:case $o:return Math.max(i,16)*Math.max(e,8)/4;case jo:case Zo:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case ba:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _c:case vc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i){switch(i){case mn:case sh:return{byteLength:1,components:1};case fr:case rh:case Vn:return{byteLength:2,components:1};case Wo:case qo:return{byteLength:2,components:4};case Gn:case Ho:case un:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cg(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),c.onUploadCallback();let b;if(u instanceof Float32Array)b=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)b=i.HALF_FLOAT;else if(u instanceof Uint16Array)b=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)b=i.SHORT;else if(u instanceof Uint32Array)b=i.UNSIGNED_INT;else if(u instanceof Int32Array)b=i.INT;else if(u instanceof Int8Array)b=i.BYTE;else if(u instanceof Uint8Array)b=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)b=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:b,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,u){let h=l.array,f=l.updateRanges;if(i.bindBuffer(u,c),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let b=1;b<f.length;b++){let x=f[p],m=f[b];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,f[p]=m)}f.length=p+1;for(let b=0,x=f.length;b<x;b++){let m=f[b];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,e0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,a0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,o0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,X0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ib=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Eb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ib=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Db=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ub=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ob=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:lg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:fg,alphatest_fragment:dg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:bg,batching_vertex:Ag,begin_vertex:xg,beginnormal_vertex:_g,bsdfs:vg,iridescence_fragment:yg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Rg,color_pars_fragment:Cg,color_pars_vertex:Ig,color_vertex:Pg,common:Lg,defaultnormal_vertex:Bg,displacementmap_pars_vertex:Dg,displacementmap_vertex:kg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Fg,colorspace_fragment:Ug,colorspace_pars_fragment:Og,envmap_fragment:zg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:e0,envmap_vertex:Wg,fog_vertex:qg,fog_pars_vertex:Kg,fog_fragment:Xg,fog_pars_fragment:Qg,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:jg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Zg,lights_pars_begin:$g,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:a0,lights_fragment_begin:o0,lights_fragment_maps:c0,lights_fragment_end:l0,lightprobes_pars_fragment:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:b0,map_particle_pars_fragment:A0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:_0,morphinstance_vertex:v0,morphcolor_vertex:y0,morphnormal_vertex:M0,morphtarget_pars_vertex:w0,morphtarget_vertex:S0,normal_fragment_begin:T0,normal_fragment_maps:E0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:I0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:k0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:U0,project_vertex:O0,dithering_fragment:z0,dithering_pars_fragment:G0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:q0,shadowmap_vertex:K0,shadowmask_pars_fragment:X0,skinbase_vertex:Q0,skinning_pars_vertex:J0,skinning_vertex:j0,skinnormal_vertex:Y0,specularmap_fragment:Z0,specularmap_pars_fragment:$0,tonemapping_fragment:eb,tonemapping_pars_fragment:tb,transmission_fragment:nb,transmission_pars_fragment:ib,uv_pars_fragment:sb,uv_pars_vertex:rb,uv_vertex:ab,worldpos_vertex:ob,background_vert:cb,background_frag:lb,backgroundCube_vert:hb,backgroundCube_frag:ub,cube_vert:fb,cube_frag:db,depth_vert:pb,depth_frag:mb,distance_vert:gb,distance_frag:bb,equirect_vert:Ab,equirect_frag:xb,linedashed_vert:_b,linedashed_frag:vb,meshbasic_vert:yb,meshbasic_frag:Mb,meshlambert_vert:wb,meshlambert_frag:Sb,meshmatcap_vert:Tb,meshmatcap_frag:Eb,meshnormal_vert:Rb,meshnormal_frag:Cb,meshphong_vert:Ib,meshphong_frag:Pb,meshphysical_vert:Lb,meshphysical_frag:Bb,meshtoon_vert:Db,meshtoon_frag:kb,points_vert:Nb,points_frag:Fb,shadow_vert:Ub,shadow_frag:Ob,sprite_vert:zb,sprite_frag:Gb},Ma=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vi(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:gs});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===si&&(t.minFilter=Ut),new or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new or(1,10,null),this._boxMesh=new zt(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ci||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lc(i,e,t){return new Ma(i,{minFilter:si,generateMipmaps:e,type:Vn,colorSpace:rn,depthBuffer:t})}function mr(i,e,t){return new qt({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:hn,blending:gs,depthTest:!1,depthWrite:!1})}function Ed(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rd(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vb=256,Cd=256,Hb=512,Ih=class{constructor(e){this._cubeMapGenerator=new Pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_a(6/r),16),Vb),o=Math.min(2*a,Cd),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Lc(a,!1,!1),n.texture.minFilter=Ut);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wb());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ci||e.mapping===Wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_a(s),Cd),Hb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Wb(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var be={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ci={basic:{uniforms:tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:tn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:tn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Le(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:tn([be.points,be.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:tn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:tn([be.common,be.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:tn([be.sprite,be.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:tn([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:tn([be.lights,be.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ci.physical={uniforms:tn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Cc={r:0,b:0,g:0},qb=new Ge,Jd=new Oe;Jd.set(-1,0,0,0,1,0,0,0,1);function Kb(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,c,l,u=null,h=0,f=null,p=new WeakMap,b=null;function x(C){let R=C.isScene===!0?C.background:null;if(R&&R.isTexture){let d=R.mapping;(d===Ci||d===Wi||d===ha||d===ua)&&C.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=m(C):R=e.get(R)}return R}function m(C){let R=C.background,d=p.get(C);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(C,d));let A=C.backgroundBlurriness;if(d.texture!==R||d.version!==R.pmremVersion||d.blurriness!==A){let y=R.image;if(!(y&&(R.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;b===null&&(b=new Ih(i)),d.renderTarget=b.fromTexture(R,A,d.renderTarget),d.texture!==R&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),R.addEventListener("dispose",d.onTextureDispose),d.texture=R),d.version=R.pmremVersion,d.blurriness=A}return d.renderTarget.texture}function g(C){let R=!1,d=x(C);d===null?M(a,o):d&&d.isColor&&(M(d,1),R=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,R){let d=x(R);d&&d.isCubeTexture?(l===void 0&&(l=new zt(new Vi(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:xs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,y,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(R.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jd),l.material.toneMapped=Ke.getTransfer(d.colorSpace)!==it,(u!==d||h!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new zt(new hs(2,2),new qt({name:"BackgroundMaterial",uniforms:xs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(d.colorSpace)!==it,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||h!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function M(C,R){C.getRGB(Cc,xh(i)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,R,r)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(C,R=1){a.set(C),o=R,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,M(a,o)},render:g,addToRenderList:_,dispose:E}}function Xb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,L,I,B,D){let O=!1,z=h(S,B,I,L);r!==z&&(r=z,l(r.object)),O=p(S,B,I,D),O&&b(S,B,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,E(S,L,I,B),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,L,I,B){let D=B.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let z=S.isInstancedMesh===!0?S.id:0,X=O[z];X===void 0&&(X={},O[z]=X);let W=X[I.id];W===void 0&&(W={},X[I.id]=W);let Y=W[D];return Y===void 0&&(Y=f(c()),W[D]=Y),Y}function f(S){let L=[],I=[],B=[];for(let D=0;D<t;D++)L[D]=0,I[D]=0,B[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,L,I,B){let D=r.attributes,O=L.attributes,z=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let $=D[W],ie=O[W];if(ie===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),$===void 0||$.attribute!==ie||ie&&$.data!==ie.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function b(S,L,I,B){let D={},O=L.attributes,z=0,X=I.getAttributes();for(let W in X)if(X[W].location>=0){let $=O[W];$===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&($=S.instanceColor));let ie={};ie.attribute=$,$&&$.data&&(ie.data=$.data),D[W]=ie,z++}r.attributes=D,r.attributesNum=z,r.index=B}function x(){let S=r.newAttributes;for(let L=0,I=S.length;L<I;L++)S[L]=0}function m(S){g(S,0)}function g(S,L){let I=r.newAttributes,B=r.enabledAttributes,D=r.attributeDivisors;I[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),D[S]!==L&&(i.vertexAttribDivisor(S,L),D[S]=L)}function _(){let S=r.newAttributes,L=r.enabledAttributes;for(let I=0,B=L.length;I<B;I++)L[I]!==S[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function M(S,L,I,B,D,O,z){z===!0?i.vertexAttribIPointer(S,L,I,D,O):i.vertexAttribPointer(S,L,I,B,D,O)}function E(S,L,I,B){x();let D=B.attributes,O=I.getAttributes(),z=L.defaultAttributeValues;for(let X in O){let W=O[X];if(W.location>=0){let Y=D[X];if(Y===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor)),Y!==void 0){let $=Y.normalized,ie=Y.itemSize,Se=e.get(Y);if(Se===void 0)continue;let K=Se.buffer,ce=Se.type,_e=Se.bytesPerElement,Ae=ce===i.INT||ce===i.UNSIGNED_INT||Y.gpuType===Ho;if(Y.isInterleavedBufferAttribute){let se=Y.data,Ce=se.isInterleavedBuffer===!0?se.stride:se.itemSize,dt=Y.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)g(W.location+we,se.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let we=0;we<W.locationSize;we++)m(W.location+we);i.bindBuffer(i.ARRAY_BUFFER,K);for(let we=0;we<W.locationSize;we++)M(W.location+we,ie/W.locationSize,ce,$,Ce*_e,(dt+ie/W.locationSize*we)*_e,Ae)}else{if(Y.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)g(W.location+se,Y.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<W.locationSize;se++)m(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,K);for(let se=0;se<W.locationSize;se++)M(W.location+se,ie/W.locationSize,ce,$,ie*_e,ie/W.locationSize*se*_e,Ae)}}else if(z!==void 0){let $=z[X];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(W.location,$);break;case 3:i.vertexAttrib3fv(W.location,$);break;case 4:i.vertexAttrib4fv(W.location,$);break;default:i.vertexAttrib1fv(W.location,$)}}}}_()}function C(){y();for(let S in n){let L=n[S];for(let I in L){let B=L[I];for(let D in B){let O=B[D];for(let z in O)u(O[z].object),delete O[z];delete B[D]}}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let I in L){let B=L[I];for(let D in B){let O=B[D];for(let z in O)u(O[z].object),delete O[z];delete B[D]}}delete n[S.id]}function d(S){for(let L in n){let I=n[L];for(let B in I){let D=I[B];if(D[S.id]===void 0)continue;let O=D[S.id];for(let z in O)u(O[z].object),delete O[z];delete D[S.id]}}}function A(S){for(let L in n){let I=n[L],B=S.isInstancedMesh===!0?S.id:0,D=I[B];if(D!==void 0){for(let O in D){let z=D[O];for(let X in z)u(z[X].object),delete z[X];delete D[O]}delete I[B],Object.keys(I).length===0&&delete n[L]}}}function y(){v(),a=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:A,releaseStatesOfProgram:d,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Qb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Pn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let A=d===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==mn&&d!==un&&!A&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ie("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:E,maxSamples:C,samples:R}}function jb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let b=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||b===null||b.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,M=_*4,E=g.clippingState||null;c.value=E,E=u(b,f,M,p);for(let C=0;C!==M;++C)E[C]=t[C];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,b){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,b!==!0||m===null){let g=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,E=p;M!==x;++M,E+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Id=256,Yb=3,Zb=20,jd=256,Yd=16,$b=3,eA=new U,tA=new Le,Bc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=eA}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,b=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(tA));let m=new or(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=b,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Id,_a(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===Wi?this._setSize(e.image.length===0?Id:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lc(e,!1,!1),n=Math.log2(e)-Yb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nA(),this._integrationMaterial=iA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$b)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function nA(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iA(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sA(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ha||p===ua)if(e.has(f)){let b=e.get(f).texture;return o(b,f.mapping)}else{let b=f.image;if(b&&b.height>0){let x=new Ma(b.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,b=p===ha||p===ua,x=p===Ci||p===Wi;if(b||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Bc(i)),m=b?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return b&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Bc(i)),m=b?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,p){return p===ha?f.mapping=Ci:p===ua&&(f.mapping=Wi),f}function c(f){let p=0,b=6;for(let x=0;x<b;x++)f[x]!==void 0&&p++;return p===b}function l(f){let p=f.target;p.removeEventListener("dispose",l);let b=e.get(p);b!==void 0&&(e.delete(p),b.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let b=t.get(p);b!==void 0&&(t.delete(p),b.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function aA(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cn("WebGLRenderer: "+n+" extension not supported."),s}}}function oA(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function o(b){c(b.target)}function c(b){b.index!==null&&e.remove(b.index);for(let m in b.attributes)e.remove(b.attributes[m]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let x=r.get(b);x&&(e.remove(x),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function l(b,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(b){let x=b.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(b){let x=b.index,m=b.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,M=m.count>=65535?$s:Zs,E=new M(Math.ceil(_/3)*6,1),C=E.array;if(x!==null){let d=x.array;g=x.version;for(let A=0,y=0;A<_;A+=3){let v=d[A+0],S=d[A+1],L=d[A+2];C[y++]=v,C[y++]=S,C[y++]=S,C[y++]=L,C[y++]=L,C[y++]=v}}else{g=m.version;for(let d=0,A=0;d<_;d+=3){let y=d+0,v=d+1,S=d+2;C[A++]=y,C[A++]=v,C[A++]=v,C[A++]=S,C[A++]=S,C[A++]=y}}E.version=g;let R=r.get(b);R&&e.remove(R),r.set(b,E)}function f(b){let x=r.get(b);if(x){let m=b.index;m!==null&&x.version<m.version&&h(b)}else h(b);return r.get(b)}function p(){for(let b in s){let x=s[b].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function cA(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let x=0;for(let m=0;m<p;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function lA(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hA(i,e,t){let n=new WeakMap,s=new Xe;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let y=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;p===!0&&(M=1),b===!0&&(M=2),x===!0&&(M=3);let E=o.attributes.position.count*M,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*C*4*h),d=new Hr(R,E,C,h);d.type=un,d.needsUpdate=!0;let A=M*4;for(let v=0;v<h;v++){let S=m[v],L=g[v],I=_[v],B=E*C*4*v;for(let D=0;D<S.count;D++){let O=D*A;p===!0&&(s.fromBufferAttribute(S,D),R[B+O+0]=s.x,R[B+O+1]=s.y,R[B+O+2]=s.z,R[B+O+3]=0),b===!0&&(s.fromBufferAttribute(L,D),R[B+O+4]=s.x,R[B+O+5]=s.y,R[B+O+6]=s.z,R[B+O+7]=0),x===!0&&(s.fromBufferAttribute(I,D),R[B+O+8]=s.x,R[B+O+9]=s.y,R[B+O+10]=s.z,R[B+O+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:d,size:new De(E,C)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uA(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var fA={[jl]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function dA(i,e,t,n,s,r){let a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new St;u.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let h=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new zt(u,h),p=new ps(-1,1,1,-1,0,1),b=null,x=null,m=!1,g,_=null,M=[],E=!1,C=performance.now();this.setSize=function(R,d){a.setSize(R,d),o!==null&&o.setSize(R,d),c!==null&&c.setSize(R,d);for(let A=0;A<M.length;A++){let y=M[A];y.setSize&&y.setSize(R,d)}},this.setEffects=function(R){M=R,E=M.length>0&&M[0].isRenderPass===!0;let d=a.width,A=a.height;M.length>0&&o===null&&(o=new an(d,A,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new an(d,A,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&M.some(v=>v.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new Mi(d,A),r===!0&&(l.format=ri,l.type=As)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let v=0;v<M.length;v++){let S=M[v];S.setSize&&S.setSize(d,A),y&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(R,d){if(m||R.toneMapping===ii&&M.length===0)return!1;if(_=d,d!==null){let A=d.width,y=d.height;(a.width!==A||a.height!==y)&&this.setSize(A,y)}return E===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=ii,!0},this.hasRenderPass=function(){return E},this.end=function(R){R.toneMapping=g,m=!0;let d=performance.now(),A=(d-C)/1e3;C=d;let y=a,v=o;for(let S=0;S<M.length;S++){let L=M[S];L.enabled!==!1&&(L.render(R,v,y,A),L.needsSwap!==!1&&(y=v,v=v===o?c:o))}if(b!==R.outputColorSpace||x!==R.toneMapping){b=R.outputColorSpace,x=R.toneMapping,h.defines={},Ke.getTransfer(b)===it&&(h.defines.SRGB_TRANSFER="");let S=fA[x];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(_),R.render(f,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Zd=new Ot,$d=new Mi(1,1),ep=new ea(1),tp=new Hr,np=new To,ip=new Zr,Pd=[],Ld=[],Bd=new Float32Array(16),Dd=new Float32Array(9),kd=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pd[s];if(r===void 0&&(r=new Float32Array(s),Pd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kc(i,e){let t=Ld[e];t===void 0&&(t=new Int32Array(e),Ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function gA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function bA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function AA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Ht(t,n)}}function xA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),Ht(t,n)}}function _A(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Bd.set(n),i.uniformMatrix4fv(this.addr,!1,Bd),Ht(t,n)}}function vA(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function MA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function wA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function SA(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function TA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function EA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function RA(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Nc(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function CA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc($d):r=Zd,t.setTexture2D(e||r,s)}function IA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||np,s)}function PA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(ep):r=ip,t.setTextureCube(e||r,s)}function LA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tp,s)}function BA(i){switch(i){case 5126:return pA;case 35664:return mA;case 35665:return gA;case 35666:return bA;case 35674:return AA;case 35675:return xA;case 35676:return _A;case 5124:case 35670:return vA;case 35667:case 35671:return yA;case 35668:case 35672:return MA;case 35669:case 35673:return wA;case 5125:return SA;case 36294:return TA;case 36295:return EA;case 36296:return RA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return IA;case 35680:case 36300:case 36308:case 36293:return PA;case 36289:case 36303:case 36311:case 36292:return LA}}function DA(i,e){i.uniform1fv(this.addr,e)}function kA(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function NA(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function FA(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function UA(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function OA(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zA(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function GA(i,e){i.uniform1iv(this.addr,e)}function VA(i,e){i.uniform2iv(this.addr,e)}function HA(i,e){i.uniform3iv(this.addr,e)}function WA(i,e){i.uniform4iv(this.addr,e)}function qA(i,e){i.uniform1uiv(this.addr,e)}function KA(i,e){i.uniform2uiv(this.addr,e)}function XA(i,e){i.uniform3uiv(this.addr,e)}function QA(i,e){i.uniform4uiv(this.addr,e)}function JA(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nc($d):a=Zd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function jA(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||np,r[a])}function YA(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nc(ep):a=ip;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ZA(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tp,r[a])}function $A(i){switch(i){case 5126:return DA;case 35664:return kA;case 35665:return NA;case 35666:return FA;case 35674:return UA;case 35675:return OA;case 35676:return zA;case 5124:case 35670:return GA;case 35667:case 35671:return VA;case 35668:case 35672:return HA;case 35669:case 35673:return WA;case 5125:return qA;case 36294:return KA;case 36295:return XA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return JA;case 35679:case 36299:case 36307:return jA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return ZA}}var Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=BA(t.type)}},Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$A(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Nd(i,e){i.seq.push(e),i.map[e.id]=e}function ex(i,e,t){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),a=Rh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nd(t,l===void 0?new Ph(o,i,e):new Lh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Bh(o),Nd(t,h)),t=h}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ex(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tx=37297,nx=0;function ix(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ud=new Oe;function sx(i){Ke._getMatrix(Ud,Ke.workingColorSpace,i);let e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ix(i.getShaderSource(e),o)}else return r}function rx(i,e){let t=sx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ax={[jl]:"Linear",[Yl]:"Reinhard",[Zl]:"Cineon",[$l]:"ACESFilmic",[th]:"AgX",[nh]:"Neutral",[eh]:"Custom"};function ox(i,e){let t=ax[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new U;function cx(){Ke.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function hx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ux(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ya(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(fx,dx)}function dx(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(t)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(i){return i.replace(px,mx)}function mx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var gx={[la]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function bx(i){return gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ax={[Wi]:"ENVMAP_MODE_REFRACTION"};function xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _x={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_x[i.combine]||"ENVMAP_BLENDING_NONE"}function yx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=bx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=xx(t),h=vx(t),f=lx(t),p=hx(r),b=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ya).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ya).join(`
`),m.length>0&&(m+=`
`)):(x=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),m=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?qe.tonemapping_pars_fragment:"",t.toneMapping!==ii?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),a=Dh(a),a=zd(a,t),a=Gd(a,t),o=Dh(o),o=zd(o,t),o=Gd(o,t),a=Vd(a),o=Vd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,M=g+m+o,E=Fd(s,s.VERTEX_SHADER,_),C=Fd(s,s.FRAGMENT_SHADER,M);s.attachShader(b,E),s.attachShader(b,C),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(v){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(b)||"",L=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(C)||"",B=S.trim(),D=L.trim(),O=I.trim(),z=!0,X=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,E,C);else{let W=Od(s,E,"vertex"),Y=Od(s,C,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+B+`
`+W+`
`+Y)}else B!==""?Ie("WebGLProgram: Program Info Log:",B):(D===""||O==="")&&(X=!1);X&&(v.diagnostics={runnable:z,programLog:B,vertexShader:{log:D,prefix:x},fragmentShader:{log:O,prefix:m}})}s.deleteShader(E),s.deleteShader(C),d=new pr(s,b),A=ux(s,b)}let d;this.getUniforms=function(){return d===void 0&&R(this),d};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,tx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=E,this.fragmentShader=C,this}var Mx=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nh(e),t.set(e,n)),n}},Nh=class{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}};function wx(i){return i===qi||i===ba||i===Aa}function Sx(i,e,t,n,s,r){let a=new Wr,o=new kh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return c.add(d),d===0?"uv":`uv${d}`}function b(d,A,y,v,S,L){let I=v.fog,B=S.geometry,D=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?v.environment:null,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=e.get(d.envMap||D,O),X=f[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Ie("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$=Y!==void 0?Y.length:0,ie=0;B.morphAttributes.position!==void 0&&(ie=1),B.morphAttributes.normal!==void 0&&(ie=2),B.morphAttributes.color!==void 0&&(ie=3);let Se,K,ce,_e;if(X){let ge=ci[X];Se=ge.vertexShader,K=ge.fragmentShader}else{Se=d.vertexShader,K=d.fragmentShader;let ge=o.getVertexShaderStage(d),We=o.getFragmentShaderStage(d);o.update(d,ge,We),ce=ge.id,_e=We.id}let Ae=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Ce=S.isInstancedMesh===!0,dt=S.isBatchedMesh===!0,we=!!d.map,Ye=!!d.matcap,rt=!!z,Ve=rt&&z.isPMREMTexture===!0,yt=!!d.aoMap,st=!!d.lightMap,Pt=!!d.bumpMap&&d.wireframe===!1,$e=!!d.normalMap,Xt=!!d.displacementMap,Et=!!d.emissiveMap,Jt=!!d.metalnessMap,Mn=!!d.roughnessMap,wn=d.anisotropy>0,F=d.clearcoat>0,Sn=d.diffuseRoughness>0,bt=d.dispersion>0,At=d.retroreflectivity>0,le=d.iridescence>0,Lt=d.sheen>0,Ne=d.transmission>0,ze=wn&&!!d.anisotropyMap,P=F&&!!d.clearcoatMap,w=F&&!!d.clearcoatNormalMap,G=F&&!!d.clearcoatRoughnessMap,ee=Sn&&!!d.diffuseRoughnessMap,Z=le&&!!d.iridescenceMap,ae=le&&!!d.iridescenceThicknessMap,he=Lt&&!!d.sheenColorMap,J=Lt&&!!d.sheenRoughnessMap,j=!!d.specularMap,oe=!!d.specularColorMap,ve=!!d.specularIntensityMap,k=Ne&&!!d.transmissionMap,Q=Ne&&!!d.thicknessMap,te=!!d.gradientMap,re=!!d.alphaMap,pe=d.alphaTest>0,me=!!d.alphaHash,Fe=!!d.extensions,ne=ii;d.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ne=i.toneMapping);let He=Ve?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ee={shaderID:X,shaderType:d.type,shaderName:d.name,vertexShader:Se,fragmentShader:K,defines:d.defines,customVertexShaderID:ce,customFragmentShaderID:_e,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:dt,batchingColor:dt&&S._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&S.instanceColor!==null,instancingMorph:Ce&&S.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:we,matcap:Ye,envMap:rt,envMapMode:rt&&z.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?He.length-1:null,envMapSize:Ve?He[0].width:null,aoMap:yt,lightMap:st,bumpMap:Pt,normalMap:$e,displacementMap:Xt,emissiveMap:Et,normalMapObjectSpace:$e&&d.normalMapType===ud,normalMapTangentSpace:$e&&d.normalMapType===Tc,packedNormalMap:$e&&d.normalMapType===Tc&&wx(d.normalMap.format),metalnessMap:Jt,roughnessMap:Mn,anisotropy:wn,anisotropyMap:ze,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Sn,diffuseRoughnessMap:ee,dispersion:bt,retroreflection:At,iridescence:le,iridescenceMap:Z,iridescenceThicknessMap:ae,sheen:Lt,sheenColorMap:he,sheenRoughnessMap:J,specularMap:j,specularColorMap:oe,specularIntensityMap:ve,transmission:Ne,transmissionMap:k,thicknessMap:Q,gradientMap:te,opaque:d.transparent===!1&&d.blending===lr&&d.alphaToCoverage===!1,alphaMap:re,alphaTest:pe,alphaHash:me,combine:d.combine,mapUv:we&&p(d.map.channel),aoMapUv:yt&&p(d.aoMap.channel),lightMapUv:st&&p(d.lightMap.channel),bumpMapUv:Pt&&p(d.bumpMap.channel),normalMapUv:$e&&p(d.normalMap.channel),displacementMapUv:Xt&&p(d.displacementMap.channel),emissiveMapUv:Et&&p(d.emissiveMap.channel),metalnessMapUv:Jt&&p(d.metalnessMap.channel),roughnessMapUv:Mn&&p(d.roughnessMap.channel),anisotropyMapUv:ze&&p(d.anisotropyMap.channel),clearcoatMapUv:P&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(d.sheenRoughnessMap.channel),specularMapUv:j&&p(d.specularMap.channel),specularColorMapUv:oe&&p(d.specularColorMap.channel),specularIntensityMapUv:ve&&p(d.specularIntensityMap.channel),transmissionMapUv:k&&p(d.transmissionMap.channel),thicknessMapUv:Q&&p(d.thicknessMap.channel),alphaMapUv:re&&p(d.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&($e||wn),vertexNormals:!!B.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!B.attributes.uv&&(we||re),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||B.attributes.normal===void 0&&$e===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ie,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:we&&d.map.isVideoTexture===!0&&Ke.getTransfer(d.map.colorSpace)===it,decodeVideoTextureEmissive:Et&&d.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(d.emissiveMap.colorSpace)===it,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Gt,flipSided:d.side===hn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Fe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&d.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function x(d){let A=[];if(d.shaderID?A.push(d.shaderID):(A.push(d.customVertexShaderID),A.push(d.customFragmentShaderID)),d.defines!==void 0)for(let y in d.defines)A.push(y),A.push(d.defines[y]);return d.isRawShaderMaterial===!1&&(m(A,d),g(A,d)),A.push(d.customProgramCacheKey),A.join()}function m(d,A){d.push(A.precision),d.push(A.outputColorSpace),d.push(A.envMapMode),d.push(A.envMapPMREM),d.push(A.envMapMaxLod),d.push(A.envMapSize),d.push(A.mapUv),d.push(A.alphaMapUv),d.push(A.lightMapUv),d.push(A.aoMapUv),d.push(A.bumpMapUv),d.push(A.normalMapUv),d.push(A.displacementMapUv),d.push(A.emissiveMapUv),d.push(A.metalnessMapUv),d.push(A.roughnessMapUv),d.push(A.anisotropyMapUv),d.push(A.clearcoatMapUv),d.push(A.clearcoatNormalMapUv),d.push(A.clearcoatRoughnessMapUv),d.push(A.diffuseRoughnessMapUv),d.push(A.iridescenceMapUv),d.push(A.iridescenceThicknessMapUv),d.push(A.sheenColorMapUv),d.push(A.sheenRoughnessMapUv),d.push(A.specularMapUv),d.push(A.specularColorMapUv),d.push(A.specularIntensityMapUv),d.push(A.transmissionMapUv),d.push(A.thicknessMapUv),d.push(A.combine),d.push(A.fogExp2),d.push(A.sizeAttenuation),d.push(A.morphTargetsCount),d.push(A.numSunLights),d.push(A.numDirLights),d.push(A.numPointLights),d.push(A.numSpotLights),d.push(A.numSpotLightMaps),d.push(A.numHemiLights),d.push(A.numRectAreaLights),d.push(A.numSunLightShadows),d.push(A.numDirLightShadows),d.push(A.numPointLightShadows),d.push(A.numSpotLightShadows),d.push(A.numSpotLightShadowsWithMaps),d.push(A.numLightProbeGrids),d.push(A.shadowMapType),d.push(A.toneMapping),d.push(A.numClippingPlanes),d.push(A.numClipIntersection),d.push(A.depthPacking)}function g(d,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function _(d){let A=f[d.type],y;if(A){let v=ci[A];y=wd.clone(v.uniforms)}else y=d.uniforms;return y}function M(d,A){let y=u.get(A);return y!==void 0?++y.usedTimes:(y=new yx(i,A,d,s),l.push(y),u.set(A,y)),y}function E(d){if(--d.usedTimes===0){let A=l.indexOf(d);l[A]=l[l.length-1],l.pop(),u.delete(d.cacheKey),d.destroy()}}function C(d){o.remove(d)}function R(){o.dispose()}return{getParameters:b,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:E,releaseShaderCache:C,programs:l,dispose:R}}function Tx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ex(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,b,x,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:p,material:b,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=b,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function c(f,p,b,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(f,p,b,x,m,g);b.transmission>0?n.push(M):b.transparent===!0?s.push(M):t.push(M)}function l(f,p,b,x,m,g){let _=o(f,p,b,x,m,g);b.transmission>0?n.unshift(_):b.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,p){t.length>1&&t.sort(f||Ex),n.length>1&&n.sort(p||Wd),s.length>1&&s.sort(p||Wd)}function h(){for(let f=e,p=i.length;f<p;f++){let b=i[f];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Rx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qd,i.set(n,[a])):s>=r.length?(a=new qd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Le};break;case"SpotLight":t={position:new U,direction:new U,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Px=0;function Lx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bx(i){let e=new Cx,t=Ix(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ge,a=new Ge;function o(l){let u=0,h=0,f=0,p=0,b=0,x=0,m=0,g=0,_=0,M=0,E=0,C=0,R=0,d=0,A=0,y=0;l.sort(Lx);for(let S=0,L=l.length;S<L;S++){let I=l[S],B=I.color,D=I.intensity,O=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===qi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=B.r*D,h+=B.g*D,f+=B.b*D;else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Y=t.get(I);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[b]=Y,n.sunShadowMap[b]=z;let $=W.getViewportCount();for(let ie=0;ie<$;ie++)n.sunShadowMatrix[x+ie]=W.getMatrix(ie),n.sunShadowCascade[x+ie]=W._cascadeData[ie];x+=$,b++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,Y=t.get(I);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,C++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(B).multiplyScalar(D),X.distance=O,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[_]=X;let W=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,W.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=z,d++}_++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(B).multiplyScalar(D),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=X,M++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let W=I.shadow,Y=t.get(I);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=I.shadow.matrix,R++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(D),X.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[E]=X,E++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let v=n.hash;(v.sunLength!==p||v.directionalLength!==m||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==M||v.hemiLength!==E||v.numSunShadows!==b||v.numDirectionalShadows!==C||v.numPointShadows!==R||v.numSpotShadows!==d||v.numSpotMaps!==A)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=E,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+A-y,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=y,v.sunLength=p,v.directionalLength=m,v.pointLength=g,v.spotLength=_,v.rectAreaLength=M,v.hemiLength=E,v.numSunShadows=b,v.numDirectionalShadows=C,v.numPointShadows=R,v.numSpotShadows=d,v.numSpotMaps=A,n.version=Px++)}function c(l,u){let h=0,f=0,p=0,b=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let E=l[_];if(E.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(E.isSpotLight){let C=n.spot[b];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),b++}else if(E.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Kd(i){let e=new Bx(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Dx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kd(i),e.set(s,[o])):r>=a.length?(o=new Kd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ux=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Xd=new Ge,va=new U,Ch=new U;function Ox(i,e,t){let n=new Gi,s=new De,r=new De,a=new Xe,o=new Po,c=new Lo,l={},u=t.maxTextureSize,h={[In]:hn,[hn]:In,[Gt]:Gt},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:kx,fragmentShader:Nx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let b=new St;b.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(b,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let g=this.type;this.render=function(R,d,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Gf&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);let y=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),L=i.state;L.setBlending(gs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=g!==this.type;I&&d.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(D=>D.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,D=R.length;B<D;B++){let O=R[B],z=O.shadow;if(z===void 0){Ie("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===cr){if(O.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new an(s.x,s.y,{format:qi,type:Vn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new Mi(s.x,s.y,un),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=Zn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ut,z.map.depthTexture.magFilter=ut}else O.isPointLight?(z.map=new Ma(s.x),z.map.depthTexture=new ea(s.x,Gn)):(z.map=new an(s.x,s.y),z.map.depthTexture=new Mi(s.x,s.y,Gn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=Zn,this.type===la?(z.map.depthTexture.compareFunction=W?fh:uh,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ut,z.map.depthTexture.magFilter=ut);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,A);let $=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:A.layers;for(let ie=0;ie<Y;ie++){let Se=z.getCamera(ie);if(O.isPointLight){let K=z.camera,ce=z.matrix,_e=O.distance||K.far;_e!==K.far&&(K.far=_e,K.updateProjectionMatrix()),va.setFromMatrixPosition(O.matrixWorld),K.position.copy(va),Ch.copy(K.position),Ch.add(Fx[ie]),K.up.copy(Ux[ie]),K.lookAt(Ch),K.updateMatrixWorld(),ce.makeTranslation(-va.x,-va.y,-va.z),Xd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Xd,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(z.map),i.clear());let K=z.getViewport(ie);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}n=z.getFrustum(ie),E(d,A,Se,O,$,this.type)}z.isPointLightShadow!==!0&&this.type===cr&&_(z,A),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,S)};function _(R,d){let A=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new an(s.x,s.y,{format:qi,type:Vn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(d,null,A,f,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(d,null,A,p,x,null)}function M(R,d,A,y){let v=null,S=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)v=S;else if(v=A.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let L=v.uuid,I=d.uuid,B=l[L];B===void 0&&(B={},l[L]=B);let D=B[I];D===void 0&&(D=v.clone(),B[I]=D,d.addEventListener("dispose",C)),v=D}if(v.visible=d.visible,v.wireframe=d.wireframe,y===cr?v.side=d.shadowSide!==null?d.shadowSide:d.side:v.side=d.shadowSide!==null?d.shadowSide:h[d.side],v.alphaMap=d.alphaMap,v.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,v.map=d.map,v.clipShadows=d.clipShadows,v.clippingPlanes=d.clippingPlanes,v.clipIntersection=d.clipIntersection,v.displacementMap=d.displacementMap,v.displacementScale=d.displacementScale,v.displacementBias=d.displacementBias,v.wireframeLinewidth=d.wireframeLinewidth,v.linewidth=d.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=i.properties.get(v);L.light=A}return v}function E(R,d,A,y,v,S){if(R.visible===!1)return;if(R.layers.test(v)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===cr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let B=e.update(R),D=R.material;if(Array.isArray(D)){let O=B.groups;for(let z=0,X=O.length;z<X;z++){let W=O[z],Y=D[W.materialIndex];if(Y&&Y.visible){let $=M(R,Y,y,S);R.onBeforeShadow(i,R,d,A,B,$,W),i.renderBufferDirect(A,null,B,$,R,W),R.onAfterShadow(i,R,d,A,B,$,W)}}}else if(D.visible){let O=M(R,D,y,S);R.onBeforeShadow(i,R,d,A,B,O,null),i.renderBufferDirect(A,null,B,O,R,null),R.onAfterShadow(i,R,d,A,B,O,null)}}let I=R.children;for(let B=0,D=I.length;B<D;B++)E(I[B],d,A,y,v,S)}function C(R){R.target.removeEventListener("dispose",C);for(let A in l){let y=l[A],v=R.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}function zx(i,e){function t(){let k=!1,Q=new Xe,te=null,re=new Xe(0,0,0,0);return{setMask:function(pe){te!==pe&&!k&&(i.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){k=pe},setClear:function(pe,me,Fe,ne,He){He===!0&&(pe*=ne,me*=ne,Fe*=ne),Q.set(pe,me,Fe,ne),re.equals(Q)===!1&&(i.clearColor(pe,me,Fe,ne),re.copy(Q))},reset:function(){k=!1,te=null,re.set(-1,0,0,0)}}}function n(){let k=!1,Q=!1,te=null,re=null,pe=null;return{setReversed:function(me){if(Q!==me){let Fe=e.get("EXT_clip_control");me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Q=me;let ne=pe;pe=null,this.setClear(ne)}},getReversed:function(){return Q},setTest:function(me){me?se(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(me){te!==me&&!k&&(i.depthMask(me),te=me)},setFunc:function(me){if(Q&&(me=vd[me]),re!==me){switch(me){case bo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case _o:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=me}},setLocked:function(me){k=me},setClear:function(me){pe!==me&&(pe=me,Q&&(me=1-me),i.clearDepth(me))},reset:function(){k=!1,te=null,re=null,pe=null,Q=!1}}}function s(){let k=!1,Q=null,te=null,re=null,pe=null,me=null,Fe=null,ne=null,He=null;return{setTest:function(Ee){k||(Ee?se(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Ee){Q!==Ee&&!k&&(i.stencilMask(Ee),Q=Ee)},setFunc:function(Ee,ge,We){(te!==Ee||re!==ge||pe!==We)&&(i.stencilFunc(Ee,ge,We),te=Ee,re=ge,pe=We)},setOp:function(Ee,ge,We){(me!==Ee||Fe!==ge||ne!==We)&&(i.stencilOp(Ee,ge,We),me=Ee,Fe=ge,ne=We)},setLocked:function(Ee){k=Ee},setClear:function(Ee){He!==Ee&&(i.clearStencil(Ee),He=Ee)},reset:function(){k=!1,Q=null,te=null,re=null,pe=null,me=null,Fe=null,ne=null,He=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},f={},p=new WeakMap,b=[],x=null,m=!1,g=null,_=null,M=null,E=null,C=null,R=null,d=null,A=new Le(0,0,0),y=0,v=!1,S=null,L=null,I=null,B=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=X>=2);let Y=null,$={},ie=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),K=new Xe().fromArray(ie),ce=new Xe().fromArray(Se);function _e(k,Q,te,re){let pe=new Uint8Array(4),me=i.createTexture();i.bindTexture(k,me),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<te;Fe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(Q+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return me}let Ae={};Ae[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Ws),$e(!1),Xt(Wl),se(i.CULL_FACE),st(gs);function se(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ce(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function dt(k,Q){return k===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[k]===Q?!1:(i.bindFramebuffer(k,Q),f[k]=Q,!0)}function we(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),f[k]||null}function Ye(k,Q){let te=b,re=!1;if(k){te=p.get(Q),te===void 0&&(te=[],p.set(Q,te));let pe=k.textures;if(te.length!==pe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Fe=pe.length;me<Fe;me++)te[me]=i.COLOR_ATTACHMENT0+me;te.length=pe.length,re=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,re=!0);re&&i.drawBuffers(te)}function rt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let Ve={[bs]:i.FUNC_ADD,[Hf]:i.FUNC_SUBTRACT,[Wf]:i.FUNC_REVERSE_SUBTRACT};Ve[qf]=i.MIN,Ve[Kf]=i.MAX;let yt={[Xf]:i.ZERO,[Qf]:i.ONE,[Jf]:i.SRC_COLOR,[Xl]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[jf]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function st(k,Q,te,re,pe,me,Fe,ne,He,Ee){if(k===gs){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),k!==Vf){if(k!==g||Ee!==v){if((_!==bs||C!==bs)&&(i.blendEquation(i.FUNC_ADD),_=bs,C=bs),Ee)switch(k){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",k);break}else switch(k){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ql:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",k);break}M=null,E=null,R=null,d=null,A.set(0,0,0),y=0,g=k,v=Ee}return}pe=pe||Q,me=me||te,Fe=Fe||re,(Q!==_||pe!==C)&&(i.blendEquationSeparate(Ve[Q],Ve[pe]),_=Q,C=pe),(te!==M||re!==E||me!==R||Fe!==d)&&(i.blendFuncSeparate(yt[te],yt[re],yt[me],yt[Fe]),M=te,E=re,R=me,d=Fe),(ne.equals(A)===!1||He!==y)&&(i.blendColor(ne.r,ne.g,ne.b,He),A.copy(ne),y=He),g=k,v=!1}function Pt(k,Q){k.side===Gt?Ce(i.CULL_FACE):se(i.CULL_FACE);let te=k.side===hn;Q&&(te=!te),$e(te),k.blending===lr&&k.transparent===!1?st(gs):st(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let re=k.stencilWrite;o.setTest(re),re&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Jt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function Xt(k){k!==Of?(se(i.CULL_FACE),k!==L&&(k===Wl?i.cullFace(i.BACK):k===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),L=k}function Et(k){k!==I&&(z&&i.lineWidth(k),I=k)}function Jt(k,Q,te){k?(se(i.POLYGON_OFFSET_FILL),(B!==Q||D!==te)&&(B=Q,D=te,a.getReversed()&&(Q=-Q,te=-te),i.polygonOffset(Q,te))):Ce(i.POLYGON_OFFSET_FILL)}function Mn(k){k?se(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function wn(k){k===void 0&&(k=i.TEXTURE0+O-1),Y!==k&&(i.activeTexture(k),Y=k)}function F(k,Q,te){te===void 0&&(Y===null?te=i.TEXTURE0+O-1:te=Y);let re=$[te];re===void 0&&(re={type:void 0,texture:void 0},$[te]=re),(re.type!==k||re.texture!==Q)&&(Y!==te&&(i.activeTexture(te),Y=te),i.bindTexture(k,Q||Ae[k]),re.type=k,re.texture=Q)}function Sn(){let k=$[Y];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function le(){try{i.texSubImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function P(){try{i.texStorage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function w(){try{i.texStorage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function G(){try{i.texImage2D(...arguments)}catch(k){ke("WebGLState:",k)}}function ee(){try{i.texImage3D(...arguments)}catch(k){ke("WebGLState:",k)}}function Z(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function ae(k,Q){h[k]!==Q&&(i.pixelStorei(k,Q),h[k]=Q)}function he(k){K.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function J(k){ce.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ce.copy(k))}function j(k,Q){let te=l.get(Q);te===void 0&&(te=new WeakMap,l.set(Q,te));let re=te.get(k);re===void 0&&(re=i.getUniformBlockIndex(Q,k.name),i.uniformBlockBinding(Q,re,re),te.set(k,re))}function oe(k,Q,te){let pe=l.get(Q).get(k);c[pe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,te),c[pe]=te)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Y=null,$={},f={},c={},p=new WeakMap,b=[],x=null,m=!1,g=null,_=null,M=null,E=null,C=null,R=null,d=null,A=new Le(0,0,0),y=0,v=!1,S=null,L=null,I=null,B=null,D=null,K.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Ce,bindFramebuffer:dt,getBoundFramebuffer:we,drawBuffers:Ye,useProgram:rt,setBlending:st,setMaterial:Pt,setFlipSided:$e,setCullFace:Xt,setLineWidth:Et,setPolygonOffset:Jt,setScissorTest:Mn,activeTexture:wn,bindTexture:F,unbindTexture:Sn,compressedTexImage2D:bt,compressedTexImage3D:At,texImage2D:G,texImage3D:ee,pixelStorei:ae,getParameter:Z,updateUBOMapping:j,uniformBlockBinding:oe,texStorage2D:P,texStorage3D:w,texSubImage2D:le,texSubImage3D:Lt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:ze,scissor:he,viewport:J,reset:ve}}function Gx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,u=new WeakMap,h=new Set,f,p=new WeakMap,b=new Set,x=new FinalizationRegistry(P=>b.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):Xs("canvas")}function _(P,w,G){let ee=1,Z=ze(P);if((Z.width>G||Z.height>G)&&(ee=G/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ae=Math.floor(ee*Z.width),he=Math.floor(ee*Z.height);f===void 0&&(f=g(ae,he));let J=w?g(ae,he):f;return J.width=ae,J.height=he,J.getContext("2d").drawImage(P,0,0,ae,he),Ie("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ae+"x"+he+")."),J}else return"data"in P&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function M(P){return P.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function E(P){i.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(P,w,G,ee,Z,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8),G===i.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),G===i.SHORT&&he&&(J=he.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),w===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8),G===i.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),G===i.SHORT&&he&&(J=he.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),G===i.SHORT&&he&&(J=he.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let j=ae?Gr:Ke.getTransfer(Z);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=j===it?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),G===i.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function d(P,w){let G;return P?w===null||w===Gn||w===As?G=i.DEPTH24_STENCIL8:w===un?G=i.DEPTH32F_STENCIL8:w===fr&&(G=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===As?G=i.DEPTH_COMPONENT24:w===un?G=i.DEPTH_COMPONENT32F:w===fr&&(G=i.DEPTH_COMPONENT16),G}function A(P,w){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==ut&&P.minFilter!==Ut?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function y(P){let w=new WeakRef(P);n.get(P).__ref=w,b.add(w),x.register(P,w,w)}function v(P){let w=n.get(P).__ref;w!==void 0&&(b.delete(w),x.unregister(w))}function S(P){I(P.target)}function L(P){B(P.target)}function I(P){P.removeEventListener("dispose",S),v(P),O(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function B(P){P.removeEventListener("dispose",L),v(P),X(P)}function D(){for(let P of b){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):I(w))}b.clear(),h.clear()}function O(P){let w=n.get(P);if(w.__webglInit===void 0)return;let G=P.source,ee=p.get(G);if(ee){let Z=ee[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&z(P),Object.keys(ee).length===0&&p.delete(G)}n.remove(P)}function z(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let G=P.source,ee=p.get(G);delete ee[w.__cacheKey],a.memory.textures--}function X(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&I(G),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let ae=0;ae<w.__webglFramebuffer[Z].length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[Z][ae]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ee=P.textures;for(let Z=0,ae=ee.length;Z<ae;Z++){let he=n.get(ee[Z]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(ee[Z])}n.remove(P)}let W=0;function Y(){W=0}function $(){return W}function ie(P){W=P}function Se(){let P=W;return P>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function K(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ce(P,w){let G=n.get(P);if(P.isVideoTexture&&Lt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ee=P.image;if(ee===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{st(G,P,w);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function _e(P,w){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){st(G,P,w);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Ae(P,w){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){st(G,P,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function se(P,w){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Pt(G,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let Ce={[Yn]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[qs]:i.MIRRORED_REPEAT},dt={[ut]:i.NEAREST,[ur]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Vo]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},we={[dd]:i.NEVER,[dh]:i.ALWAYS,[pd]:i.LESS,[uh]:i.LEQUAL,[md]:i.EQUAL,[fh]:i.GEQUAL,[gd]:i.GREATER,[bd]:i.NOTEQUAL};function Ye(P,w){let G=w.magFilter,ee=w.minFilter;if(w.type===un&&w.format!==Zn&&w.format!==ri&&e.has("OES_texture_float_linear")===!1&&((G!==ut||ee!==ut&&ee!==ur)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ut,ee=ee!==ut&&ee!==Ut&&w.mipmaps.length>0?ur:ut),i.texParameteri(P,i.TEXTURE_WRAP_S,Ce[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ce[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ce[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,dt[G]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,dt[ee]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ut||w.minFilter!==fa&&w.minFilter!==si||w.type===un&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function rt(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",S),y(w));let ee=w.source,Z=p.get(ee);Z===void 0&&(Z={},p.set(ee,Z));let ae=K(w);if(ae!==P.__cacheKey){Z[ae]===void 0&&(Z[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Z[ae].usedTimes++;let he=Z[P.__cacheKey];he!==void 0&&(Z[P.__cacheKey].usedTimes--,he.usedTimes===0&&z(w)),P.__cacheKey=ae,P.__webglTexture=Z[ae].texture}return G}function Ve(P,w,G){return Math.floor(Math.floor(P/G)/w)}function yt(P,w,G,ee){let ae=P.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ee,w.data);else{ae.sort((ve,k)=>ve.start-k.start);let he=0;for(let ve=1;ve<ae.length;ve++){let k=ae[he],Q=ae[ve],te=k.start+k.count,re=Ve(Q.start,w.width,4),pe=Ve(k.start,w.width,4);Q.start<=te+1&&re===pe&&Ve(Q.start+Q.count-1,w.width,4)===re?k.count=Math.max(k.count,Q.start+Q.count-k.start):(++he,ae[he]=Q)}ae.length=he+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ve=0,k=ae.length;ve<k;ve++){let Q=ae[ve],te=Math.floor(Q.start/4),re=Math.ceil(Q.count/4),pe=te%w.width,me=Math.floor(te/w.width),Fe=re,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,pe,me,Fe,ne,G,ee,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function st(P,w,G){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);let Z=rt(P,w),ae=w.source;t.bindTexture(ee,P.__webglTexture,i.TEXTURE0+G);let he=n.get(ae);if(ae.version!==he.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ne=Ke.getPrimaries(Ke.workingColorSpace),He=w.colorSpace===Ii?null:Ke.getPrimaries(w.colorSpace),Ee=w.colorSpace===Ii||ne===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,s.maxTextureSize);j=Ne(w,j);let oe=r.convert(w.format,w.colorSpace),ve=r.convert(w.type),k=R(w.internalFormat,oe,ve,w.normalized,w.colorSpace,w.isVideoTexture);Ye(ee,w);let Q,te=w.mipmaps,re=w.isVideoTexture!==!0,pe=he.__version===void 0||Z===!0,me=ae.dataReady,Fe=A(w,j);if(w.isDepthTexture)k=d(w.format===ri,w.type),pe&&(re?t.texStorage2D(i.TEXTURE_2D,1,k,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,k,j.width,j.height,0,oe,ve,null));else if(w.isDataTexture)if(te.length>0){re&&pe&&t.texStorage2D(i.TEXTURE_2D,Fe,k,te[0].width,te[0].height);for(let ne=0,He=te.length;ne<He;ne++)Q=te[ne],re?me&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Q.width,Q.height,oe,ve,Q.data):t.texImage2D(i.TEXTURE_2D,ne,k,Q.width,Q.height,0,oe,ve,Q.data);w.generateMipmaps=!1}else re?(pe&&t.texStorage2D(i.TEXTURE_2D,Fe,k,j.width,j.height),me&&yt(w,j,oe,ve)):t.texImage2D(i.TEXTURE_2D,0,k,j.width,j.height,0,oe,ve,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,k,te[0].width,te[0].height,j.depth);for(let ne=0,He=te.length;ne<He;ne++)if(Q=te[ne],w.format!==Pn)if(oe!==null)if(re){if(me)if(w.layerUpdates.size>0){let Ee=yh(Q.width,Q.height,w.format,w.type);for(let ge of w.layerUpdates){let We=Q.data.subarray(ge*Ee/Q.data.BYTES_PER_ELEMENT,(ge+1)*Ee/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ge,Q.width,Q.height,1,oe,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Q.width,Q.height,j.depth,oe,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,k,Q.width,Q.height,j.depth,0,Q.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Q.width,Q.height,j.depth,oe,ve,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,k,Q.width,Q.height,j.depth,0,oe,ve,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{re&&pe&&t.texStorage2D(i.TEXTURE_2D,Fe,k,te[0].width,te[0].height);for(let ne=0,He=te.length;ne<He;ne++)Q=te[ne],w.format!==Pn?oe!==null?re?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Q.width,Q.height,oe,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,k,Q.width,Q.height,0,Q.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?me&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Q.width,Q.height,oe,ve,Q.data):t.texImage2D(i.TEXTURE_2D,ne,k,Q.width,Q.height,0,oe,ve,Q.data)}else if(w.isDataArrayTexture)if(re){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,k,j.width,j.height,j.depth),me)if(w.layerUpdates.size>0){let ne=yh(j.width,j.height,w.format,w.type);for(let He of w.layerUpdates){let Ee=j.data.subarray(He*ne/j.data.BYTES_PER_ELEMENT,(He+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,j.width,j.height,1,oe,ve,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,ve,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,j.width,j.height,j.depth,0,oe,ve,j.data);else if(w.isData3DTexture)re?(pe&&t.texStorage3D(i.TEXTURE_3D,Fe,k,j.width,j.height,j.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,ve,j.data)):t.texImage3D(i.TEXTURE_3D,0,k,j.width,j.height,j.depth,0,oe,ve,j.data);else if(w.isFramebufferTexture){if(pe)if(re)t.texStorage2D(i.TEXTURE_2D,Fe,k,j.width,j.height);else{let ne=j.width,He=j.height;for(let Ee=0;Ee<Fe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,k,ne,He,0,oe,ve,null),ne>>=1,He>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ne){ne.appendChild(j),h.add(w),ne.onpaint=We=>{let Rt=We.changedElements;for(let Bn of h)Rt.includes(Bn.image)&&(Bn.needsUpdate=!0)},ne.requestPaint();return}let He;try{He=ne.getElementImageDefaultSize(j)}catch(We){if(We.name!=="InvalidStateError")throw We;ne.requestPaint();return}let Ee=Math.ceil(He.width),ge=Math.ceil(He.height);if(Ee===0||ge===0)return;(pe||P.__width!==Ee||P.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ee,P.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ee,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&pe){let ne=ze(te[0]);t.texStorage2D(i.TEXTURE_2D,Fe,k,ne.width,ne.height)}for(let ne=0,He=te.length;ne<He;ne++)Q=te[ne],re?me&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,ve,Q):t.texImage2D(i.TEXTURE_2D,ne,k,oe,ve,Q);w.generateMipmaps=!1}else if(re){if(pe){let ne=ze(j);t.texStorage2D(i.TEXTURE_2D,Fe,k,ne.width,ne.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ve,j)}else t.texImage2D(i.TEXTURE_2D,0,k,oe,ve,j);M(w)&&w.mipmapsAutoUpdate===!0&&E(ee),he.__version=ae.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Pt(P,w,G){if(w.image.length!==6)return;let ee=rt(P,w),Z=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let ae=n.get(Z);if(Z.version!==ae.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let he=Ke.getPrimaries(Ke.workingColorSpace),J=w.colorSpace===Ii?null:Ke.getPrimaries(w.colorSpace),j=w.colorSpace===Ii||he===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let oe=w.isCompressedTexture||w.image[0].isCompressedTexture,ve=w.image[0]&&w.image[0].isDataTexture,k=[];for(let ge=0;ge<6;ge++)!oe&&!ve?k[ge]=_(w.image[ge],!0,s.maxCubemapSize):k[ge]=ve?w.image[ge].image:w.image[ge],k[ge]=Ne(w,k[ge]);let Q=k[0],te=r.convert(w.format,w.colorSpace),re=r.convert(w.type),pe=R(w.internalFormat,te,re,w.normalized,w.colorSpace),me=w.isVideoTexture!==!0,Fe=ae.__version===void 0||ee===!0,ne=Z.dataReady,He=A(w,Q);Ye(i.TEXTURE_CUBE_MAP,w);let Ee;if(w.isDepthTexture){if(pe=d(w.format===ri,w.type),Fe)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,Q.width,Q.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,Q.width,Q.height,0,te,re,null)}else if(oe){me&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,pe,Q.width,Q.height);for(let ge=0;ge<6;ge++){Ee=k[ge].mipmaps;for(let We=0;We<Ee.length;We++){let Rt=Ee[We];w.format!==Pn?te!==null?me?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,0,0,Rt.width,Rt.height,te,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,pe,Rt.width,Rt.height,0,Rt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,0,0,Rt.width,Rt.height,te,re,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,pe,Rt.width,Rt.height,0,te,re,Rt.data)}}}else{if(Ee=w.mipmaps,me&&Fe){Ee.length>0&&He++;let ge=ze(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,pe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ve){me?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,k[ge].width,k[ge].height,te,re,k[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,k[ge].width,k[ge].height,0,te,re,k[ge].data);for(let We=0;We<Ee.length;We++){let Bn=Ee[We].image[ge].image;me?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,0,0,Bn.width,Bn.height,te,re,Bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,pe,Bn.width,Bn.height,0,te,re,Bn.data)}}else{me?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te,re,k[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pe,te,re,k[ge]);for(let We=0;We<Ee.length;We++){let Rt=Ee[We];me?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,0,0,te,re,Rt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,pe,te,re,Rt.image[ge])}}}M(w)&&w.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ae.__version=Z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $e(P,w,G,ee,Z,ae){let he=r.convert(G.format,G.colorSpace),J=r.convert(G.type),j=R(G.internalFormat,he,J,G.normalized,G.colorSpace),oe=n.get(w),ve=n.get(G);if(ve.__renderTarget=w,!oe.__hasExternalTextures){let k=Math.max(1,w.width>>ae),Q=Math.max(1,w.height>>ae);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,ae,j,k,Q,w.depth,0,he,J,null):t.texImage2D(Z,ae,j,k,Q,0,he,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),le(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Z,ve.__webglTexture,0,At(w)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Z,ve.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ee=w.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,ae=d(w.stencilBuffer,Z),he=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),ae,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,P)}else{let ee=w.textures;for(let Z=0;Z<ee.length;Z++){let ae=ee[Z],he=r.convert(ae.format,ae.colorSpace),J=r.convert(ae.type),j=R(ae.internalFormat,he,J,ae.normalized,ae.colorSpace);le(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(w),j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(P,w,G){let ee=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(w.depthTexture);Z.__renderTarget=w;let ae=ee?w.depthTexture.image[0]:w.depthTexture.image;(!Z.__webglTexture||ae.width!==w.width||ae.height!==w.height)&&(ae.width=w.width,ae.height=w.height,w.depthTexture.needsUpdate=!0),ee?se(w.depthTexture,0):ce(w.depthTexture,0);let he=Z.__webglTexture,J=At(w),j=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,oe=w.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zn)le(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,j,he,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,oe,j,he,0);else if(w.depthTexture.format===ri)le(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,j,he,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,oe,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(P){let w=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=ee}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ee=0;ee<6;ee++)Et(w.__webglFramebuffer[ee],P,ee);else P.texture.mipmaps.length>0?Et(w.__webglFramebuffer[0],P,0):Et(w.__webglFramebuffer,P,0);else if(G){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),Xt(w.__webglDepthbuffer[ee],P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ae)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Xt(w.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(P,w,G){let ee=n.get(P);w!==void 0&&$e(ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Jt(P)}function wn(P){let w=P.texture,G=n.get(P),ee=n.get(w);P.addEventListener("dispose",L),y(P);let Z=P.textures,ae=P.isWebGLCubeRenderTarget===!0,he=Z.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,a.memory.textures++),ae){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let j=0;j<w.mipmaps.length;j++)G.__webglFramebuffer[J][j]=i.createFramebuffer()}else G.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[J]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(he)for(let J=0,j=Z.length;J<j;J++){let oe=n.get(Z[J]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&le(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<Z.length;J++){let j=Z[J];G.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let oe=r.convert(j.format,j.colorSpace),ve=r.convert(j.type),k=R(j.internalFormat,oe,ve,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),Q=At(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,k,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,G.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)$e(G.__webglFramebuffer[J][j],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else $e(G.__webglFramebuffer[J],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(w)?E(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(he){for(let J=0,j=Z.length;J<j;J++){let oe=Z[J],ve=n.get(oe),k=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,ve.__webglTexture),Ye(k,oe),$e(G.__webglFramebuffer,P,oe,i.COLOR_ATTACHMENT0+J,k,0),M(oe)&&E(k)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ee.__webglTexture),Ye(J,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)$e(G.__webglFramebuffer[j],P,w,i.COLOR_ATTACHMENT0,J,j);else $e(G.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,J,0);M(w)?E(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Jt(P)}function F(P){let w=P.textures;for(let G=0,ee=w.length;G<ee;G++){let Z=w[G];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let ae=C(P),he=n.get(Z).__webglTexture;t.bindTexture(ae,he),E(ae),t.unbindTexture()}}}let Sn=[];function bt(P){if(P.samples>0){if(le(P)===!1){let w=P.textures,G=P.width,ee=P.height,Z=i.COLOR_BUFFER_BIT,ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(P),J=w.length>1;if(J)for(let oe=0;oe<w.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let oe=0;oe<w.length;oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[oe]);let ve=n.get(w[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,G,ee,0,0,G,ee,Z,i.NEAREST),c===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+oe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Sn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let oe=0;oe<w.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,he.__webglColorRenderbuffer[oe]);let ve=n.get(w[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function At(P){return Math.min(s.maxSamples,P.samples)}function le(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Lt(P){let w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Ne(P,w){let G=P.colorSpace,ee=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==rn&&G!==Ii&&(Ke.getTransfer(G)===it?(ee!==Pn||Z!==mn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",G)),w}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Se,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=ie,this.setTexture2D=ce,this.setTexture2DArray=_e,this.setTexture3D=Ae,this.setTextureCube=se,this.rebindTextures=Mn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=le,this.dispose=D}function Vx(i,e){function t(n,s=Ii){let r,a=Ke.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===lh)return i.RGB;if(n===Pn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Yo||n===Zo||n===$o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===ba||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return a===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===bc||n===Ac||n===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===vc||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return a===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===wc||n===Aa||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:Hx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,b=null,x=typeof XRWebGLBinding<"u",m=new Fh,g={},_=t.getContextAttributes(),M=null,E=null,C=[],R=[],d=new De,A=null,y=null,v=new wt;v.viewport=new Xe;let S=new wt;S.viewport=new Xe;let L=[v,S],I=new zo,B=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=C[K];return ce===void 0&&(ce=new js,C[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=C[K];return ce===void 0&&(ce=new js,C[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=C[K];return ce===void 0&&(ce=new js,C[K]=ce),ce.getHandSpace()};function O(K){let ce=R.indexOf(K.inputSource);if(ce===-1)return;let _e=C[ce];_e!==void 0&&(_e.update(K.inputSource,K.frame,l||a),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let K=0;K<C.length;K++){let ce=R[K];ce!==null&&(R[K]=null,C[K].disconnect(ce))}B=null,D=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(M),p=null,f=null,h=null,s=null,E=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(d.width,d.height,!1),y!==null){let K=y.camera;K.fov=y.fov,K.zoom=y.zoom,K.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(d),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,se=null;_.depth&&(se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=_.stencil?ri:Zn,Ae=_.stencil?As:Gn);let Ce={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new an(f.textureWidth,f.textureHeight,{format:Pn,type:mn,depthTexture:new Mi(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new an(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(K){for(let ce=0;ce<K.removed.length;ce++){let _e=K.removed[ce],Ae=R.indexOf(_e);Ae>=0&&(R[Ae]=null,C[Ae].disconnect(_e))}for(let ce=0;ce<K.added.length;ce++){let _e=K.added[ce],Ae=R.indexOf(_e);if(Ae===-1){for(let Ce=0;Ce<C.length;Ce++)if(Ce>=R.length){R.push(_e),Ae=Ce;break}else if(R[Ce]===null){R[Ce]=_e,Ae=Ce;break}if(Ae===-1)break}let se=C[Ae];se&&se.connect(_e)}}function W(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ce=K.near,_e=K.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),I.near=S.near=v.near=ce,I.far=S.far=v.far=_e,(B!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,D=I.far),I.layers.mask=K.layers.mask|6,v.layers.mask=I.layers.mask&-5,S.layers.mask=I.layers.mask&-3;let Ae=K.parent,se=I.cameras;W(I,Ae);for(let Ce=0;Ce<se.length;Ce++)W(se[Ce],Ae);I.projectionMatrix.copy(v.projectionMatrix),I.projectionMatrixInverse.copy(v.projectionMatrixInverse),y===null&&K.isPerspectiveCamera&&(y={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,I,Ae)};function Y(K,ce,_e){_e===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=as*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return g[K]};let $=null;function ie(K,ce){if(u=ce.getViewerPose(l||a),b=ce,u!==null){let _e=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let Ae=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Ae=!0);for(let we=0;we<_e.length;we++){let Ye=_e[we],rt=null;if(p!==null)rt=p.getViewport(Ye);else{let yt=h.getViewSubImage(f,Ye);rt=yt.viewport,we===0&&(e.setRenderTargetTextures(E,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(E))}let Ve=L[we];Ve===void 0&&(Ve=new wt,Ve.layers.enable(we),Ve.viewport=new Xe,L[we]=Ve),Ve.matrix.fromArray(Ye.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ye.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(rt.x,rt.y,rt.width,rt.height),we===0&&(I.matrix.copy(Ve.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ae===!0&&I.cameras.push(Ve)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let we=h.getDepthInformation(_e[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let we=0;we<_e.length;we++){let Ye=_e[we].camera;if(Ye){let rt=g[Ye];rt||(rt=new ta,g[Ye]=rt);let Ve=h.getCameraImage(Ye);rt.sourceTexture=Ve}}}}for(let _e=0;_e<C.length;_e++){let Ae=R[_e],se=C[_e];Ae!==null&&se!==void 0&&se.update(Ae,ce,l||a)}$&&$(K,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),b=null}let Se=new Qd;Se.setAnimationLoop(ie),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},qx=new Ge,sp=new Oe;sp.set(-1,0,0,0,1,0,0,0,1);function Kx(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,xh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),b(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,E=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(E)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xx(i,e,t,n){let s={},r={};function a(_,M){let E=M.program;n.uniformBlockBinding(_,E,s[_.id])}function o(_,M){let E=s[_.id];E===void 0&&(b(_),E=c(_),s[_.id]=E,_.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(_,C);let R=e.render.frame;r[_.id]!==R&&(l(_),r[_.id]=R)}function c(_){let M=i.createBuffer(),E=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],E=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,d=E.length;R<d;R++){let A=E[R];if(Array.isArray(A))for(let y=0,v=A.length;y<v;y++)u(A[y],R,y,C);else u(A,R,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,E,C){if(f(_,M,E,C)===!0){let R=_.__offset,d=_.value;if(Array.isArray(d)){let A=0;for(let y=0;y<d.length;y++){let v=d[y],S=x(v,!0);h(v,_.__data,A),A+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,_.__data)}}function h(_,M,E){typeof _=="number"||typeof _=="boolean"?M[E]=_:_.isMatrix3?(M[E]=_.elements[0],M[E+1]=_.elements[1],M[E+2]=_.elements[2],M[E+3]=0,M[E+4]=_.elements[3],M[E+5]=_.elements[4],M[E+6]=_.elements[5],M[E+7]=0,M[E+8]=_.elements[6],M[E+9]=_.elements[7],M[E+10]=_.elements[8],M[E+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-E),E):_.toArray(M,E)}function f(_,M,E,C){let R=_.value,d=M+"_"+E;if(Array.isArray(R)){C[d]===void 0&&(C[d]=[]);let A=C[d],y=!1;for(let v=0;v<R.length;v++)p(R[v],A,v)===!0&&(y=!0);return y}return p(R,C,d)}function p(_,M,E){if(M[E]===void 0)return typeof _=="number"||typeof _=="boolean"?M[E]=_:ArrayBuffer.isView(_)?M[E]=_.slice():M[E]=_.clone(),!0;{let C=M[E];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return M[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function b(_){let M=_.uniforms,E=0,C=16;for(let d=0,A=M.length;d<A;d++){let y=Array.isArray(M[d])?M[d]:[M[d]];for(let v=0,S=y.length;v<S;v++){let L=y[v],I=Array.isArray(L.value)?L.value:[L.value],B=Array.isArray(M[d])||Array.isArray(L.value),D=E;for(let z=0,X=I.length;z<X;z++){let W=I[z],Y=x(W,B),$=E%C,ie=$%Y.boundary,Se=$+ie;E+=ie,Se!==0&&C-Se<Y.storage&&(E+=C-Se),z===0&&(D=E),E+=Y.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((E-D)/Float32Array.BYTES_PER_ELEMENT),L.__offset=D}}let R=E%C;return R>0&&(E+=C-R),_.__size=E,_.__cache={},this}function x(_,M){let E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=16,E.storage=48):_.isMatrix4?(E.boundary=16,E.storage=64):_.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function Jx(){return oi===null&&(oi=new nr(Qx,16,16,qi,Vn),oi.name="DFG_LUT",oi.minFilter=Ut,oi.magFilter=Ut,oi.wrapS=En,oi.wrapT=En,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Dc=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=mn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let x=p,m=new Set([Jo,Qo,Xo]),g=new Set([mn,Gn,fr,As,Wo,qo]),_=new Uint32Array(4),M=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,R=null,d=[],A=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1,L=null,I=null,B=null,D=null;this._outputColorSpace=kt;let O=0,z=0,X=null,W=-1,Y=null,$=new Xe,ie=new Xe,Se=null,K=new Le(0),ce=0,_e=t.width,Ae=t.height,se=1,Ce=null,dt=null,we=new Xe(0,0,_e,Ae),Ye=new Xe(0,0,_e,Ae),rt=!1,Ve=new Gi,yt=new Eo,st=!1,Pt=!1,$e=new Ge,Xt=new U,Et=new Xe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function wn(){return X===null?se:1}let F=n;function Sn(T,N){return t.getContext(T,N)}let bt,At,le,Lt,Ne,ze,P,w,G,ee,Z,ae,he,J,j,oe,ve,k,Q,te,re,pe,me;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){let N="webgl2";if(F=Sn(N,T),F===null)throw Sn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ke("WebGLRenderer: "+T.message),T}function Fe(){bt=new aA(F),bt.init(),re=new Vx(F,bt),At=new Jb(F,bt,e,re),le=new zx(F,bt),At.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),I=F.createFramebuffer(),B=F.createFramebuffer(),D=F.createFramebuffer(),Lt=new lA(F),Ne=new Tx,ze=new Gx(F,bt,le,Ne,At,re,Lt),P=new rA(v),w=new cg(F),pe=new Xb(F,w),G=new oA(F,w,Lt,pe),ee=new uA(F,G,w,pe,Lt),k=new hA(F,At,ze),j=new jb(Ne),Z=new Sx(v,P,bt,At,pe,j),ae=new Kx(v,Ne),he=new Rx,J=new Dx(bt),ve=new Kb(v,P,le,ee,b,c),oe=new Ox(v,ee,At),me=new Xx(F,Lt,At,le),Q=new Qb(F,bt,Lt),te=new cA(F,bt,Lt),Lt.programs=Z.programs,v.capabilities=At,v.extensions=bt,v.properties=Ne,v.renderLists=he,v.shadowMap=oe,v.state=le,v.info=Lt}x!==mn&&(y=new dA(x,t.width,t.height,o,s,r));let ne=new Uh(v,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(T){T===void 0||T===se||(se=T,this.setSize(_e,Ae,!1))},this.getSize=function(T){return T.set(_e,Ae)},this.setSize=function(T,N,q=!0){if(ne.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=T,Ae=N,t.width=Math.floor(T*se),t.height=Math.floor(N*se),q===!0&&(t.style.width=T+"px",t.style.height=N+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(_e*se,Ae*se).floor()},this.setDrawingBufferSize=function(T,N,q){_e=T,Ae=N,se=q,t.width=Math.floor(T*q),t.height=Math.floor(N*q),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===mn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(we)},this.setViewport=function(T,N,q,V){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,N,q,V),le.viewport($.copy(we).multiplyScalar(wn()).round())},this.getScissor=function(T){return T.copy(Ye)},this.setScissor=function(T,N,q,V){T.isVector4?Ye.set(T.x,T.y,T.z,T.w):Ye.set(T,N,q,V),le.scissor(ie.copy(Ye).multiplyScalar(wn()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){le.setScissorTest(rt=T)},this.setOpaqueSort=function(T){Ce=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,q=!0){let V=0;if(T){let H=!1;if(X!==null){let ue=X.texture.format;H=m.has(ue)}if(H){let ue=X.texture.type,ye=g.has(ue),fe=ve.getClearColor(),xe=ve.getClearAlpha(),Be=fe.r,Ue=fe.g,Ze=fe.b;ye?(_[0]=Be,_[1]=Ue,_[2]=Ze,_[3]=xe,F.clearBufferuiv(F.COLOR,0,_)):(M[0]=Be,M[1]=Ue,M[2]=Ze,M[3]=xe,F.clearBufferiv(F.COLOR,0,M))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),y!==null&&y.dispose(),ve.dispose(),he.dispose(),J.dispose(),ze.dispose(),Ne.dispose(),P.dispose(),ee.dispose(),G.dispose(),pe.dispose(),me.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Iu),ne.removeEventListener("sessionend",Pu),ji.stop()};function He(T){T.preventDefault(),Vr("WebGLRenderer: Context Lost."),S=!0}function Ee(){Vr("WebGLRenderer: Context Restored."),S=!1;let T=Lt.autoReset,N=oe.enabled,q=oe.autoUpdate,V=oe.needsUpdate,H=oe.type;Fe(),Lt.autoReset=T,oe.enabled=N,oe.autoUpdate=q,oe.needsUpdate=V,oe.type=H}function ge(T){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let N=T.target;N.removeEventListener("dispose",We),Rt(N)}function Rt(T){Bn(T),Ne.remove(T)}function Bn(T){let N=Ne.get(T).programs;N!==void 0&&(N.forEach(function(q){Z.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,q,V,H,ue){N===null&&(N=Jt);let ye=H.isMesh&&H.matrixWorld.determinantAffine()<0,fe=Jp(T,N,q,V,H);le.setMaterial(V,ye);let xe=q.index,Be=1;if(V.wireframe===!0){if(xe=G.getWireframeAttribute(q),xe===void 0)return;Be=2}let Ue=q.drawRange,Ze=q.attributes.position,Te=Ue.start*Be,Je=(Ue.start+Ue.count)*Be;ue!==null&&(Te=Math.max(Te,ue.start*Be),Je=Math.min(Je,(ue.start+ue.count)*Be)),xe!==null?(Te=Math.max(Te,0),Je=Math.min(Je,xe.count)):Ze!=null&&(Te=Math.max(Te,0),Je=Math.min(Je,Ze.count));let Mt=Je-Te;if(Mt<0||Mt===1/0)return;pe.setup(H,V,fe,q,xe);let ht,at=Q;if(xe!==null&&(ht=w.get(xe),at=te,at.setIndex(ht)),H.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*wn()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(H.isLine){let jt=V.linewidth;jt===void 0&&(jt=1),le.setLineWidth(jt*wn()),H.isLineSegments?at.setMode(F.LINES):H.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else H.isPoints?at.setMode(F.POINTS):H.isSprite&&at.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))at.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let jt=H._multiDrawStarts,Me=H._multiDrawCounts,nn=H._multiDrawCount,tt=xe?w.get(xe).bytesPerElement:1,Yi=Ne.get(V).currentProgram.getUniforms();for(let Yt=0;Yt<nn;Yt++)Yi.setValue(F,"_gl_DrawID",Yt),at.render(jt[Yt]/tt,Me[Yt])}else if(H.isInstancedMesh)at.renderInstances(Te,Mt,H.count);else if(q.isInstancedBufferGeometry){let jt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Me=Math.min(q.instanceCount,jt);at.renderInstances(Te,Mt,Me)}else at.render(Te,Mt)};function Cu(T,N,q,V){L!==null&&T.isNodeMaterial&&L.setObject(V,T),st===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===Gt&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,yr(T,N,V),T.side=In,T.needsUpdate=!0,yr(T,N,V),T.side=Gt):yr(T,N,V)}this.compile=function(T,N,q=null){q===null&&(q=T),L!==null&&L.renderStart(T,N,q),R=J.get(q),R.init(N),A.push(R),q.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(R.pushLight(H),H.castShadow&&R.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(R.pushLight(H),H.castShadow&&R.pushShadow(H))}),R.setupLights(),L!==null&&L.updateLights(R.state.lightsArray),Pt=this.localClippingEnabled,st=j.init(this.clippingPlanes,Pt),st===!0&&j.setGlobalState(this.clippingPlanes,N),L!==null&&oe.render(R.state.shadowsArray,q,N);let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ue=H.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){let fe=ue[ye];Cu(fe,q,N,H),V.add(fe)}else Cu(ue,q,N,H),V.add(ue)}),R=A.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(T,N,q=null){let V=this.compile(T,N,q);return new Promise(H=>{function ue(){if(V.forEach(function(ye){let xe=Ne.get(ye).currentProgram;(xe===void 0||xe.isReady())&&V.delete(ye)}),V.size===0){H(T);return}setTimeout(ue,10)}bt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let il=null;function Xp(T){il&&il(T)}function Iu(){ji.stop()}function Pu(){ji.start()}let ji=new Qd;ji.setAnimationLoop(Xp),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){il=T,ne.setAnimationLoop(T),T===null?ji.stop():ji.start()},ne.addEventListener("sessionstart",Iu),ne.addEventListener("sessionend",Pu),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;L!==null&&L.renderStart(T,N);let q=ne.enabled===!0&&ne.isPresenting===!0,V=y!==null&&(X===null||q)&&y.begin(v,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,X),R=J.get(T,A.length),R.init(N),R.state.textureUnits=ze.getTextureUnits(),A.push(R),$e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?yt.setFromArrayCamera(N):Ve.setFromProjectionMatrix($e,Rn,N.reversedDepth),Pt=this.localClippingEnabled,st=j.init(this.clippingPlanes,Pt),C=he.get(T,d.length),C.init(),d.push(C),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let ye=v.xr.getDepthSensingMesh();ye!==null&&sl(ye,N,-1/0,v.sortObjects)}sl(T,N,0,v.sortObjects),C.finish(),L!==null&&L.updateLights(R.state.lightsArray),v.sortObjects===!0&&C.sort(Ce,dt),Mn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Mn&&ve.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),st===!0&&j.beginShadows();let H=R.state.shadowsArray;if(oe.render(H,T,N),st===!0&&j.endShadows(),(V&&y.hasRenderPass())===!1){let ye=C.opaque,fe=C.transmissive;if(R.setupLights(),N.isArrayCamera){let xe=N.cameras;if(fe.length>0)for(let Be=0,Ue=xe.length;Be<Ue;Be++){let Ze=xe[Be];Bu(ye,fe,T,Ze)}Mn&&ve.render(T);for(let Be=0,Ue=xe.length;Be<Ue;Be++){let Ze=xe[Be];Lu(C,T,Ze,Ze.viewport)}}else fe.length>0&&Bu(ye,fe,T,N),Mn&&ve.render(T),Lu(C,T,N)}X!==null&&z===0&&(ze.updateMultisampleRenderTarget(X),ze.updateRenderTargetMipmap(X)),V&&y.end(v),T.isScene===!0&&T.onAfterRender(v,T,N),pe.resetDefaultState(),W=-1,Y=null,A.pop(),A.length>0?(R=A[A.length-1],ze.setTextureUnits(R.state.textureUnits),st===!0&&j.setGlobalState(v.clippingPlanes,R.state.camera)):R=null,d.pop(),d.length>0?C=d[d.length-1]:C=null,L!==null&&L.renderEnd()};function sl(T,N,q,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let ye=N.isArrayCamera?yt:Ve;if(!T.frustumCulled||T.intersectsFrustum(ye)){V&&Et.setFromMatrixPosition(T.matrixWorld).applyMatrix4($e);let fe=ee.update(T),xe=T.material;xe.visible&&C.push(T,fe,xe,q,Et.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let ye=N.isArrayCamera?yt:Ve;if(!T.frustumCulled||T.intersectsFrustum(ye)){let fe=ee.update(T),xe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Et.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Et.copy(fe.boundingSphere.center)),Et.applyMatrix4(T.matrixWorld).applyMatrix4($e)),Array.isArray(xe)){let Be=fe.groups;for(let Ue=0,Ze=Be.length;Ue<Ze;Ue++){let Te=Be[Ue],Je=xe[Te.materialIndex];Je&&Je.visible&&C.push(T,fe,Je,q,Et.z,Te,N)}}else xe.visible&&C.push(T,fe,xe,q,Et.z,null,N)}}}let ue=T.children;for(let ye=0,fe=ue.length;ye<fe;ye++)sl(ue[ye],N,q,V)}function Lu(T,N,q,V){let{opaque:H,transmissive:ue,transparent:ye}=T;R.setupLightsView(q),st===!0&&j.setGlobalState(v.clippingPlanes,q),V&&le.viewport($.copy(V)),H.length>0&&Ba(H,N,q),ue.length>0&&Ba(ue,N,q),ye.length>0&&Ba(ye,N,q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Bu(T,N,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[V.id]===void 0){let Te=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[V.id]=new an(1,1,{generateMipmaps:!0,type:Te?Vn:mn,minFilter:si,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ue=R.state.transmissionRenderTarget[V.id],ye=V.viewport||$;ue.setSize(ye.z*v.transmissionResolutionScale,ye.w*v.transmissionResolutionScale);let fe=v.getRenderTarget(),xe=v.getActiveCubeFace(),Be=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(K),ce=v.getClearAlpha(),ce<1&&v.setClearColor(16777215,.5),v.clear(),Mn&&ve.render(q);let Ue=v.toneMapping;v.toneMapping=ii;let Ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),R.setupLightsView(V),st===!0&&j.setGlobalState(v.clippingPlanes,V),Ba(T,q,V),ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Je=0,Mt=N.length;Je<Mt;Je++){let ht=N[Je],{object:at,geometry:jt,material:Me,group:nn}=ht;if(Me.side===Gt&&at.layers.test(V.layers)){let tt=Me.side;Me.side=hn,Me.needsUpdate=!0,Du(at,q,V,jt,Me,nn),Me.side=tt,Me.needsUpdate=!0,Te=!0}}Te===!0&&(ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue))}v.setRenderTarget(fe,xe,Be),v.setClearColor(K,ce),Ze!==void 0&&(V.viewport=Ze),v.toneMapping=Ue}function Ba(T,N,q){let V=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ue=T.length;H<ue;H++){let ye=T[H],{object:fe,geometry:xe,group:Be}=ye,Ue=ye.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),fe.layers.test(q.layers)&&Du(fe,N,q,xe,Ue,Be)}}function Du(T,N,q,V,H,ue){L!==null&&H.isNodeMaterial&&L.setObject(T,H),T.onBeforeRender(v,N,q,V,H,ue),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,N,q,V,T,ue),H.transparent===!0&&H.side===Gt&&H.forceSinglePass===!1?(H.side=hn,H.needsUpdate=!0,v.renderBufferDirect(q,N,V,H,T,ue),H.side=In,H.needsUpdate=!0,v.renderBufferDirect(q,N,V,H,T,ue),H.side=Gt):v.renderBufferDirect(q,N,V,H,T,ue),T.onAfterRender(v,N,q,V,H,ue)}function ku(T){let N=0;for(let q of T)q.texture!==null&&N++;return N}function yr(T,N,q){N.isScene!==!0&&(N=Jt);let V=Ne.get(T),H=R.state.lights,ue=R.state.shadowsArray,ye=H.state.version,fe=Z.getParameters(T,H.state,ue,N,q,R.state.lightProbeGridArray),xe=Z.getProgramCacheKey(fe),Be=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Ue=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=P.get(T.envMap||V.environment,Ue),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",We),Be=new Map,V.programs=Be,V.programVariants=new Map);let Ze=Be.get(xe);if(Ze!==void 0){if(V.currentProgram===Ze&&V.lightsStateVersion===ye)return Fu(T,fe),Ze}else fe.uniforms=Z.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,q,fe),T.onBeforeCompile(fe,v),Ze=Z.acquireProgram(fe,xe),Be.set(xe,Ze),V.uniforms=fe.uniforms;let Te=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Te.clippingPlanes=j.uniform),Fu(T,fe),V.needsLights=Yp(T),V.lightsStateVersion=ye,V.needsLights&&(Te.ambientLightColor.value=H.state.ambient,Te.sunLights.value=H.state.sun,Te.sunLightShadows.value=H.state.sunShadow,Te.directionalLights.value=H.state.directional,Te.directionalLightShadows.value=H.state.directionalShadow,Te.spotLights.value=H.state.spot,Te.spotLightShadows.value=H.state.spotShadow,Te.rectAreaLights.value=H.state.rectArea,Te.ltc_1.value=H.state.rectAreaLTC1,Te.ltc_2.value=H.state.rectAreaLTC2,Te.pointLights.value=H.state.point,Te.pointLightShadows.value=H.state.pointShadow,Te.hemisphereLights.value=H.state.hemi,Te.sunShadowMatrix.value=H.state.sunShadowMatrix,Te.sunShadowCascade.value=H.state.sunShadowCascade,Te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Te.spotLightMatrix.value=H.state.spotLightMatrix,Te.spotLightMap.value=H.state.spotLightMap,Te.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=ku(R.state.lightProbeGridArray),V.currentProgram=Ze,V.uniformsList=null,Ze}function Qp(T,N,q,V,H){let ue=Ne.get(T),ye=ue.currentProgram.id+","+V+","+H,fe=ue.programVariants.get(ye);return fe===void 0?(fe=yr(T,N,q),ue.programVariants.set(ye,fe)):(ue.currentProgram=fe,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=H),fe}function Nu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=pr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Fu(T,N){let q=Ne.get(T);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Jp(T,N,q,V,H){N.isScene!==!0&&(N=Jt),ze.resetTextureUnits();let ue=N.fog,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,fe=X===null?v.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ke.workingColorSpace,xe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Be=P.get(V.envMap||ye,xe),Ue=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color,ht=ii;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ht=v.toneMapping);let at=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,jt=at!==void 0?at.length:0,Me=Ne.get(V),nn=R.state.lights;if(st===!0&&(Pt===!0||T!==Y)){let pt=T===Y&&V.id===W;j.setState(V,T,pt)}let tt=!1,Yi=!1;V.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==nn.state.version||H.isBatchedMesh&&Me.batching===!1||!H.isBatchedMesh&&Me.batching===!0||H.isBatchedMesh&&Me.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Me.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Me.instancing===!1||!H.isInstancedMesh&&Me.instancing===!0||H.isSkinnedMesh&&Me.skinning===!1||!H.isSkinnedMesh&&Me.skinning===!0||H.isInstancedMesh&&Me.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Me.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Me.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Me.instancingMorph===!1&&H.morphTexture!==null||Me.envMap!==Be||V.fog===!0&&Me.fog!==ue||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==j.numPlanes||Me.numIntersection!==j.numIntersection)||Me.vertexAlphas!==Ue||Me.vertexTangents!==Ze||Me.morphTargets!==Te||Me.morphNormals!==Je||Me.morphColors!==Mt||Me.morphTargetsCount!==jt||Me.numLightProbeGrids!==ku(R.state.lightProbeGridArray)?tt=!0:(Me.outputColorSpace!==fe||Me.toneMapping!==ht)&&(Yi=!0):(tt=!0,Me.__version=V.version);let Yt=Me.currentProgram;(tt===!0||Yi===!0)&&(Yt=Yi===!0?Qp(V,N,H,fe,ht):yr(V,N,H),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Yt,Me));let Da=!1,Di=!1,Zi=!1,et=Yt.getUniforms(),Wt=Me.uniforms;if(le.useProgram(Yt.program)&&(Da=!0,Di=!0,Zi=!0),V.id!==W&&(W=V.id,Di=!0),Da||Y!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),et.setValue(F,"projectionMatrix",T.projectionMatrix),et.setValue(F,"viewMatrix",T.matrixWorldInverse);let Bt=et.map.cameraPosition;Bt!==void 0&&Bt.setValue(F,Xt.setFromMatrixPosition(T.matrixWorld)),At.logarithmicDepthBuffer&&et.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&et.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,Di=!0,Zi=!0)}if(Me.needsLights&&(nn.state.sunShadowMap.length>0&&et.setValue(F,"sunShadowMap",nn.state.sunShadowMap,ze),nn.state.directionalShadowMap.length>0&&et.setValue(F,"directionalShadowMap",nn.state.directionalShadowMap,ze),nn.state.spotShadowMap.length>0&&et.setValue(F,"spotShadowMap",nn.state.spotShadowMap,ze),nn.state.pointShadowMap.length>0&&et.setValue(F,"pointShadowMap",nn.state.pointShadowMap,ze)),H.isSkinnedMesh){et.setOptional(F,H,"bindMatrix"),et.setOptional(F,H,"bindMatrixInverse");let pt=H.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),et.setValue(F,"boneTexture",pt.boneTexture,ze))}H.isBatchedMesh&&(et.setOptional(F,H,"batchingTexture"),et.setValue(F,"batchingTexture",H._matricesTexture,ze),et.setOptional(F,H,"batchingIdTexture"),et.setValue(F,"batchingIdTexture",H._indirectTexture,ze),et.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&et.setValue(F,"batchingColorTexture",H._colorsTexture,ze));let Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&k.update(H,q,Yt),(Di||Me.receiveShadow!==H.receiveShadow)&&(Me.receiveShadow=H.receiveShadow,et.setValue(F,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Wt.envMapIntensity.value=N.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Jx()),Di){if(et.setValue(F,"toneMappingExposure",v.toneMappingExposure),Me.needsLights&&jp(Wt,Zi),ue&&V.fog===!0&&ae.refreshFogUniforms(Wt,ue),ae.refreshMaterialUniforms(Wt,V,se,Ae,R.state.transmissionRenderTarget[T.id]),Me.needsLights&&Me.numLightProbeGrids>0){let pt=E,Bt=0;for(let Kn of R.state.lightProbeGridArray)Kn.texture!==null&&(pt.textures[Bt]=Kn.texture,pt.min[Bt]=Kn.boundingBox.min,pt.max[Bt]=Kn.boundingBox.max,pt.resolution[Bt]=Kn.resolution,pt.intensity[Bt]=Kn.intensity,Bt++);for(let Kn in pt)pt[Kn].length=Bt;Wt.probesSH.value=pt.textures,Wt.probesMin.value=pt.min,Wt.probesMax.value=pt.max,Wt.probesResolution.value=pt.resolution,Wt.probesIntensity.value=pt.intensity}pr.upload(F,Nu(Me),Wt,ze)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(pr.upload(F,Nu(Me),Wt,ze),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&et.setValue(F,"center",H.center),et.setValue(F,"modelViewMatrix",H.modelViewMatrix),et.setValue(F,"normalMatrix",H.normalMatrix),et.setValue(F,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let pt=V.uniformsGroups;for(let Bt=0,Kn=pt.length;Bt<Kn;Bt++){let Ou=pt[Bt];me.update(Ou,Yt),me.bind(Ou,Yt)}}return Yt}function jp(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Yp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,N,q){let V=Ne.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=N,Ne.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let q=Ne.get(T);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,q=0){X=T,O=N,z=q;let V=null,H=!1,ue=!1;if(T){let fe=Ne.get(T);if(fe.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),$.copy(T.viewport),ie.copy(T.scissor),Se=T.scissorTest,le.viewport($),le.scissor(ie),le.setScissorTest(Se),W=-1;return}else if(fe.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(fe.__hasExternalTextures)ze.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ue=T.depthTexture;if(fe.__boundDepthTexture!==Ue){if(Ue!==null&&Ne.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}let xe=T.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ue=!0);let Be=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?V=Be[N][q]:V=Be[N],H=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?V=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[q]:V=Be,$.copy(T.viewport),ie.copy(T.scissor),Se=T.scissorTest}else $.copy(we).multiplyScalar(se).round(),ie.copy(Ye).multiplyScalar(se).round(),Se=rt;if(q!==0&&(V=I),le.bindFramebuffer(F.FRAMEBUFFER,V)&&le.drawBuffers(T,V),le.viewport($),le.scissor(ie),le.setScissorTest(Se),H){let fe=Ne.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,q)}else if(ue){let fe=N;for(let xe=0;xe<T.textures.length;xe++){let Be=Ne.get(T.textures[xe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+xe,Be.__webglTexture,q,fe)}}else if(T!==null&&q!==0){let fe=Ne.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,q)}W=-1};function Uu(T){let N=Ne.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=At.textureFormatReadable(T.format),N.__typeReadable=At.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,q,V,H,ue,ye,fe=0){if(!(T&&T.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(xe=xe[ye]),Array.isArray(xe)&&(xe=xe[0]),xe){let Be=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,xe);try{let Ue=T.textures[fe],Ze=Ue.format,Te=Ue.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Je=Uu(Ue);if(Je.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&q>=0&&q<=T.height-H&&F.readPixels(N,q,V,H,re.convert(Ze),re.convert(Te),ue)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,N,q,V,H,ue,ye,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(xe=xe[ye]),Array.isArray(xe)&&(xe=xe[0]),xe)if(N>=0&&N<=T.width-V&&q>=0&&q<=T.height-H){let Be=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,xe);let Ue=T.textures[fe],Ze=Ue.format,Te=Ue.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);let Je=Uu(Ue);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(N,q,V,H,re.convert(Ze),re.convert(Te),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,Be);let ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _d(F,ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Mt),F.deleteSync(ht),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,q=0){let V=Math.pow(2,-q),H=Math.floor(T.image.width*V),ue=Math.floor(T.image.height*V),ye=N!==null?N.x:0,fe=N!==null?N.y:0;ze.setTexture2D(T,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,ye,fe,H,ue),le.unbindTexture()},this.copyTextureToTexture=function(T,N,q=null,V=null,H=0,ue=0){let ye,fe,xe,Be,Ue,Ze,Te,Je,Mt,ht=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(q!==null)ye=q.max.x-q.min.x,fe=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,Be=q.min.x,Ue=q.min.y,Ze=q.isBox3?q.min.z:0;else{let et=Math.pow(2,-H);ye=Math.floor(T.width*et),fe=Math.floor(T.height*et),T.isDataArrayTexture?xe=ht.depth:T.isData3DTexture?xe=Math.floor(ht.depth*et):xe=1,Be=0,Ue=0,Ze=0}V!==null?(Te=V.x,Je=V.y,Mt=V.z):(Te=0,Je=0,Mt=0);let at=re.convert(N.format),jt=re.convert(N.type),Me;N.isData3DTexture?(ze.setTexture3D(N,0),Me=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ze.setTexture2DArray(N,0),Me=F.TEXTURE_2D_ARRAY):(ze.setTexture2D(N,0),Me=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let nn=le.getParameter(F.UNPACK_ROW_LENGTH),tt=le.getParameter(F.UNPACK_IMAGE_HEIGHT),Yi=le.getParameter(F.UNPACK_SKIP_PIXELS),Yt=le.getParameter(F.UNPACK_SKIP_ROWS),Da=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),le.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Ze);let Di=T.isDataArrayTexture||T.isData3DTexture,Zi=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let et=Ne.get(T),Wt=Ne.get(N),Dn=Ne.get(et.__renderTarget),pt=Ne.get(Wt.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,Dn.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Bt=0;Bt<xe;Bt++)Di&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,H,Ze+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,ue,Mt+Bt)),F.blitFramebuffer(Be,Ue,Be+ye,Ue+fe,Te,Je,Te+ye,Je+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ne.has(T)){let et=Ne.get(T),Wt=Ne.get(N);le.bindFramebuffer(F.READ_FRAMEBUFFER,B),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let Dn=0;Dn<xe;Dn++)Di?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.__webglTexture,H,Ze+Dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,et.__webglTexture,H),Zi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.__webglTexture,ue,Mt+Dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Wt.__webglTexture,ue),H!==0?F.blitFramebuffer(Be,Ue,Be+ye,Ue+fe,Te,Je,Te+ye,Je+fe,F.COLOR_BUFFER_BIT,F.NEAREST):Zi?F.copyTexSubImage3D(Me,ue,Te,Je,Mt+Dn,Be,Ue,ye,fe):F.copyTexSubImage2D(Me,ue,Te,Je,Be,Ue,ye,fe);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Zi?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Me,ue,Te,Je,Mt,ye,fe,xe,at,jt,ht.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,ue,Te,Je,Mt,ht.width,ht.height,xe,at,ht.data):F.texSubImage3D(Me,ue,Te,Je,Mt,ye,fe,xe,at,jt,ht):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,Te,Je,ye,fe,at,jt,ht.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,Te,Je,ht.width,ht.height,at,ht.data):F.texSubImage2D(F.TEXTURE_2D,ue,Te,Je,ye,fe,at,jt,ht);le.pixelStorei(F.UNPACK_ROW_LENGTH,nn),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,tt),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Yi),le.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Da),ue===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Me),le.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){O=0,z=0,X=null,le.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var It=Math.PI*2;function Hn(i){return(e=1)=>(i=Math.imul(1664525,i)+1013904223>>>0,e*i/4294967296)}var rp=i=>new U(...i),ap=[0,0,1,0,1,1,0,1],fn=class{constructor(){this.pos=[],this.col=[],this.st=[],this.info=[],this.ids=[],this.joint=0}v(e,t,n,s,r,a,o,c=1){this.pos.push(e,t,n),this.col.push((s>>16)*c/255,(s>>8&255)*c/255,(s&255)*c/255),this.st.push(a,o),this.info.push(r,this.joint)}face(e,t,n,s,r,a=0,o=ap,c=1){let l=this.pos.length/3;for(let[u,h]of[e,t,n,s].entries())this.v(...h,r,a,o[u*2],o[u*2+1],c);this.ids.push(l,l+1,l+2,l,l+2,l+3)}block(e,t,n,s,r,a,o,c=0,l=0){let u=e-s/2,h=e+s/2,f=n-a/2,p=n+a/2,b=t+r/2,x=t-r/2,m=(g,_)=>l?[0,0,g/l,0,g/l,_/l,0,_/l]:ap;this.face([u,x,f],[h,x,f],[h,b,f],[u,b,f],o,c,m(s,r),.91),this.face([h,x,p],[u,x,p],[u,b,p],[h,b,p],o,c,m(s,r),.76),this.face([u,x,p],[u,x,f],[u,b,f],[u,b,p],o,c,m(a,r),.84),this.face([h,x,f],[h,x,p],[h,b,p],[h,b,f],o,c,m(a,r),.69),this.face([u,b,f],[h,b,f],[h,b,p],[u,b,p],o,c,m(s,a),1.23),x>.02&&this.face([h,x,f],[u,x,f],[u,x,p],[h,x,p],o,c,m(s,a),.52)}rod(e,t,n,s,r=0,a=6,o=n){let c=rp(e),l=rp(t),u=l.clone().sub(c).normalize(),h=new U(0,1,0);Math.abs(u.y)>.96&&h.set(1,0,0);let f=u.clone().cross(h).normalize();h=f.clone().cross(u);let p=this.pos.length/3;for(let b=0;b<=a;b++){let x=b*It/a,m=h.clone().multiplyScalar(Math.cos(x)).addScaledVector(f,Math.sin(x)),g=.8+.24*m.y-.11*m.x;if(this.v(...c.clone().addScaledVector(m,n).toArray(),s,r,b/a,0,g),this.v(...l.clone().addScaledVector(m,o).toArray(),s,r,b/a,1,g),b>0){let _=p+b*2;this.ids.push(_-2,_,_+1,_-2,_+1,_-1),b>1&&this.ids.push(p,_-2,_,p+1,_+1,_-1)}}}oval(e,t,n,s,r,a,o,c=0,l=9,u=0){let h=this.pos.length/3,f=Math.max(4,l>>1);for(let p=0;p<=f;p++)for(let b=0;b<=l;b++){let x=p*Math.PI/f,m=b*It/l,g=Math.cos(m)*Math.sin(x),_=Math.sin(m)*Math.sin(x),M=-Math.cos(x);if(this.v(e+s*g,t+r*M,n+a*_+M*u,o,c,b/l,p/f,.81+.28*M-.18*g-.08*_),b*p){let E=h+p*(l+1)+b;this.ids.push(E,E-1,E-l-1,E-1,E-l-2,E-l-1)}}}geo(){let e=new St;for(let[t,n,s]of[["position",this.pos,3],["tint",this.col,3],["uv",this.st,2],["info",this.info,2]])e.setAttribute(t,new Ft(n,s));return e.setIndex(this.ids),e.computeBoundingSphere(),e}};function op(i){let e=i==="diver",t=i==="skitter",n=i==="cantor",s=i==="brine",r={listener:14,skitter:16,cantor:17,brine:18,diver:19}[i],a=new fn,o=Hn(e?90:45),c=s?9543232:n?11819585:10063992,l=e?11897688:n?10303269:s?5533480:4607556,u=2042664,h=3226674;a.oval(0,.91,0,.206,.245,.146,u,10),a.oval(0,1.21,.045,e?.361:.243,.373,.17,l,10,14,.076),a.oval(0,1.39,.12,.3,.18,.18,h,5,12),a.rod([0,1.4,.14],[0,1.56,.23],.1,c,2,9,.08),a.oval(0,1.612,.257,.156,.189,.17,6706496,3,20,.037);let f=a.pos.length/3,p=24,b=20;for(let x=0;x<=b;x++)for(let m=0;m<=p;m++){let g=m/p,_=x/b,M=(g-.5)*3.47,E=_*2-1,C=Math.cos(M),R=Math.sin(M),d=Math.exp(-Math.pow((Math.abs(g-.5)-.209)*10,2)-Math.pow((_-.715)*13,2)),A=Math.exp(-Math.pow((g-.5)*7,2)-Math.pow((_-.279)*10,2)),y=Math.exp(-Math.pow((g-.5)*14,2)-Math.pow((_-.562)*8,2)),v=.158*(1-.12*E*E-.28*Math.pow(Math.min(0,E),2)-.28*Math.pow(Math.max(0,E),6)),S=.178*Math.sqrt(1-.6*E*E)*C-.032*d-.036*A+.022*y+.004*Math.sin(M*14+E*6);if(a.v(R*v*(e?1.24:n?1.21:1),1.602+E*.165+.029*Math.pow(_,6)*C-.039*R*R*Math.pow(_,4),.28+S-.049*Math.pow(_,10),e?16767681:15987950,r,.006+g*.988,.009+_*.982,(.71+.32*C+.073*E-R*.143)*(.66+.34*Math.min(1,_*8))),x*m){let L=f+x*(p+1)+m;a.ids.push(L,L-1,L-p-1,L-1,L-p-2,L-p-1)}}for(let x=0;x<37;x++){let m=o(It),g=.009+o(.018),_=.126*Math.sin(m),M=1.757+o(.041)-.037*Math.abs(Math.sin(m));a.rod([_*.66,M-.074,.29+.068*Math.cos(m)],[_*.86,M,.296+.09*Math.cos(m)],g,10852728,10,6,g*.59)}for(let x=0;x<(e?0:17);x++){let m=o(It),g=.06+o(.049),_=g*Math.sin(m),M=.29+g*Math.cos(m);a.rod([_*.91,1.706,M],[_*1.24,1.756+o(e?.126:.057),M-.054],.026,6639160,3,5,.002)}for(let x of[-1,1])for(let m=0;m<(e||t?0:23);m++){let g=x*(.138+o(.033)),_=.167+o(.168),M=1.615+o(.097),E=.006+o(.015),C=m%3?5654056:3749678,R=[g*1.11,M-.123,_+.024];a.rod([g*.82,M,_],R,E,C,3,5,E*.81),a.rod(R,[g*1.34,M-.23-o(.32),_+.1*o()],E*.84,C,3,5,.0014)}for(let x of[-1,1]){if(e){a.rod([0,1.35,.12],[0,1.49,.13],.272,11366980,3,16,.224),a.rod([x*.205,1.14,-.18],[x*.205,1.76,-.18],.116,9590582,3,10),a.rod([x*.19,1.58,.245],[x*.31,1.44,.16],.052,9860167,3),a.oval(x*.34,1.41,.09,.17,.17,.2,10973505,3,12),a.rod([x*.19,1.4,.263],[x*.116,.976,.182],.036,3615264,10,8),a.block(x*.15,1.17,.24,.094,.071,.032,9924937,3),a.oval(x*.199,1.491,.319,.042,.051,.069,13470014,3,9);for(let M=0;M<6;M++)a.oval(x*(.09+M*.034),1.362,.373-M*.013,.011,.011,.014,13940363,3,6);x>0&&(a.oval(0,.993,0,.317,.068,.167,4338978,3,14),a.block(0,.985,.175,.126,.077,.025,12292437,3),a.oval(0,1.248,.215,.087,.093,.037,3419165,3,13),a.oval(0,1.248,.248,.061,.061,.012,14795409,3,14),a.rod([0,1.248,.263],[.03,1.286,.263],.008,2891800,3,5))}if(n)for(let M=0;M<8;M++){let E=1.26+.055*M,C=[x*(.57-.022*M),E+.22,.22];a.face([x*.1,1.33,.23],C,[C[0],C[1]+.072,.17],[x*.13,1.63,.14],M%2?12927266:9510933,10),a.rod([x*.06,1.3,.13],C,.017,16556609,3,5,.004)}if(s)for(let M=0;M<22;M++){let E=.035+o(.067);a.oval(x*(.21+o(.13)),1.25+o(.41),o(.25),E,E*1.45,E,M%6?9934897:9874721,M%6?3:9,8)}let m=x*.113;a.joint=x,a.rod([m,.95,0],[m*1.21,.52,.046],.115,h,10,9,.084),a.oval(m*1.21,.52,.046,.085,.09,.09,u,10),a.rod([m*1.21,.52,.034],[m*1.37,.114,-.034],.088,u,10,9,.061),a.oval(m*1.37,.093,.012,.081,.09,.167,2500131,10),e&&(a.oval(m*1.2,.738,.049,.145,.268,.135,4801082,10,10),a.oval(m*1.26,.521,.11,.097,.117,.063,10057032,3,9),a.rod([m*1.34,.354,.002],[m*1.35,.139,-.026],.107,4537910,3,9,.096)),a.joint=x*2;let g=x*(e?.318:.249),_=x*.36;a.oval(g,1.389,.12,.137,.141,.141,l,10),a.rod([g,1.39,.124],[_,1.032,.083],.114,l,10,10,.078),a.rod([_,1.063,.083],[_*1.11,.703,.292],.089,c,10,10,.047),a.oval(_*1.11,.688,.3,.061,.094,.056,c,2),e&&(a.rod([_,1.07,.084],[_*1.11,.714,.286],.127,7229746,10,12,.082),a.rod([_*1.08,.822,.22],[_*1.095,.772,.255],.106,11237185,3,12),a.oval(_*1.11,.663,.295,.083,.099,.066,3945001,10));for(let M=-2;M<=2;M++)a.rod([_*1.11+M*.019,.655,.314],[_*1.04+M*.03,.538+Math.abs(M)*.022,.34+o(.06)],.013,c,10,5,.005);a.joint=0;for(let M=0;M<(e?5:n?27:45);M++){let E=o(.39)*x,C=.088+o(.27),R=1.43+o(.126)-Math.abs(E)*.33;M%4===0&&a.oval(E,R,C,.069,.06,.067,5523763,3,7),a.rod([E,R,C],[E*1.28,R-.1-o(.62),C-.07],.007+o(.028),M%2?3947563:5392690,3,4,.002)}}if(t){for(let x=0;x<a.pos.length;x+=3){let m=a.pos[x+1],g=a.pos[x+2],_=Math.abs(a.info[2*x/3+1])>1.5;a.pos[x]*=_?.57:.91,a.pos[x+1]=_?(m-.53)*.655:m<.98?m*.52:.51+(m-.98)*.53,a.pos[x+2]=g*.82+(_?.195:Math.min(1,Math.max(0,(m-.91)/.57))*.78-.48),!_&&m>1.38&&(a.pos[x+1]+=(m-1.38)*.37)}a.joint=0,a.oval(0,.58,-.01,.204,.19,.61,4273197,3,13,.1);for(let x of[-1,1])a.rod([x*.103,.86,.46],[x*.185,1.13,.233],.071,4795940,3,6,.006);a.rod([0,.53,-.42],[0,.76,-.89],.053,3418144,3,6,.008)}return a.geo()}function cp(i){let e=[],t=Hn(4022);for(let l=0;l<6;l++)for(let u=0;u<46;u++){let h=t(Math.PI*2),f=.28+t(.83);for(let p of[0,1])e.push(Math.sin(h)*f,t(),Math.cos(h)*f,l,p,t(.12))}let n=new St,s=new _i(new Float32Array(e),6);n.setAttribute("position",new zn(s,3,0)),n.setAttribute("params",new zn(s,3,3));let r=Array.from({length:6},()=>new Xe(0,0,0,-9)),a=new Float32Array(6),o=new qt({uniforms:{origin:{value:r},kind:{value:a},grade:i.u.grade},transparent:!0,depthWrite:!1,vertexShader:`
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
  void main(){gl_FragColor=light;}`}),c=new yi(n,o);return c.frustumCulled=!1,i.root.add(c),l=>{for(let u=0;u<6;u++){let h=l.traces[u];if(!h){r[u].w=-9;continue}r[u].set(h.x,h.y,h.z,l.now-h.at),a[u]=h.kind}}}var lp="zwQAAAwXy7mVpQQ/AQwXy7mVpQQ/AWQZy7mVzwQAAGQZy7mVKgRoAgwXy7mVKgRoAmQZy7mVZgNmAwwXy7mVZgNmA2QZy7mVaAIqBAwXy7mVaAIqBGQZy7mVPwGlBAwXy7mVPwGlBGQZy7mVAADPBAwXy7mVAADPBGQZy7mVwf6lBAwXy7mVwf6lBGQZy7mVmP0qBAwXy7mVmP0qBGQZy7mVmvxmAwwXy7mVmvxmA2QZy7mV1vtoAgwXy7mV1vtoAmQZy7mVW/s/AQwXy7mVW/s/AWQZy7mVMfsAAAwXy7mVMfsAAGQZy7mVW/vB/gwXy7mVW/vB/mQZy7mV1vuY/QwXy7mV1vuY/WQZy7mVmvya/AwXy7mVmvya/GQZy7mVmP3W+wwXy7mVmP3W+2QZy7mVwf5b+wwXy7mVwf5b+2QZy7mVAAAx+wwXy7mVAAAx+2QZy7mVPwFb+wwXy7mVPwFb+2QZy7mVaALW+wwXy7mVaALW+2QZy7mVZgOa/AwXy7mVZgOa/GQZy7mVKgSY/QwXy7mVKgSY/WQZy7mVpQTB/gwXy7mVpQTB/mQZy7mVVgQAAOQbMhMPMAQfAeQbMhMPMAQfAWYcMhMPVgQAAGYcMhMPwQMrAuQbMhMPwQMrAmYcMhMPEQMRA+QbMhMPEQMRA2YcMhMPKwLBA+QbMhMPKwLBA2YcMhMPHwEwBOQbMhMPHwEwBGYcMhMPAABWBOQbMhMPAABWBGYcMhMP4f4wBOQbMhMP4f4wBGYcMhMP1f3BA+QbMhMP1f3BA2YcMhMP7/wRA+QbMhMP7/wRA2YcMhMPP/wrAuQbMhMPP/wrAmYcMhMP0PsfAeQbMhMP0PsfAWYcMhMPqvsAAOQbMhMPqvsAAGYcMhMP0Pvh/uQbMhMP0Pvh/mYcMhMPP/zV/eQbMhMPP/zV/WYcMhMP7/zv/OQbMhMP7/zv/GYcMhMP1f0//OQbMhMP1f0//GYcMhMP4f7Q++QbMhMP4f7Q+2YcMhMPAACq++QbMhMPAACq+2YcMhMPHwHQ++QbMhMPHwHQ+2YcMhMPKwI//OQbMhMPKwI//GYcMhMPEQPv/OQbMhMPEQPv/GYcMhMPwQPV/eQbMhMPwQPV/WYcMhMPMATh/uQbMhMPMATh/mYcMhMPxAQAAKQGqRMMmgQ8AaQGqRMMmgQ8AfMbqRMMxAQAAPMbqRMMIQRiAqQGqRMMIQRiAvMbqRMMXwNfA6QGqRMMXwNfA/MbqRMMYgIhBKQGqRMMYgIhBPMbqRMMPAGaBKQGqRMMPAGaBPMbqRMMAADEBKQGqRMMAADEBPMbqRMMxP6aBKQGqRMMxP6aBPMbqRMMnv0hBKQGqRMMnv0hBPMbqRMMofxfA6QGqRMMofxfA/MbqRMM3/tiAqQGqRMM3/tiAvMbqRMMZvs8AaQGqRMMZvs8AfMbqRMMPPsAAKQGqRMMPPsAAPMbqRMMZvvE/qQGqRMMZvvE/vMbqRMM3/ue/aQGqRMM3/ue/fMbqRMMofyh/KQGqRMMofyh/PMbqRMMnv3f+6QGqRMMnv3f+/MbqRMMxP5m+6QGqRMMxP5m+/MbqRMMAAA8+6QGqRMMAAA8+/MbqRMMPAFm+6QGqRMMPAFm+/MbqRMMYgLf+6QGqRMMYgLf+/MbqRMMXwOh/KQGqRMMXwOh/PMbqRMMIQSe/aQGqRMMIQSe/fMbqRMMmgTE/qQGqRMMmgTE/vMbqRMM1QQAAFMbZg4LqwRAAVMbZg4LqwRAAWEcZg4L1QQAAGEcZg4LTAQAAFMbZg4LTAQAAGEcZg4LJwQdAWEcZg4LJwQdAVMbZg4LLwRqAlMbZg4LLwRqAmEcZg4LuQMmAmEcZg4LuQMmAlMbZg4LawNrA1MbZg4LawNrA2EcZg4LCgMKA2EcZg4LCgMKA1MbZg4LagIvBFMbZg4LagIvBGEcZg4LJgK5A2EcZg4LJgK5A1MbZg4LQAGrBFMbZg4LQAGrBGEcZg4LHQEnBGEcZg4LHQEnBFMbZg4LAADVBFMbZg4LAADVBGEcZg4LAABMBGEcZg4LAABMBFMbZg4LwP6rBFMbZg4LwP6rBGEcZg4L4/4nBGEcZg4L4/4nBFMbZg4Llv0vBFMbZg4Llv0vBGEcZg4L2v25A2EcZg4L2v25A1MbZg4LlfxrA1MbZg4LlfxrA2EcZg4L9vwKA2EcZg4L9vwKA1MbZg4L0ftqAlMbZg4L0ftqAmEcZg4LR/wmAmEcZg4LR/wmAlMbZg4LVftAAVMbZg4LVftAAWEcZg4L2fsdAWEcZg4L2fsdAVMbZg4LK/sAAFMbZg4LK/sAAGEcZg4LtPsAAGEcZg4LtPsAAFMbZg4LVfvA/lMbZg4LVfvA/mEcZg4L2fvj/mEcZg4L2fvj/lMbZg4L0fuW/VMbZg4L0fuW/WEcZg4LR/za/WEcZg4LR/za/VMbZg4LlfyV/FMbZg4LlfyV/GEcZg4L9vz2/GEcZg4L9vz2/FMbZg4Llv3R+1MbZg4Llv3R+2EcZg4L2v1H/GEcZg4L2v1H/FMbZg4LwP5V+1MbZg4LwP5V+2EcZg4L4/7Z+2EcZg4L4/7Z+1MbZg4LAAAr+1MbZg4LAAAr+2EcZg4LAAC0+2EcZg4LAAC0+1MbZg4LQAFV+1MbZg4LQAFV+2EcZg4LHQHZ+2EcZg4LHQHZ+1MbZg4LagLR+1MbZg4LagLR+2EcZg4LJgJH/GEcZg4LJgJH/FMbZg4LawOV/FMbZg4LawOV/GEcZg4LCgP2/GEcZg4LCgP2/FMbZg4LLwSW/VMbZg4LLwSW/WEcZg4LuQPa/WEcZg4LuQPa/VMbZg4LqwTA/lMbZg4LqwTA/mEcZg4LJwTj/mEcZg4LJwTj/lMbZg4LkAEAAM7/k4RrcgGZAM7/k4RrcgGZADIAk4RrkAEAADIAk4RrGwEbAc7/k4RrGwEbATIAk4RrmQByAc7/k4RrmQByATIAk4RrAACQAc7/k4RrAACQATIAk4RrZ/9yAc7/k4RrZ/9yATIAk4Rr5f4bAc7/k4Rr5f4bATIAk4Rrjv6ZAM7/k4Rrjv6ZADIAk4RrcP4AAM7/k4RrcP4AADIAk4Rrjv5n/87/k4Rrjv5n/zIAk4Rr5f7l/s7/k4Rr5f7l/jIAk4RrZ/+O/s7/k4RrZ/+O/jIAk4RrAABw/s7/k4RrAABw/jIAk4RrmQCO/s7/k4RrmQCO/jIAk4RrGwHl/s7/k4RrGwHl/jIAk4RrcgFn/87/k4RrcgFn/zIAk4Rr3QQAAGwHVw4KswRCAWwHVw4KswRCAcsHVw4K3QQAAMsHVw4KNgRvAmwHVw4KNgRvAssHVw4KcANwA2wHVw4KcANwA8sHVw4KbwI2BGwHVw4KbwI2BMsHVw4KQgGzBGwHVw4KQgGzBMsHVw4KAADdBGwHVw4KAADdBMsHVw4Kvv6zBGwHVw4Kvv6zBMsHVw4Kkf02BGwHVw4Kkf02BMsHVw4KkPxwA2wHVw4KkPxwA8sHVw4KyvtvAmwHVw4KyvtvAssHVw4KTftCAWwHVw4KTftCAcsHVw4KI/sAAGwHVw4KI/sAAMsHVw4KTfu+/mwHVw4KTfu+/ssHVw4KyvuR/WwHVw4KyvuR/csHVw4KkPyQ/GwHVw4KkPyQ/MsHVw4Kkf3K+2wHVw4Kkf3K+8sHVw4Kvv5N+2wHVw4Kvv5N+8sHVw4KAAAj+2wHVw4KAAAj+8sHVw4KQgFN+2wHVw4KQgFN+8sHVw4KbwLK+2wHVw4KbwLK+8sHVw4KcAOQ/GwHVw4KcAOQ/MsHVw4KNgSR/WwHVw4KNgSR/csHVw4KswS+/mwHVw4KswS+/ssHVw4K3QQAAD4IVw4KswRCAT4IVw4KswRCAZ0IVw4K3QQAAJ0IVw4KNgRvAj4IVw4KNgRvAp0IVw4KcANwAz4IVw4KcANwA50IVw4KbwI2BD4IVw4KbwI2BJ0IVw4KQgGzBD4IVw4KQgGzBJ0IVw4KAADdBD4IVw4KAADdBJ0IVw4Kvv6zBD4IVw4Kvv6zBJ0IVw4Kkf02BD4IVw4Kkf02BJ0IVw4KkPxwAz4IVw4KkPxwA50IVw4KyvtvAj4IVw4KyvtvAp0IVw4KTftCAT4IVw4KTftCAZ0IVw4KI/sAAD4IVw4KI/sAAJ0IVw4KTfu+/j4IVw4KTfu+/p0IVw4KyvuR/T4IVw4KyvuR/Z0IVw4KkPyQ/D4IVw4KkPyQ/J0IVw4Kkf3K+z4IVw4Kkf3K+50IVw4Kvv5N+z4IVw4Kvv5N+50IVw4KAAAj+z4IVw4KAAAj+50IVw4KQgFN+z4IVw4KQgFN+50IVw4KbwLK+z4IVw4KbwLK+50IVw4KcAOQ/D4IVw4KcAOQ/J0IVw4KNgSR/T4IVw4KNgSR/Z0IVw4KswS+/j4IVw4KswS+/p0IVw4K3QQAABAJVw4KswRCARAJVw4KswRCAW8JVw4K3QQAAG8JVw4KNgRvAhAJVw4KNgRvAm8JVw4KcANwAxAJVw4KcANwA28JVw4KbwI2BBAJVw4KbwI2BG8JVw4KQgGzBBAJVw4KQgGzBG8JVw4KAADdBBAJVw4KAADdBG8JVw4Kvv6zBBAJVw4Kvv6zBG8JVw4Kkf02BBAJVw4Kkf02BG8JVw4KkPxwAxAJVw4KkPxwA28JVw4KyvtvAhAJVw4KyvtvAm8JVw4KTftCARAJVw4KTftCAW8JVw4KI/sAABAJVw4KI/sAAG8JVw4KTfu+/hAJVw4KTfu+/m8JVw4KyvuR/RAJVw4KyvuR/W8JVw4KkPyQ/BAJVw4KkPyQ/G8JVw4Kkf3K+xAJVw4Kkf3K+28JVw4Kvv5N+xAJVw4Kvv5N+28JVw4KAAAj+xAJVw4KAAAj+28JVw4KQgFN+xAJVw4KQgFN+28JVw4KbwLK+xAJVw4KbwLK+28JVw4KcAOQ/BAJVw4KcAOQ/G8JVw4KNgSR/RAJVw4KNgSR/W8JVw4KswS+/hAJVw4KswS+/m8JVw4K3QQAAOIJVw4KswRCAeIJVw4KswRCAUEKVw4K3QQAAEEKVw4KNgRvAuIJVw4KNgRvAkEKVw4KcANwA+IJVw4KcANwA0EKVw4KbwI2BOIJVw4KbwI2BEEKVw4KQgGzBOIJVw4KQgGzBEEKVw4KAADdBOIJVw4KAADdBEEKVw4Kvv6zBOIJVw4Kvv6zBEEKVw4Kkf02BOIJVw4Kkf02BEEKVw4KkPxwA+IJVw4KkPxwA0EKVw4KyvtvAuIJVw4KyvtvAkEKVw4KTftCAeIJVw4KTftCAUEKVw4KI/sAAOIJVw4KI/sAAEEKVw4KTfu+/uIJVw4KTfu+/kEKVw4KyvuR/eIJVw4KyvuR/UEKVw4KkPyQ/OIJVw4KkPyQ/EEKVw4Kkf3K++IJVw4Kkf3K+0EKVw4Kvv5N++IJVw4Kvv5N+0EKVw4KAAAj++IJVw4KAAAj+0EKVw4KQgFN++IJVw4KQgFN+0EKVw4KbwLK++IJVw4KbwLK+0EKVw4KcAOQ/OIJVw4KcAOQ/EEKVw4KNgSR/eIJVw4KNgSR/UEKVw4KswS+/uIJVw4KswS+/kEKVw4KAAAAAAAAu2gk6ARQAQAAu2gkFAUAAAAAu2gkZgSKAgAAu2gklwOXAwAAu2gkigJmBAAAu2gkUAHoBAAAu2gkAAAUBQAAu2gksP7oBAAAu2gkdv1mBAAAu2gkafyXAwAAu2gkmvuKAgAAu2gkGPtQAQAAu2gk7PoAAAAAu2gkGPuw/gAAu2gkmvt2/QAAu2gkafxp/AAAu2gkdv2a+wAAu2gksP4Y+wAAu2gkAADs+gAAu2gkUAEY+wAAu2gkigKa+wAAu2gklwNp/AAAu2gkZgR2/QAAu2gk6ASw/gAAu2gkNQVlATwAu2gkZAUAADwAu2gkqwSyAjwAu2gk0APQAzwAu2gksgKrBDwAu2gkZQE1BTwAu2gkAABkBTwAu2gkm/41BTwAu2gkTv2rBDwAu2gkMPzQAzwAu2gkVfuyAjwAu2gky/plATwAu2gknPoAADwAu2gky/qb/jwAu2gkVftO/TwAu2gkMPww/DwAu2gkTv1V+zwAu2gkm/7L+jwAu2gkAACc+jwAu2gkZQHL+jwAu2gksgJV+zwAu2gk0AMw/DwAu2gkqwRO/TwAu2gkNQWb/jwAu2gkNQVlAcgAu2gkZAUAAMgAu2gkqwSyAsgAu2gk0APQA8gAu2gksgKrBMgAu2gkZQE1BcgAu2gkAABkBcgAu2gkm/41BcgAu2gkTv2rBMgAu2gkMPzQA8gAu2gkVfuyAsgAu2gky/plAcgAu2gknPoAAMgAu2gky/qb/sgAu2gkVftO/cgAu2gkMPww/MgAu2gkTv1V+8gAu2gkm/7L+sgAu2gkAACc+sgAu2gkZQHL+sgAu2gksgJV+8gAu2gk0AMw/MgAu2gkqwRO/cgAu2gkNQWb/sgAu2gkrgRBAfoAu2gk2AQAAPoAu2gkMgRsAvoAu2gkbQNtA/oAu2gkbAIyBPoAu2gkQQGuBPoAu2gkAADYBPoAu2gkv/6uBPoAu2gklP0yBPoAu2gkk/xtA/oAu2gkzvtsAvoAu2gkUvtBAfoAu2gkKPsAAPoAu2gkUvu//voAu2gkzvuU/foAu2gkk/yT/PoAu2gklP3O+/oAu2gkv/5S+/oAu2gkAAAo+/oAu2gkQQFS+/oAu2gkbALO+/oAu2gkbQOT/PoAu2gkMgSU/foAu2gkrgS//voAu2gkrgRBAZABu2gk2AQAAJABu2gkMgRsApABu2gkbQNtA5ABu2gkbAIyBJABu2gkQQGuBJABu2gkAADYBJABu2gkv/6uBJABu2gklP0yBJABu2gkk/xtA5ABu2gkzvtsApABu2gkUvtBAZABu2gkKPsAAJABu2gkUvu//pABu2gkzvuU/ZABu2gkk/yT/JABu2gklP3O+5ABu2gkv/5S+5ABu2gkAAAo+5ABu2gkQQFS+5ABu2gkbALO+5ABu2gkbQOT/JABu2gkMgSU/ZABu2gkrgS//pABu2gk3gROAbgBu2gkCgUAALgBu2gkXQSFArgBu2gkkAOQA7gBu2gkhQJdBLgBu2gkTgHeBLgBu2gkAAAKBbgBu2gksv7eBLgBu2gke/1dBLgBu2gkcPyQA7gBu2gko/uFArgBu2gkIvtOAbgBu2gk9voAALgBu2gkIvuy/rgBu2gko/t7/bgBu2gkcPxw/LgBu2gke/2j+7gBu2gksv4i+7gBu2gkAAD2+rgBu2gkTgEi+7gBu2gkhQKj+7gBu2gkkANw/LgBu2gkXQR7/bgBu2gk3gSy/rgBu2gk3gROAaQGu2gkCgUAAKQGu2gkXQSFAqQGu2gkkAOQA6QGu2gkhQJdBKQGu2gkTgHeBKQGu2gkAAAKBaQGu2gksv7eBKQGu2gke/1dBKQGu2gkcPyQA6QGu2gko/uFAqQGu2gkIvtOAaQGu2gk9voAAKQGu2gkIvuy/qQGu2gko/t7/aQGu2gkcPxw/KQGu2gke/2j+6QGu2gksv4i+6QGu2gkAAD2+qQGu2gkTgEi+6QGu2gkhQKj+6QGu2gkkANw/KQGu2gkXQR7/aQGu2gk3gSy/qQGu2gknwQ9AfQGu2gkyQQAAPQGu2gkJQRkAvQGu2gkYgNiA/QGu2gkZAIlBPQGu2gkPQGfBPQGu2gkAADJBPQGu2gkw/6fBPQGu2gknP0lBPQGu2gknvxiA/QGu2gk2/tkAvQGu2gkYfs9AfQGu2gkN/sAAPQGu2gkYfvD/vQGu2gk2/uc/fQGu2gknvye/PQGu2gknP3b+/QGu2gkw/5h+/QGu2gkAAA3+/QGu2gkPQFh+/QGu2gkZALb+/QGu2gkYgOe/PQGu2gkJQSc/fQGu2gknwTD/vQGu2gkAAAAAPQGu2gkAAABAAIAAAACAAMAAQAEAAUAAQAFAAIABAAGAAcABAAHAAUABgAIAAkABgAJAAcACAAKAAsACAALAAkACgAMAA0ACgANAAsADAAOAA8ADAAPAA0ADgAQABEADgARAA8AEAASABMAEAATABEAEgAUABUAEgAVABMAFAAWABcAFAAXABUAFgAYABkAFgAZABcAGAAaABsAGAAbABkAGgAcAB0AGgAdABsAHAAeAB8AHAAfAB0AHgAgACEAHgAhAB8AIAAiACMAIAAjACEAIgAkACUAIgAlACMAJAAmACcAJAAnACUAJgAoACkAJgApACcAKAAqACsAKAArACkAKgAsAC0AKgAtACsALAAuAC8ALAAvAC0ALgAAAAMALgADAC8ALgAYAAAAGAAMAAAADAAGAAAABgAEAAAABAABAAAADAAKAAYACgAIAAYAGAASAAwAEgAQAAwAEAAOAAwAGAAWABIAFgAUABIALgAkABgAJAAeABgAHgAcABgAHAAaABgAJAAiAB4AIgAgAB4ALgAqACQAKgAoACQAKAAmACQALgAsACoAAwAXAC8AFwAjAC8AIwApAC8AKQArAC8AKwAtAC8AIwAlACkAJQAnACkAFwAdACMAHQAfACMAHwAhACMAFwAZAB0AGQAbAB0AAwALABcACwARABcAEQATABcAEwAVABcACwANABEADQAPABEAAwAFAAsABQAHAAsABwAJAAsAAwACAAUAMAAxADIAMAAyADMAMQA0ADUAMQA1ADIANAA2ADcANAA3ADUANgA4ADkANgA5ADcAOAA6ADsAOAA7ADkAOgA8AD0AOgA9ADsAPAA+AD8APAA/AD0APgBAAEEAPgBBAD8AQABCAEMAQABDAEEAQgBEAEUAQgBFAEMARABGAEcARABHAEUARgBIAEkARgBJAEcASABKAEsASABLAEkASgBMAE0ASgBNAEsATABOAE8ATABPAE0ATgBQAFEATgBRAE8AUABSAFMAUABTAFEAUgBUAFUAUgBVAFMAVABWAFcAVABXAFUAVgBYAFkAVgBZAFcAWABaAFsAWABbAFkAWgBcAF0AWgBdAFsAXABeAF8AXABfAF0AXgAwADMAXgAzAF8AXgBIADAASAA8ADAAPAA2ADAANgA0ADAANAAxADAAPAA6ADYAOgA4ADYASABCADwAQgBAADwAQAA+ADwASABGAEIARgBEAEIAXgBUAEgAVABOAEgATgBMAEgATABKAEgAVABSAE4AUgBQAE4AXgBaAFQAWgBYAFQAWABWAFQAXgBcAFoAMwBHAF8ARwBTAF8AUwBZAF8AWQBbAF8AWwBdAF8AUwBVAFkAVQBXAFkARwBNAFMATQBPAFMATwBRAFMARwBJAE0ASQBLAE0AMwA7AEcAOwBBAEcAQQBDAEcAQwBFAEcAOwA9AEEAPQA/AEEAMwA1ADsANQA3ADsANwA5ADsAMwAyADUAYABhAGIAYABiAGMAYQBkAGUAYQBlAGIAZABmAGcAZABnAGUAZgBoAGkAZgBpAGcAaABqAGsAaABrAGkAagBsAG0AagBtAGsAbABuAG8AbABvAG0AbgBwAHEAbgBxAG8AcAByAHMAcABzAHEAcgB0AHUAcgB1AHMAdAB2AHcAdAB3AHUAdgB4AHkAdgB5AHcAeAB6AHsAeAB7AHkAegB8AH0AegB9AHsAfAB+AH8AfAB/AH0AfgCAAIEAfgCBAH8AgACCAIMAgACDAIEAggCEAIUAggCFAIMAhACGAIcAhACHAIUAhgCIAIkAhgCJAIcAiACKAIsAiACLAIkAigCMAI0AigCNAIsAjACOAI8AjACPAI0AjgBgAGMAjgBjAI8AjgB4AGAAeABsAGAAbABmAGAAZgBkAGAAZABhAGAAbABqAGYAagBoAGYAeAByAGwAcgBwAGwAcABuAGwAeAB2AHIAdgB0AHIAjgCEAHgAhAB+AHgAfgB8AHgAfAB6AHgAhACCAH4AggCAAH4AjgCKAIQAigCIAIQAiACGAIQAjgCMAIoAYwB3AI8AdwCDAI8AgwCJAI8AiQCLAI8AiwCNAI8AgwCFAIkAhQCHAIkAdwB9AIMAfQB/AIMAfwCBAIMAdwB5AH0AeQB7AH0AYwBrAHcAawBxAHcAcQBzAHcAcwB1AHcAawBtAHEAbQBvAHEAYwBlAGsAZQBnAGsAZwBpAGsAYwBiAGUAkACRAJIAkACSAJMAlACVAJYAlACWAJcAkwCSAJYAkwCWAJUAkACUAJcAkACXAJEAkQCYAJkAkQCZAJIAlwCWAJoAlwCaAJsAkgCZAJoAkgCaAJYAkQCXAJsAkQCbAJgAmACcAJ0AmACdAJkAmwCaAJ4AmwCeAJ8AmQCdAJ4AmQCeAJoAmACbAJ8AmACfAJwAnACgAKEAnAChAJ0AnwCeAKIAnwCiAKMAnQChAKIAnQCiAJ4AnACfAKMAnACjAKAAoACkAKUAoAClAKEAowCiAKYAowCmAKcAoQClAKYAoQCmAKIAoACjAKcAoACnAKQApACoAKkApACpAKUApwCmAKoApwCqAKsApQCpAKoApQCqAKYApACnAKsApACrAKgAqACsAK0AqACtAKkAqwCqAK4AqwCuAK8AqQCtAK4AqQCuAKoAqACrAK8AqACvAKwArACwALEArACxAK0ArwCuALIArwCyALMArQCxALIArQCyAK4ArACvALMArACzALAAsAC0ALUAsAC1ALEAswCyALYAswC2ALcAsQC1ALYAsQC2ALIAsACzALcAsAC3ALQAtAC4ALkAtAC5ALUAtwC2ALoAtwC6ALsAtQC5ALoAtQC6ALYAtAC3ALsAtAC7ALgAuAC8AL0AuAC9ALkAuwC6AL4AuwC+AL8AuQC9AL4AuQC+ALoAuAC7AL8AuAC/ALwAvADAAMEAvADBAL0AvwC+AMIAvwDCAMMAvQDBAMIAvQDCAL4AvAC/AMMAvADDAMAAwADEAMUAwADFAMEAwwDCAMYAwwDGAMcAwQDFAMYAwQDGAMIAwADDAMcAwADHAMQAxADIAMkAxADJAMUAxwDGAMoAxwDKAMsAxQDJAMoAxQDKAMYAxADHAMsAxADLAMgAyADMAM0AyADNAMkAywDKAM4AywDOAM8AyQDNAM4AyQDOAMoAyADLAM8AyADPAMwAzADQANEAzADRAM0AzwDOANIAzwDSANMAzQDRANIAzQDSAM4AzADPANMAzADTANAA0ADUANUA0ADVANEA0wDSANYA0wDWANcA0QDVANYA0QDWANIA0ADTANcA0ADXANQA1ADYANkA1ADZANUA1wDWANoA1wDaANsA1QDZANoA1QDaANYA1ADXANsA1ADbANgA2ADcAN0A2ADdANkA2wDaAN4A2wDeAN8A2QDdAN4A2QDeANoA2ADbAN8A2ADfANwA3ADgAOEA3ADhAN0A3wDeAOIA3wDiAOMA3QDhAOIA3QDiAN4A3ADfAOMA3ADjAOAA4ADkAOUA4ADlAOEA4wDiAOYA4wDmAOcA4QDlAOYA4QDmAOIA4ADjAOcA4ADnAOQA5ADoAOkA5ADpAOUA5wDmAOoA5wDqAOsA5QDpAOoA5QDqAOYA5ADnAOsA5ADrAOgA6ADsAO0A6ADtAOkA6wDqAO4A6wDuAO8A6QDtAO4A6QDuAOoA6ADrAO8A6ADvAOwA7ACQAJMA7ACTAO0A7wDuAJUA7wCVAJQA7QCTAJUA7QCVAO4A7ADvAJQA7ACUAJAA8ADxAPIA8ADyAPMA8QD0APUA8QD1APIA9AD2APcA9AD3APUA9gD4APkA9gD5APcA+AD6APsA+AD7APkA+gD8AP0A+gD9APsA/AD+AP8A/AD/AP0A/gAAAQEB/gABAf8AAAECAQMBAAEDAQEBAgEEAQUBAgEFAQMBBAEGAQcBBAEHAQUBBgEIAQkBBgEJAQcBCAEKAQsBCAELAQkBCgEMAQ0BCgENAQsBDAEOAQ8BDAEPAQ0BDgHwAPMADgHzAA8BDgEAAfAAAAH4APAA+AD0APAA9ADxAPAA+AD2APQAAAH8APgA/AD6APgAAAH+APwADgEIAQABCAEEAQABBAECAQABCAEGAQQBDgEMAQgBDAEKAQgB8wD/AA8B/wAHAQ8BBwELAQ8BCwENAQ8BBwEJAQsB/wADAQcBAwEFAQcB/wABAQMB8wD3AP8A9wD7AP8A+wD9AP8A9wD5APsA8wDyAPcA8gD1APcAEAERARIBEAESARMBEQEUARUBEQEVARIBFAEWARcBFAEXARUBFgEYARkBFgEZARcBGAEaARsBGAEbARkBGgEcAR0BGgEdARsBHAEeAR8BHAEfAR0BHgEgASEBHgEhAR8BIAEiASMBIAEjASEBIgEkASUBIgElASMBJAEmAScBJAEnASUBJgEoASkBJgEpAScBKAEqASsBKAErASkBKgEsAS0BKgEtASsBLAEuAS8BLAEvAS0BLgEwATEBLgExAS8BMAEyATMBMAEzATEBMgE0ATUBMgE1ATMBNAE2ATcBNAE3ATUBNgE4ATkBNgE5ATcBOAE6ATsBOAE7ATkBOgE8AT0BOgE9ATsBPAE+AT8BPAE/AT0BPgEQARMBPgETAT8BPgEoARABKAEcARABHAEWARABFgEUARABFAERARABHAEaARYBGgEYARYBKAEiARwBIgEgARwBIAEeARwBKAEmASIBJgEkASIBPgE0ASgBNAEuASgBLgEsASgBLAEqASgBNAEyAS4BMgEwAS4BPgE6ATQBOgE4ATQBOAE2ATQBPgE8AToBEwEnAT8BJwEzAT8BMwE5AT8BOQE7AT8BOwE9AT8BMwE1ATkBNQE3ATkBJwEtATMBLQEvATMBLwExATMBJwEpAS0BKQErAS0BEwEbAScBGwEhAScBIQEjAScBIwElAScBGwEdASEBHQEfASEBEwEVARsBFQEXARsBFwEZARsBEwESARUBQAFBAUIBQAFCAUMBQQFEAUUBQQFFAUIBRAFGAUcBRAFHAUUBRgFIAUkBRgFJAUcBSAFKAUsBSAFLAUkBSgFMAU0BSgFNAUsBTAFOAU8BTAFPAU0BTgFQAVEBTgFRAU8BUAFSAVMBUAFTAVEBUgFUAVUBUgFVAVMBVAFWAVcBVAFXAVUBVgFYAVkBVgFZAVcBWAFaAVsBWAFbAVkBWgFcAV0BWgFdAVsBXAFeAV8BXAFfAV0BXgFgAWEBXgFhAV8BYAFiAWMBYAFjAWEBYgFkAWUBYgFlAWMBZAFmAWcBZAFnAWUBZgFoAWkBZgFpAWcBaAFqAWsBaAFrAWkBagFsAW0BagFtAWsBbAFuAW8BbAFvAW0BbgFAAUMBbgFDAW8BbgFYAUABWAFMAUABTAFGAUABRgFEAUABRAFBAUABTAFKAUYBSgFIAUYBWAFSAUwBUgFQAUwBUAFOAUwBWAFWAVIBVgFUAVIBbgFkAVgBZAFeAVgBXgFcAVgBXAFaAVgBZAFiAV4BYgFgAV4BbgFqAWQBagFoAWQBaAFmAWQBbgFsAWoBQwFXAW8BVwFjAW8BYwFpAW8BaQFrAW8BawFtAW8BYwFlAWkBZQFnAWkBVwFdAWMBXQFfAWMBXwFhAWMBVwFZAV0BWQFbAV0BQwFLAVcBSwFRAVcBUQFTAVcBUwFVAVcBSwFNAVEBTQFPAVEBQwFFAUsBRQFHAUsBRwFJAUsBQwFCAUUBcAFxAXIBcAFyAXMBcQF0AXUBcQF1AXIBdAF2AXcBdAF3AXUBdgF4AXkBdgF5AXcBeAF6AXsBeAF7AXkBegF8AX0BegF9AXsBfAF+AX8BfAF/AX0BfgGAAYEBfgGBAX8BgAGCAYMBgAGDAYEBggGEAYUBggGFAYMBhAGGAYcBhAGHAYUBhgGIAYkBhgGJAYcBiAGKAYsBiAGLAYkBigGMAY0BigGNAYsBjAGOAY8BjAGPAY0BjgGQAZEBjgGRAY8BkAGSAZMBkAGTAZEBkgGUAZUBkgGVAZMBlAGWAZcBlAGXAZUBlgGYAZkBlgGZAZcBmAGaAZsBmAGbAZkBmgGcAZ0BmgGdAZsBnAGeAZ8BnAGfAZ0BngFwAXMBngFzAZ8BngGIAXABiAF8AXABfAF2AXABdgF0AXABdAFxAXABfAF6AXYBegF4AXYBiAGCAXwBggGAAXwBgAF+AXwBiAGGAYIBhgGEAYIBngGUAYgBlAGOAYgBjgGMAYgBjAGKAYgBlAGSAY4BkgGQAY4BngGaAZQBmgGYAZQBmAGWAZQBngGcAZoBcwGHAZ8BhwGTAZ8BkwGZAZ8BmQGbAZ8BmwGdAZ8BkwGVAZkBlQGXAZkBhwGNAZMBjQGPAZMBjwGRAZMBhwGJAY0BiQGLAY0BcwF7AYcBewGBAYcBgQGDAYcBgwGFAYcBewF9AYEBfQF/AYEBcwF1AXsBdQF3AXsBdwF5AXsBcwFyAXUBoAGhAaIBoAGiAaMBoQGkAaUBoQGlAaIBpAGmAacBpAGnAaUBpgGoAakBpgGpAacBqAGqAasBqAGrAakBqgGsAa0BqgGtAasBrAGuAa8BrAGvAa0BrgGwAbEBrgGxAa8BsAGyAbMBsAGzAbEBsgG0AbUBsgG1AbMBtAG2AbcBtAG3AbUBtgG4AbkBtgG5AbcBuAG6AbsBuAG7AbkBugG8Ab0BugG9AbsBvAG+Ab8BvAG/Ab0BvgHAAcEBvgHBAb8BwAHCAcMBwAHDAcEBwgHEAcUBwgHFAcMBxAHGAccBxAHHAcUBxgHIAckBxgHJAccByAHKAcsByAHLAckBygHMAc0BygHNAcsBzAHOAc8BzAHPAc0BzgGgAaMBzgGjAc8BzgG4AaABuAGsAaABrAGmAaABpgGkAaABpAGhAaABrAGqAaYBqgGoAaYBuAGyAawBsgGwAawBsAGuAawBuAG2AbIBtgG0AbIBzgHEAbgBxAG+AbgBvgG8AbgBvAG6AbgBxAHCAb4BwgHAAb4BzgHKAcQBygHIAcQByAHGAcQBzgHMAcoBowG3Ac8BtwHDAc8BwwHJAc8ByQHLAc8BywHNAc8BwwHFAckBxQHHAckBtwG9AcMBvQG/AcMBvwHBAcMBtwG5Ab0BuQG7Ab0BowGrAbcBqwGxAbcBsQGzAbcBswG1AbcBqwGtAbEBrQGvAbEBowGlAasBpQGnAasBpwGpAasBowGiAaUB0AHRAdIB0AHTAdEB0AHUAdMB0AHVAdQB0AHWAdUB0AHXAdYB0AHYAdcB0AHZAdgB0AHaAdkB0AHbAdoB0AHcAdsB0AHdAdwB0AHeAd0B0AHfAd4B0AHgAd8B0AHhAeAB0AHiAeEB0AHjAeIB0AHkAeMB0AHlAeQB0AHmAeUB0AHnAeYB0AHoAecB0AHSAegB0gHRAekB0gHpAeoB0QHTAesB0QHrAekB0wHUAewB0wHsAesB1AHVAe0B1AHtAewB1QHWAe4B1QHuAe0B1gHXAe8B1gHvAe4B1wHYAfAB1wHwAe8B2AHZAfEB2AHxAfAB2QHaAfIB2QHyAfEB2gHbAfMB2gHzAfIB2wHcAfQB2wH0AfMB3AHdAfUB3AH1AfQB3QHeAfYB3QH2AfUB3gHfAfcB3gH3AfYB3wHgAfgB3wH4AfcB4AHhAfkB4AH5AfgB4QHiAfoB4QH6AfkB4gHjAfsB4gH7AfoB4wHkAfwB4wH8AfsB5AHlAf0B5AH9AfwB5QHmAf4B5QH+Af0B5gHnAf8B5gH/Af4B5wHoAQAC5wEAAv8B6AHSAeoB6AHqAQAC6gHpAQEC6gEBAgIC6QHrAQMC6QEDAgEC6wHsAQQC6wEEAgMC7AHtAQUC7AEFAgQC7QHuAQYC7QEGAgUC7gHvAQcC7gEHAgYC7wHwAQgC7wEIAgcC8AHxAQkC8AEJAggC8QHyAQoC8QEKAgkC8gHzAQsC8gELAgoC8wH0AQwC8wEMAgsC9AH1AQ0C9AENAgwC9QH2AQ4C9QEOAg0C9gH3AQ8C9gEPAg4C9wH4ARAC9wEQAg8C+AH5AREC+AERAhAC+QH6ARIC+QESAhEC+gH7ARMC+gETAhIC+wH8ARQC+wEUAhMC/AH9ARUC/AEVAhQC/QH+ARYC/QEWAhUC/gH/ARcC/gEXAhYC/wEAAhgC/wEYAhcCAALqAQICAAICAhgCAgIBAhkCAgIZAhoCAQIDAhsCAQIbAhkCAwIEAhwCAwIcAhsCBAIFAh0CBAIdAhwCBQIGAh4CBQIeAh0CBgIHAh8CBgIfAh4CBwIIAiACBwIgAh8CCAIJAiECCAIhAiACCQIKAiICCQIiAiECCgILAiMCCgIjAiICCwIMAiQCCwIkAiMCDAINAiUCDAIlAiQCDQIOAiYCDQImAiUCDgIPAicCDgInAiYCDwIQAigCDwIoAicCEAIRAikCEAIpAigCEQISAioCEQIqAikCEgITAisCEgIrAioCEwIUAiwCEwIsAisCFAIVAi0CFAItAiwCFQIWAi4CFQIuAi0CFgIXAi8CFgIvAi4CFwIYAjACFwIwAi8CGAICAhoCGAIaAjACGgIZAjECGgIxAjICGQIbAjMCGQIzAjECGwIcAjQCGwI0AjMCHAIdAjUCHAI1AjQCHQIeAjYCHQI2AjUCHgIfAjcCHgI3AjYCHwIgAjgCHwI4AjcCIAIhAjkCIAI5AjgCIQIiAjoCIQI6AjkCIgIjAjsCIgI7AjoCIwIkAjwCIwI8AjsCJAIlAj0CJAI9AjwCJQImAj4CJQI+Aj0CJgInAj8CJgI/Aj4CJwIoAkACJwJAAj8CKAIpAkECKAJBAkACKQIqAkICKQJCAkECKgIrAkMCKgJDAkICKwIsAkQCKwJEAkMCLAItAkUCLAJFAkQCLQIuAkYCLQJGAkUCLgIvAkcCLgJHAkYCLwIwAkgCLwJIAkcCMAIaAjICMAIyAkgCMgIxAkkCMgJJAkoCMQIzAksCMQJLAkkCMwI0AkwCMwJMAksCNAI1Ak0CNAJNAkwCNQI2Ak4CNQJOAk0CNgI3Ak8CNgJPAk4CNwI4AlACNwJQAk8COAI5AlECOAJRAlACOQI6AlICOQJSAlECOgI7AlMCOgJTAlICOwI8AlQCOwJUAlMCPAI9AlUCPAJVAlQCPQI+AlYCPQJWAlUCPgI/AlcCPgJXAlYCPwJAAlgCPwJYAlcCQAJBAlkCQAJZAlgCQQJCAloCQQJaAlkCQgJDAlsCQgJbAloCQwJEAlwCQwJcAlsCRAJFAl0CRAJdAlwCRQJGAl4CRQJeAl0CRgJHAl8CRgJfAl4CRwJIAmACRwJgAl8CSAIyAkoCSAJKAmACSgJJAmECSgJhAmICSQJLAmMCSQJjAmECSwJMAmQCSwJkAmMCTAJNAmUCTAJlAmQCTQJOAmYCTQJmAmUCTgJPAmcCTgJnAmYCTwJQAmgCTwJoAmcCUAJRAmkCUAJpAmgCUQJSAmoCUQJqAmkCUgJTAmsCUgJrAmoCUwJUAmwCUwJsAmsCVAJVAm0CVAJtAmwCVQJWAm4CVQJuAm0CVgJXAm8CVgJvAm4CVwJYAnACVwJwAm8CWAJZAnECWAJxAnACWQJaAnICWQJyAnECWgJbAnMCWgJzAnICWwJcAnQCWwJ0AnMCXAJdAnUCXAJ1AnQCXQJeAnYCXQJ2AnUCXgJfAncCXgJ3AnYCXwJgAngCXwJ4AncCYAJKAmICYAJiAngCYgJhAnkCYgJ5AnoCYQJjAnsCYQJ7AnkCYwJkAnwCYwJ8AnsCZAJlAn0CZAJ9AnwCZQJmAn4CZQJ+An0CZgJnAn8CZgJ/An4CZwJoAoACZwKAAn8CaAJpAoECaAKBAoACaQJqAoICaQKCAoECagJrAoMCagKDAoICawJsAoQCawKEAoMCbAJtAoUCbAKFAoQCbQJuAoYCbQKGAoUCbgJvAocCbgKHAoYCbwJwAogCbwKIAocCcAJxAokCcAKJAogCcQJyAooCcQKKAokCcgJzAosCcgKLAooCcwJ0AowCcwKMAosCdAJ1Ao0CdAKNAowCdQJ2Ao4CdQKOAo0CdgJ3Ao8CdgKPAo4CdwJ4ApACdwKQAo8CeAJiAnoCeAJ6ApACegJ5ApECeQJ7ApECewJ8ApECfAJ9ApECfQJ+ApECfgJ/ApECfwKAApECgAKBApECgQKCApECggKDApECgwKEApEChAKFApEChQKGApEChgKHApEChwKIApECiAKJApECiQKKApECigKLApECiwKMApECjAKNApECjQKOApECjgKPApECjwKQApECkAJ6ApEC";var Sa=9984310,zh=6900027,jx=13013572,ft=2631978,ct=7567993,li=14857564,Oh=3945777,Ta=Uint8Array.from(atob(lp),i=>i.charCodeAt(0)),up=new DataView(Ta.buffer);function fp(i,e,t,n,s){let r=i.pos.length/3;for(let a=0;a<658;a++){let o=a*9,c=f=>up.getInt16(o+f,!0)*1e-5,l=c(0),u=c(2),h=c(4);i.v(e+l*s,t+u*s,n+h*s,Ta[o+6]*65536+Ta[o+7]*256+Ta[o+8],0,Math.atan2(u,l)/It+.5,h*10)}for(let a=658*9;a<Ta.length;a+=2)i.ids.push(r+up.getUint16(a,!0))}function dp(i,e){i.rod([e*.174,-.46,-.206],[e*.02,-.031,-.033],.097,jx,0,22,.054);for(let t=0;t<6;t++){let n=t*.009;i.rod([e*(.02+n*.34),-.04-n,-.036-n*.4],[e*(.017+n*.34),-.028-n,-.031-n*.4],.054+n*.215,t===2?12160090:4272941,0,24)}i.oval(.018*e,.001,-.005,.041,.05,.057,Oh,0,16,.013),i.oval(.043*e,.012,-.004,.02,.036,.048,zh,0,12,.01);for(let t=0;t<4;t++){let n=.047-.023*t,s=.042-t*.005,r=t%2?5588798:6706249;i.rod([e*.044,s-.027,n],[e*.04,s+.004,n],.014,r,0,10,.012),i.oval(e*.033,s+.005,n,.016,.016,.013,r,0,10),i.rod([e*.034,s+.009,n],[e*.004,s+.013,n],.012,r,0,10,.011),i.oval(e*.004,s+.012,n,.012,.012,.011,Oh,0,10)}i.rod([-e*.003,.002,-.028],[-e*.039,.032,-.017],.022,Oh,0,12,.017),i.oval(-e*.038,.043,.002,.017,.017,.039,zh,0,14,.013)}function Yx(i,e){let t=new Nt,n={root:t},s=i===0,r=i===1,a=i===2,o=i===3,c=i===4,l=(h,f,p=t)=>{let b=new fn;f(b,(g,_,M,E,C,R,d=C,A=20)=>b.rod([g,_,M],[g,_,E],C,R,0,A,d));let m=new zt(b.geo(),e);return m.frustumCulled=!1,p.add(m),n[h]=m,m},u=n.hinge=new Nt;if(t.add(u),l("body",(h,f)=>{if(s||c){h.rod([0,-.145,.087],[0,-.011,.157],.034,Sa,0,18,.041),h.oval(0,-.028,.155,.043,.047,.055,ft,0,18),h.block(0,-.037,.2,.041,.026,.084,ct);for(let p of[-1,1])h.oval(p*.027,-.084,.115,.009,.056,.027,Sa,0,14,.028),h.rod([p*.034,-.068,.13],[p*.037,-.068,.13],.007,li,0,14);if(s){f(0,.017,.266,.535,.022,ft,.019),f(0,.017,.269,.309,.03,ct,.024),f(0,.017,.505,.512,.021,ct),f(0,-.014,.281,.437,.012,ct,.01),h.block(0,.037,.339,.019,.012,.395,ct),h.block(0,.048,.517,.007,.022,.022,ft),h.block(0,.051,.514,.003,.01,.022,16762214),h.block(0,-.055,.241,.042,.014,.121,ft),h.block(0,-.014,.287,.048,.082,.023,ct),h.oval(0,-.001,.164,.042,.047,.018,ct,0,24);for(let p of[-1,1])h.block(p*.014,.045,.165,.015,.02,.044,ft),h.block(p*.011,.049,.142,.003,.003,.003,15257499),f(.027*p,-.014,.135,.145,.005,li)}else f(0,0,.13,.175,.051,ct),f(0,0,.127,.137,.042,ft),f(0,0,.126,.13,.023,li),h.block(0,.04,.152,.022,.043,.026,ft);return}f(0,-.067,-.072,.188,.068,Sa,.046),f(0,-.047,.16,r?.33:.631,.045,Sa,.029),h.block(0,-.01,.208,.061,.048,.148,ft);for(let p of[-1,1]){h.block(p*.032,-.013,.219,.004,.036,.108,ct);for(let b of[.178,.231])h.rod([.034*p,-.01,b],[.037*p,-.01,b],.006,li,0,10)}if(r){h.block(0,.012,.211,.094,.036,.056,ct);for(let p of[-1,1])h.block(p*.029,.035,.193,.011,.033,.017,ft),f(.029*p,.042,.179,.194,.004,li);h.block(.011,.034,.209,.012,.012,.064,li)}if(a){f(0,0,.165,.937,.024,ft,.012);for(let p of[.291,.44])h.block(0,.025,p,.029,.082,.029,ct);f(0,.066,.265,.582,.029,ft),f(0,.066,.228,.309,.036,ct,.029),f(0,.066,.201,.248,.038,ft),f(0,.066,.2,.21,.031,3232870),f(0,.066,.199,.203,.024,1781042),f(-.015,.078,.198,.201,.006,8765125),f(0,.066,.501,.571,.035,ct,.045),f(0,.066,.56,.581,.047,ft),h.rod([0,.066,.369],[.054,.066,.369],.016,ct,0,16),h.rod([0,.088,.369],[0,.11,.369],.021,ft,0,16),h.block(0,.015,.922,.009,.026,.012,ft);for(let p of[.263,.273,.282,.291,.487])f(0,.066,p,p+.004,.035,ft)}if(o){h.block(0,-.003,.429,.06,.039,.525,ct);for(let p of[-1,1])h.rod([0,-.016,.637],[p*.21,-.018,.683],.027,ft,0,12,.016),h.rod([p*.21,-.018,.683],[p*.3,0,.54],.016,ct,0,10,.012),h.rod([p*.3,-.016,.54],[p*.3,.02,.54],.046,ft,0,18),h.rod([p*.3,.018,.54],[p*.3,.026,.54],.017,li,0,12),h.block(p*.027,.014,.45,.008,.018,.438,ft),h.rod([p*.3,.006,.54],[p*.09,.003,.645],.003,zh)}}),s&&(l("drum",(h,f)=>{f(0,0,0,.095,.045,ct),f(0,0,-.002,.012,.046,ft),f(0,0,-.01,.005,.008,ct);for(let p=0;p<6;p++){let b=p*It/6;f(.028*Math.sin(b),.028*Math.cos(b),-.003,0,.013,1052170),h.oval(.042*Math.sin(b),.042*Math.cos(b),.062,.006,.006,.029,3751485,0,10)}},u),l("hammer",(h,f)=>{h.rod([0,0,0],[0,.047,-.033],.012,ft,0,12,.01),h.block(0,.046,-.034,.026,.011,.022,ct)})),(r||c)&&l("barrels",(h,f)=>{if(r){f(0,-.018,.008,.262,.041,Sa,.027);for(let p of[-1,1]){let b=.026*p;f(b,.035,-.08,.59,.026,ft,.017),f(b,.035,-.08,.065,.027,ct,.025),f(b,.035,.48,.488,.021,ct),f(b,.035,-.081,-.078,.021,1185302)}h.block(0,.052,.252,.008,.012,.67,ct),h.oval(0,.061,.567,.004,.007,.004,li,0,9)}else{f(0,.045,-.086,.169,.054,13978396,.041),f(0,.045,-.086,-.041,.055,ct),f(0,.045,-.087,-.08,.043,1185303),f(0,.045,.141,.169,.046,ft);for(let p=0;p<6;p++)f(0,.045,p*.018,.007+p*.018,.053-p*.0011,16351284);h.block(0,.093,.126,.011,.024,.016,ft)}},u),a&&(l("bolt",(h,f)=>{f(0,0,-.078,.029,.02,ct),h.rod([0,0,0],[.081,-.035,-.017],.01,ct,0,12),h.oval(.081,-.035,-.017,.022,.021,.02,ft,0,14)}),l("mag",h=>{h.block(0,0,0,.05,.118,.086,ft);for(let f=-1;f<=1;f++)h.block(.025,0,f*.019,.003,.102,.007,ct)})),o&&(l("string",h=>{for(let f of[-1,1])h.rod([f*.3,.02,0],[0,.025,-.32],.0033,15917500)}),l("arrow",(h,f)=>{f(0,0,0,.584,.006,li),f(0,0,.58,.636,.017,ct,.002);for(let p of[-1,1])h.block(p*.012,.006,.068,.008,.021,.089,13911587)})),l("right",h=>dp(h,1)),l("left",h=>dp(h,-1)),!o){let h=(f,p)=>{if(r)for(let b of[-1,1])fp(f,b*.026,0,0,1.38);else if(c)fp(f,0,0,0,2.75);else for(let b=0;b<(a?1:6);b++){let x=a?0:.028,m=x*Math.sin(b*It/6),g=x*Math.cos(b*It/6);p(m,g,0,a?.065:.061,.011,li,.01,12),p(m,g,-.003,.001,.012,13211464,.012,12),p(m,g,-.004,0,.005,7623733,.005,10)}};a||l("ammo",h,u),l("spent",h)}return n}var Zx=`attribute vec3 tint;varying vec3 c,p;varying vec2 st;
void main(){vec4 a=modelViewMatrix*vec4(position,1.);p=a.xyz;c=tint;st=uv;gl_Position=projectionMatrix*a;}`,$x=`varying vec3 c,p;varying vec2 st;uniform sampler2D patina;uniform vec3 ambientTint;uniform float fx;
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
}`,e_=[[0,.017,.535],[.026,.006,.909],[0,0,.936],[0,.02,.839],[0,0,.429]],Fc=class{constructor(e){this.v=e,this.scene=new os,this.cam=new wt(64,1,.033,3),this.u={patina:e.u.atlas,ambientTint:{value:new U},fx:{value:0}},this.mat=new qt({vertexShader:Zx,fragmentShader:$x,uniforms:this.u,side:Gt}),this.items=[],this.select(0),this.tip=new U}select(e){var t;this.parts===this.items[e]&&this.parts||(this.parts&&this.scene.remove(this.parts.root),this.parts=(t=this.items)[e]??(t[e]=Yx(e,this.mat)),this.parts.root.scale.z=-1,this.scene.add(this.parts.root))}draw(e,t){let{v:n}=this,s=e.p,r=s.equipped,a=e.gun;this.select(r);let o=this.parts,c=o.root,l=o.left,{r:u,t:h,lift:f,open:p,draw:b,load:x,slide:m,eject:g,bolt:_,strike:M,string:E,engaged:C}=zu(s,a),R=t?0:Math.min(1,s.speed/3),d=n.kick*(t?.35:1),A=Math.max(0,s.lower||0),y=t?0:Math.sin(e.now*2.1)*.0024;this.u.fx.value=s.flash*8,this.u.ambientTint.value.copy(n.u.grade.value).multiplyScalar(1.13+Math.min(.48,n.u.storm.value)),this.cam.aspect=n.cam.aspect,this.cam.updateProjectionMatrix();let v=r===0||r===4;c.position.set((r===3?.204:v?.145:.166)+R*.01*Math.cos(s.walk)-f*.023-M*.083,(r===0?-.133:r===4?-.151:r===2?-.19:-.163)+R*.009*Math.sin(s.walk*2)+.022*f+.018*d+y-A*.041+M*.053,(v?-.168:-.163)+d*.036-f*.161-M*.122),c.rotation.set(.102+d*[.147,.14,.088,.041,.127][r]-f*(v?.121:.072)-A*.077,.18+f*(r===0?-.42:r===2?.29:-.08)+M*.44,-.04+f*(r===2?.62:-.37)+R*.017*Math.sin(s.walk)+M*.57),o.right.position.set(.014,v?-.109:-.116,v?.117:.153),o.right.rotation.x=v?.28:0,l.position.set(-.025,-.09,v?.157:.467),v&&(l.rotation.x=.14);let S=gn(u,.09,.32,.7,.925),L=gn(u,.03,.24,.38,.59)+gn(u,.651,.783,.79,.94),I=o.spent;if(r===0){o.hinge.position.set(-.098*p,-.002-.024*p,.176),o.drum.rotation.z=(6-s.rounds-ki(.125,0,h))*It/6,o.hammer.position.set(0,-.013,.144),o.hammer.rotation.x=.22-.67*gn(h,0,.077,.152,.24);let D=gn(u,.333,.375,.67,.7),O=D*(1-ki(.38,.504,u));o.ammo.visible=C||D>.02,o.ammo.position.set(-.164*O,-.236*O,-.004-(1-x)*D*.108),o.ammo.rotation.z=o.drum.rotation.z,l.position.set(-.034-.093*S-.164*O,-.109-.105*L*(1-D)+.043*b-.236*O,.14-.063*(1-x)*b),I.visible=g>0&&g<1,I.position.set(-.104-g*.38,-.02+g*(.25-g*.93),.174-g*.185),I.rotation.set(.5*g,.87*g,3.7*g)}else if(r===1||r===4){let D=r===4,O=D?.26:.32,z=D?.042:.035,X=D?-.092:-.084;o.hinge.position.set(0,D?-.043:-.03,O),o.hinge.rotation.x=p*(D?.68:.586);let W=gn(u,.329,.355,.651,.669);o.ammo.visible=C||W>.02;let Y=1-ki(.355,.539,u),$=W*Y,ie=X-(1-x)*W*(D?.117:.105),Se=o.hinge.rotation.x,K=Math.cos(Se),ce=Math.sin(Se),_e=-.29*$;o.ammo.position.set(-.247*$,z+K*_e,ie-ce*_e);let Ae=o.hinge.position.y+K*z-ce*ie+_e,se=O+ce*z+K*ie,Ce=gn(u,.321,.38,.65,.79);l.position.set(-.029-.012*S-.247*$-.07*L*(1-Ce),-.1+Ce*(Ae+.047)-.15*L*(1-Ce),(D?.16:.446)*(1-Ce)+(se+.013)*Ce),l.rotation.x=-.11*p,I.visible=g>0&&g<1,I.position.set(-.56*g,.052+g*(.38-g*1.18),O-.042-g*.251),I.rotation.set(.58+g*4,g*1.6,-g*3)}else r===2?(o.bolt.position.set(0,.002,.332-m*.124),o.bolt.rotation.z=1.09*gn(h,.055,.167,.439,.554),o.mag.position.set(0,-.101-.103*b,.345),l.position.set(-.038,-.1-.016*S-.103*b,.469-.125*S),o.right.position.set(.014+.062*m,-.116+m*.067,.153+.092*m),I.visible=_>0&&_<1,I.position.set(.039+_*.394,.02+_*(.377-_*.61),.25-_*.189),I.rotation.set(_*8,_*3,_)):(o.string.position.z=.54,o.string.scale.z=Math.max(.035,1-E),o.arrow.visible=C||u>.43,o.arrow.position.set(0,.026+b*.056*(1-x),.22+b*.094*(1-x)),l.position.set(-.034,-.099+.079*S,.458-.22*S*(1-E)));let B=n.renderer;B.autoClear=!1,B.clearDepth(),B.render(this.scene,this.cam),B.autoClear=!0,this.tip.fromArray(e_[r]).applyMatrix4(c.matrixWorld).project(this.cam)}};var t_=new Float64Array(1),Qy=new Int32Array(t_.buffer);function Gh(i,e){if(e===hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===dr||e===xa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===dr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function pp(i){let e=new Map,t=new Map,n=i.clone();return mp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function mp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)mp(i.children[n],e.children[n],t)}var Uc=class extends ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Qh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Oc(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oc(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ri.extractUrlBase(e);a=Ri.resolveURL(l,this.path)}else a=Ri.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new rr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_p){try{a[Qe.KHR_BINARY_GLTF]=new lu(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new gu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:a[h]=new Kh;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new hu(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[h]=new uu;break;case Qe.KHR_MESH_QUANTIZATION:a[h]=new fu;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function n_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function vt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qh=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Le(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],rn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ms(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new oa(u),l.distance=h;break;case"spot":l=new aa(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Kh=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return ei}extendParams(e,t,n){let s=[];e.color=new Le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(r,r)}return Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Yh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(r[0],r[1],r[2],rn),Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(r[0],r[1],r[2],rn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(s)}},iu=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return vt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},au=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},ou=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Oc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}},cu=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let b of h){let x=new Ge,m=new U,g=new xn,_=new U(1,1,1),M=new Jr(b.geometry,b.material,f);for(let C=0;C<f;C++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,C),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,C),c.SCALE&&_.fromBufferAttribute(c.SCALE,C),M.setMatrixAt(C,x.compose(m,g,_));let E=null;for(let C in c)if(C==="_COLOR_0"){let R=c[C];M.instanceColor=new vi(R.array,R.itemSize,R.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(E===null){let d=M.geometry;E=new St,E.name=d.name;for(let A in d.attributes)E.setAttribute(A,d.attributes[A]);for(let A in d.morphAttributes)E.morphAttributes[A]=d.morphAttributes[A];d.index!==null&&E.setIndex(d.index),E.morphTargetsRelative=d.morphTargetsRelative;for(let A of d.groups)E.addGroup(A.start,A.count,A.materialIndex);d.boundingBox!==null&&(E.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(E.boundingSphere=d.boundingSphere.clone()),E.drawRange.start=d.drawRange.start,E.drawRange.count=d.drawRange.count,E.userData=Object.assign({},d.userData),M.geometry=E}let R=c[C];E.setAttribute(C,new vi(R.array,R.itemSize,R.normalized))}_t.prototype.copy.call(M,b),this.parser.assignFinalMaterial(M),p.push(M)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},_p="glTF",Ea=12,gp={JSON:1313821514,BIN:5130562},lu=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ea,r=new DataView(e,Ea),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===gp.JSON){let l=new Uint8Array(e,Ea+a,o);this.content=n.decode(l)}else if(c===gp.BIN){let l=Ea+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=pu[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=pu[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],p=br[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(let b in p.attributes){let x=p.attributes[b],m=c[b];m!==void 0&&(x.normalized=m)}h(p)},o,l,rn,f)})})}},uu=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fu=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},zc=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,b=e*l,x=b-l,m=-2*p+3*f,g=p-f,_=1-m,M=g-f+h;for(let E=0;E!==o;E++){let C=a[x+E+o],R=a[x+E+c]*u,d=a[b+E+o],A=a[b+E]*u;r[E]=_*C+M*R+m*d+g*A}return r}},i_=new xn,du=class extends zc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return i_.fromArray(r).normalize().toArray(r),r}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bp={9728:ut,9729:Ut,9984:ur,9985:Vo,9986:fa,9987:si},Ap={33071:En,33648:qs,10497:Yn},Vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s_={CUBICSPLINE:void 0,LINEAR:rs,STEP:ss},Hh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function r_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new us({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),i.DefaultMaterial}function _s(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function a_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function o_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c_(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wh(t.attributes):e=i.indices+":"+Wh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Wh(i.targets[n]);return e}function Wh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function mu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function l_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h_=new Ge,gu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new fs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return _s(r,o,s),hi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ri.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Vh[s.type],o=br[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Qt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Vh[s.type],l=br[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,b=s.normalized===!0,x,m;if(p&&p!==h){let g=Math.floor(f/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=t.cache.get(_);M||(x=new l(o,g*p,s.count*p/u),M=new _i(x,p/u),t.cache.add(_,M)),m=new zn(M,c,f%p/u,b)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),m=new Qt(x,c,b);if(s.sparse!==void 0){let g=Vh.SCALAR,_=br[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,C=new _(a[1],M,s.sparse.count*g),R=new l(a[2],E,s.sparse.count*c);o!==null&&(m=new Qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let d=0,A=C.length;d<A;d++){let y=C[d];if(m.setX(y,R[d*c]),c>=2&&m.setY(y,R[d*c+1]),c>=3&&m.setZ(y,R[d*c+2]),c>=4&&m.setW(y,R[d*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=b}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=bp[f.magFilter]||Ut,u.minFilter=bp[f.minFilter]||si,u.wrapS=Ap[f.wrapS]||Yn,u.wrapT=Ap[f.wrapT]||Yn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ut&&u.minFilter!==Ut,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,b){t.parse(f,p,b)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,b){let x=p;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Ot(m);g.needsUpdate=!0,p(g)}),t.load(Ri.resolveURL(f,r.path),x,void 0,b)})})}let h=u.then(function(f){return l===!0&&o.revokeObjectURL(c),hi(f,a),f.userData.mimeType=a.mimeType||l_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new sr,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ir,cn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return us}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Qe.KHR_MATERIALS_UNLIT]){let h=s[Qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],rn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,kt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Gt);let u=r.alphaMode||Hh.OPAQUE;if(u===Hh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Hh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ei&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ei&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ei){let h=r.emissiveFactor;o.emissive=new Le().setRGB(h[0],h[1],h[2],rn)}return r.emissiveTexture!==void 0&&a!==ei&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),hi(h,r),t.associations.set(h,{materials:e}),r.extensions&&_s(s,h,r),h})}createUniqueName(e){let t=ot.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return xp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=c_(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=xp(new St,l,t),l.mode===Ln.TRIANGLE_STRIP?f=f.then(p=>Gh(p,xa)):l.mode===Ln.TRIANGLE_FAN&&(f=f.then(p=>Gh(p,dr))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?r_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,b=u.length;p<b;p++){let x=u[p],m=a[p],g,_=l[p];if(m.mode===Ln.TRIANGLES||m.mode===Ln.TRIANGLE_STRIP||m.mode===Ln.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,E=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&E?new Xr(x,_):new zt(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Ln.LINES)g=new yi(x,_);else if(m.mode===Ln.LINE_STRIP)g=new ls(x,_);else if(m.mode===Ln.LINE_LOOP)g=new jr(x,_);else if(m.mode===Ln.POINTS)g=new Yr(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&o_(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),hi(g,r),m.extensions&&_s(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,b=h.length;p<b;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&_s(s,h[0],r),h[0];let f=new Nt;r.extensions&&_s(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,b=h.length;p<b;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(Rc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ps(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Ge;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Qr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let p=s.channels[h],b=s.samplers[p.sampler],x=p.target,m=x.node,g=s.parameters!==void 0?s.parameters[b.input]:b.input,_=s.parameters!==void 0?s.parameters[b.output]:b.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(b),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],b=h[2],x=h[3],m=h[4],g=[];for(let M=0,E=f.length;M<E;M++){let C=f[M],R=p[M],d=b[M],A=x[M],y=m[M];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let v=n._createAnimationTracks(C,R,d,A,y);if(v)for(let S=0;S<v.length;S++)g.push(v[S])}let _=new ia(r,void 0,g);return hi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,h_)});for(let p=0,b=h.length;p<b;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,b=h[0];u.pivot=new U().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],b.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new tr:l.length>1?u=new Nt:l.length===1?u=l[0]:u=new _t,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),hi(u,r),r.extensions&&_s(n,u,r),r.matrix!==void 0){let h=new Ge;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nt;n.name&&(r.name=s.createUniqueName(n.name)),hi(r,n),n.extensions&&_s(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(pp(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,p]of s.associations)(f instanceof cn||f instanceof Ot)&&h.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Ki[r.path]===Ki.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ki[r.path]){case Ki.weights:u=Si;break;case Ki.rotation:u=Ti;break;case Ki.translation:case Ki.scale:u=Hi;break;default:n.itemSize===1?u=Si:u=Hi;break}let h=s.interpolation!==void 0?s_[s.interpolation]:rs,f=this._getArrayFromAccessor(n);for(let p=0,b=c.length;p<b;p++){let x=new u(c[p]+"."+Ki[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ti?du:zc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function u_(i,e,t){let n=e.attributes,s=new on;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),o.normalized){let u=mu(br[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,c=new U;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,b=f.max;if(p!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(b[2]))),f.normalized){let x=mu(br[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function xp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=pu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ke.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),hi(i,e),u_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?a_(i,e.targets,t):i})}var vp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var _=new Uint8Array(g.length),M=0;M<g.length;++M){var E=g.charCodeAt(M);_[M]=E>96?E-97:E>64?E-39:E+4}for(var C=0,M=0;M<g.length;++M)_[C++]=_[M]<60?n[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,C)}function c(g,_,M,E,C,R,d){var A=g.exports.sbrk,y=E+3&-4,v=A(y*C),S=A(R.length),L=new Uint8Array(g.exports.memory.buffer);L.set(R,S);var I=_(v,E,C,S,R.length);if(I==0&&d&&d(v,y,C),M.set(L.subarray(v,v+E*C)),A(v-A(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function p(g){var _={object:new Worker(g),pending:0,requests:{}};return _.object.onmessage=function(M){var E=M.data;_.pending-=E.count,_.requests[E.id][E.action](E.value),delete _.requests[E.id]},_}function b(g){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([_],{type:"text/javascript"}),E=URL.createObjectURL(M),C=h.length;C<g;++C)h[C]=p(E);for(var C=g;C<h.length;++C)h[C].object.postMessage({});h.length=g,URL.revokeObjectURL(E)}function x(g,_,M,E,C){for(var R=h[0],d=1;d<h.length;++d)h[d].pending<R.pending&&(R=h[d]);return new Promise(function(A,y){var v=new Uint8Array(M),S=++f;R.pending+=g,R.requests[S]={resolve:A,reject:y},R.object.postMessage({id:S,count:g,size:_,source:v,mode:E,filter:C},[v.buffer])})}function m(g){var _=g.data;self.ready.then(function(M){if(!_.id)return self.close();try{var E=new Uint8Array(_.count*_.size);c(M,M.exports[_.mode],E,_.count,_.size,_.source,M.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:E},[E.buffer])}catch(C){self.postMessage({id:_.id,count:_.count,action:"reject",value:C})}})}return{ready:a,supported:!0,useWorkers:function(g){b(g)},decodeVertexBuffer:function(g,_,M,E,C){c(r,r.exports.meshopt_decodeVertexBuffer,g,_,M,E,r.exports[l[C]])},decodeIndexBuffer:function(g,_,M,E){c(r,r.exports.meshopt_decodeIndexBuffer,g,_,M,E)},decodeIndexSequence:function(g,_,M,E){c(r,r.exports.meshopt_decodeIndexSequence,g,_,M,E)},decodeGltfBuffer:function(g,_,M,E,C,R){c(r,r.exports[u[C]],g,_,M,E,r.exports[l[R]])},decodeGltfBufferAsync:function(g,_,M,E,C){return h.length>0?x(g,_,M,u[E],l[C]):a.then(function(){var R=new Uint8Array(g*_);return c(r,r.exports[u[E]],R,g,_,M,r.exports[l[C]]),R})}}})();var f_=new Uc().setMeshoptDecoder(vp),Ar=new Map;function d_(i){if(!Ar.has(i)){let e={time:performance.now()};e.ready=f_.loadAsync("assets/props/"+i+".glb").then(t=>{let n=new on().setFromObject(t.scene),s=n.getSize(new U);return t.scene.position.sub(n.getCenter(new U)),t.scene.position.y+=s.y*.5,t.scene.traverse(r=>{r.isMesh&&(r.material.transmission>0?(r.material.transmission=0,r.material.transparent=!1,r.material.opacity=1,r.material.color.setHex(15390638),r.material.emissive.setHex(16765586),r.material.emissiveIntensity=.63,r.material.metalness=.28,r.material.side=In):r.material.side=Gt,r.material.transparent&&(r.material.alphaTest=.38,r.material.transparent=!1),r.material.roughness=Math.max(.26,r.material.roughness))}),e.data={model:t.scene,size:s}}).catch(t=>(Ar.delete(i),console.warn("Prop unavailable",i,t),null)),Ar.set(i,e)}return Ar.get(i).ready}function p_(i){i.data?.model.traverse(e=>{if(e.isMesh){for(let t of Object.values(e.material))t?.isTexture&&t.dispose();e.material.dispose(),e.geometry.dispose()}})}function yp(i,e,t){let n=e.level,s=e.c.width,r=new Nt,a=[],o=[];i.scene.add(r);let c=i.u.grade.value,l=new sa(new Le(c.x,c.y,c.z),6383449,1.53),u=new ms([4,7,8].includes(n)?16753769:16773324,1.57);u.position.set(-4,8,-3),r.add(l,u),[2,4,7,8,9].includes(n)&&(l.intensity=1.09,u.intensity=.82);let f=i.u.haze.value;i.scene.fog=new qr(new Le(f.x,f.y,f.z).convertSRGBToLinear(),12,40);function p(m,g,_,M,E,C=0,R=24,d=null,A=null){o.push({name:m,x:g,y:_,z:M,size:E,angle:C,depth:R,ref:d,aspect:A})}for(let m of e.items){let g={switch:n===3?"portable_generator":"power_box_01",pump:"portable_generator",cool:"power_box_01",winch:"power_box_01",crane:"power_box_01",valve:"power_box_01",fuel:"metal_toolbox",keys:"metal_toolbox",chain:"metal_toolbox",flare:"metal_toolbox",flarelit:"portable_searchlight",beacon:"portable_searchlight"}[m.type];g&&p(g,m.x+(m.x>0?-.99:.99),g==="metal_toolbox"?.733:.04,m.z,g==="metal_toolbox"?.77:1.57,0,28,m)}for(let m of e.blocks){let{x:g,z:_,type:M}=m;M==="rock"&&p("rock_moss_set_01",g,-.25,_,m.w*1.25,_*.31,32),M==="bed"&&p("fern_02",g,.68,_,3.22,_,23),M==="pine"&&p("fir_sapling",g,.01,_,5.53,_,23),M==="stall"&&p(n===8?"barrel_03":"plastic_crate_01",g+.56,.94,_,.92,g,16),M==="crate"&&p("wooden_crate_02",g,1.48,_,.71,g,14),M==="ice"&&p("plastic_crate_01",g,.92,_,1.05,g,16),M==="bar"&&n!==9&&p("concrete_road_barrier",g,.01,_-.24,Math.min(m.w,4.5),0,19)}for(let m=0;m<5;m++){let g=m%2?1:-1,_=6+m*14;n===0&&(p("street_lamp_01",g*(s-1.24),0,_+1,6,g*1.57),p("grass_medium_01",g*(s-3),0,_,1.91,_,15)),[0,1,3,7,9].includes(n)&&p("barrel_03",g*(s-.82),.01,_,1.14,_),[1,8,9].includes(n)&&p("coast_rocks_05",-g*(s+1.7),-.6,_+1,5.6,_,37),[1,8].includes(n)&&p("modular_wooden_pier",g*(s+3.43),-.65,_,6,0,30),[1,8,7].includes(n)&&p("wooden_barrels_01",g*(s-1.1),.01,_+5,1.46,_,18),[2,3].includes(n)&&p("hanging_industrial_lamp",g*3.25,4.6,_,1.65,0,27),[2,4,7].includes(n)&&p("industrial_wall_lamp",g*(s-.42),2.2,_,.94,g*1.57,20),[5,6].includes(n)&&(p("tree_stump_01",-g*(s-1.4),-.15,_+2,2.4,_,18),p("dead_tree_trunk",g*(s-2.12),-.34,_,4.6,_,19)),n===5&&p("flower_ursinia",g*(s-3),.01,_,1.89,_,16)}n===5&&p("flower_ursinia",10,.67,34,1.64,0,22);let b=new Set(o.map(m=>m.name));for(let[m,g]of Ar)!b.has(m)&&g.data&&(p_(g),Ar.delete(m));let x=Promise.all([...b].map(async m=>{let g=await d_(m);if(!(i.world!==e||!g)){g.model.traverse(_=>{if(_.isMesh)for(let M of Object.values(_.material))M?.isTexture&&i.renderer.initTexture(M)}),i.renderer.setRenderTarget(i.target),i.renderer.compile(g.model,i.cam,i.scene),i.renderer.setRenderTarget(null),i.renderer.compile(g.model,i.cam,i.scene);for(let _ of o.filter(M=>M.name===m)){let M=new Nt;M.add(g.model.clone(!0)),M.rotation.y=_.angle,M.position.set(_.x,_.y,-_.z),M.scale.setScalar(_.size/Math.max(...g.size.toArray())),r.add(M),a.push({..._,m:M}),_.ref&&(_.ref.upgraded=!0)}}}));return{group:r,ready:x,draw(m){for(let g of a)g.m.visible=(!g.ref||!["chain","flare","fuel","keys"].includes(g.ref.type)||e.items.indexOf(g.ref)>=e.index)&&(m.x-g.x)**2+(m.z-g.z)**2<g.depth**2}}}function Mp(i,e,t,n,s,r,a,o,c,l){let b=[-1,1];function x(d,A,y,v,S,L,I=0,B=!1){let D=d%3/3+.004,O=1-(1+Math.floor(d/3))/3+.004,z=.325,X=Math.cos(I)*S/2,W=Math.sin(I)*S/2;n.face([A-X,y,v-W],[A+X,y,v+W],[A+X,y+L,v+W],[A-X,y+L,v-W],16777215,B?21:20,[D,O,D+z,O,D+z,O+z,D,O+z])}let m=(d,A,y=.068,v=3687495,S=3)=>n.rod(d,A,y,v,S,6);function g(d,A,y,v,S,L=12,I=.18){let B=D=>[d+Math.cos(D)*S,A+Math.sin(D)*v,y];for(let D=0;D<L;D++)m(B(D*Math.PI/L),B((D+1)*Math.PI/L),I,i===2?8877670:3687495,2)}function _(d,A,y,v=1,S=16759913){n.rod([d,A-.21*v,y],[d,A+.21*v,y],.14*v,S,9,9);for(let L of b)n.block(d,A+L*.22*v,y,.34*v,.047*v,.34*v,3687495);o(d,A,y,v*1.92,S,.76)}function M(d,A,y=0){let v=y?y*(e-.4):-e,S=y?0:e;c(v,A,d,S,A,d+2,1.54,.021);for(let L=1;L<14;L++){let I=L/14,B=v+(S-v)*I,D=A-6.16*I*(1-I),O=d+2*I;i===1?n.face([B-.41,D,O],[B+.41,D,O],[B+.082,D-.83,O-.34],[B-.05,D-.85,O-.34],L%3===1?11155753:L%3?5738646:14199649,10):(m([B,D,O],[B,D-.23,O],.012),_(B,D-.42,O,.84,L%3?16751410:16764531))}}function E(d,A,y,v,S,L){for(let I of b){let B=d+v*.59*I;n.face([d,A+1,y-S*.64],[B,A,y-S*.64],[B,A,y+S*.64],[d,A+1,y+S*.64],L,10),n.face([d,A+1,y-S*.64],[B,A,y-S*.64],[d,A,y-S*.64],[d,A,y-S*.64],8736822,4)}}function C(d,A,y,v){n.block(d,1.66,A,y,3.3,v,5785911,4,2.1);for(let S of b)x(i===6?7:8,d,0,A+S*(v*.5+.017),y,3.38,0,!0),x(i===6?7:8,d+S*(y*.5+.015),.03,A,v,3.36,1.57,!0);E(d,3.28,A,y,v,i===6?14083050:5522754),n.block(d+.28*y,4.27,A,.57,1.54,.64,7684659,1),o(d,2,A-v*.51,3,16755279)}function R(d,A,y=1){for(let v=0;v<19;v++){let S=.56+r(2.2);n.rod([d+r(1.5)-.75,y,A+r(1.33)],[d+r(1.18)-.3,y+S,A+.35],.16+r(.3),v%3?16736270:16757802,9,6,.01)}o(d,y+.75,A,6,16741665)}for(let d of s){let{x:A,z:y,w:v,d:S,type:L}=d;if(L==="ice"||L==="stall"){n.block(A,.47,y,v,.92,S,L==="stall"?9851191:4154212,L==="stall"?4:10,2);for(let I=0;I<11;I++)n.oval(A+r(v*.86)-v*.43,1,y+r(S*.7)-S*.35,.28,.18,.57,L==="stall"?10058563:9547451,3,6);if(L==="stall"){for(let I of b)for(let B of b)m([A+I*v*.48,0,y+B*S*.48],[A+I*v*.48,3,y+B*S*.48],.078,8736822,4);for(let I=0;I<10;I++){let B=A+(I/10-.5)*v,D=v*.1,O=I%2===0?11970695:i===1?A>0?3373184:11155753:9123886;n.face([B,3.29,y+S*.58],[B+D,3.29,y+S*.58],[B+D,2.81,y-S*.65],[B,2.81,y-S*.65],O,10),n.block(B+D*.5,2.68,y-S*.65,D,.28,.03,O,10)}_(A,2.17,y-.6,1.08)}}if(L==="pillar"&&n.rod([A,0,y],[A,9,y],v*.56,9864821,2,14,v*.4),L==="altar"){n.block(A,.7,y,v,1.4,S,11576981,2),n.block(A,1.41,y,v+.3,.18,S+.28,13218704,2);for(let I=0;I<11;I++){let B=A+r(v)-v*.5;n.rod([B,1.48,y],[B,1.82,y],.051,11576981,3),n.oval(B,1.86,y,.025,.068,.025,16756026,9,6)}o(A,1.8,y,2.6)}if(L==="bed"){n.block(A,.37,y,v,.74,S,9729107,1);for(let I=0;I<27;I++)a(A+r(v)-v/2,.66,y+r(S)-S/2,.9+r(2),I%3);for(let I=0;I<48;I++)n.oval(A+r(v)-v/2,1.36+r(.57),y+r(S)-S/2,.123,.123,.084,I%2?14045221:16760513,10,5)}if(L==="fountain"){for(let[I,B,D]of[[0,2.53,.59],[.6,.46,1.5],[2,1.5,.29],[2.3,.22,.83],[3,.75,.21]])n.rod([A,I,y],[A,I+D,y],B,11576981,2,20);for(let I=0;I<30;I++)m([A+Math.cos(I)*1.41,2.19,y+Math.sin(I)*1.41],[A+Math.cos(I)*1.52,.56,y+Math.sin(I)*1.52],.021,10207422)}if(L==="cabin"&&C(A,y,v,S),(L==="pine"||L==="rock")&&(n.oval(A,.26,y,v*.5,L==="pine"?.76:1.85,S*.5,8159881,2),n.oval(A,.54,y,v*.48,L==="pine"?.63:1.61,S*.46,12963540,2),L==="pine"))for(let I=0;I<3;I++)a(A+r(1.5),0,y+r(1.4),10+r(9),4)}if(i===1||i===8){for(let d of b)for(let A=-1;A<10;A++){let y=4+A*9;if(n.block(d*e,.11,y,.51,.25,9.1,5785647,4),i===1){let v=d*(e+4.5),S=4+r(4);n.block(v,S/2,y,9,S,8.98,7430476,4,3),x(3,v-d*4.55,.04,y,8.92,S,Math.PI*.5),E(v,S,y,9,9,8668210)}else{A%3!==1&&C(d*(e+3.5),y,6.4,7.4);let v=d*(e+7+r(7));n.oval(v,-.2,y,1.49,.92,3.7,7422505,10),m([v,0,y],[v,8,y],.055),c(v,7,y,v,1,y+3,.21,.018)}if(m([d*e,0,y],[d*e,6,y],.09,8736822,4),d>0&&M(y,5.91),i===8)for(let v=0;v<4;v++)_(d*(e+.4+r(2)),.37+r(.23),y+r(8),.87);if(i===1)for(let v=0;v<5;v++)n.oval(d*(e-.4),1+r(2),y+v*.21,.18,.34,.18,v%2?13194526:2320744,10)}if(i===8)for(let d=0;d<65;d++){let A=r(76)-38;_(A,9+r(22),r(85),1.12)}}if(i===2){n.block(0,17,t/2,23,1,t+16,5522752,2,6);for(let d=0;d<10;d++){let A=d*8;g(0,8,A,9.9,8.3,18,.38);for(let y of b){let v=y*(e+.42);n.block(v,8.13,A,1.05,16.24,8.02,5852230,1,3),x(1,v-y*.62,2.13,A,5.16,10.3,Math.PI/2,!0),n.rod([y*9.4,0,A+4],[y*9.4,10,A+4],.63,11179638,2,14,.37),n.block(v-y*.56,1.63,A,.4,.36,8.01,10065543,2),_(y*8.8,1.86,A+2,1.21),o(y*9,6.13,A,6,4352767)}if(d%2===1){m([0,16,A],[0,7,A],.044);for(let y=0;y<12;y++){let v=y*It/12,S=Math.cos(v)*1.81,L=A+Math.sin(v)*1.81;m([0,7,A],[S,6.1,L],.057),_(S,6.25,L,.54)}}}for(let d of b)m([d*7,14,22],[d*7,.9,22],.043,11041858,4),n.rod([d*7,7.5,22],[d*7,8.7,22],1.3,12026676,3,15,.52);n.block(0,10.8,t+.9,21,12,1,5325112,1,4),x(0,0,5.56,t+.17,10.6,10.6,0,!0),x(2,0,.02,t,4.5,5.56),o(0,10,t-1,13,7571455)}if(i===4){n.block(0,6.6,t*.5,20,1,t+16,5196354,2,4);for(let d of b)for(let A=-1;A<17;A++){let y=6*A,v=d*e;x(4,v,0,y,6.04,5.8,Math.PI/2),n.block(v-d*.15,5.75,y,.47,.89,6.2,3687495,10),n.block(v-d*.25,1.19,y,.34,.26,6.1,11155753,10),m([v*.68,5.39,y-3.07],[v*.68,5.39,y+3.07],.37,9457984,10),n.block(v*.61,5,y,.25,.11,3.9,A%3?16722196:11524841,9),o(v*.61,4.95,y,5,A%3?16721924:13828095),n.block(v*.97,2.6,y+.32,.4,5.9,.22,7557700,10),n.block(d*2,.025,y,.11,.018,2.56,11576981,2)}}if(i===5)for(let d=0;d<14;d++){let A=d*6;for(let y of b){x(6,y*e,0,A,6.05,6.8,Math.PI/2,!0),m([y*e,0,A+3],[y*e,7,A+3],.145);for(let v=0;v<16;v++)a(y*(e-r(1.84)),0,A+r(6)-3,1+r(3.6),v%3);for(let v=0;v<2;v++)a(y*(e-r(2)),0,A+r(6)-3,9+r(7),3+v*2);m([y*e,6.5,A],[0,13.5,A],.094);for(let v=0;v<8;v++){let S=y*v*1.9,L=13.5-v*.88;m([S,L,A],[S,L,A+6],.053),r()>.32&&n.face([S,L,A],[S+y*1.89,L-.87,A],[S+y*1.89,L-.87,A+6],[S,L,A+6],6720881,11)}a(y*5,5,A+r(2),3.5,1),c(y*e,7,A,y*3,11,A,4,.064)}}if(i===6){for(let d of b)for(let A=-1;A<27;A++){let y=4*A,v=d*(e+4);n.oval(v,-1,y,6,3+r(2.87),5,13161951,2,8);for(let S=0;S<6;S++)a(d*(e+r(13)),.4,y+r(4),12+r(15),4);a(d*(e-1.2),0,y,3.1,2),A%3===1&&(n.block(d*e,1.46,y,.2,3,.2,8736822,4),_(d*e,3.1,y,1.34))}n.oval(0,-5,t+24,55,25,15,10464958,2,17)}if(i===7)for(let d of b)for(let A=0;A<10;A++){let y=A*10,v=d*(e+4),S=8+r(8);n.block(v,S/2,y,7.9,S,10.05,6244409,3),x(5,d*e,0,y,10.1,S,Math.PI/2);for(let L=0;L<3;L++)m([d*e,S,y+L],[d*e,S+6+L,y+L],.35,8542270,10);if((A+d)%3===0&&R(d*(e-.5),y,0),A%3===1){let L=d*(e-1);n.block(L,10,y,.83,20,.76,11155753,3),n.block(0,15,y,2*e,1.12,.94,11298870,10),m([L,19,y],[0,15,y],.064);for(let I=0;I<7;I++)m([L,8+1.5*I,y],[L*.74,9.5+1.5*I,y],.11,11155753);d===1&&(m([1,15,y],[1,6.3,y],.09),n.block(1,6.3,y,2,.61,1.67,12091956,3),o(1,6,y,4,16742169))}}if(![2,4,7,8].includes(i))for(let d=0;d<56;d++)a((r(2)-1)*e,0,t+r(5)+2,8+r(10),i===6?4:3);for(let d of b)l(d*e,t/2,5,t,.36)}var mt=4408384,vs=9669236,xr=9016457,ui=1580830,_r=10048053,Gc=14538425;function wp(i){let{level:e,c:t,blocks:n}=i,s=e===0?0:e===3?1:e===9?2:3,r=t.width,a=t.length,o=new fn,c=new fn,l=[],u=[],h=Hn(541+s);function f(d,A,y,v,S=.95){u.push({x:d,z:A,w:y,d:v,a:S})}function p(d,A,y,v,S=0){let L=S>=3,I=S%3,B=v,D=B*(L?[.57,.711,.627][I]:[1.36,1.19,1.38][I]),O=h(Math.PI),z=(L?[.012,.293,.679]:[.003,.339,.653])[I],X=(L?[.294,.68,.999]:[.338,.651,.999])[I],W=[z,L?.01:.277,X,L?.01:.277,X,L?1:.749,z,L?1:.749],Y=L?13291703:12831148;for(let $=0;$<2;$++){let ie=O+$*Math.PI/2,Se=Math.cos(ie)*D*.5,K=Math.sin(ie)*D*.5;c.face([d-Se,A,y-K],[d+Se,A,y+K],[d+Se,A+B,y+K],[d-Se,A+B,y-K],Y,L?6:7,W,.77+h(.31))}A<.2&&f(d,y,D*.66,D*.65,L?.55:.48)}function b(d,A,y,v=2,S=16758125){l.push({x:d,y:A,z:y,size:v,col:S}),o.oval(d,A,y,.1,.11,.1,16768923,9,6)}function x(d,A,y,v,S,L,I=1,B=.023){let D=[d,A,y];for(let O=1;O<=10;O++){let z=O/10,X=[d+(v-d)*z,A+(S-A)*z-4*z*(1-z)*I,y+(L-y)*z];o.rod(D,X,B,ui,0,3),D=X}}function m(d,A,y,v,S,L=0){let I=v*.253,B=Math.cos(L)*v*.5,D=Math.sin(L)*v*.5,O=(S+.03)/8,z=(S+.97)/8;o.face([d-B,A-I/2,y-D],[d+B,A-I/2,y+D],[d+B,A+I/2,y+D],[d-B,A+I/2,y-D],16777215,8,[0,1-z,1,1-z,1,1-O,0,1-O])}function g(d,A,y,v,S,L,I){let B=Math.cos(L)*v/2,D=Math.sin(L)*v/2,O=I>3,z=O?.005:.5*(I%2)+.006,X=z+(O?.99:.488),W=O?(I-4)/3:Math.floor(I/2)*.5,Y=1-W-.005,$=1-W-(O?.329:.495);o.face([d-B,A,y-D],[d+B,A,y+D],[d+B,A+S,y+D],[d-B,A+S,y-D],16777215,O?13:12,[z,$,X,$,X,Y,z,Y])}function _(d,A){let{x:y,z:v,w:S,d:L}=d,I=A?2.63:1.49,B=[8809556,7308163,10657149,7292732][Math.floor(h(4))],D=($,ie,Se)=>S>L?[y+S*Se,ie,v-$*L]:[y+$*S,ie,v+Se*L],O=($,ie,Se,K,ce,_e,Ae,se=0)=>o.block(...D($,ie,Se),S>L?_e*S:K*S,ce,S>L?K*L:_e*L,Ae,se);if(!A){let $=[14935775,13952489,14144181,14855840][[8809556,7308163,10657149,7292732].indexOf(B)],ie=(...Ae)=>Ae.flatMap(([se,Ce])=>[se/1254,1-Ce/1254]),Se=(Ae,se,Ce,dt,we,Ye=1)=>o.face(D(...Ae),D(...se),D(...Ce),D(...dt),$,15,we,Ye),K=.33,ce=.454,_e=.49;for(let Ae of[-1,1]){let se=_e*Ae,Ce=ce*Ae,dt=K*Ae;Se([se,.2,-.48],[se,.2,.48],[se,.811,.48],[se,.811,-.48],ie([32,474],[1222,474],[1222,302],[32,302]),.85),Se([se,.811,-.48],[se,.811,.48],[Ce,.97,.48],[Ce,.97,-.48],ie([32,302],[1222,302],[1217,281],[45,293])),Se([Ce,.97,-.217],[Ce,.97,.338],[dt,1.47,.226],[dt,1.47,-.079],ie([370,256],[1050,256],[919,120],[528,120])),O(Ae*.477,1.07,-.144,.104,.103,.038,4934212,10);for(let st of[-.319,.3]){o.rod(D(.39*Ae,.277,st),D(.502*Ae,.277,st),.356,2171168,3,21);let Pt=o.pos.length/3;for(let $e=0;$e<25;$e++){let Xt=It*$e/24,Et=Math.cos(Xt),Jt=Math.sin(Xt);o.v(...D(.504*Ae,.277+.355*Jt,st+.355*Et/Math.max(S,L)),12435129,15,(230+98*Et)/1254,1-(463-98*Jt)/1254),$e>1&&o.ids.push(Pt,Pt+$e-1,Pt+$e)}}let we=.48*Ae,Ye=Ae<0?-.217:.338,rt=Ae<0?-.079:.226,Ve=Ae<0?0:625,yt=(st,Pt,$e,Xt)=>ie([Ve+st,Xt],[Ve+625-st,Xt],[Ve+625-Pt,$e],[Ve+Pt,$e]);Se([-.49,.2,we],[.49,.2,we],[.49,.81,we],[-.49,.81,we],yt(29,17,932,1147)),Se([-.49,.81,we],[.49,.81,we],[.454,.97,we],[-.454,.97,we],yt(17,52,883,932)),Se([-.454,.97,we],[.454,.97,we],[.454,.97,Ye],[-.454,.97,Ye],yt(52,54,840,883),1.04),Se([-.454,.97,Ye],[.454,.97,Ye],[.33,1.47,rt],[-.33,1.47,rt],yt(54,142,683,840),1.09),O(0,.445,.482*Ae,1,.093,.026,4144695,10),o.rod(D(.457*Ae,.95,-.224),D(.337*Ae,1.47,-.08),.021,B,10)}O(0,1.477,.073,.683,.047,.33,B,10),O(0,.22,0,.931,.09,.933,ui);return}O(0,.53,0,1,.595,1,11775372,10),O(0,.841,0,.97,.175,.988,A?Gc:B,10),O(0,.47,-.508,.99,.135,.045,3750966,10),O(0,.63,-.51,.52,.22,.02,ui,2),A&&(O(0,1.67,.086,.994,1.85,.81,11842463,10),O(0,1.51,.086,1,.154,.8,9517611,10));let z=A?-.468:-.337,X=A?-.306:-.19,W=A?.48:.409,Y=A?.48:.25;o.face(D(-.48,.91,z),D(.48,.91,z),D(.4,I,X),D(-.4,I,X),3952978,11),o.face(D(.48,.91,W),D(-.48,.91,W),D(-.4,I,Y),D(.4,I,Y),2569781,11),O(0,I,(Y+X)/2,.848,.069,Y-X+.02,A?Gc:B,10);for(let $ of[-1,1]){o.face(D(.485*$,.9,z),D(.485*$,.9,W),D(.4*$,I,Y),D(.4*$,I,X),2372917,11);for(let[ie,Se]of[[z,X],[W,Y],[.058,.058]])o.rod(D(.487*$,.86,ie),D(.404*$,I,Se),.049,B,10);O(.48*$,1.04,X,.129,.111,.049,B,10),O(.39*$,.738,-.508,.186,.132,.02,12961965,2),O(.38*$,.73,.508,.2,.168,.03,9449762,10);for(let ie of[-.323,.323])o.rod(D(.383*$,.349,ie),D(.535*$,.349,ie),.36,ui,10,12),o.rod(D(.528*$,.349,ie),D(.543*$,.349,ie),.213,6053976,10,10),o.rod(D(.537*$,.349,ie),D(.551*$,.349,ie),.076,ui)}for(let $=-2;$<=2;$++)O(.078*$,.645,-.524,.02,.168,.018,6777189,10);O(0,.408,-.532,.26,.115,.018,12698806,10);for(let $ of[-1,1])O(.481*$,.73,.14,.054,.037,.053,2369312),O(.381*$,.728,-.522,.156,.09,.018,10001795,10),o.rod(D(-.021,.97,z),D(.39*$,1.035,z+.04),.016,ui);for(let $=0;$<3;$++)p(...D(-.4,.8,$*.23-.39),.32+h(.34),2)}function M(d,A,y,v,S,L,I){o.block(d,A+S/2,y,v,S,L,I,3);for(let B of[-1,1])v<L?g(d,A,y+B*(L*.5+.11),v,S,B===1?Math.PI:0,2):g(d+B*(v*.5+.11),A,y,L,S,B*Math.PI/2,2);for(let B of[-1,1]){for(let D of[-1,1])o.block(d+v*.5*B,A+S*.5,y+L*.5*D,.1,S,.1,I,10);for(let D of[A+.08,A+S-.08])o.block(d,D,y+B*L*.5,v,.09,.065,mt,10),o.block(d+B*v*.5,D,y,.07,.09,L,mt,10);o.block(d+B*.48,A+S/2,y-L*.5-.025,.048,S,.055,xr,10)}}function E(d){let{x:A,z:y,d:v,w:S}=d;for(let L of[-1,1]){g(A,.15,y+L*(v/2+.134),3.24,3.59,L===1?Math.PI:0,0);let I=v/5;for(let B=0;B<5;B++)g(A+L*(S/2+.092),.18,y-v/2+(B+.5)*I,I,3.57,L*Math.PI/2,1)}o.block(A,1.92,y,S,3.14,v,9716529,10),o.block(A,3.52,y,S+.1,.27,v+.11,4671811,10),o.block(A,1.56,y,S+.045,.14,v+.04,13087623,10),o.block(A,2.98,y,S+.05,.12,v+.04,14403479,10);for(let L of[-1,1]){let I=A+L*(S/2+.025),B=y+v*.5*L;for(let D=-v/2+1;D<v/2-.2;D+=1.88)o.block(I,2.31,y+D,.06,1.08,1.54,xr,10),o.block(I,2.31,y+D,.085,.96,1.43,1845286,11),o.block(I,2.55,y+D,.1,.049,1.52,ui),h()>.43&&p(I,3.6,y+D,.6+h(.9),2);o.block(A+L*.705,2.29,y-v/2-.03,1.24,1.1,.052,2502958,11),o.rod([A+L,1.02,y-v/2],[A+L,1.02,y-v/2-.11],.212,xr,10,10),o.block(A,.4,B,2.5,.64,.36,mt)}}function C(d,A,y){o.block(d,y/2,A,2,y,2,vs,4);for(let v of[-1,1])g(d,0,A+1.054*v,1.87,y,v>0?Math.PI:0,3);for(let v of[-1,1])for(let S of[-1,1])o.block(d+v*.96,y/2,A+S*.96,.14,y+.04,.14,mt,10),o.block(d,y/2+S*y*.42,A+v,2,.12,.07,mt,10),o.block(d+v,y/2+S*y*.42,A,.07,.12,2,mt,10)}for(let d of n){let{x:A,z:y,w:v,d:S,h:L,type:I}=d;if(f(A,y,v*1.14,S*1.11),(I==="car"||I==="truck")&&_(d,I==="truck"),I==="box"&&M(A,0,y,v,L,S,h()>.5?9856594:8884630),I==="crate"&&C(A,y,L),I==="train"&&E(d),I==="booth"){o.block(A,L/2,y,v,L,S,9474424,2),o.block(A,1.9,y,v+.05,1.12,S+.05,2438447,11),o.block(A,L,y,v+.42,.19,S+.42,mt,10),m(A,L-.38,y-S/2-.04,v*.8,4);for(let B of[-1,1])for(let D of[-1,1])o.block(A+B*v/2,L/2,y+D*S/2,.15,L,.15,_r,10)}if(I==="bench"){for(let B=0;B<5;B++)o.block(A,.44,y+B*.18-.36,v,.104,.173,vs,4);for(let B=0;B<3;B++)o.block(A,.625+B*.17,y+.38,v,.15,.1,vs,4);for(let B of[-1,1])o.block(A+B*v*.38,.27,y,.12,.54,.86,mt)}if(I==="bar"){o.block(A,.27,y,v,.48,1,12103835,2,3),o.block(A,.76,y,v,.64,.45,Gc,2,3);for(let B=0;B<v-.4;B+=.8)o.block(A-v/2+.4+B,.965,y,.37,.15,.47,_r,10)}for(let B=0;B<(s===3?e===5?9:0:s===2?2:9);B++){let D=B%2?1:-1;p(A+(B%3===0?D*v/2:h(v)-v/2),0,y+(B%3?D*S*.5:h(S)-S/2),.34+h(.95),B%3)}}s===3&&Mp(e,r,a,o,n,h,p,b,x,f);for(let d of[-1,1]){if(s===3)break;let A=d*(r+.2);if(s!==2){o.block(A+d*5,6,a*.5,10,13,a+28,7039061,2,9);for(let y=-1;y<a/12+1;y++){let v=A+d*(4.02+h(.13)),S=12*y+3,L=3.63,I=s===1?9.1:10+h(6);o.block(v,L+I/2,S,8,I,11.98,h()>.45?13683901:11184541,1),o.block(v,1.82,S,8,3.65,11.98,Gc,2,5),o.block(v,3.8,S,8.6,.36,12.1,7433045,10),o.block(v,L+I,S,8.55,.43,12.2,xr,2),g(v-d*4.15,.022,S,11.98,3.637,-d*Math.PI/2,4+(y+4+d)%3);for(let B of[-4,0,4]){let D=v-d*4.03;o.block(D,1.71,S+B,.07,2.89,3.22,ui,11),o.block(D,2.12,S+B,.14,.1,3.3,vs);for(let O=-1;O<=1;O++)o.block(D,1.66,S+B+O*1.05,.1,2.77,.055,mt);B===0&&o.block(D-d*.14,3.63,S,.5,.105,11.94,5066051,10),h()>.56&&p(D,3.83,S+B,1.8,2),h()>.46&&o.rod([D,0,S+B+1.78],[D,L+I,S+B+1.78],.088,_r,10)}for(let B=0;B<16;B++)p(A-d*h(1.8),0,S+h(11)-5,.65+h(1.65),B%3);(s===0||y%2===0)&&p(A-d*.35,-.1,S,8+h(12),3+Math.floor(h(3))),f(A,S,5,13,.46)}}for(let y=1;y<a;y+=11){let v=A-d*.31,S=s===1?5.5:7.4;o.rod([v,0,y],[v,S,y],.126,mt,10,8,.082),o.rod([v,S-.2,y],[v-d*1.7,S-.58,y],.059,mt),o.rod([v,S-1.6,y],[v-d*1.4,S-.52,y],.058,mt),o.block(v-d*1.72,S-.59,y,.56,.16,.49,ui),h()<.73&&b(v-d*1.72,S-.76,y,3.4),y+11<=a&&(x(v,S,y,v,S,y+11,1.2),x(v,S-.27,y,v,S-.27,y+11,1.77),d===1&&h()>.25&&x(v,S,y,-v,S,y+11,2.26))}}if(s===0){for(let d=0;d<23;d++)p(h(40)-20,0,a+3+h(8),9+h(12),d%2+3);for(let d=2;d<a;d+=4)o.block(0,.017,d,.11,.01,1.7,9078377,2)}if(s===1){for(let d of[-7,6])for(let A of[-1,1])o.block(d+A*.856,.04,a/2,.096,.093,a,7300180,10);for(let d=1;d<a;d+=.92)for(let A of[-7,6])o.block(A,.02,d,2.46,.045,.24,5590076,4);for(let d=-1;d<12;d++){let A=d*9;for(let v of[-1,1])o.block(v*14,4,A,.37,8,.34,mt,10);let y=v=>[Math.cos(v)*14,8+Math.sin(v)*6.1,A];for(let v=0;v<16;v++){let S=y(v*Math.PI/16),L=y((v+1)*Math.PI/16);if(o.rod(S,L,.145,mt,10),o.rod(S,[S[0],S[1],A+9],.077,mt),h()>.27&&o.face(S,L,[L[0],L[1],A+9],[S[0],S[1],A+9],10003096,2),h()<.28&&p(S[0],S[1]-.5,A,1.9,2),v%2)for(let I=0;I<6;I++)o.rod([S[0]+h(.4),S[1],A+I*.12],[S[0]+h(1),S[1]-h(4),A+I*.12],.071,3491363,5,4,.01)}o.rod([-14,8,A],[14,8,A],.135,mt),o.rod([0,8,A],[0,14,A],.12,mt),d%3===2&&(m(0,7.15,A,4.9,6),b(0,6.5,A,2.1))}}if(s===2)for(let d of[-1,1]){o.block(d*r,.21,a*.5,.43,.41,a,10920595,2,4);for(let A=0;A<a;A+=4)o.rod([d*r,0,A],[d*r,1.04,A],.075,_r,10),A%12&&x(d*r,1,A,d*r,1,A+4,.33,.039),A%8===0&&o.oval(d*(r+1),.1,A,1.55,1.35,2.52,mt,2,7);for(let A=0;A<31;A++){let y=d*(48+h(30)),v=h(160)-40;o.oval(y,-2,v,7+h(13),h(14)+2,12,4675163,2,7)}for(let A of[25,69]){let y=d*42,v=A+d*3;o.block(y,7,v,1,16,1,_r,10),o.rod([y-10,14,v],[y+10,14,v],.46,_r,10),x(y-10,14,v,y,16,v,.11),x(y+10,14,v,y,16,v,.11),o.rod([y+9,14,v],[y+9,8,v],.055,ui),b(y,16,v,2,16728866)}}let R=a+1;if(s!==2){for(let d of[-1,1])o.block(d*(r/2+1),4,R,r-2,8,1,xr,3);o.block(0,2.3,R,4,4.6,.45,7894115,3),o.block(0,6.1,R,4.6,3.85,1,vs,2),e!==2&&m(0,5.7,R-.53,4.8,s===0?2:7)}else{let d=R+4;for(let A=0;A<6;A++)o.rod([0,A*4.05,d],[0,(A+1)*4.05,d],5.3-A*.46,A%2?11687233:16774615,2,28,5.3-(A+1)*.46);o.rod([0,24,d],[0,24.52,d],3.44,mt,10,28),o.rod([0,24.5,d],[0,28,d],2.1,xr,11,18),o.rod([0,28,d],[0,30,d],3.1,mt,10,24,.2),o.block(0,1.75,R-1.37,3.27,3.64,.42,6639165,2),o.block(0,1.65,R-1.61,2.54,3.34,.13,7489591,4);for(let A of[-1,1]){o.block(1.32*A,1.68,R-1.73,.165,3.4,.16,mt,10),o.block(1.17*A,1.3,R-1.74,.115,.37,.15,vs,10),o.block(A*1.69,4.1,R-1.45,.1,8.2,.1,mt,10);for(let y=0;y<3;y++)o.block(0,y*1.36+.35,R-1.715,2.6,.117,.08,mt,10)}o.block(0,3.53,R-1.71,3.3,.22,.84,1580570,10),m(0,2.39,R-1.75,1.95,7),b(0,3.38,R-1.94,5);for(let A=0;A<22;A++){let y=A*It/22,v=(A+1)*It/22,S=(L,I)=>[3.36*Math.cos(L),I,d+3.36*Math.sin(L)];o.rod(S(y,24.4),S(y,25.4),.057,mt),o.rod(S(y,25.4),S(v,25.4),.053,mt)}}b(0,3.92,R-.93,4),o.block(0,4,-4,r*2,8,2,vs,3);for(let d=0;d<46;d++)p(h(r*2)-r,0,-1.6,1+h(3),d%3);for(let d=0;d<(s===3&&e!==5?0:s===2?52:245);d++){let A=h(2*r)-r,y=h(a);Math.abs(A)<1.3&&y<16||p(A,-.04,y,.22+h(.66),1)}for(let d=0;d<([4,6].includes(e)?75:975);d++){let A=h(r*2)-r,y=h(a),v=h(It),S=.026+h(.11);o.face([A,.014,y],[A+Math.cos(v)*S,.022,y+Math.sin(v)*S],[A+S,.02,y+S],[A+.022,.018,y+.093],h()>.56?8344877:5919798,0)}return{solid:o.geo(),green:c.geo(),lamps:l,shade:u}}var bu=`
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
`,Vc=`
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
`,Hc=`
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
`,Sp=`
varying vec3 pos;
void main(){
 pos=position;
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
}
`,Tp=`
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
`,Ep=`
varying vec3 d;
void main(){
 d=position;
 vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
 gl_Position=p.xyww;
}
`,Rp=`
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
`;var g_=new hs(1,1);function _u(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");return t(s,i,e),new $r(n)}function b_(i){return _u(512,1536,(e,t,n)=>{e.fillStyle="white",e.fillRect(0,0,t,n),e.scale(t/36,-n/112),e.translate(18,-107);for(let{x:s,z:r,w:a,d:o,a:c}of i)for(let l=0;l<5;l++){let u=l*.13;e.fillStyle="rgba(0,0,0,"+c*.205+")",e.fillRect(s-a/2-u,r-o/2-u,a+u*2,o+u*2)}})}function A_(){return _u(512,1024,(i,e)=>{let t=Hn(994);["H A R B O U R","COLD STORAGE","HOTEL  \u25CF  ORAN","TICKETS","CLOSED","PHARMACY","ORAN CENTRAL","SERVICE  \u2192"].forEach((n,s)=>{let r=s*128;i.fillStyle=s===4?"#613228":"#193834",i.fillRect(0,r,512,128),i.strokeStyle="#beaa89",i.lineWidth=3,i.strokeRect(10,r+10,492,108),i.fillStyle="#f4ebce",i.font="bold 58px Georgia",i.textAlign="center",i.fillText(n,256,r+84,450),i.fillStyle="#15191266";for(let a=0;a<500;a++)i.fillRect(t(e),r+t(128),t(8),t(5))})})}var Wc=(i,e,t)=>new U(i,e,t),Au=[[.556,.666,.665],[.82,.727,.526],[.28,.414,.494]],xu=[[1.08,1.14,1.05],[1.28,1.16,.88],[.65,.84,1.06]],Cp=[[Au[0],xu[0]],[[.8,.64,.49],[1.23,1.03,.86]],[[.25,.29,.43],[.7,.76,1.02]],[Au[1],xu[1]],[[.28,.15,.14],[.58,.57,.58]],[[.62,.76,.51],[1.07,1.18,.86]],[[.57,.67,.79],[.78,.94,1.14]],[[.51,.218,.109],[1.19,.69,.45]],[[.126,.175,.3],[.62,.74,.96]],[Au[2],xu[2]]],qc=class{constructor(e){this.renderer=new Dc({canvas:e,alpha:!1,antialias:devicePixelRatio<1.55,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.autoClear=!0,this.cam=new wt(61,2,.055,174),this.mirror=this.cam.clone(),this.target=new an(512,256,{depthBuffer:!0}),this.skyGeo=new Vi(1,1,1),this.canvas=e,this.scale=1,this.frames=0,this.u={};for(let t of["flash","storm","chapter","zone","uTime","strike","beacon"])this.u[t]={value:0};for(let t of["haze","grade","eye"])this.u[t]={value:Wc(0,0,0)};this.u.actor={value:new Xe},this.u.size={value:new De},this.u.flareLight={value:new Xe(0,0,0,0)},this.u.wash={value:Wc(0,0,9)},this.u.feet={value:Array.from({length:12},()=>Wc(0,0,0))},this.u.reflected={value:this.target.texture},this.u.signage={value:A_()},this.glowTex=_u(128,128,t=>{let n=t.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,1],[.08,.7],[.23,.29],[.55,.075],[1,0]])n.addColorStop(s,"rgba(255,255,255,"+r+")");t.fillStyle=n,t.fillRect(0,0,128,128)}),this.actorGeo=Object.fromEntries(["listener","skitter","cantor","brine","diver"].map(t=>[t,op(t)])),this.rate=0,this.shake=0,this.kick=0,this.light=0}async load(e){let t=0;await Promise.all(["road","atlas","trees","fern","brick","sky","objects","storefront","wrack","saloon","places","tideborn"].map(async n=>{let s=await new fs().loadAsync("assets/"+n+".webp");s.wrapS=s.wrapT=Yn,s.anisotropy=n==="road"?4:2,this.u[{road:"ground",sky:"clouds"}[n]||n]={value:s},e(++t/12)})),this.weapon=new Fc(this),await this.renderer.compileAsync(this.weapon.scene,this.weapon.cam)}resize(){let e=innerWidth,t=innerHeight,n=Math.min(window.devicePixelRatio||1.25,1540/e,824/t,2)*this.scale;this.cam.aspect=e/t,this.cam.fov=Dt(64-(this.cam.aspect-1.8)*7,55,73),this.cam.updateProjectionMatrix(),this.renderer.setSize(e*n,t*n,!1),this.renderer.getDrawingBufferSize(this.u.size.value),this.target.setSize(Math.round(e*n*.42),Math.round(t*n*.42))}mesh(e,t,n=this.root){let s=new zt(e,t);return n.add(s),s}make(e,t,n={},s={}){return new qt({vertexShader:bu+e,fragmentShader:bu+t,uniforms:{...this.u,...s},defines:n,side:Gt})}glow(e,t,n,s,r,a=.84){let o=new Kr(new er({map:this.glowTex,color:r,blending:hr,depthWrite:!1,transparent:!0,opacity:a}));return o.scale.set(s,s,1),o.position.set(e,t,n),this.root.add(o),o}marker(e){let t=new fn,{x:n,z:s,type:r}=e,a=.74,o=13208134;if(e.label&&r!=="end"&&(n+=n>0?-.99:.99),r==="end")a=2.36;else if(["keys","note","health","bottle","ammo","fuel","chain","flare"].includes(r)){let u=!!e.label;u||t.block(n,.15,s,.74,.3,.52,6643017,4);let h=u?.956:.49;r==="bottle"?(t.rod([n,h-.19,s],[n,h+.11,s],.094,4348994,11),t.rod([n,h+.11,s],[n,h+.24,s],.044,5272663,11)):r==="note"?t.block(n,h-.154,s,.38,.044,.28,16774339,2):(t.block(n,h,s,.57,u?.42:.32,.38,r==="health"?10368301:r==="ammo"?6713677:o,10),t.block(n,h+.18,s,.61,.05,.4,3619377,10),t.block(n,h+.258,s,.255,.083,.11,5854792,10),r==="health"&&(t.block(n,h,s,.077,.22,.394,16449524),t.block(n,h,s,.24,.076,.4,16449524))),a=h+.4}else if(r==="candle")t.block(n,.62,s,.59,1.24,.59,6767923,4),t.rod([n,1.25,s],[n,1.85,s],.23,16758627,9,10),t.block(n,1.86,s,.54,.061,.54,4206891),a=2.12;else if(r==="rope")t.rod([n,0,s],[n,7,s],.063,13150586,4),t.oval(n,1.25,s,.13,.23,.13,13142334,4),a=1.7;else{t.block(n,.53,s,1.12,1.05,.72,7896435,3),t.block(n,1.25,s,.93,.46,.59,13669954,10);for(let u of[-1,1]){for(let h of[-1,1])t.rod([n+u*.594,0,s+h*.4],[n+u*.594,1.5,s+h*.4],.038,2566693);t.block(n,1.28,s+u*.294,.621,.243,.016,2436393),t.block(n,1.27,s+u*.306,.45,.034,.012,16757044,9)}a=1.79}let c=this.mesh(t.geo(),this.mat),l=this.glow(n,a-.055,s,e.label?.83:.46,e.label?16756290:12779505);if(["chain","flare","fuel","keys"].includes(r)){let u=new fn;u.block(n,.365,s,1.26,.735,.77,9467995,4),this.mesh(u.geo(),this.mat)}return{item:e,model:c,light:l,up:a}}setup(e){if(this.scene){this.props&&this.scene.remove(this.props.group);let c=[g_,this.skyGeo,...Object.values(this.actorGeo)],l=new Set;this.scene.traverse(u=>{u.material&&l.add(u.material),u.geometry&&!u.isSprite&&!c.includes(u.geometry)&&u.geometry.dispose()});for(let u of l)u.dispose();this.u.shadeMap.value.dispose()}this.world=e,this.scene=new os,this.root=new Nt,this.root.scale.z=-1,this.scene.add(this.root);let t=e.level,n=t===3?1:t===9?2:0,s=wp(e);this.u.zone.value=t,this.u.chapter.value=n,this.u.grade.value.set(...Cp[t][1]),this.u.haze.value.set(...Cp[t][0]),this.u.shadeMap={value:b_(s.shade)},this.u.edge={value:e.c.width},this.mat=this.make(Vc,Hc),this.mesh(s.solid,this.mat),this.mesh(s.green,this.make(Vc,Hc,{LEAVES:1})),this.sky=this.mesh(this.skyGeo,this.make(Ep,Rp),this.scene),this.sky.material.depthWrite=!1,this.sky.frustumCulled=!1,this.sky.renderOrder=-1;let r=new fn;r.face([-127,0,-85],[127,0,-85],[127,0,192],[-127,0,192],16777215),this.floor=this.mesh(r.geo(),this.make(Sp,Tp)),this.floor.renderOrder=2;for(let{x:c,y:l,z:u,size:h,col:f}of s.lamps)this.glow(c,l-.145,u,h,f);this.markers=e.items.concat(e.supplies).map(c=>this.marker(c)),this.people=new Map,this.beam=this.glow(0,26.26,102.6,14,16763012,0),this.flare=this.glow(0,0,0,1,16751171,0);let a=new fn,o=(c,l,u,h,f=u,p=11)=>a.rod([0,c,0],[0,l,0],u,h,p,16,f);o(-.112,.061,.044,2844744),o(-.108,-.096,.046,2309173),o(-.066,.022,.0446,14272155,.0446,2),o(.003,.018,.045,10172711,.045,0),o(.061,.099,.044,5669992,.017),o(.099,.157,.017,6395499),o(.151,.166,.021,10926244,.021,3),this.glass=this.mesh(a.geo(),this.mat),this.props=yp(this,e,s),this.spheres=Array.from({length:6},()=>{let c=new fn;return c.oval(0,0,0,.149,.126,.149,13565e3,9,8),[this.mesh(c.geo(),this.mat),this.glow(0,0,0,1.28,11927329)]}),this.ember=this.glow(0,0,0,6,16730646,0),this.drawScatter=cp(this),this.weather(n),this.resize(),this.frames=0,this.shake=this.kick=this.light=0,this.stormAt=n===2?2.4:9}weather(e){let t=Hn(708),n=[];for(let a=0;a<([2,3,4,5,7,8].includes(this.world.level)?560:e===0?2600:4320);a++){let o=t(29),c=t(10),l=t(29);n.push(o,c,l,o+1e-4,c,l)}let s=new St;s.setAttribute("position",new Ft(n,3));let r=new qt({uniforms:this.u,transparent:!0,depthWrite:!1,vertexShader:`
   uniform float chapter,uTime,zone;
   uniform vec3 eye;
   varying float alpha;
   void main(){
    vec3 p=position;
    float f=mod(float(gl_VertexID),2.);
    if(zone==6.){
      p+=vec3(1.3*uTime+sin(uTime+p.y),-2.8*uTime,.57*uTime);p.y+=f*.056;p.x-=f*.034;
    }else if(zone==7.){
      p.y+=uTime*2.+f*.15;p.x+=sin(p.z+uTime)*.68+uTime+f*.038;
    }else if(zone!=0.&&zone!=1.&&zone!=9.){
      p+=vec3(sin(p.y+uTime*.7),-.31*uTime,sin(uTime*.43+p.x));
      p.y+=f*.021;
    }else{
      p+=vec3(-3.8,-13.5,.79)*(uTime+f*.013);
    }
    p=mod(p-eye+vec3(14.5,5.,14.5),vec3(29.,10.,29.))-vec3(14.5,5.,14.5);
    alpha=(1.-smoothstep(3.,13.7,length(p)))*smoothstep(.36,1.5,length(p));
    p+=eye;p.z=-p.z;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`uniform float chapter,zone;varying float alpha;
   void main(){gl_FragColor=zone==7.?vec4(1.,.49,.12,alpha):zone==6.?vec4(.92,.97,1.,alpha):zone!=0.&&zone!=1.&&zone!=9.?vec4(1.,.9,.6,alpha*.85):vec4(.78,.87,.93,alpha*.195);}`});if(this.drops=new yi(s,r),this.drops.frustumCulled=!1,this.scene.add(this.drops),[3,5].includes(this.world.level)){let a=new fn;for(let c=0;c<32;c++){let l=t(23)-13,u=7+t(89),h=t(3)+1;a.face([l-h,0,u],[l+h,0,u],[l+8+h*.41,13,u+2],[l+8-h*.41,13,u+2],16777215)}let o=new qt({transparent:!0,depthWrite:!1,side:Gt,blending:hr,vertexShader:"varying vec2 v;varying float d;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying float d;void main(){float a=sin(v.x*3.14159);gl_FragColor=vec4(1.,.81,.49,a*a*.158*smoothstep(1.,7.,d)*(.2+v.y));}"});this.mesh(a.geo(),o)}}person(e){let t=this.make(Vc,Hc,{PERFORMER:1},{actor:{value:new Xe},strike:{value:0},animal:{value:e.kind==="skitter"?1:0}}),n=this.mesh(this.actorGeo[e.kind],t);return this.people.set(e,n),n}project(e,t,n){let s=Wc(e,t,-n).project(this.cam);return{x:(.5+s.x*.5)*innerWidth,y:(.5-s.y*.5)*innerHeight,front:s.z>0&&s.z<1}}draw(e,t,n=!1){let{cam:s,world:r,renderer:a,mirror:o,scene:c,u:l}=this,u=r.p,h=r.now;this.frames++;let f=u.scoped?2.5:1;s.zoom!==f&&(s.zoom=f,s.updateProjectionMatrix()),this.light=Math.max(0,this.light-e*1.65),[0,1,9].includes(r.level)&&h>=this.stormAt&&(this.stormAt=h+11+Math.random()*16,this.light=.52,r.emit("thunder")),this.shake=Math.max(0,this.shake-e*2),this.kick=Math.max(0,this.kick-e*5.4);let p=t?0:Math.min(1,u.speed/3.3),b=t?0:this.shake;s.position.set(u.x,u.height+Math.sin(u.walk*2)*.031*p+.006*Math.cos(h*3.6),-u.z),s.rotation.order="YXZ",s.rotation.set(u.pitch+this.kick*(t?.01:.067)+b*.086*Math.sin(66*h),-u.yaw+b*.05*Math.cos(42*h),Math.sin(u.walk)*.013*p+b*.07*Math.sin(27*h)),s.updateMatrixWorld(),l.eye.value.set(u.x,u.height,u.z),l.uTime.value=h,l.storm.value=this.light,l.flash.value=u.flash*8,l.beacon.value=r.level===9&&r.index===3&&!r.siege?1:0,this.beam.material.opacity=l.beacon.value,this.flare.position.set(u.x+Math.sin(u.yaw+.17)*1.6,u.height-.16,u.z+Math.cos(u.yaw+.17)*1.6),this.flare.material.opacity=u.flash*8,this.props.draw(u);for(let[x,[m,g]]of this.spheres.entries()){let _=r.spit[x];g.visible=m.visible=!!_,_&&(m.position.set(_.x,_.y,_.z),g.position.copy(m.position))}this.drawScatter(r),this.ember.visible=!!r.spark,r.spark?l.flareLight.value.set(r.spark.x,1.09,r.spark.z,Math.min(1,r.spark.time*1.92)*(.91+.09*Math.cos(h*43))):l.flareLight.value.w=0,r.spark&&(this.ember.position.set(r.spark.x,1,r.spark.z),this.ember.material.opacity=Math.min(1.6,r.spark.time*2));for(let x of this.markers){let m=x.item,g=m.type==="candle"&&r.items.indexOf(m)<r.index;x.model.visible=!m.upgraded&&!n&&!m.taken&&(!m.label||g||r.items.indexOf(m)>=r.index),x.light.visible=!n&&!m.taken&&(!m.label||m===r.task||g),g&&x.light.scale.setScalar(3.2+.21*Math.sin(h*5+m.z)),x.light.material.opacity=g?.96+.07*Math.sin(h*6+m.z):.67+.29*Math.sin(h*4+m.z)}if(this.glass.visible=!!r.bottle,r.bottle){let x=r.bottle,m=x.t/.72,g=1-m,_=x.x+Math.sin(x.yaw)*.56-Math.cos(x.yaw)*.217,M=x.z+Math.cos(x.yaw)*.56+Math.sin(x.yaw)*.217;this.glass.position.set(_*g+x.end.x*m,(x.height-.104)*g+.05*m+6*m*g,M*g+x.end.z*m),this.glass.rotation.set(.34+m*12,x.yaw,-.21-m*3.6,"YXZ")}r.impact?l.wash.value.set(r.impact.x,r.impact.z,r.now-r.impact.at):l.wash.value.z=9;for(let x of l.feet.value)x.z=0;r.foes.forEach((x,m)=>{let g=this.people.get(x)||this.person(x);if(g.visible=x.down<1&&nt(x,u)<(u.scoped?60:49),g.visible){let _=Math.min(1,x.down*3.8),M=Math.sin(_*Math.PI),E=Math.max(0,(x.down-.59)/.41),C=_*_*(2.8-1.8*_),R=x.heavy?.027:x.kind==="cantor"?.123:.065;g.position.set(x.x,-.055+C*.16-M*.17-E*E*.99,x.z),g.rotation.order="YXZ",g.rotation.set(.05-C*1.59-x.hit*.77+x.wind*.54+(x.charge?.29:x.cast?-.13:0),x.face,R*Math.sin(h*3+x.id)*(1-_)+x.hit*.4+C*(x.id%2?.46:-.46)),g.scale.setScalar(x.heavy?1.22:x.kind==="brine"?.94:1.04),g.material.uniforms.actor.value.set(x.step,x.freeze?0:x.anger?1:.45,x.hit+(x.cast?.54+.36*Math.sin(h*20):0),_),g.material.uniforms.strike.value=x.wind>0?Math.sin(3.14*x.wind/.54):0,m<12&&l.feet.value[m].set(x.x-Math.sin(x.face)*C*.71,x.z-Math.cos(x.face)*C*.71,.82*(1-E))}}),(this.frames%2===1||Math.abs((this.lastYaw||0)-u.yaw)>.012||this.scale>.87)&&(this.lastYaw=u.yaw,o.copy(s),o.position.y*=-1,o.rotation.x*=-1,o.rotation.z*=-1,this.floor.visible=this.drops.visible=!1,a.setRenderTarget(this.target),a.render(c,o),a.setRenderTarget(null),this.floor.visible=this.drops.visible=!0),a.render(c,s),!n&&!u.scoped&&this.weapon.draw(r,t)}};var Xc={m0:[.14,5.19,"Liv? It's Mara. Can you hear me?"],m1:[5.84,10.37,"Stay up there. I'm coming to get you."],m2:[11.32,16.08,"I'm at the station. Where's the night train?"],m3:[17.32,22.98,"You know that stupid Santa hat you made me? I'm wearing it."],m4:[23.76,29.79,"Liv, talk to me. Please. Say something."],m5:[30.89,36.05,"Got the fuel. I'm gonna light the beacon."],m6:[37.21,41.37,"Hey, little sister."],m7:[42.22,46.11,"I said I'd wear it home."],l0:[.19,5.56,"Mara? I'm in the lighthouse. The tide's coming in."],l1:[6.58,12.19,"Those things in the water\u2026 they're blind. They hear everything."],l2:[13.31,18.78,"Train's gone. Get the power back on and take the service gate."],l3:[19.72,24.03,"You kept it? After all this time?"],l4:[25.18,30,"The boat's out there. They can't see us."],l5:[31,35.74,"They're on the stairs. Mara, hurry!"],l6:[36.96,41.27,"I knew you'd come."],l7:[42.32,46.26,"Oh, that awful hat."]},Kc=[["m0","l0","m1","l1"],["m2","l2","m3","l3"],["m4","l4"],["m6","l6","l7","m7"]],Ip={mara:["The fish market's flooded. I can hear claws on the ice.","Is that the chapel bell? Liv, who\u2019s ringing it?","I can't see a thing down here. Just the brake lights.","Mum's roses. They're still growing, Liv.","I'm at the cabin. The snow's covering my tracks.","The shipyard's on fire. I can feel it through my coat.","They hung a lantern for every boat that never came back."],liv:["Get above the ice. Those little ones are fast.","Nobody. It learned to make that sound.","Look for the red valves. Don't breathe the mist.","She made me promise I'd come back to water them.","You know the path. You used to carry me up it.","Stay away from the diving suits. There's something inside.","Light one for Dad. He'd want to see you coming."]};for(let i=0;i<7;i++)Xc["ma"+i]=[6*i,6*i+5.96,Ip.mara[i]],Xc["li"+i]=[6*i,6*i+5.96,Ip.liv[i]];var Pp=[Kc[0],0,1,Kc[1],2,3,4,5,6,Kc[2],Kc[3]].map(i=>Array.isArray(i)?i:["ma"+i,"li"+i]),Lp=Xc,x_={step:[.96,.77,.2],take:[26.04,.88,.33],reload:[13.48,2.66,.43],use:[29.4,3.28,.53],snarl:[21.54,2.94,.38],groan:[16.95,2.72,.48],break:[4.97,2.1,.52],fire:[9.12,1.9,.9],strike:[31.87,.8,.72],hurt:[3.93,.85,.52],empty:[15.67,.46,.4],toss:[28.2,.68,.24],fallen:[2.97,.87,.42],wound:[4.01,.83,.31],click:[15.73,.31,.25]},Qc=class{constructor(e){this.on=e,this.files={},this.channels={},this.lastRoar=-20,this.elapsed=0,this.locked=!1}async load(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e;let t=this.ctx;this.out=t.createGain(),this.out.gain.value=this.on?.87:0,this.out.connect(t.createDynamicsCompressor()).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;await Promise.all(["storm","tide","dread","mvoice","lvoice","foley","crack","fm","fl","winter","creatures","kit","latch","seat","brass","receiver"].map(async s=>{let r=await fetch("assets/"+s+(["latch","seat","brass","receiver"].includes(s)?".wav":".mp3"));if(!r.ok)throw Error("Missing soundtrack");this.files[s]=await t.decodeAudioData(await r.arrayBuffer())}))}start(){if(!(!this.ctx||!this.files.storm)&&(this.ctx.resume().catch(()=>{}),!this.channels.tide))for(let e of["storm","tide","dread","winter"]){let t=this.ctx.createBufferSource(),n=this.ctx.createGain();n.gain.value=0,t.buffer=this.files[e],t.loop=!0,t.connect(n).connect(this.out),e==="winter"&&(t.loopEnd=67.7),t.start(0,e==="tide"?3:0),this.channels[e]=n.gain}}mute(e){this.on=e,this.ctx&&this.out.gain.setTargetAtTime(e?.87:0,this.ctx.currentTime,.035)}tick(e,t,n,s){if(!this.ctx||!this.channels.tide||(this.elapsed+=e,this.elapsed<.1))return;this.elapsed=0;let r=t==="play"?Math.max(n.danger,n.siege?.82:0):0,a=s?.58:1,o=t==="pause"?.28:t==="dead"?.12:1,c=n?.level||0,l=[2,5,6,8,10].includes(c)||t==="ending",u={tide:l?0:.55*(1-r*.94),winter:l?.61*(1-r*.88):0,storm:[3,4,2,6,5,7].includes(c)?.078:.31,dread:.48*r};t==="play"&&this.elapsedWind!==c&&(this.elapsedWind=c,this.airAt=0),t==="play"&&this.ctx.currentTime>(this.airAt||0)&&(this.airAt=this.ctx.currentTime+7+Math.random()*6,c===6&&this.fx("wind"),(c===2||c===8)&&this.fx("bell"),c===7&&this.burst(2.2,135,.43),c===4&&this.fx("steam"));for(let h in u)this.channels[h].setTargetAtTime(u[h]*a*o,this.ctx.currentTime,h==="dread"?.32:.61)}clip(e,t,n,s,r=1,a=0,o=!1){let c=this.ctx;if(!c||!this.files[e])return;let l=c.createBufferSource(),u=c.createGain(),h=l;if(l.buffer=this.files[e],l.playbackRate.value=r,o){let p=c.createBiquadFilter(),b=c.createBiquadFilter();p.type="highpass",p.frequency.value=290,b.type="lowpass",b.frequency.value=3600,h=h.connect(p).connect(b)}if(a&&c.createStereoPanner){let p=c.createStereoPanner();p.pan.value=a,h=h.connect(p)}let f=c.currentTime;return u.gain.setValueAtTime(0,f),u.gain.linearRampToValueAtTime(s,f+Math.min(.009,n/r*.15)),u.gain.setValueAtTime(s,f+n/r-Math.min(.095,.35*n/r)),u.gain.linearRampToValueAtTime(0,f+n/r),h.connect(u).connect(this.out),l.start(f,t,n),l}stopLine(){this.talk&&(this.talk.stop(),this.talk=null)}speak(e){this.stopLine();let[t,n]=Xc[e],s=e[0]==="l"&&(e[1]==="i"||+e[1]<6);s&&(this.burst(.09,2200,.085),this.fx("receiver")),this.talk=this.clip(e.length>2?"f"+e[0]:e[0]+"voice",t,n-t,s?1.05:.95,1,0,s)}burst(e,t,n,s=0){let r=this.ctx;if(!r)return;let a=r.createBufferSource(),o=r.createBiquadFilter(),c=r.createGain();a.buffer=this.noise,o.type="lowpass",o.frequency.value=t;let l=r.currentTime+s;c.gain.setValueAtTime(n,l),c.gain.exponentialRampToValueAtTime(1e-4,l+e),a.connect(o).connect(c).connect(this.out),a.start(l,0,e)}fx(e,t,n){if(!this.ctx||!this.on)return;let s=this.ctx.currentTime,r={skitter:[0,1.46,.32],cantor:[5,3.35,.18],brine:[10,3.5,.33],diver:[15,2.95,.68],bell:[19.95,4.7,.32],steam:[25,3.25,.22],wind:[35,4.9,.47]}[e];if(["seat","latch","brass","receiver"].includes(e)){let f=this.files[e];if(!f)return;let p={latch:.96,seat:.74,brass:1.09,receiver:1}[e]*(n===1?.88:n===4?.73:1);this.clip(e,0,f.duration,e==="receiver"?.125:e==="brass"?.106:.33,p,e==="brass"?.36:-.13);return}if(e==="fallwater"){let f=Dt(4/(1+nt(n,t)),.18,1),p=Dt(Math.sin(Zt(t,n)-t.yaw),-.9,.9);this.clip("foley",.96,.77,.41*f,.73,p),this.burst(.41,376,.26*f);return}if(e==="warn"){this.burst(.27,445,.24);return}if(r){let f=t&&n?Dt(5/(1+nt(n,t)),.33,1):1;this.clip("creatures",r[0],r[1],r[2]*f,.9+Math.random()*.12,t&&n?Math.sin(Zt(t,n)-t.yaw)*.89:0);return}if(e==="thunder"){this.burst(1.83,142,.67,.7),this.burst(1.7,83,.78,1.12);return}if(e==="switchgun"){this.clip("foley",13.5,.41,.34,1.34);return}if(e==="fire"&&n){this.clip("kit",(n-1)*6,[0,3.7,3.7,1.2,4.6][n],n===3?.57:.79,.96+Math.random()*.06),n===3?this.burst(.19,3300,.127):(this.burst(.78,n===2?560:241,.66),this.burst(.29,1960,.34));return}if(e==="fire"){this.burst(.85,413,.94),this.burst(.33,3600,.58),this.burst(.77,223,.43,.155),this.clip("crack",0,2.51,.84,.94+Math.random()*.1);return}if(e==="step"&&this.burst(.29,3100,t.low?.02:.069,.05),e==="dead"){this.burst(1.9,194,1.12);return}let a=x_[e];if(!a)return;let[o,c,l]=a,u=.94+Math.random()*.12,h=0;if(["groan","snarl","break","fallen","wound"].includes(e)&&n&&(h=Dt(Math.sin(Zt(t,n)-t.yaw),-.85,.85),l*=Dt(4/(1+nt(n,t)),.22,1),e==="snarl"||e==="groan")){if(s-this.lastRoar<1.9)return;this.lastRoar=s,u=.75+Math.random()*.26}e==="reload"&&(u=1.63,l*=t.equipped===3?.2:.6),e==="step"&&(l*=t.low?.31:.7,u=1.23+Math.random()*.19),this.clip("foley",o,c,l,u,h)}};var de=i=>document.getElementById(i);function vu(i,e){let t=de(i).querySelector("use");t.getAttribute("href")!=="#"+e&&t.setAttribute("href","#"+e)}function __(){let i=de("word").getContext("2d"),e=Hn(57),t={T:"M0 0H56V18H37V100H18V18H0Z",H:"M0 0H18V39H38V0H56V100H38V57H18V100H0Z",D:"M0 0H33Q56 0 56 23V76Q56 100 33 100H0ZM18 17V83H29Q38 83 38 74V26Q38 17 29 17Z",R:"M0 0H34Q56 0 56 22V41Q56 54 45 58L57 100H38L27 62H18V100H0ZM18 17V46H29Q38 46 38 38V25Q38 17 29 17Z",O:"M0 21Q0 -1 27 -1Q56 -1 56 21V79Q56 101 28 101Q0 101 0 79ZM18 25V75Q18 84 28 84Q38 84 38 75V25Q38 16 28 16Q18 16 18 25Z",W:"M0 0H17L21 68L30 0H44L53 67L57 0H74L64 100H45L37 43L29 100H10Z",N:"M0 100V0H17L40 58V0H56V100H39L16 43V100Z",E:"M0 0H50V17H18V40H45V57H18V83H50V100H0Z",M:"M0 100V0H22L35 56L48 0H70V100H53V38L42 80H28L17 38V100Z",I:"M0 0H19V100H0Z",L:"M0 0H18V83H49V100H0Z"};function n(a,o,c,l,u,h){i.save(),i.translate(o,c),i.scale(l,u);for(let f of a)i.fill(new Path2D(t[f]),"evenodd"),i.translate(({W:74,M:70,I:19,L:49,E:50}[f]||56)+h,0);i.restore()}i.fillStyle="#f4efdd",n("THE",5,2,1.09,.78,11),n("DROWNED",3,104,2.403,2.17,6),n("MILE",3,344,2.403,2.21,6),i.fillStyle="#cda661",i.fillRect(238,44,836,4),i.fillRect(550,473,525,4),i.fillStyle="#f3e9d3",i.beginPath(),i.moveTo(763,459),i.lineTo(834,459),i.lineTo(823,472),i.lineTo(771,472),i.fill(),i.fillRect(785,444,23,15),i.fillRect(796,419,3,28),i.fillRect(777,453,46,2),i.globalCompositeOperation="destination-out";for(let a=0;a<24e3;a++)i.fillStyle="rgba(0,0,0,"+e(.68)+")",i.fillRect(e(1080),e(570),.5+e(2.3),e(3.6));for(let a=0;a<275;a++){let o=e(1080),c=e(570);i.fillStyle="rgba(0,0,0,"+e(.95)+")";for(let l=0;l<20;l++)i.fillRect(o+e(11),c+e(8),e(3),e(4))}i.globalCompositeOperation="source-over";let s=document.createElement("canvas");s.width=s.height=160;let r=s.getContext("2d");for(let a=0;a<25600;a++){let o=Math.floor(e(255));r.fillStyle="rgb("+o+","+o+","+o+")",r.fillRect(a%160,Math.floor(a/160),1,1)}de("grain").style.backgroundImage="url("+s.toDataURL()+")"}var Jc=class{constructor(){__(),this.c=de("fx").getContext("2d"),this.size(),this.msgTime=0,this.aim=0,this.cue=0,this.hit=0,this.rain=[];let e=Hn(64);for(let t=0;t<186;t++)this.rain.push([e(),e(),.3+e(.78)])}size(){let e=Math.min(devicePixelRatio||1,1.65,1660/innerWidth);de("fx").width=innerWidth*e,de("fx").height=innerHeight*e,this.c.setTransform(e,0,0,e,0,0)}message(e,t=2){this.msgTime=t,de("toast").textContent=e}line(e){de("sub").hidden=!e,e&&(de("sub").firstElementChild.textContent=e.id.startsWith("l")?"LIV":"MARA",de("sub").lastElementChild.textContent=e.text)}ambient(e,t,n=!1){let s=this.c,r=innerWidth,a=innerHeight;if(s.clearRect(0,0,r,a),!t){s.beginPath();for(let[o,c,l]of this.rain){let u=(o-e*.073*l%1+1)%1*r,h=(c+e*.67*l)%1*a;s.moveTo(u,h),s.lineTo(u+l*2,h-12*l)}s.strokeStyle=n?"#d8eeeb14":"#d8eeeb33",s.lineWidth=.84,s.stroke()}}play(e,t,n,s,r){let a=this.c,o=innerWidth,c=innerHeight,l=e.p,u=e.now,h=Dt(c/425,.84,1.85);a.clearRect(0,0,o,c),[0,1,9].includes(e.level)&&!s&&this.ambient(u,!1,!0),this.msgTime-=n,this.hit-=n,this.cue-=n,this.msgTime<=0&&(de("toast").textContent=""),de("task").firstElementChild.textContent=e.label,de("health").firstElementChild.style.width=l.hp+"%",de("health").firstElementChild.style.background=l.hp<36?"#fe7657":"",de("damage").style.opacity=Dt(l.hurt*1.55+(l.hp<32?.28+.09*Math.sin(u*5):0),0,1),de("low").classList.toggle("pressed",l.low),de("ear").lastElementChild.textContent=e.threat>.2?"Hunted":l.low?"Quiet":l.speed>1?"Moving":"Still";let f=de("ear");for(let m=0;m<7;m++){let g=f.children[m];g.style.height=(.22+.73*e.noise*Math.abs(Math.sin(m*.84+u*9)))*h*13+"px",g.style.background=e.danger>.16?"#ff9364":e.noise*7>=m?"white":"#ffffff87"}de("ammo").querySelector("b").textContent=l.rounds,de("ammo").querySelector("span").textContent=l.reload?"\xB7\xB7\xB7":"/ "+String(l.reserve).padStart(2,"0"),de("heal").lastElementChild.textContent=l.meds,de("throw").lastElementChild.textContent=l.glass;let p=e.target(),b=p&&nt(l,p)<2.05;if(vu("attack",b?"knife":"aim"),de("attack").style.borderColor=p?"#ffbb78":"",de("scope").hidden=l.equipped!==2,de("scope").classList.toggle("pressed",!!l.scoped),de("swap").hidden=e.rack.length<2,de("swap").textContent=e.gun.short+" \u21C4",a.save(),a.translate(o/2,c/2),a.scale(h,h),l.scoped){let m=c*.444/h,g=a.createRadialGradient(0,0,m*.69,0,0,m*1.01);g.addColorStop(0,"#20352b04"),g.addColorStop(.93,"#06141373"),g.addColorStop(1,"#010805ea"),a.fillStyle=g,a.fillRect(-o,-c,o*2,c*2),a.strokeStyle="#160e0bf0",a.lineWidth=3,a.beginPath(),a.arc(0,0,m,0,It),a.stroke(),a.fillStyle="#120f0ceb";for(let _=0;_<4;_++){a.rotate(Math.PI/2),a.fillRect(6,-.72,m-7,1.44),a.fillRect(m*.54,-2,m*.46,4);for(let M=1;M<6;M++)a.fillRect(M*m/11,-(M%2?3:5),1.32,M%2?6:10)}}a.shadowColor="#071615",a.shadowBlur=3,a.lineWidth=1.3,a.strokeStyle=p?"#ffd07c":"#fffcefdf";for(let m=0;m<4;m++){a.rotate(Math.PI/2);let g=l.equipped===1?16:p?5:8;a.beginPath(),a.moveTo(g,0),a.lineTo(g+5+l.flash*60,0),a.stroke()}if(a.fillStyle=p?"#ffd07c":"#fff",a.fillRect(-1,-1,2,2),this.hit>0){a.rotate(Math.PI/4);for(let m=0;m<4;m++)a.rotate(Math.PI/2),a.fillStyle="#f49068",a.fillRect(8,0,7,2)}if(l.reload>0&&(a.strokeStyle="#eadabe",a.beginPath(),a.arc(0,0,19,-1.57,-1.57+It*(1-l.reload/e.gun.reload)),a.stroke()),a.restore(),l.flash>0){let m=t.weapon.tip,g=(1+m.x)*o*.5,_=(1-m.y)*c*.5;l.scoped&&(g=o*.5,_=c*.5);let M=a.createRadialGradient(g,_,0,g,_,c*.21);M.addColorStop(0,"#fffce7"),M.addColorStop(.11,"#ffb252"),M.addColorStop(1,"#ff832000"),a.globalAlpha=l.flash*8,a.fillStyle=M,a.fillRect(0,0,o,c),a.globalAlpha=1}a.save(),a.shadowColor="#08130c",a.shadowBlur=5;for(let m of t.markers){let g=m.item;if(g.taken||g.label||nt(l,g)>9.5||!e.clear(l,g))continue;let _=t.project(g.x,m.up+.26,g.z);_.front&&(a.fillStyle="#fff8dd",a.textAlign="center",a.font="bold "+10*h+"px sans-serif",a.fillText({note:"LETTER",ammo:"ROUNDS",health:"DRESSING",bottle:"BOTTLES"}[g.type],_.x,_.y))}if(e.task&&!e.siege){let m=t.project(e.task.x,1.92,e.task.z),g=nt(l,e.task),_=Xn(Zt(l,e.task)-l.yaw),M=!m.front||m.x<.09*o||m.x>.91*o;de("goal").textContent=(M&&_<0?"\u25C0  ":"")+Math.ceil(g)+" M"+(M&&_>0?"  \u25B6":""),e.near||(a.translate(M?_<0?32*h:o-32*h:m.x,M?c*.43:Dt(m.y-18*h,c*.22,c*.72)),a.scale(h,h),a.strokeStyle="#ffcf7d",a.lineWidth=2,a.fillStyle="#0008",M?(a.scale(Math.sign(_),1),a.beginPath(),a.moveTo(-5,-9),a.lineTo(5,0),a.lineTo(-5,9),a.stroke()):(a.rotate(Math.PI/4),a.fillRect(-7,-7,14,14),a.strokeRect(-7,-7,14,14),a.fillStyle="#ffcf7d",a.fillRect(-2,-2,4,4)))}else e.siege&&(de("goal").textContent=Math.ceil(e.siege)+" S");a.restore();for(let m of e.foes){if(m.hp<=0)continue;if(m.cast>0||m.charge>0||m.recover>0){let _=t.project(m.x,m.heavy?2.3:2.1,m.z);_.front&&e.clear(l,m,0,1)&&(a.save(),a.textAlign="center",a.font="bold "+12*h+"px sans-serif",a.shadowColor="black",a.shadowBlur=4,a.fillStyle=m.recover?"#a9ffed":m.kind==="brine"?"#b4fa5c":"#ff9e63",a.fillText(m.recover?"STUNNED":m.heavy?"DODGE":m.kind==="brine"?"SPIT":"CALLING",_.x,Dt(_.y-4*h,c*.22,c*.65)),a.restore())}if(!m.anger||nt(m,l)>15)continue;let g=Xn(Zt(l,m)-l.yaw);Math.abs(g)<.75&&e.clear(l,m)||(a.save(),a.translate(o*.5,c*.5),a.rotate(g),a.beginPath(),a.arc(0,0,c*.24,-1.71,-1.43),a.lineWidth=3*h,a.strokeStyle="#ff8558c4",a.stroke(),a.restore())}de("interact").hidden=!e.near,e.near&&(de("interact").textContent=(r?"[E]  ":"")+(e.level===0&&e.task.type==="switch"?"Release lock":Ku[e.task.type]));let x="";e.level===0&&!e.index&&(l.z<6?x=r?"WASD to move  \xB7  Drag to look":"Left thumb to move  \xB7  Right thumb to look":l.z<12?x=r?"C to sneak  \xB7  B to throw a bottle":"Tap crouch to quiet your steps":!e.stats.shots&&l.z<20&&(x=r?"Space to fire  \xB7  R to reload":"Aim at a threat and tap the crosshair")),(e.near||!de("sub").hidden)&&(x=""),de("tip").textContent=x}};var kp="corentis.drowned.43",Re={on:!0,assist:!1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,story:null},Mu=!0;try{let i=localStorage.getItem(kp);if(i)Object.assign(Re,JSON.parse(i));else{let e=JSON.parse(localStorage.getItem("corentis.drowned.1")||"{}");Object.assign(Re,e,{story:qu(e.story)})}}catch{Mu=!1}Re.best=Math.max(Re.best||0,Re.story?.classic?0:Re.story?.stage||0);function Ji(){try{localStorage.setItem(kp,JSON.stringify(Re))}catch{Mu=!1}}var xt=new Jc,lt=new Qc(Re.on),Pe,gt,Tt="title",yu=0,Ms=0,$c=0,qn=null,Xi=-1,Np=0;var v_,Li=null,Wn=null,vr=navigator.maxTouchPoints===0,Ca=0,Ia=0,tl=new Set,jc=0;var vn=null,ys=!1,Ra=0,Yc=0,Qi=null,_n=null,el="px",Fp=()=>matchMedia("(orientation:portrait)").matches,y_=i=>{de("loading").firstElementChild.style.width=Math.round(i*100)+"%"},Up=()=>{tl.clear(),Li=Wn=null,Ca=Ia=0;let i=de("stick");i.style.left=i.style.top=i.style.bottom=i.firstElementChild.style.transform=""};function Pa(){let i=Re.story,e=i?.stage===10;de("chapters").hidden=!ys||!Re.best,de("start").firstElementChild.textContent=ys?i&&!e?"Continue":e?"Play again":"Begin":"Loading",de("reset").hidden=!ys||!i||e,de("loading").hidden=ys,de("start").disabled=!ys,vu("sound",Re.on?"volume":"quiet")}var yn=de("face");function Op(){yn.pause(),yn.hidden=!0}function Kt(i,e="mara"){Op(),Tt=i,Ms=0,Up(),document.body.dataset.mode=i,de("still").style.backgroundImage="url(assets/"+e+".webp)",de("still").style.backgroundPosition=e==="rail"?"20% 50%":e==="home"?"50% 45%":"75% 39%",de("still").hidden=!!Pe&&["play","pause","dead","note","guideGame","replay"].includes(i),de("title").hidden=i!=="title",de("hud").hidden=i!=="play",de("cinema").hidden=i!=="cut",de("panel").hidden=["play","title","cut"].includes(i),de("damage").style.opacity=0,de("fx").getContext("2d").clearRect(0,0,innerWidth,innerHeight),xt.line(null),i!=="play"&&i!=="cut"&&(lt.stopLine(),qn=null),i==="title"&&Pa()}function Bi(i,e,t,n,s=!1){let r=de("panel");r.innerHTML="<small>"+i+"</small><h2>"+e+"</h2>"+t;let a=document.createElement("div");a.className="actions";for(let[o,c]of n){let l=document.createElement("button");l.textContent=o,a.firstChild||(l.className="primary"),l.onclick=()=>{lt.fx("click"),c()},a.append(l)}if(s){let o=document.createElement("div");o.className="options";for(let[c,l]of[["on","Audio"],["assist","Story assist"],["reduced","Reduce motion"]]){let u=document.createElement("button"),h=()=>{u.textContent=l+"   "+(Re[c]?"On":"Off"),u.classList.toggle("accent",Re[c]),u.setAttribute("aria-pressed",String(Re[c]))};h(),u.onclick=()=>{Re[c]=!Re[c],h(),Ji(),c==="on"&&(lt.start(),lt.mute(Re.on),Pa()),Pe&&(Pe.assist=Re.assist)},o.append(u)}r.append(o)}r.append(a)}function zp(i=!1){Kt(i?"guideGame":"guide"),Bi("Field guide","Crossing the mile",'<div class="manual">'+(vr?["Move with WASD. Drag to look or use the arrow keys. Hold Shift to run. E uses the gold marker.","C toggles crouch. B throws a bottle towards the crosshair. A noise draws the blind to its source.","Space fires or strikes up close. R reloads. Q or 1\u20135 switches weapons. Z toggles the scope.","Walk over supplies. H uses a dressing. Esc pauses. Story assist adds aim support and reduces damage."]:["Move with your left thumb. Drag with your right to look. Follow the amber diamond and tap the prompt.","Tap the crouching figure for quiet steps. Throw a bottle to lead the blind away from your route.","Tap the crosshair to shoot or strike. Tap rounds to reload. Tap the weapon name to switch. 2.5\xD7 toggles the rifle scope.","Walk over supplies. Tap the cross to heal. Story assist widens aim support and reduces damage."]).map((t,n)=>"<div><b>"+["Find Liv","Listen","Fight","Survive"][n]+"</b>"+t+"</div>").join("")+"</div>",[["Back",()=>i?La():Kt("title")]],!0)}function La(){Kt("pause"),Bi("Chapter "+Pe.c.number+"   /   "+Pe.c.time,Pe.c.name,"<p>"+Pe.label+" \xB7 "+Pe.stats.notes.length+" / 10 letters</p>",[["Resume",wu],["Guide",()=>zp(!0)],...Pe.rack.length>1?[["Weapons",M_]]:[],["Restart",()=>Gp(!1)],["Main menu",()=>Kt("title")]],!0)}function M_(){Kt("guideGame"),Bi("Choose weapon","Field kit","<p>Tap a weapon to equip it. Each has its own ammunition.</p>",Pe.rack.map(i=>[i.short+"  "+(i===Pe.gun?Pe.p.rounds+Pe.p.reserve:i.rounds+i.reserve),()=>{Pe.equip(i.key),wu()}]).concat([["Back",La]]))}function wu(){lt.start(),Kt("play")}function Gp(i){Kt(i?"restart":"replay"),Bi("Confirm",i?"Start again?":"Restart this chapter?","<p>"+(i?"Your current progress will be replaced.":"You will lose your current chapter checkpoint.")+"</p>",[["Cancel",()=>i?Kt("title"):La()],["Restart",()=>{if(i)Eu(!0);else{let e=Pe.stats.notes.filter(t=>t<Pe.level);Re.story={...Sr(),...Re.story.entry||{},stage:Pe.level,notes:e},Ji(),nl()}}]])}function w_(){Kt("ending","rescue");let i=Re.story,e=Math.round(i.time),t=Math.floor(e/60)+"m "+e%60+"s";Bi("Lantern Point  /  First light","Home.","<p>By dawn, the boat was close enough for Liv to read the name of their street on its hull.</p><p>"+t+"  \xB7  "+i.shots+(i.shots===1?" shot":" shots")+"  \xB7  "+i.notes.length+" of 10 letters<br>"+(i.kills===0?"You crossed without taking a life.":i.kills+" drowned put to rest.")+"</p>",[["Main menu",()=>Kt("title")]])}function Vp(i){let[e,t,n]=Lp[i];qn={id:i,text:n,left:t-e+.28},lt.speak(i),xt.line(qn)}function Hp(i){let e=new wr(i,Re.assist,t=>{t==="thunder"&&lt.fx(t)});return e.arrival={...e.p},gt.setup(e),e}function Su(i){Xi=i,Np=0,_n=null,Qi=null;let e=ws[i];Kt("cut",e?.photo||(e?"rail":"home")),e&&(Qi=vn?.level===i&&vn.index===0&&!Re.story.index?vn:Hp(Re.story),vn=null,e.photo?gt.draw(0,Re.reduced,!0):Wp("ma"));let t=de("slate");t.firstElementChild.textContent=e?"Chapter   "+e.number+"     /     "+e.time:"25 December   /   06.19",t.querySelector("h2").textContent=e?.name||"First light",t.lastElementChild.textContent=e?.place||"Lantern Point",t.style.opacity=1,lt.stopLine(),qn=null;let n=ws[i+1]?.photo||"home";for(let s of[n,...i===3?["liv","knit"]:i===10?["rescue"]:["liv"]]){let r=new Image;r.src="assets/"+s+".webp"}i===10&&lt.ctx&&lt.burst(1.1,300,.22)}function Wp(i){let t={m0:"mara",l0:"liv",m1:"street",l1:"listener",m2:"rail",l2:"platform",m3:"knit",l3:"liv",m4:"coast",l4:"harbour",m6:"home",l6:"home",l7:"home",m7:"rescue"}[i]||(i[0]==="m"?"establish":"tracking");Op(),["street","listener","platform","harbour","establish","tracking"].includes(t)?(_n={key:t,at:Ms},de("still").hidden=!0):(_n=null,de("still").hidden=!1,de("still").style.backgroundImage="url(assets/"+t+".webp)",["m0","l0","l3","m4"].includes(i)&&!Re.reduced&&(yn.src="assets/"+i+".mp4",yn.muted=!0,yn.style.objectPosition=t==="liv"?"23% center":"75% 39%",yn.play().then(()=>{Tt==="cut"&&qn?.id===i&&(yn.hidden=!1)}).catch(()=>{})),de("still").style.backgroundPosition=t==="liv"||t==="rail"?"23% center":t==="home"?"center":"75% 39%")}function S_(i){let e=Qi,t=e.p,n=Re.reduced?1.1:Ms-_n.at;if(_n.key==="establish"&&Object.assign(t,{x:-1.35+.42*n,z:1.7+n*.61,yaw:.12-.038*n,height:.77+n*.19,pitch:Xi===2?.25:.09}),_n.key==="tracking"){let s=e.foes[0];Object.assign(t,{x:s.x-.85+.29*n,z:s.z-6+n*.54,yaw:.115-.042*n,height:.74+.042*n,pitch:s.kind==="skitter"?.018:.17})}_n.key==="street"&&Object.assign(t,{x:-1.54+n*.28,z:4+n*.62,yaw:.104-.031*n,height:.86+.16*n,pitch:.009}),_n.key==="listener"&&Object.assign(t,{x:1.58-n*.125,z:15.84+n*.39,yaw:.083+n*.034,height:1.12,pitch:.083}),_n.key==="platform"&&Object.assign(t,{x:-1.9+n*.46,z:4+n*.8,yaw:.15-n*.056,height:1.2,pitch:.09}),_n.key==="harbour"&&Object.assign(t,{x:-4.7+n*.35,z:66+n*.86,yaw:.205-.014*n,height:1.46,pitch:.295}),e.now+=i;for(let s of e.foes)s.step+=i*1.95,s.face=Math.PI+.38*Math.cos(s.step*.51);gt.draw(i,Re.reduced,!0)}function Tu(){lt.stopLine(),qn=null,xt.line(null),Xi===10?w_():nl()}function Eu(i){if(!ys)return;i&&(vn=null),lt.start(),lt.fx("click");let e=!i&&Re.story&&Re.story.stage<10;e||(Re.story=Sr(),Ji()),e&&Re.story.index>0?nl():Su(Re.story.stage)}function Bp(i,e){if(i==="msg"){xt.message(e);return}if(i==="voice"){Vp(e);return}if(i==="note"){v_=e,Kt("note"),lt.fx("take"),Bi("Recovered letter   /   "+Pe.c.name,e.title,'<p class="letter">'+e.body+"</p>",[["Keep letter",wu]]);return}if(i==="save"){Re.story=e,Ji(),xt.message(Mu?"Checkpoint saved":"Checkpoint in memory");return}if(i==="next"){e.entry={...e},delete e.entry.entry,Re.story=e,Re.best=Math.max(Re.best,e.stage),Ji(),Su(e.stage);return}i==="take"&&xt.message(e),i==="fire"&&(gt.kick=1,gt.shake=e===1?.46:e===3?.095:.25),i==="switchgun"&&(xt.cue=.21,gt.kick=0),(i==="strike"||i==="toss"||i==="use")&&(xt.cue=.51),(i==="wound"||i==="fallen")&&(xt.hit=.21),i==="hurt"&&(gt.shake=.88),i==="lit"&&(gt.light=.75),i==="empty"&&xt.message("No rounds \xB7 use the blade up close"),i==="dead"&&(Kt("dead"),Re.story.falls++,Ji(),Bi(Pe.c.name,"Lost to the tide","<p>Break a bottle away from your route, then crouch and slip past.</p>",[["Retry checkpoint",nl],["Main menu",()=>Kt("title")]],!0)),lt.fx(i,Pe.p,e)}function nl(){if(vn&&vn.level===Re.story.stage&&vn.index===Re.story.index&&(Qi=vn),vn=null,Qi&&Qi.level===Re.story.stage){Pe=Qi,Pe.p=Pe.arrival,Pe.now=0,Pe.emit=Bp,Pe.assist=Re.assist;for(let i of Pe.foes)i.step=i.id,i.face=Math.PI;gt.frames=0,gt.light=0,gt.stormAt=Pe.level===9?2.4:9}else Pe=new wr(Re.story,Re.assist,Bp),gt.setup(Pe);Yc=Ra=0,Qi=null,_n=null,xt.msgTime=0,xt.hit=0,xt.cue=0,jc=0,Kt("play"),gt.draw(0,Re.reduced),!Pe.index&&Pe.level===0&&xt.message("Find Liv before high tide",2.7),Pe.unlock&&xt.message("New \xB7 "+Pe.gun.name+" \xB7 "+Pe.gun.tip,4),Pe.level===9&&Pe.index===3&&xt.message("Keep moving until the light comes on",3),$c=performance.now()}var Zc={scope:()=>{Pe.gun.key===2&&(Pe.p.scoped=!Pe.p.scoped,lt.fx("switchgun",Pe.p))},swap:()=>Pe.equip(),attack:()=>Pe.fire(),throw:()=>Pe.throw(),heal:()=>Pe.heal(),ammo:()=>Pe.reload(),low:()=>{Pe.p.low=!Pe.p.low,xt.message(Pe.p.low?"Crouching \xB7 quiet steps":"Standing",1.3)},interact:()=>Pe.use(),pause:La};for(let i in Zc){let e=de(i),t=-1/0;e.addEventListener("pointerdown",n=>{Tt!=="play"||n.pointerType==="mouse"||(n.preventDefault(),n.stopPropagation(),t=performance.now(),vr=!1,Zc[i]())}),e.addEventListener("click",n=>{n.preventDefault(),!(Tt!=="play"||n.pointerType==="touch"||n.pointerType==="pen")&&(n.detail&&performance.now()-t<1200&&n.pointerType!=="mouse"||Zc[i]())})}de("start").onclick=()=>Eu(!1);de("skip").onclick=Tu;de("reset").onclick=()=>Gp(!0);de("guide").onclick=()=>zp(!1);de("sound").onclick=()=>{Re.on=!Re.on,lt.mute(Re.on),Re.on&&lt.start(),Pa(),Ji()};document.documentElement.requestFullscreen||(de("expand").hidden=!0);de("expand").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};function qp(i,e){let t=de("stick"),n=t.offsetWidth*.42,s=i-Li.x,r=e-Li.y,a=Math.max(n,Math.hypot(s,r));Ca=s/a,Ia=-r/a,t.firstElementChild.style.transform="translate("+Ca*n+el+","+-Ia*n+el+")"}function T_(i){if(!Wn||Wn.id!==i.pointerId)return;let e=Pe.p,t=(i.pointerType==="mouse"?1.93:2.53)/innerHeight/(e.scoped?2.5:1);e.yaw=Xn(e.yaw+(i.clientX-Wn.x)*t),e.pitch=Dt(e.pitch-(i.clientY-Wn.y)*t*.64,-1.12,1.16),Wn.x=i.clientX,Wn.y=i.clientY}window.addEventListener("pointerdown",i=>{if(i.pointerType==="touch"&&(vr=!1),Tt!=="play"||i.target.closest("button"))return;i.preventDefault(),document.body.setPointerCapture(i.pointerId);let e=i.clientX,t=i.clientY;if(i.button===2){Pe.fire();return}if(!Li&&i.pointerType!=="mouse"&&e<innerWidth*.45){Li={id:i.pointerId,x:e,y:t};let n=de("stick"),s=n.offsetWidth*.5,r=de("safe").getBoundingClientRect();n.style.left=e-s-r.left+el,n.style.top=t-s-r.top+el,n.style.bottom="auto",qp(e,t)}else Wn||(Wn={id:i.pointerId,x:e,y:t})});window.addEventListener("pointermove",i=>{Tt==="play"&&(Li&&i.pointerId===Li.id?qp(i.clientX,i.clientY):T_(i))});function E_(i){if(Wn?.id===i.pointerId&&(Wn=null),Li?.id===i.pointerId){Li=null,Ca=Ia=0;let e=de("stick");e.style.left=e.style.top=e.style.bottom=e.firstElementChild.style.transform=""}}for(let i of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(i,E_);window.addEventListener("contextmenu",i=>i.preventDefault());de("chapters").onclick=()=>{Kt("choose");let i=ws.filter((e,t)=>t<=Re.best);Bi("Revisit an unlocked chapter","The crossing","",i.map(e=>[e.number+"   "+e.name,()=>{Bi("Chapter "+e.number,e.name,"<p>Start here with a fresh kit? This replaces your active checkpoint.</p>",[["Cancel",()=>Kt("title")],["Start",()=>{vn=null,Re.story={...Sr(),stage:e.id},Ji(),lt.start(),Su(e.id)}]])}]).concat([["Back",()=>Kt("title")]]))};var Dp={KeyZ:"scope",KeyQ:"swap",Space:"attack",KeyF:"attack",KeyC:"low",KeyB:"throw",KeyH:"heal",KeyR:"ammo",KeyE:"interact",Escape:"pause",KeyP:"pause"};window.addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||i.altKey||i.code!=="Tab"&&(vr=!0,!(i.target.closest("button")&&i.code==="Enter"&&Tt!=="play")&&((i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault(),!i.repeat&&(Tt==="play"?(tl.add(i.code),/^Digit[1-5]$/.test(i.code)&&Pe.equip(Number(i.code.slice(-1))-1),Dp[i.code]&&(i.preventDefault(),Zc[Dp[i.code]]())):Tt==="cut"&&["Space","Escape","Enter"].includes(i.code)?Tu():Tt==="title"&&(i.code==="Enter"||i.code==="Space")?Eu(!1):["Enter","Escape"].includes(i.code)&&de("panel").querySelector(".primary")?.click())))});window.addEventListener("keyup",i=>tl.delete(i.code));function Ru(){Up(),Tt==="play"&&La()}window.addEventListener("blur",Ru);document.addEventListener("visibilitychange",()=>{document.hidden?(yn.pause(),Ru(),lt.ctx?.suspend().catch(()=>{})):(yn.hidden||yn.play().catch(()=>{}),lt.ctx?.resume().catch(()=>{}),$c=performance.now())});window.addEventListener("resize",()=>{xt.size(),gt?.resize(),Fp()?(yn.pause(),Ru(),lt.ctx?.suspend().catch(()=>{})):Tt==="cut"&&(yn.hidden||yn.play().catch(()=>{}),lt.ctx?.resume().catch(()=>{}))});var Pi=i=>tl.has(i)?1:0;function Kp(i){let e=(i-$c)*.001,t=Dt(e,0,.1);if($c=i,!Fp()&&!document.hidden){if(yu+=t,Ms+=t,qn&&(qn.left-=t)<=0&&(qn=null,xt.line(null)),Tt==="play"){let n={x:Ca+Pi("KeyD")-Pi("KeyA"),z:Ia+Pi("KeyW")-Pi("KeyS"),sprint:Pi("ShiftLeft"),turn:(Pi("ArrowRight")-Pi("ArrowLeft"))*2.04,tilt:(Pi("ArrowUp")-Pi("ArrowDown"))*1.12};for(jc+=t;jc>=1/60&&Tt==="play";)Pe.update(1/60,n),jc-=1/60;if(Tt==="play"&&(gt.draw(t,Re.reduced),xt.play(Pe,gt,t,Re.reduced,vr),Ms>.6&&e>0&&(Ra+=e,Yc++,Ra>2.3))){let s=Yc/Ra;Yc=Ra=0;let r=Dt(gt.scale+(s<29?-.13:s>55?.05:0),.57,1);r!==gt.scale&&(gt.scale=r,gt.resize())}}else if(Tt==="cut"){if(Ms>.55&&!qn){let n=Pp[Xi][Np++];n?(Wp(n),Vp(n)):Tu()}de("slate").style.opacity=Ms>4.9?0:1,Tt==="cut"&&_n&&S_(t),Tt==="cut"&&(Xi===0||Xi===9)&&!_n&&xt.ambient(yu,Re.reduced)}else Tt==="title"&&xt.ambient(yu,Re.reduced,!0);lt.tick(t,Tt,Tt==="cut"?ws[Xi]?{level:Xi}:{level:10}:Pe,!!qn)}requestAnimationFrame(Kp)}async function R_(){Pa();try{gt=new qc(de("world")),gt.resize(),requestAnimationFrame(Kp);let i=0,e=0,t=()=>y_(.06+.54*i+.4*e),n=async c=>{let l=new Image;l.src="assets/"+c+".webp",await l.decode()},s=lt.load().catch(()=>{de("phones").textContent="Audio unavailable \xB7 captions on",lt.on=!1,lt.files={}});await Promise.all([gt.load(c=>{i=c,t()}),s.then(()=>{e=1,t()}),n("mara")]);let r=Re.story?.stage<10?Re.story:Sr();vn=Hp(r),gt.draw(0,Re.reduced,!1);let a=de("hud"),o=de("fx");a.inert=!0,a.hidden=!1,a.style.opacity=o.style.opacity=".005",xt.play(vn,gt,0,Re.reduced,vr),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),xt.c.clearRect(0,0,innerWidth,innerHeight),a.hidden=!0,a.inert=!1,a.style.opacity=o.style.opacity="",ys=!0,Pa()}catch(i){console.error(i),de("phones").textContent="Could not load the game. Check your connection and enable WebGL 2.",de("start").firstElementChild.textContent="Retry",de("start").disabled=!1,de("start").onclick=()=>location.reload()}}R_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
