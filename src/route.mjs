// The original three checkpoints map to the same physical places on the longer route.
export const originalStops=[0,3,9,10];
export const traits={
 listener:{name:"Listener",hp:2,pace:2.78,hearing:1,tip:"Crouch before you get close."},
 skitter:{name:"Skitter",hp:1,pace:4.35,hearing:.87,tip:"Low and fast. Aim low or strike."},
 cantor:{name:"Cantor",hp:2,pace:1.68,hearing:1.34,tip:"Stop the red throat before it calls the pack."},
 brine:{name:"Brinejaw",hp:2,pace:2.02,hearing:1.14,tip:"Sidestep the green spit. Cover blocks it."},
 diver:{name:"Iron Diver",hp:4,pace:1.76,hearing:.94,tip:"Step aside when the helmet glows. Strike after its rush."}
};
const data=[
 {name:"The Salt Exchange",place:"St. Oran   /   Fish auction",time:"16.21",width:13,length:79,
  items:[[8,23,"chain","Find the winch handle"],[-9,51,"winch","Lift the market grille"],[0,77,"end","Follow the bells"]],
  supplies:[[-3,6,"ammo"],[-9,20,"bottle"],[6,40,"health"],[-3,43,"ammo"],[5,56,"bottle"],[9,70,"ammo"]],
  letter:[10,33,"Night shift","I put your little green boat back in the window. That way when the water goes down you'll remember which stall is ours."],
  enemies:[[-2,20,-2,28,"skitter"],[6,31,9,40],[-8,40,-5,39,"skitter"],[0,55,1,60],[7,66,2,66,"skitter"],[-5,71,-8,68]],
  blocks:[["stall",-7,12,7,3],["stall",6,15,6,3],["ice",2,25,3,5],["crate",-8,26,2,2],["stall",-4,34,9,3],["ice",6,35,3,5],["stall",5,46,8,3],["stall",-7,45,5,3],["ice",-4,56,2,5],["stall",6,61,8,3],["crate",-7,63,2,2],["ice",-1,69,3,5]]},
 {name:"The Sunken Nave",place:"Saint Agnes   /   West transept",time:"16.35",width:10,length:70,
  items:[[-7,22,"rope","Cut the left bell rope"],[7,22,"rope","Silence the other bell"],[0,54,"seal","Recover the vestry key"],[0,68,"end","Exit through the sacristy"]],
  supplies:[[5,5,"bottle"],[-8,13,"ammo"],[0,24,"ammo"],[-7,37,"health"],[8,46,"ammo"],[-4,58,"bottle"]],
  letter:[-8,50,"The ninth peal","The last bell rang at half past five. When it rang again I nearly ran out to greet the old man. He's been gone three winters now."],
  enemies:[[0,18,-3,17,"cantor"],[8,26,7,33],[-7,30,-8,42,"skitter"],[1,38,0,47],[5,49,7,56,"cantor"],[-4,61,2,60]],
  blocks:[...Array.from({length:5},(_,i)=>[-1,1].map(s=>["bench",s*4,10+8*i,4.3,1])).flat(),["pillar",0,30,2.4,2.4],["altar",0,50,6,1.6],["altar",-6,56,2,3],["pillar",6,62,2,2]]},
 {name:"The Red Line",place:"Road tunnel   /   East bore",time:"17.18",width:9,length:92,
  items:[[-6,27,"valve","Shut the first steam valve"],[6,58,"valve","Shut the second valve"],[-6,76,"switch","Power the extraction fan"],[0,90,"end","Find the surface hatch"]],
  supplies:[[5,10,"ammo"],[-4,20,"health"],[7,34,"bottle"],[-7,50,"ammo"],[-5,67,"health"],[6,79,"ammo"]],
  letter:[-7,40,"Mileage","We crawled two hundred yards in four hours. A woman came down the tunnel passing out tea in her best china cups. Nobody had the heart to tell her."],
  enemies:[[2,18,3,21,"brine"],[-4,32,-5,37],[6,38,7,46,"skitter"],[-3,48,1,52,"brine"],[0,62,-6,62],[-1,71,3,72,"cantor"],[4,82,0,84]],
  blocks:[["car",-3,12,2.1,5],["car",5,16,2,5],["truck",1,27,2.6,6],["bar",-5,24,5,1],["car",-3,41,2,5],["car",2,44,2,5],["bar",5,52,6,1],["car",-4,57,2,5],["truck",4,67,2.6,6],["car",-2,76,2.1,5],["bar",-5,84,5,1]]},
 {name:"Winter Gardens",place:"The palm house   /   Mother's glass",time:"17.49",width:15,length:75,
  items:[[10,34,"seed","Take a cutting from the rose"],[-9,18,"pump","Restore the irrigation line"],[-11,59,"switch","Unlock the north greenhouse"],[0,73,"end","Take the pine trail"]],
  supplies:[[-4,9,"bottle"],[8,12,"ammo"],[11,26,"health"],[3,41,"ammo"],[-10,49,"bottle"],[9,57,"health"],[-6,65,"ammo"]],
  letter:[12,48,"A small thing","I know you said no more presents. So I gave your name to a rose. When it blooms it is the exact red of that ridiculous hat."],
  enemies:[[-2,21,4,22,"cantor"],[10,30,9,39,"brine"],[-9,26,-10,31],[0,36,-4,40,"skitter"],[6,49,4,53,"brine"],[-7,58,-6,61],[2,65,3,59,"skitter"]],
  blocks:[["bed",3,13,5,6],["bed",-6,13,5,4],["bed",-5,28,4,8],["bed",6,27,4,5],["fountain",0,31,5,5],["bed",-10,39,5,6],["bench",5,39,5,1],["bed",-2,47,6,6],["bed",9,47,3,6],["fountain",0,57,5,5],["bed",9,65,6,5],["bed",-11,68,4,4]]},
 {name:"Blackpine",place:"Old coast road   /   North ridge",time:"18.22",width:16,length:96,
  items:[[-10,27,"flare","Find the ranger's flare"],[11,61,"flarelit","Mark the ridge for the lifeboat"],[0,94,"end","Descend into the shipyard"]],
  supplies:[[5,8,"health"],[-6,16,"ammo"],[0,26,"bottle"],[12,38,"ammo"],[-10,47,"health"],[6,54,"ammo"],[-12,69,"bottle"],[2,77,"ammo"]],
  letter:[12,70,"Forty-one steps","Forty-one steps to the ridge on your shoulders. I know because I counted. I could walk by then. I just liked being that tall."],
  enemies:[[-1,17,2,25,"skitter"],[4,20,8,24,"skitter"],[-10,36,-4,40,"cantor"],[6,36,0,42,"brine"],[1,54,-4,51],[9,60,12,68,"skitter"],[-5,73,-4,79,"skitter"],[4,84,-2,81,"cantor"]],
  blocks:[["rock",-6,10,6,5],["pine",6,15,4,5],["cabin",-10,21,8,6],["rock",6,30,6,4],["pine",-3,33,5,6],["pine",10,44,5,6],["rock",-7,45,4,7],["rock",1,48,6,4],["pine",-8,57,5,6],["pine",12,54,4,5],["cabin",1,65,10,7],["rock",-10,79,6,7],["pine",9,80,5,6],["pine",-3,89,5,4]]},
 {name:"Dry Dock Nine",place:"The foundry   /   Keel blocks",time:"19.06",width:14,length:88,
  items:[[10,24,"cool","Start the fire main"],[-10,55,"crane","Swing the crane clear"],[9,73,"pump","Flood the burning slip"],[0,86,"end","Cross to Old Harbour"]],
  supplies:[[-7,9,"ammo"],[8,16,"bottle"],[-10,28,"health"],[5,36,"ammo"],[-3,43,"bottle"],[11,49,"ammo"],[4,63,"health"],[-8,69,"ammo"],[2,78,"ammo"]],
  letter:[10,43,"Depth test","We threw his diving suit into the dock. I heard his boots on the ladder half an hour later. If it runs at you, wait until it lowers its head and step aside."],
  enemies:[[0,21,5,21,"diver"],[-9,32,-8,39,"skitter"],[6,39,7,32,"brine"],[0,46,-3,51,"cantor"],[-7,57,-5,53,"diver"],[7,58,11,55],[3,73,3,67,"brine"],[-6,76,0,82,"diver"]],
  blocks:[["box",-6,14,7,3],["box",5,12,3,6],["box",1,27,6,3],["crate",-9,22,2,2],["box",10,34,3,7],["bar",-3,36,7,1],["box",-8,46,3,7],["box",4,48,6,3],["crate",-4,60,2,2],["box",1,58,3,6],["box",9,65,6,3],["box",-6,66,6,3],["bar",0,71,4,1],["box",-8,82,3,6]]},
 {name:"The Lantern Walk",place:"Old Harbour   /   Memorial quay",time:"19.41",width:11,length:76,
  items:[[-8,20,"candle","Light a lantern for Dad"],[8,41,"candle","Guide the lifeboat past the wreck"],[-7,62,"candle","Light the harbour entrance"],[0,74,"end","Reach Lantern Point"]],
  supplies:[[5,9,"ammo"],[-6,13,"health"],[0,19,"bottle"],[5,26,"ammo"],[-7,31,"bottle"],[5,46,"health"],[-5,49,"ammo"],[6,59,"ammo"],[-3,68,"health"]],
  letter:[9,53,"Unsent","Dad, you left the kitchen light on every night I worked late. I never once thanked you. Tonight the whole harbour gets to see you home."],
  enemies:[[0,14,4,12,"cantor"],[-5,22,-8,27,"skitter"],[5,30,7,24,"brine"],[-6,36,-5,42,"diver"],[1,42,2,48,"skitter"],[6,51,6,45,"cantor"],[-4,60,-7,64,"brine"],[4,68,0,69,"diver"]],
  blocks:[["bench",-4,9,4,1],["stall",6,17,6,4],["crate",-4,18,2,2],["stall",-1,26,6,4],["crate",-9,34,2,2],["stall",5,35,6,4],["bench",-1,40,5,1],["stall",-7,46,6,4],["crate",3,53,2,2],["stall",-2,55,5,4],["stall",7,64,6,4],["bench",-5,69,4,1]]}
];
export function makeRoute([street,station,pier]){
 street.items[2][3]="Enter the market";street.time='15.58';
 station.time='16.58';station.enemies[2][4]='cantor';station.enemies[0][4]='skitter';station.enemies[6][4]='brine';
 pier.time='20.03';pier.enemies[1][4]='skitter';pier.enemies[3][4]='brine';pier.enemies[4][4]='cantor';pier.enemies[6][4]='diver';
 const [market,nave,tunnel,garden,pine,dock,walk]=data;
 return [street,market,nave,station,tunnel,garden,pine,dock,walk,pier].map((chapter,i)=>({...chapter,id:i,number:String(i+1).padStart(2,"0")}))
}
export function migrate(s){
 if(!s)return null;
 const convert=o=>({...o,stage:originalStops[o.stage],notes:o.notes.map(n=>originalStops[n]),...(o.stage===3?{classic:true}:{})});
 const story=convert(s);
 if(s.entry)story.entry=convert(s.entry);
 return story
}
export const prompts={keys:'Take key',switch:'Start power',end:'Enter',fuel:'Take fuel',pump:'Prime pump',beacon:'Ignite lamp',chain:'Take handle',winch:'Turn winch',rope:'Cut rope',seal:'Take key',valve:'Turn valve',seed:'Take cutting',flare:'Take flare',flarelit:'Fire flare',cool:'Open main',crane:'Move crane',candle:'Light lantern'};