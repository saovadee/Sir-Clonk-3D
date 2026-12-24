// Sir Clonk 3D: he walks up the Lunch Road and throws swords at everybody who stole his lunch.
// Everything that moves lives in the frame of the screen: x is left and right, z is down the screen, y is up. The land slides underneath.
'use strict';
{
const $=i=>document.getElementById(i),sfx=SND.sfx,V3=THREE.Vector3;
const LEN=228,SIDE=8.6,W=SIDE/6.5,TRIES=3,GEMS=40,RUSH=15,HOME=2.2,SPEED=2.35;
// ---- his swords: every "level up" from a chest is one step further. [sideways, angle in degrees] for each sword of a throw ----
const ARMS=[{name:'Single sword',s:[[0,0]],every:.23},
 {name:'Double swords',s:[[-.34,0],[.34,0]],every:.23},
 {name:'Triple swords',s:[[-.6,0],[0,0],[.6,0]],every:.23},
 {name:'Double spread',s:[[-.5,-13],[-.28,0],[.28,0],[.5,13]],every:.22},
 {name:'Triple spread',s:[[-.6,-24],[-.45,-11],[0,0],[.45,11],[.6,24]],every:.21},
 {name:'Sword storm',s:[[-.7,-32],[-.55,-20],[-.4,-9],[0,0],[.4,9],[.55,20],[.7,32]],every:.19}];
// ---- who comes, and when: [how far along the road, pattern, who, colour, how many, where] ----
const G='grubnik',B='blorp',K='bonyparte',V='baron',Y='gristle',T='grumbark',U='digby',M_='sludge',N='nom',WD='waddle',NM='norman',IG='iggy',HG='hugo',CO='colin',SH='shivers',LU='ludwig',BU='burns',SO='snoot',PE='pete',BL='bleurgh',RK='rocky',FZ='fizz',FK='frank',SP='sponge',DINERS={burns:1,snoot:1,pete:1,bleurgh:1,rocky:1,fizz:1,frank:1,sponge:1};
const ROAD=[[7,'snake',B,'green',3,-2.5],[17,'snake',B,'blue',3,2.5],[27,'vee',G,'green',3,0],[42,'toss',G,'blue',2,0],[50,'snake',B,'pink',3,3],
 [60,'dash',G,'red',2,0],[71,'cross',B,'blue',4,0],[82,'vee',G,'green',4,0],[92,'spit',B,'orange',1,0],[102,'dash',G,'red',3,0],[113,'snake',B,'pink',4,3],
 [124,'line',G,'red',3,0],[134,'cross',B,'purple',5,0],[145,'toss',G,'blue',3,0],[156,'spit',B,'orange',2,0],[167,'snake',G,'green',5,2.5],[178,'dash',G,'red',3,0],[188,'cross',B,'purple',6,0],[199,'line',G,'blue',3,0],[210,'vee',G,'red',4,0]];
// chests stand on the road; hit them until they open. up: next swords. These are in golden chests that fly past: hit them before they are gone
const CHESTS=[[16,2.9,'coins'],[33,-4.2,'up'],[52,.7,'shield'],[70,4.8,'coins'],[84,-4.5,'food'],[96,-.5,'up'],[118,5.3,'bell'],[134,-4.8,'coins'],[149,3.4,'food'],[160,-5,'up'],[181,-3.2,'shield'],[200,4.5,'up'],[211,-4.6,'food'],[219,3.3,'coins']];
// stage 2, the Night Forest. head: Bonyparte throws his own head. bomb: Baron Slurp drops tomatoes. soup: Granny Gristle
const NIGHT=[[7,'vee',K,'blue',3,0],[16,'snake',V,'brown',4,-2.5],[26,'line',K,'blue',4,0],[36,'bomb',V,'brown',2,0],[46,'soup',Y,'pink',2,0],[56,'head',K,'red',2,0],[65,'dash',V,'grey',3,0],[75,'vee',K,'blue',5,0],[85,'soup',Y,'pink',2,0],[90,'cross',V,'brown',4,0],
 [101,'snake',K,'red',4,3],[111,'head',K,'red',3,0],[121,'bomb',V,'grey',3,0],[131,'line',K,'red',4,0],[141,'soup',Y,'teal',2,0],[146,'dash',V,'grey',4,0],[157,'head',K,'red',3,0],[167,'cross',V,'brown',6,0],[177,'bomb',V,'grey',3,0],[186,'soup',Y,'teal',3,0],[196,'snake',V,'grey',6,2.5],[206,'vee',K,'red',5,0]];
const NIGHTCHESTS=[[15,-3.4,'coins'],[31,3.9,'up'],[47,4.4,'shield'],[66,-4.8,'coins'],[79,4.7,'food'],[96,-.5,'up'],[112,-5.2,'bell'],[131,4.9,'coins'],[146,-4.4,'food'],[159,5,'up'],[176,4.6,'shield'],[192,-4.9,'coins'],[204,4.5,'up'],[216,-3.2,'food']];
// stage 4, the Cavern. dig: Digby pops out of the ground and shoots. mud: Old Sludgewick throws mud pies
const CAVERN=[[7,'dig',U,'brown',2,0],[13,'dig',U,'brown',1,0],[17,'snake',V,'brown',4,2.5],[27,'dig',U,'brown',4,0],[38,'vee',K,'blue',4,0],[49,'mud',M_,'mud',1,0],[58,'dig',U,'blue',3,0],[69,'dash',V,'grey',3,0],[78,'dig',U,'brown',4,0],[90,'cross',V,'brown',5,0],
 [100,'mud',M_,'mud',2,0],[95,'dig',U,'blue',2,0],[111,'dig',U,'sand',3,0],[121,'head',K,'red',2,0],[130,'dig',U,'blue',3,0],[141,'bomb',V,'grey',3,0],[151,'mud',M_,'clay',2,0],[151,'dig',U,'brown',2,0],[161,'dig',U,'sand',3,0],[172,'line',K,'red',4,0],[182,'dig',U,'blue',4,0],[194,'dash',V,'grey',4,0],[203,'dig',U,'sand',3,0],[212,'mud',M_,'clay',2,0]];
const CAVECHESTS=[[14,3.6,'coins'],[33,-3.9,'up'],[54,4.6,'shield'],[72,-4.8,'coins'],[84,4.4,'food'],[97,-.5,'up'],[115,-5,'bell'],[133,4.7,'coins'],[146,-4.6,'food'],[158,5,'up'],[178,-4.4,'shield'],[193,4.8,'coins'],[205,-4.5,'up'],[216,3.4,'food']];
const STAGES=[{name:'The Lunch Road',road:ROAD,chests:CHESTS,boss:'Captain Grubnik',hp:0},{name:'The Night Forest',road:NIGHT,chests:NIGHTCHESTS,boss:'Old Grumbark',hp:2},{name:'No Sleep Tonight',road:[],chests:[],boss:'',hp:0},{name:'The Cavern',road:CAVERN,chests:CAVECHESTS,boss:'King Nom',hp:1},{name:'The North Pole',road:Frost.ROAD,chests:Frost.CHESTS,boss:'Hugo Brrr',hp:0},{name:'Thin Ice',road:[],chests:[],boss:'',hp:0},{name:'The Frozen Dungeon',road:Ruin.ROAD,chests:Ruin.CHESTS,boss:'Ludwig van Bonehoven',hp:0},{name:'The Dining Hall',road:Hall.ROAD,chests:Hall.CHESTS,boss:'Chef Cordon Bleurgh',hp:0},{name:'The Royal Banquet',road:Feast.ROAD,chests:Feast.CHESTS,boss:'Queen Victoria Sponge',hp:0}],stage=()=>STAGES[S.stage];
const HP={grubnik:{green:2,blue:3,red:3},blorp:{green:2,blue:2,pink:2,orange:5,purple:2},bonyparte:{blue:2,red:3,frost:2},baron:{brown:2,grey:3,frost:2},gristle:{pink:6,teal:8},digby:{brown:2,blue:3,sand:4},sludge:{mud:6,clay:8},waddle:{night:3,plum:4},norman:{snow:3,pink:4},iggy:{ice:6,ginger:7},colin:{marble:3,red:3,night:4},shivers:{cold:2,fever:4},burns:{black:4,brown:4,ash:5},snoot:{red:2,blue:3,head:4},pete:{plain:2,green:3,purple:4},rocky:{milk:6,white:7,mint:8},fizz:{cherry:3,lime:4,cola:5},frank:{classic:2,hot:4,veggie:4}};
// stage 3 is a chase: see chase.js. What lies on the road: [what, how far, where]
const RUN=[['stump',72,2.4],['grave',104,-3.4],['pumpkin',137,.8],['stump',168,-4.2],['boulder',201,3.6],['grave',233,-1.6],['pumpkin',262,4.2],['stump',294,-3],['grave',327,1.8],['boulder',358,-4]];
// size, how wide he is to a sword, how he walks, takes aim, throws and falls
const KIND={grubnik:{s:1,r:.72,walk:'walk',aim:'windup',toss:'toss',die:'down'},blorp:{s:.92,r:.86,walk:'hop',aim:'charge',toss:'hurt',die:'melt'},bonyparte:{s:1,r:.76,walk:'walk',aim:'windup',toss:'lost',die:'down'},baron:{s:1,r:.95,walk:'walk',aim:'charge',toss:'drop',die:'down',fly:1.0},gristle:{s:1.1,r:.8,walk:'walk',aim:'windup',toss:'toss',die:'down'},digby:{s:1.12,r:.95,walk:'idle',aim:'aim',toss:'toss',die:'down'},sludge:{s:1.2,r:1.05,walk:'walk',aim:'windup',toss:'toss',die:'melt'},nom:{s:1.75,r:1.1,walk:'walk',aim:'windup',toss:'smash',die:'down'},waddle:{s:1.08,r:.85,walk:'walk',aim:'windup',toss:'toss',die:'down'},norman:{s:1.0,r:.82,walk:'walk',aim:'windup',toss:'toss',die:'down'},iggy:{s:1.12,r:1.25,walk:'walk',aim:'windup',toss:'toss',die:'down'},colin:{s:1.22,r:.74,walk:'walk',aim:'windup',toss:'toss',die:'down'},shivers:{s:.95,r:.92,walk:'walk',aim:'windup',toss:'toss',die:'down'},burns:{s:1.12,r:.88,walk:'walk',aim:'windup',toss:'toss',die:'down'},snoot:{s:1.08,r:.80,walk:'walk',aim:'windup',toss:'toss',die:'down'},pete:{s:1.1,r:.88,walk:'walk',aim:'windup',toss:'toss',die:'down'},rocky:{s:1.12,r:.95,walk:'walk',aim:'windup',toss:'toss',die:'down'},fizz:{s:1.08,r:.80,walk:'walk',aim:'windup',toss:'toss',die:'down'},frank:{s:1.15,r:.80,walk:'walk',aim:'windup',toss:'toss',die:'down'},sponge:{s:1.72,r:1.1,walk:'walk',aim:'windup',toss:'toss',die:'down'},bleurgh:{s:2.1,r:1.05,walk:'walk',aim:'windup',toss:'toss',die:'down'},ludwig:{s:2.3,r:1.0,walk:'walk',aim:'lift',toss:'crash',die:'down'},hugo:{s:1.55,r:1.3,walk:'walk',aim:'brace',toss:'toss',die:'down'},grumbark:{s:1.85,r:1.12,walk:'idle',aim:'idle',toss:'idle',die:'down'}};

// ---- picture ----
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1.78,.5,260);scene.background=new THREE.Color('#84d455').convertSRGBToLinear();
const sky=new THREE.HemisphereLight(0xfff6ea,0xb9d99a,.42);scene.add(sky);
// day, or a clear night with a blue moon
function light(n){if(n==8){scene.background=new THREE.Color('#3f8f8a').convertSRGBToLinear();sky.color.set(0xfff4ec);sky.groundColor.set(0xe8b8c8);sky.intensity=.44;sun.color.set(0xfff6e8);sun.intensity=.80;return}if(n==7){scene.background=new THREE.Color('#332a28').convertSRGBToLinear();sky.color.set(0xffeedd);sky.groundColor.set(0xb89c88);sky.intensity=.47;sun.color.set(0xfff0dc);sun.intensity=.72;return}if(n==6){scene.background=new THREE.Color('#262a54').convertSRGBToLinear();sky.color.set(0xc9dcff);sky.groundColor.set(0x8f9ad8);sky.intensity=.47;sun.color.set(0xe2ecff);sun.intensity=.68;return}if(n>=4){scene.background=new THREE.Color('#e9f3fc').convertSRGBToLinear();sky.color.set(0xf2f8ff);sky.groundColor.set(0xb4cdf0);sky.intensity=.47;sun.color.set(0xfff2e4);sun.intensity=.74;return}if(n==3){scene.background=new THREE.Color('#4b3b66').convertSRGBToLinear();sky.color.set(0xcdbcff);sky.groundColor.set(0x9a86d8);sky.intensity=.46;sun.color.set(0xe6d6ff);sun.intensity=.68;return}scene.background=new THREE.Color(n?'#2f667f':'#84d455').convertSRGBToLinear();sky.color.set(n?0xb4c4ff:0xfff6ea);sky.groundColor.set(n?0x8f8fe0:0xb9d99a);sky.intensity=n?.44:.42;sun.color.set(n?0xc3d0ff:0xfffaf0);sun.intensity=n?.66:.86}
const sun=new THREE.DirectionalLight(0xfffaf0,.86);sun.castShadow=true;sun.shadow.mapSize.set(LITE?1024:2048,LITE?1024:2048);{const c=sun.shadow.camera;c.left=-23;c.right=23;c.top=21;c.bottom=-18;c.near=1;c.far=60}sun.shadow.bias=-.0012;sun.shadow.normalBias=.05;sun.position.set(-9,20,5);sun.target.position.set(0,0,-4);scene.add(sun,sun.target);
// the view from above: EL is how steeply it looks down; top and low are the first and last strip of road in the picture
const EL=1.12,MID=-4.2;let dist=22,top_=-11,low_=4.5,wide=8,far_=-11,ratio=Math.min(devicePixelRatio||1,2);
function fit(){const v=window.visualViewport,w=Math.round(v?v.width:innerWidth),h=Math.round(v?v.height:innerHeight);if(w<2||h<2)return;document.documentElement.style.setProperty('--H',h+'px');document.documentElement.style.setProperty('--h',h/100+'px');if(LITE&&(scrollX||scrollY))scrollTo(0,0);
 R.setPixelRatio(ratio);R.setSize(w,h,false);$('c').style.width=w+'px';$('c').style.height=h+'px';cam.aspect=w/h;cam.updateProjectionMatrix();
 const f=32*Math.PI/360;dist=Math.max(LITE?33:35,(SIDE+1.1)/Math.tan(f)/cam.aspect*1.04);const y=dist*Math.sin(EL),z=MID+dist*Math.cos(EL);far_=z-y/Math.tan(EL-f);top_=Math.max(-21,far_);low_=Math.min(z-y/Math.tan(EL+f),cam.aspect<1?9:7)}

// ---- state ----
// how long he waits between two throws: 1 was the first version, too easy
const PACE=1.25;
// ---- the three levels. Baby is the game as it was made; the others turn these numbers up ----
// hp, boss: how much monsters and bosses can take. foe: how fast monsters live and shoot. dart: how fast their shots fly. more: extra monsters in a group.
// twice: how many groups (0 to 1) come back at once from the other side. food: how often there is something to eat. bats: how often the bats of stage 3 attack. run: how fast stage 6 is
const LEVELS=[{name:'Baby',hp:1.15,boss:1.05,foe:1.1,dart:1.12,more:0,twice:.2,food:1,bats:1.2,run:1.08},{name:'Normal',hp:1.35,boss:1.15,foe:1.28,dart:1.3,more:1,twice:.5,food:.6,bats:1.5,run:1.18},{name:'Expert',hp:1.75,boss:1.3,foe:1.62,dart:1.65,more:2,twice:1,food:.15,bats:2.4,run:1.42,close:.68}];
// how much of that each stage gets, found with the robot: few swords in the first stages, many in the last ones
const TOUGH=[.45,.6,1.2,.75,1,1,3.1,3.3,1.3];
// Normal and Baby need an extra push where he has many swords
const PUSH=[[0,0,0,0,.05,0,.52,.68,.05],[0,0,0,0,.12,0,.46,.5,.08],[0,0,0,-.14,0,0,.14,.12,.3]];
// a hit takes a sword away, but never below this: one sword against a late boss is long, not hard
const KEEP=[0,1,0,1,2,0,3,3,4];
// hard: the kitchen has more cooks, more food in the air and a shorter speed gift
const levelFor=n=>{const l=LEVELS[level],k=TOUGH[n],up=v=>1+(v-1)*k;return Object.assign({},l,{hp:up(l.hp)+(n==6||n==7?[.6,.4,.3][level]:0),boss:up(l.boss)*[.8,.85,1,1,1,1,1,.8,.62][n],foe:1+(l.foe-1)*Math.min(k,1.7)+PUSH[level][n],dart:1+(l.dart-1)*Math.min(k,1.6)+PUSH[level][n],twice:n==6||n==7?1:Math.min(1,l.twice*k),hard:n==7})};
let level=0;try{level=clamp(+localStorage.getItem('clonk3d-level')||0,0,2)}catch{}
function setLevel(n){level=clamp(n,0,2);if(S)S.lv=levelFor(S.stage);try{localStorage.setItem('clonk3d-level',level)}catch{}document.querySelectorAll('#levels button').forEach((b,i)=>b.setAttribute('aria-checked',i==level))}
let S,world,worlds=[],fx,say,flock,magic,field,chase,cavern,frost,thin,ruin,hall,feast,cameWhite=false,toTears=false,toEnd=false,disco=null,intro=null,ready=false;const keys={},pad={x:0,y:0,run:false},joy={on:false,x:0,y:0,hit:false,was:{},kind:'xbox'};
const press=k=>{if(S&&S.hero&&k=='roll')S.hero.wantRoll=.28;if(k=='magic'&&S&&S.mode=='play'&&!S.run&&!S.thin&&S.hero.state!='down')cast()};
const film=()=>disco&&disco.on?disco:intro&&intro.on?intro:S.thin?thin:S.stage==6?ruin:S.stage==4?frost:S.stage==3?cavern:chase;
function wipe(){magic.clear();chase&&chase.clear();cavern&&cavern.clear();frost&&frost.clear();thin&&thin.clear();ruin&&ruin.clear();disco&&disco.clear();intro&&intro.clear();cam.up.set(0,1,0);field.step(9,{x:0,z:0},false);if(S)for(const a of[...S.foes,...S.loot,...S.chests,S.hero].filter(Boolean))scene.remove(a.g);if(frog)frog.visible=false}
function reset(n=0){wipe();fx.clear();world=worlds[n];worlds.forEach((w,i)=>w&&w.show(i==n));light(n);S={stage:n,lv:levelFor(n),falls:[],roots:[],mode:'title',t:0,mt:0,at:0,speed:0,score:0,coins:0,rich:0,gems:0,rush:0,tries:TRIES,leaves:0,dry:0,next:0,queue:[],foes:[],loot:[],chests:[],shots:[],darts:[],stop:0,shake:0,view:0,az:S?S.az:.5,slow:1,banner:0,kills:0,groups:0,slicks:world.slicks,rocks:world.solid.map(r=>({x:r.x,d:r.d,r:r.r}))};
 const p=new Puppet('clonk',n>=3?'golden':undefined);p.show(['shield'],false);p.go=0;p.thr=9;scene.add(p.group);S.hero={p,g:p.group,x:0,z:HOME,y:0,vx:0,vz:0,face:Math.PI,state:'move',t:0,hp:4,max:4,arms:0,guard:0,hurt:0,wantRoll:0,rest:0,cool:0,r:.55,steps:0};p.play('idle');
 for(const[d,x,what]of stage().chests){const g=World.chest(what=='up');g.visible=false;scene.add(g);S.chests.push({g,d,x,z:-99,what,fly:what=='up',ft:0,r:.8,hp:what=='up'?6+(d/30|0):3,open:0,t:9,shake:0})}hud()}
function loot(k,x,z,o={}){const g=World.thing(k);const s={basket:1.35,up:1.15,bell:2.1,clover:1.6,shoes:1.5,drumstick:1.25,coin:1.4,gem:1.85}[k]||1.1;g.scale.setScalar(s);scene.add(g);const l=Object.assign({k,g,x,z,y:.6,vx:0,vy:0,vz:0,t:rnd(0,3),age:0,fly:false},o);S.loot.push(l);return l}
const burst=(k,x,z,n=1)=>{for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(.8,2.2);loot(k,x,z,{vx:Math.cos(a)*s,vz:Math.sin(a)*s*.7,vy:rnd(4.5,6.5),fly:true})}};
const points=(n,x,y,z)=>{S.score+=n;if(x!==undefined)say.pop('+'+n,x,y,z,'#ffe05c',.6)};

// ---- helpers ----
const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),toward=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),wrap=a=>{a=(a+Math.PI)%TAU;return(a<0?a+TAU:a)-Math.PI},steer=(a,to,k)=>a+clamp(wrap(to-a),-k,k);
const set=(a,st)=>{a.state=st;a.t=0},shake=v=>{S.shake=Math.max(S.shake,v)},freeze=t=>{S.stop=Math.max(S.stop,t)};
const banner=(s,t=2)=>{$('banner').textContent=s;$('bossname').textContent=stage().boss;$('banner').classList.add('on');S.banner=t};
const place=a=>{a.g.position.set(a.x,a.y+(a.fly||0),a.z);a.g.rotation.y=a.face};
function push(a,o,d){let x=a.x-o.x,z=a.z-o.z,q=Math.hypot(x,z);if(q<d){if(q<.05){x=.1;z=0;q=.1}if(Math.abs(x)<.25*d&&z>0)x+=(o.x>0?-1:1)*.25*d;q=Math.hypot(x,z);a.x=o.x+x/q*d;a.z=o.z+z/q*d}}

// ---- the knight ----
const rolling=h=>h.state=='roll'&&h.t<.40;
function hurtHero(from){const h=S.hero;if(from.k=='soup'&&h.guard<=0&&!rolling(h))return frogify();if(S.mode!='play'||h.state=='down'||h.hurt>0||h.safe>0)return false;
 if(rolling(h)){if(!h.dodged){h.dodged=true;points(25);say.pop('Dodged!',h.x,2.9,h.z,'#8fe6ff',.8);sfx.dodge()}return false}
 if(h.frog>0)unfrog();h.hurt=1.6;rumble(.8,180);shake(.32);freeze(.08);fx.stars(h.x,1.9,h.z,8);
 if(h.guard>0){h.guard--;if(h.guard){field.hit();sfx.crack();say.pop(h.guard>1?'Crack!':'CRACK!',h.x,3.6,h.z-2.3,'#bfe9ff',h.guard>1?.7:1)}else{field.shatter();sfx.shatter();shake(.4);say.pop('Smash!',h.x,3.6,h.z-2.3,'#ffe05c',1.1);h.p.show(['shield'],false)};hud();return true}
 const shod=h.shoes&&!S.run;if(shod)h.shoes=false;h.hp--;sfx.hurt();say.pop(h.hp>0?['Ow!','My lunch!','Clonk!'][Math.random()*3|0]:'Clonk!',h.x,3.1,h.z,'#ff9a92',.9);if(h.arms>KEEP[S.stage]&&h.hp>0&&!S.run){h.arms--;setTimeout(()=>S.mode=='play'&&say.pop(shod?'Swords down, shoes gone':'Swords down',h.x,2.4,h.z,'#c9d3e6',.6),420)}hud();$('life').classList.remove('hit');void $('life').offsetWidth;$('life').classList.add('hit');
 if(h.hp<=0){set(h,'down');h.p.play('down',1);S.slow=.4;S.endT=2;SND.mood('over',false);sfx.lose()}else{set(h,'hurt');h.p.play('hurt',1)}return true}
// Granny's soup: three seconds as a frog. He can hop but not throw; roll shakes it off sooner
let frog=null;
function frogify(){const h=S.hero;if(S.mode!='play'||h.state=='down'||h.hurt>0||h.safe>0||h.frog>0||h.dry>S.t)return false;h.frog=3;h.hop=0;set(h,'move');h.wantRoll=0;fx.puff(h.x,h.z,14,{y:1,s:1.6,r:1.5,c:'#c9f98a'});fx.stars(h.x,1.8,h.z,8,'#a6e85f');say.pop('Ribbit?!',h.x,3.2,h.z,'#c9f98a',1.05);sfx.poof();sfx.ribbit();rumble(.6,200);if(!S.frogged){S.frogged=true;setTimeout(()=>S.mode=='play'&&banner('Roll to turn back!',2),350)}return true}
function unfrog(){const h=S.hero;h.frog=0;h.dry=S.t+3;h.hurt=Math.max(h.hurt,.7);frog.visible=false;fx.puff(h.x,h.z,14,{y:1,s:1.6,r:1.5});sfx.poof()}
function frogStep(h,dt){h.frog-=dt;h.hop+=dt;if(h.wantRoll>0){h.wantRoll=0;h.frog-=.8;h.wob=.25;sfx.ribbit()}h.wob=Math.max(0,(h.wob||0)-dt);const go=S.speed>.2||Math.hypot(h.vx,h.vz)>1,q=(h.hop%.42)/.42,y=go?Math.sin(q*Math.PI):0;if(go&&h.hop%.42<dt)sfx.hop();frog.visible=!(h.hurt>0&&(S.t*14|0)%2);frog.position.set(h.x,y*.75,h.z);frog.rotation.set(-.35,(Math.PI-h.face)*.8,Math.sin(h.wob*50)*h.wob);const k=1.25;frog.scale.set(k*(1-.1*y),k*(1+.16*y),k*(1-.1*y));if(h.frog<=0)unfrog()}
function throwSwords(h){const A=ARMS[h.arms];h.cool=Math.max(h.cool,-.04)+A.every*PACE*(S.rush>0?.5:1);h.p.thr=0;const lean=clamp(h.vx*.012,-.08,.08);for(const[x,a]of A.s){const r=a*Math.PI/180+lean;S.shots.push({k:S.stage>=3?'gsword':'sword',cut:S.stage>=3?1:0,x:h.x+.25+x,z:h.z-1.0,y:1.0,vx:Math.sin(r)*19,vz:-Math.cos(r)*19,yaw:-r,roll:0,t:0,s:1.12})}sfx.swing()}
function input(){if(S.mode!='play')return{x:0,y:0,hit:false};let x=(keys.right?1:0)-(keys.left?1:0),y=(keys.down?1:0)-(keys.up?1:0),l=Math.hypot(x,y);if(l>1){x/=l;y/=l}if(Math.hypot(pad.x,pad.y)>.05){x=pad.x;y=pad.y}if(Math.hypot(joy.x,joy.y)>.05){x=joy.x;y=joy.y}return{x,y,hit:!!(keys.hit||joy.hit||inp=='touch')}}
function heroStep(dt){const h=S.hero,p=h.p;if(h.frog>0&&S.mode!='play')unfrog();h.t+=dt;p.thr+=dt;h.hurt=Math.max(0,h.hurt-dt);h.safe=Math.max(0,(h.safe||0)-dt);h.rest=Math.max(0,h.rest-dt);h.cool-=dt;h.wantRoll=Math.max(0,h.wantRoll-dt);const I=input(),mag=Math.hypot(I.x,I.y);
 if(S.mode!='play'){if(S.mode=='raise')h.face=steer(h.face,S.az+.25,dt*13);if(S.mode=='rise'&&S.mt>.35)h.face=steer(h.face,Math.PI,dt*7);if(h.state=='win'){h.vx=h.vz=0;h.x=lerp(h.x,0,Math.min(1,dt*1.5));h.z=lerp(h.z,HOME,Math.min(1,dt*1.5));h.face=steer(h.face,S.az,dt*5)}place(h);h.g.visible=true;return}
 if(h.state=='move'||h.state=='hurt'){const v=h.state=='hurt'?4:h.frog>0?6.2:h.shoes&&!S.run?11.6:8.4,k=1-Math.exp(-dt*16);if(S.stage==4)frost.skate(h,dt,I,mag,v);else{h.vx=lerp(h.vx,I.x*v,k);h.vz=lerp(h.vz,I.y*v*.95,k)}h.face=lerp(h.face,Math.PI-clamp(h.vx*.05,-.4,.4),k);p.go=clamp(S.speed/4-h.vz/9+Math.abs(h.vx)/9,0,1.2);
  if(h.state=='hurt'&&h.t>.35)set(h,'move');if(h.state=='move'){p.play(S.run?'flee':S.speed>.2||mag>.1||p.thr<.3?'march':'idle');h.steps+=dt*(2.4+p.go*2);if(h.steps>1&&(S.speed>.2||mag>.1)){h.steps=0;sfx.step()}}
  if(S.rush>0){const r=S.rush;S.rush=Math.max(0,r-dt);if(Math.random()<dt*26)fx.add({k:'star',x:h.x+rnd(-.9,.9),y:rnd(.3,2.4),z:h.z+rnd(-.3,.9),vz:rnd(3,6),vy:.6,r:rnd(.6,1.1),life:.45,c:Math.random()<.5?'#8fe6ff':'#ffffff',spin:rnd(-6,6)});if(r<=3&&Math.ceil(r)!=Math.ceil(S.rush))sfx.tick()}
  if(h.state=='slip')h.wantRoll=0;
  if(I.hit&&!S.run&&h.cool<=0&&h.state=='move'&&!(h.frog>0))throwSwords(h);
  if(h.wantRoll>0&&h.rest<=0&&!(h.frog>0)){h.wantRoll=0;h.dodged=false;h.rest=.8;set(h,'roll');const a=mag>.1?Math.atan2(I.x,I.y):Math.PI;h.face=a;h.vx=Math.sin(a)*12;h.vz=Math.cos(a)*11;p.play('roll',1);sfx.roll();fx.puff(h.x,h.z,6)}}
 else if(h.state=='roll'){if(h.t>.42){set(h,'move');h.face=Math.PI;const g=S.stage==4?.75:.3;h.vx*=g;h.vz*=g}}
 else if(h.state=='slip')frost.fallen(h,dt)
 else if(h.state=='down'){h.vx=h.vz=0;if(h.t>.5&&!h.thud){h.thud=true;sfx.heavy();shake(.3);fx.puff(h.x,h.z,12,{s:1.4})}if(h.t>.6)fx.halo(h.x,1.6,h.z+1.6,S.t)}
 h.x+=h.vx*dt;h.z+=h.vz*dt;for(const r of S.rocks){const z=S.at-r.d;if(Math.abs(z-h.z)<3)push(h,{x:r.x,z},r.r+.42)}for(const c of S.chests)if(!c.fly&&c.open<2&&Math.abs(c.z-h.z)<3)push(h,c,c.r+.42);
 h.x=clamp(h.x,-SIDE,SIDE);h.z=S.run?clamp(h.z,Math.max(top_+3.2,-15),low_-5.4):clamp(h.z,S.boss?bossZ()+5:Math.max(top_+4,-10),low_-1.25);place(h);h.g.visible=!(h.frog>0)&&!(h.hurt>0&&h.state!='down'&&h.state!='hurt'&&(S.t*14|0)%2);if(h.frog>0)frogStep(h,dt)}

// ---- enemies ----
function spawn(kind,skin,x,o={}){const k=KIND[kind],scale=o.scale||k.s,p=new Puppet(kind,skin,scale);if(kind==G)p.show(['lid','mouse'],!!o.chief);if(kind==G)p.show(['fork'],true);if(kind==T)p.show(['bloom'],false);p.t=rnd(0,.6);scene.add(p.group);const e=Object.assign({p,g:p.group,kind,skin,scale,x,x0:x,z:top_-1.6,y:0,vx:0,vy:0,vz:0,face:0,hp:(HP[kind]||{})[skin]||3,state:'walk',t:0,r:k.r*scale,fly:k.fly||0,flash:0,way:'down',cool:rnd(.6,1.4)},o);if(!o.hp)e.hp+=stage().hp+(S.at>165?2:S.at>90?1:0);e.hp=Math.round(e.hp*(e.chief?S.lv.boss:S.lv.hp)*(S.stage==7?1+(e.chief?0:.38)*Math.max(0,S.hero.arms-2):1));e.max=e.hp;S.foes.push(e);return e}
let team=0,k0=0;
function wave([,pat,kind,skin,n,x0]){if(pat=='cheese'||pat=='fight'){hall[pat](n);return}if(pat=='sweets'){feast.sweets();return}if(S.lv.more&&n>2&&/^(snake|line|dash|cross|vee)$/.test(pat))n+=S.lv.more;if(S.lv.hard&&n<3&&/^(guard|tray|flip)$/.test(pat))n++;const id=++team;S.teams=S.teams||{};S.teams[id]={n,left:n};const q=(t,f)=>S.queue.push({t,f:()=>f().team=id});
 for(let i=0;i<n;i++){const m=i-(n-1)/2;
  if(pat=='snake')q(i*.55,()=>spawn(kind,skin,x0*W,{way:'snake',amp:3.2*W,wob:0}));
  else if(pat=='vee')q(Math.abs(m)*.5,()=>spawn(kind,skin,m*2.4,{way:'down'}));
  else if(pat=='line')q(0,()=>spawn(kind,skin,m*3.2,{way:'down',stopAt:skin=='blue'?rnd(-7,-5):null}));
  else if(pat=='dig')q(i*.5,()=>spawn(kind,skin,clamp(m*(n>3?4.3:5.2)+rnd(-.9,.9),-7.4,7.4),{way:'dig',z:(i%2?-7.6:-4.6)+rnd(-1.6,1)+(n==2?-1:0)}));
  else if(pat=='toss'||pat=='head'||pat=='bomb'||pat=='soup'||pat=='mud'||pat=='serve'||pat=='carrot'||pat=='shell')q(i*.5,()=>spawn(kind,skin,n==2?(i?5.2:-5.2):m*4.4,{way:kind==IG?'shell':'toss',stopAt:rnd(-10,-7)}));
  else if(pat=='pillar'){const x=n==1?(k0++%2?3.6:-3.6):n==2?(i?4.6:-4.6):m*4.6;q(0,()=>spawn(kind,skin,x,{way:'pillar',stopAt:Math.max(top_+4.5,-10)+i*1.3}))}
  else if(pat=='guard'||pat=='tray'||pat=='flip')q(i*(pat=='guard'?1.6:.7),()=>spawn(kind,skin,n==1?(k0++%2?3:-3):n==2?(i?4.4:-4.4):m*4.6,{way:'hall',stopAt:Math.max(top_+4.5,pat=='guard'?-9:-10.5)+i*1.1}));
  else if(pat=='feast'||pat=='bite'||pat=='dogs')q(i*(pat=='dogs'?.85:.8),()=>spawn(kind,skin,n==1?(k0++%2?3:-3):n==2?(i?4.4:-4.4):m*(n==3?4.8:4.2),{way:'feast',way2:pat=='dogs'?'run':'',stopAt:Math.max(top_+4.5,-10)+i*1.2}));
  else if(pat=='sneeze')q(i*1.1,()=>spawn(kind,skin,n==1?0:m*7.6,{way:'sneeze',stopAt:Math.max(top_+4,-10)+i*.8}));
  else if(pat=='dash')q(i*.8,()=>spawn(kind,skin,rnd(-7,7),{way:'dash',stopAt:Math.max(top_+2.4,-12)}));
  else if(pat=='cross')q((i>>1)*.6,()=>spawn(kind,skin,i%2?7.4:-7.4,{way:'cross',dir:i%2?-1:1}));
  else if(pat=='spit')q(i*.7,()=>spawn(kind,skin,n==1?0:m*(12/n),{way:'spit',stopAt:rnd(-10.5,-7.5),scale:1.15}))}}
function dart(k,x,z,a,v,o={}){v*=S.lv.dart;const d=Object.assign({k,x,z,y:.9,vx:Math.sin(a)*v,vz:Math.cos(a)*v,yaw:a+Math.PI,roll:0,t:0,s:1.15,r:.28},o);S.darts.push(d);return d}
function hurtFoe(e,d=1){if(e.state=='dead'||e.safe>0){if(e.mood=='shut'&&!(e.clink>S.t)){e.clink=S.t+.12;sfx.wood();fx.stars(e.x,1.8,e.z+1.4,2,'#ffffff')}return}if(e.state=='stuck'||e.mood=='stuck')d*=2;e.hp-=d;e.flash=1;S.score+=10;if(e.hp>0){if(e.chief){const q=Math.floor((e.max-e.hp)/18);if(q>(e.paid||0)){e.paid=q;for(let i=0;i<4;i++)loot('coin',e.x+rnd(-1,1),e.z+2,{vx:rnd(-5,5),vz:rnd(5,11),vy:rnd(5,8),fly:true})}}if(e.chief)for(const[f,k]of[[.66,'drumstick'],[.45,'up'],[.25,'drumstick']])if(e.hp<=e.max*f&&!(e.gave=e.gave||{})[f]){e.gave[f]=1;if(k=='drumstick'&&f<.5&&S.lv.food<.5)continue;loot(k,e.x,e.z+1.5,{vy:7,vz:3,vx:rnd(-2,2),fly:true})}e.kind==B?sfx.squish():e.kind==K?sfx.bones():e.kind==T?sfx.wood():e.kind==V?sfx.squeak():e.kind==M_||e.kind==N?sfx.squish():sfx.pot();if(!e.chief&&e.state=='walk'&&e.kind!=U)e.z-=.14;return}kill(e)}
const goo={green:'#86e66f',blue:'#74c8f7',pink:'#f99ad0',orange:'#ffb54d',purple:'#b894f5'},juice={bonyparte:'#fff1d2',baron:'#f2503b',gristle:'#a4e04c',digby:'#8a5638',sludge:'#94613f',waddle:'#ffffff',norman:'#f4f9ff',iggy:'#dff1fd',hugo:'#eef4ff',colin:'#f0d9b0',shivers:'#fff4dc',ludwig:'#fff4dc',burns:'#d8d2de',snoot:'#ffffff',pete:'#f2b25a',rocky:'#9c5f42',fizz:'#ff9ab4',frank:'#ffd23f',sponge:'#ff9ec4',bleurgh:'#8fce4e'};
// the first time, Bonyparte only falls to pieces. Hit the pile, or he puts himself together again
function collapse(e){e.fell=true;e.hp=2;e.safe=.3;if(e.mood=='lost')e.p.show(['head'],true);e.mood=null;set(e,'apart');e.p.play('apart',1);sfx.collapse();S.score+=50;fx.puff(e.x,e.z,7,{y:.6,s:1.3});for(let i=0;i<5;i++)fx.add({x:e.x,y:1,z:e.z,vx:rnd(-4,4),vy:rnd(2,6),vz:rnd(-3,3),g:14,r:rnd(.09,.17),life:.6,c:'#fff1d2'})}
function kill(e,sure){if(e.kind==K&&!sure&&!e.fell){collapse(e);return}if(e.mood=='lost')e.p.show(['head'],true);set(e,'dead');S.kills++;({grubnik:sfx.squeal,bonyparte:sfx.collapse,baron:sfx.squeak,gristle:sfx.granny,digby:sfx.grumble,sludge:sfx.splat,waddle:sfx.squeal,norman:sfx.collapse,iggy:sfx.grumble,colin:sfx.collapse,shivers:sfx.collapse,burns:sfx.clink,snoot:sfx.dishes,pete:sfx.squeal,rocky:sfx.collapse,fizz:sfx.dishes,frank:sfx.squeak}[e.kind]||sfx.bloop)();fx.stars(e.x,1.4,e.z,6);if(e.kind!=G&&!e.chief)for(let i=0;i<8;i++)fx.add({x:e.x,y:.8,z:e.z,vx:rnd(-4,4),vy:rnd(2,6),vz:rnd(-3,3),g:14,r:rnd(.12,.26),life:.6,c:juice[e.kind]||goo[e.skin]});
 if(e.chief){S.slow=.3;S.slowT=.7;shake(.55);freeze(.12);sfx.beaten();sfx.heavy();S.darts.length=0;for(const o of S.foes)if(o!=e&&o.state!='dead')kill(o,true);S.falls.length=S.roots.length=0;points(5000,e.x,3,e.z);burst('coin',e.x,e.z,10);burst('gem',e.x,e.z,3);e.p.play('down',1);if(e.kind==HG){leaves(e,'');e.p.rage=false;setTimeout(()=>{say.pop('No hug...?',e.x,2,e.z+4.4,'#ffb3cb',1.15);sfx.sob()},700)}if(e.kind==LU){leaves(e,'');e.p.rage=false;ruin.bow(e)}if(e.kind==BL){leaves(e,'');e.p.rage=false;hall.over(e)}if(e.kind==SP){leaves(e,'');feast.over(e)}if(e.kind==N){e.fly=0;setTimeout(()=>{say.pop('I only had one bite!',e.x,6.4,e.z,'#8ff5ea',1.1);sfx.hungry()},700)}return}
 e.p.play(KIND[e.kind].die,1);e.vy=e.kind==B||e.kind==U||e.kind==M_||e.kind==WD||e.kind==NM||e.kind==IG||e.kind==HG||e.kind==CO||e.kind==SH||DINERS[e.kind]?0:e.fell?0:6;points(e.small?50:100,e.x,2.4,e.z);
 // the whole group gone: a present
 const T=S.teams?.[e.team];if(T&&--T.left==0){S.groups++;points(500,e.x,3.4,e.z);say.pop('All of them!',e.x,3.9,e.z,'#a6e85f',.75);burst('coin',e.x,e.z,4);burst('gem',e.x,e.z,2);if(S.groups%5==0&&S.hero.hp<3&&Math.random()<S.lv.food)loot('drumstick',e.x,e.z,{vy:5,fly:true})}
 else if(Math.random()<.9)burst(Math.random()<.22?'gem':'coin',e.x,e.z);
 if(e.kind==B&&!e.small&&(e.skin=='pink'||e.skin=='orange')){say.pop('Oops, twins!',e.x,2.9,e.z,'#ffd0ec',.65);for(const s of[-1,1])spawn(B,e.skin,e.x+s*.5,{z:e.z,scale:.62,small:true,hp:1,way:'twin',dir:s,vy:5})}}
const drop=e=>{scene.remove(e.g);const i=S.foes.indexOf(e);if(i>=0)S.foes.splice(i,1)};
function foeStep(e,dt){const h=S.hero,p=e.p,to=toward(e,h);e.t+=dt;e.flash=Math.max(0,e.flash-dt*8);p.body.userData.u.flash.value=e.flash*(e.chief?.38:.8);e.safe=Math.max(0,(e.safe||0)-dt);
 if(e.y>0||e.vy>0){e.vy-=20*dt;e.y=Math.max(0,e.y+e.vy*dt);if(!e.y)e.vy=0}
 if(e.fly&&e.state=='dead')e.fly=Math.max(0,e.fly-dt*4);if(e.kind==T&&e.state=='dead'){bloomStep(e);place(e);return}
 if(e.state=='apart'){e.z+=S.speed*dt;if(e.t>1.75&&e.t<9){e.t=9;e.safe=.4;p.play('rebuild',1);sfx.rebuild();say.pop('Nearly right!',e.x,3.2,e.z,'#8ff5ea',.65)}if(e.t>9.45){set(e,'walk');e.way='down';e.mood=null}if(e.z>low_+2.6)drop(e);place(e);return}
 if(e.state=='dead'&&e.kind==HG){place(e);if(e.t>2.3&&S.mode=='play'&&S.hero.state!='down')frost.film(e);return}
 if(e.state=='dead'){e.z+=S.speed*dt;if(e.kind!=B&&e.kind!=U&&e.kind!=M_&&!e.chief)e.z-=3*dt*Math.max(0,1-e.t*2);if(e.t>(e.kind==N||e.kind==HG||e.kind==LU||e.kind==BL||e.kind==SP?3.2:e.kind==IG?1.3:e.kind==CO||e.kind==SH||DINERS[e.kind]?1.1:e.kind==NM?1:e.chief?1.8:e.kind==U?1:e.kind==G||e.kind==B?.62:.8)){fx.puff(e.x,e.z,9,{s:1.2,r:1.4,y:.5});sfx.poof();if(e.chief){loot('basket',clamp(e.x,-3,3),clamp(e.z,-3,1),{y:9,fly:true});banner('Lunch! Go and get it',3);sfx.clear()}drop(e);return}place(e);return}
 if(e.chief)(e.kind==T?grump:e.kind==N?cavern.king:e.kind==HG?frost.hugo:e.kind==LU?ruin.ludwig:e.kind==BL?hall.bleurgh:e.kind==SP?feast.sponge:captain)(e,dt,h,p,to);else if(e.kind==U){cavern.mole(e,dt,to);return}else{
  const g=e.kind==G,M=KIND[e.kind],night=S.stage>0,v=S.speed+(g||e.kind==K?1.5:e.kind==Y?1.1:1.7)+S.at*.005;if(e.way!='shell'&&e.way!='pillar'&&e.way!='hall'&&e.way!='food'&&e.way!='feast'&&!e.mood)p.play(M.walk);e.face=steer(e.face,e.way=='dash'||e.way=='toss'||e.way=='head'||e.way=='soup'||e.way=='bomb'?to:0,dt*6);
  if(e.way=='shell')frost.iggy(e,dt,to);else if(e.way=='hall'||e.way=='food')hall[e.kind](e,dt,to);else if(e.way=='feast')feast[e.kind](e,dt,to);else if(e.way=='pillar'||e.way=='sneeze')ruin[e.kind](e,dt,to);else if(e.way=='down'){e.z+=v*dt;if(e.skin=='red')e.x+=clamp(h.x-e.x,-1,1)*1.3*dt}
  else if(e.way=='snake'){e.wob+=dt*1.7;const x=clamp(e.x0+Math.sin(e.wob)*e.amp,-SIDE,SIDE);e.face=clamp((x-e.x)/dt*.16,-.9,.9);e.x=x;e.z+=(S.speed+1.15)*dt}
  else if(e.way=='cross'){e.x+=e.dir*3.3*dt;e.z+=(S.speed+.9)*dt;if(Math.abs(e.x)>7.9)e.dir=-Math.sign(e.x);e.face=e.dir*.7}
  else if(e.way=='twin'){e.x=clamp(e.x+e.dir*2.8*dt*Math.max(0,1-e.t),-SIDE,SIDE);e.z+=(v+.6)*dt}
  else if(e.way=='dash'){ // stops, stares, runs you down
   if(!e.mood&&e.z<e.stopAt)e.z+=5*dt;else if(!e.mood){e.mood='aim';e.t=0;p.play(M.aim,1);say.pop('!',e.x,3,e.z,'#ff5a5a',1)}else if(e.mood=='aim'&&e.t>.7){e.mood='run';const a=toward(e,h);e.vx=Math.sin(a)*11;e.vz=Math.cos(a)*11;e.face=a;e.kind==V?sfx.dive():e.kind==WD?sfx.icy():sfx.giggle()}else if(e.mood=='run'){p.play(e.kind==V?'dive':e.kind==WD?'slide':'walk');if(e.fly)e.fly=lerp(e.fly,.35,dt*5);p.update(dt);e.face=Math.atan2(e.vx,e.vz);e.x+=e.vx*dt;e.z+=e.vz*dt;if((e.t*9|0)!=((e.t-dt)*9|0))fx.puff(e.x,e.z,1)}}
  else{ // toss and spit: stay at the top for a while, then walk on
   if(e.z<e.stopAt)e.z+=4.4*dt;else{e.cool-=dt;if(e.kind==V){e.wob=(e.wob||0)+dt*1.5;e.x+=(clamp(e.x0+Math.sin(e.wob)*3.4,-SIDE,SIDE)-e.x)*Math.min(1,dt*3)}e.shots=e.shots||0;if(!e.mood)p.play('idle');
    if(e.shots>=(e.kind==V?4:3)&&!e.mood){e.way=e.kind==V?'dash':'down';e.stopAt=-99}else if(!e.mood&&e.cool<=0){e.mood='aim';e.t=0;p.play(M.aim,1)}
    else if(e.mood=='aim'&&e.t>.55){e.mood='done';e.t=0;e.shots++;const a=toward(e,h);if(night)nightThrow(e,a);else if(g){for(const q of S.at>120?[-.22,0,.22]:[0])dart('fork',e.x+Math.sin(a),e.z+Math.cos(a),a+q,8.8);p.play('toss',1);sfx.throw()}else{for(const q of[-.42,0,.42])dart('jelly',e.x+Math.sin(a+q)*.7,e.z+Math.cos(a+q)*.7,a+q,6);p.play('hurt',1);sfx.splat()}}
    else if(e.mood=='lost'&&!S.darts.includes(e.skull)){e.mood='done';e.t=0;p.show(['head'],true);p.play('caught',1);sfx.bonk()}
    else if(e.mood=='done'&&e.t>.45){e.mood=null;e.cool=rnd(.7,1.5)}}}
  // green and red ones throw now and then as they come
  if(!e.small&&(e.threw||0)<2&&S.at>18&&e.z>-10&&e.z<h.z-3.5&&(e.way=='down'||e.way=='snake'||e.way=='cross')&&Math.random()<dt*(night?(e.kind==K?.30:.24)+S.at*.002:g?.30+S.at*.0026:.05+S.at*.0014)){e.threw=(e.threw||0)+1;if(night){dart(e.kind==K?'bone':e.kind==V?'tomato':e.kind==M_?'pie':e.kind==WD?'fish':e.kind==NM?'carrot':e.kind==SH?'bone':e.kind==SO?'plate':e.kind==PE?'cake':e.kind==BU?'toast':'soup',e.x,e.z+1,toward(e,h)+rnd(-.12,.12),7.8+S.at*.007);sfx.throw()}else{dart(g?'fork':'jelly',e.x,e.z+1,toward(e,h)+rnd(-.12,.12),(g?8:6.2)+S.at*.007);g?sfx.throw():sfx.splat()}}
  e.x=clamp(e.x,-SIDE-.3,SIDE+.3);if(e.z>low_+2.6){drop(e);return}}
 if(S.mode=='play'&&h.state!='down'&&near(e,h)<e.r*.82+h.r*.8&&e.y<1.6&&e.t>.15)hurtHero(e);
 place(e)}
function nightThrow(e,a){const p=e.p,far=S.at>120;
 if(e.kind==K){p.show(['head'],false);p.play('lost',1);e.mood='lost';e.skull=dart('skull',e.x,e.z+.8,a,11,{home:e,r:.62,s:1.05,y:1.5});sfx.throw();sfx.rattle()}
 else if(e.kind==V){for(const q of far?[-.24,0,.24]:[-.13,.13])dart('tomato',e.x+Math.sin(a),e.z+Math.cos(a),a+q,8.4,{r:.34});p.play('drop',1);sfx.throw();sfx.flap()}
 else if(e.kind==M_){for(const q of far?[-.36,0,.36]:[-.16,.16])dart('pie',e.x+Math.sin(a),e.z+1+Math.cos(a),a+q,8.2,{s:1.35,r:.4,y:1.1});p.play('toss',1);sfx.throw();sfx.splat()}
 else if(e.kind==WD){const pl=e.skin=='plum';for(const q of pl?(far?[-.5,-.17,.17,.5]:[-.32,0,.32]):far?[-.24,0,.24]:[-.10,.10])dart(pl?'plate':'fish',e.x+Math.sin(a),e.z+1+Math.cos(a),a+q,8.6,{s:1.3,r:.34,y:1.1});p.play('toss',1);sfx.throw()}
 else if(e.kind==NM){if(e.skin=='pink'){dart('bigsnow',e.x+Math.sin(a),e.z+1+Math.cos(a),a,6.4,{s:1.5,r:.7,y:.8});p.play('drop',1);sfx.heavy()}else{for(const q of far?[-.22,0,.22]:[-.12,.12])dart('carrot',e.x+Math.sin(a),e.z+1+Math.cos(a),a+q,9.4,{s:1.3,r:.3,y:1});p.play('toss',1)}sfx.throw()}
 else{for(const q of far?[-.6,-.3,0,.3,.6]:[-.3,0,.3])dart('soup',e.x+Math.sin(a+q),e.z+Math.cos(a+q),a+q,7,{big:1.2,r:.34});p.play('toss',1);sfx.granny();sfx.splat()}}
// ---- Captain Grubnik ----
const bossZ=()=>Math.max(top_+6.3,-14);
function captain(e,dt,h,p,to){const mad=e.hp<e.max*.5,Q=mad?1.15:1;e.cool-=dt;
 const next=()=>{const L=mad?['fan','whirl','dash','ring','call']:['fan','fan','dash','ring','guard'];let k;do k=L[Math.random()*L.length|0];while(k==e.was&&k!='fan');e.was=k;return k};
 if(e.state=='walk'){e.z+=(bossZ()-e.z)*dt*1.6;e.face=steer(e.face,0,dt*4);p.play('walk');if(e.t>2.2){set(e,'laugh');p.play('laugh',1);sfx.cackle()}}
 else if(e.state=='laugh'){if(e.t>1.1){set(e,'pace');e.cool=.6}}
 else if(e.state=='pace'){e.dir=e.dir||1;e.x+=e.dir*3.1*Q*dt;if(Math.abs(e.x)>5.6)e.dir=-Math.sign(e.x);e.z+=(bossZ()-e.z)*dt*2;e.face=steer(e.face,to,dt*5);p.play('walk');if(e.cool<=0){const k=next();set(e,k);e.n=0;p.play(k=='guard'?'guard':k=='call'?'laugh':'windup',1);if(k!='guard'&&k!='call')say.pop('!',e.x,7,e.z,k=='dash'||k=='whirl'?'#ff5a5a':'#ffe05c',1.1);if(k=='call')sfx.cackle()}}
 else if(e.state=='fan'){if(e.t<.5)e.face=steer(e.face,to,dt*5);if(e.t>.6/Q+e.n*.42){const n=mad?4:3,a=e.face+(e.n%2?.12:-.0);for(let i=0;i<n;i++)dart('fork',e.x+Math.sin(a)*2,e.z+Math.cos(a)*2.2,a+(i-(n-1)/2)*.27,mad?10:9.3,{s:1.7,r:.4});p.play('toss',1);sfx.throw();e.n++;e.face=steer(e.face,to,.5)}if(e.n>=(mad?3:2)&&e.t>.6/Q+e.n*.42){rest(.9)}}
 else if(e.state=='ring'){if(e.n==0&&e.t>.7){e.n=1;e.vy=8;p.play('idle')}if(e.n==1&&e.t>.8&&e.y<=0){e.n=2;shake(.35);sfx.stomp();fx.puff(e.x,e.z,18,{s:3,r:1.7});const n=mad?16:13,o=rnd(0,1);for(let i=0;i<n;i++)dart('jelly',e.x,e.z,(i+o)*TAU/n,6.6,{big:1.4,r:.36})}if(e.t>2)rest(.7)}
 else if(e.state=='dash'){if(e.n==0){e.face=steer(e.face,to,dt*6);if(e.t>1.05){e.n=1;const a=toward(e,h);e.vx=Math.sin(a)*14;e.vz=Math.cos(a)*14;p.play('poke',1);sfx.giggle()}}else if(e.n==1){e.x+=e.vx*dt;e.z+=e.vz*dt;p.t=Math.min(p.t,.15);fx.puff(e.x,e.z,1);if(e.z>low_-1.6||Math.abs(e.x)>SIDE-.3){e.n=2;e.t=0;shake(.4);sfx.heavy();p.play('hurt',1);e.x=clamp(e.x,-SIDE+.3,SIDE-.3)}}else{fx.halo(e.x,6.4,e.z,S.t,1.5);p.play('hurt',p.t>.36);if(e.t>1.5)rest(.4)}}
 else if(e.state=='whirl'){e.x+=clamp(h.x-e.x,-1,1)*2.6*dt;if(e.t>.6){if(e.n==0)p.play('whirl',1);e.n+=dt;if((e.n*7|0)!=((e.n-dt)*7|0)){const a=e.n*3.1;for(const q of[0,TAU/3,TAU*2/3])dart('jelly',e.x,e.z,a+q,6.4,{big:1.4,r:.36});sfx.swing()}}if(e.t>3)rest(1)}
 else if(e.state=='call'){if(e.n==0&&e.t>.5){e.n=1;for(const s of[-1,1])S.queue.push({t:0,f:()=>spawn(G,'red',s*7,{way:'dash',stopAt:-9})},{t:.5,f:()=>spawn(B,'purple',s*5,{way:'cross',dir:s})})}if(e.t>1.3)rest(.8)}
 else if(e.state=='guard'){e.face=steer(e.face,to,dt*7);e.x+=clamp(h.x-e.x,-1,1)*1.4*dt;if(e.t>2)rest(.2)}
 function rest(c){set(e,'pace');e.cool=c/Q;e.vx=e.vz=0}}

// ---- Old Grumbark: the tree at the end of the road. He sleeps until somebody comes with lunch on his mind ----
function grump(e,dt,h,p,to){const mad=e.hp<e.max*.5,Q=mad?1.2:1,R0=s=>{set(e,s);e.n=0};e.cool-=dt;e.x+=(Math.sin(S.t*.55)*(e.state=='pace'?2.4:e.x/2.4||0)-e.x)*Math.min(1,dt*(e.state=='pace'?.8:0));e.z=S.at-LEN+bossZ()+1.9;
 if(mad&&!e.rage){e.rage=p.rage=true;leaves(e,'angry');say.pop('GET OFF MY ROOTS!',e.x,7.4,e.z,'#ffb04a',1.1);shake(.4);sfx.roar();fx.puff(e.x,e.z-1,16,{y:5,s:3,r:1.6,c:'#f2872c'})}
 const rest=c=>{R0('pace');e.cool=(c+.5)/Q},go=k=>{R0(k);e.was=k};
 if(e.state=='walk'){e.safe=.2;p.play('sleep');if((e.t%1.1)<dt)say.pop('z',e.x+2,6.8,e.z,'#cfe0ff',.9);if(S.at>=LEN-.5){R0('roar');p.play('roar',1);banner('Old Grumbark!',2.6);sfx.creak();sfx.roar();shake(.45);rumble(.8,500);say.pop('You ate on my COUSIN!',e.x,7.6,e.z,'#ffe05c',.95)}}
 else if(e.state=='roar'){if(e.t>1.8)rest(.4)}
 else if(e.state=='pace'){p.play('idle');e.face=steer(e.face,clamp(to,-.35,.35),dt*1.5);e.spit=(e.spit??.5)-dt;if(e.spit<=0){e.spit=mad?.5:.75;for(const q of mad?[-.3,0,.3]:[-.12,.12])dart('leaf',e.x+Math.sin(to)*2,e.z+2.2,to+q,mad?10:9,{s:1.35,r:.36});sfx.rustle()}if(e.cool<=0){const L=mad?['sweep','roots','storm','call','sweep']:['sweep','roots','storm','sweep'];let k;do k=L[Math.random()*L.length|0];while(k==e.was);if(!e.met){e.met=true;k='sweep'}go(k);e.arm=Math.random()<.5?1:-1;if(k!='call')say.pop('!',e.x,7.4,e.z,k=='roots'?'#ff5a5a':'#ffe05c',1.2)}}
 // one arm swings and shakes the leaves off: they come from one side to the other, with a hole to stand in
 else if(e.state=='sweep'){const s=e.arm,A=s>0?'L':'R';if(e.n==0){p.play('lift'+A,p.clip!='lift'+A);if(e.t<dt*2)sfx.creak();if(e.t>.85/Q){e.n=1;e.t=0;e.hole=clamp(to+rnd(-.45,.45),-.8,.8);p.play('sweep'+A,1);sfx.swing();sfx.smash();shake(.25)}}
  else{const N=mad?21:17;while(e.n<=N&&e.t>.08+e.n*.032){const a=s*(1.05-2.1*(e.n-1)/(N-1));if(Math.abs(a-e.hole)>(mad?.13:.15))dart('leaf',e.x+Math.sin(a)*2.6,e.z+2+Math.cos(a)*1.6,a,mad?9.4:8.4,{s:1.35,r:.36});e.n++}if(e.t>1.15){if((e.twice||0)<(mad?2:1)){e.twice=(e.twice||0)+1;e.arm=-s;e.n=0;e.t=.25}else{e.twice=0;rest(.6)}}}}
 // both hands in the ground: roots come up under him, and then the hands are stuck
 else if(e.state=='roots'){p.play('plant',p.clip!='plant');const every=mad?.42:.55,N=mad?7:5;if(e.n<N&&e.t>.55+e.n*every){if(!e.n){shake(.35);sfx.stomp();sfx.creak()}const X=clamp(h.x+h.vx*.25,-SIDE,SIDE),Z=clamp(h.z+h.vz*.2,-7,low_-1);S.roots.push({x:X,z:Z,t:0});if(mad&&e.n%2)for(const q of[-1,1])S.roots.push({x:X+q*3.1,z:Z,t:-.15});e.n++;sfx.rumbling()}if(e.t>.55+N*every+.5){R0('stuck');p.play('stuck',1);say.pop('Stuck! Hit him now!',e.x,7.4,e.z,'#a6e85f',1.05);sfx.creak()}}
 else if(e.state=='stuck'){fx.halo(e.x,7,e.z+.5,S.t,1.7);if(e.t>(mad?2:2.5)){sfx.heavy();shake(.2);rest(.7)}}
 // acorns from the crown. A ring on the ground shows where each one lands
 else if(e.state=='storm'){p.play('shake');const N=mad?26:18;if(e.n<N&&e.t>.5+e.n*(mad?.12:.17)){const aim=e.n%3==0||mad&&e.n%3==1;S.falls.push({k:'acorn',x:clamp(aim?h.x+h.vx*rnd(0,.7)+rnd(-.6,.6):rnd(-SIDE,SIDE),-SIDE,SIDE),z:clamp(aim?h.z+rnd(-.4,.4):rnd(-6,low_-1),-7,low_-.8),t:0,yaw:rnd(0,6)});e.n++;if(e.n%2)sfx.rustle()}if(e.t>.5+N*(mad?.12:.17)+.8)rest(.6)}
 else if(e.state=='call'){p.play('roar',p.clip!='roar');if(e.n==0&&e.t>.4){e.n=1;sfx.hiss();say.pop('Hoot! Hoot!',e.x,7.8,e.z,'#fff1d2',.9);for(const s of[-1,1])S.queue.push({t:.1,f:()=>spawn(V,'grey',s*6,{way:'dash',stopAt:-9})},{t:.7,f:()=>spawn(K,'blue',s*7.4,{way:'cross',dir:-s})})}if(e.t>1.5)rest(1)}}
function leaves(e,skin){e.g.traverse(o=>{if(o.isSkinnedMesh&&o.material===e.p.body)o.geometry=Cast[e.kind].skins[skin]||Cast[e.kind].g})}
// beaten: he shakes his head, bursts into flower and gives lunch back. He stays where he is; he is a tree
function bloomStep(e){e.flash=0;if(e.n===undefined||e.n<100&&e.t>.05){e.n=100;leaves(e,'')}
 if(e.n==100&&e.t>1.7){e.n=101;e.p.show(['bloom'],true);sfx.bloom();fx.stars(e.x,7,e.z,22,'#ffa6c9');fx.puff(e.x,e.z,14,{y:6,s:3,r:1.3,c:'#ffd0e2'});say.pop('What a nice evening.',e.x,7.8,e.z,'#ffd0e2',.95)}
 if(e.n==101&&e.t>2.5){e.n=102;loot('basket',clamp(e.x,-3,3),-3,{y:9,fly:true});banner('Lunch! Go and get it',3);sfx.clear()}}
// roots break out of the ground, acorns fall on it
const spot=(x,z,s)=>({k:'mark',x,z,y:.07,yaw:0,s});
function groundStep(dt){const h=S.hero,out=[],hit=(o,r)=>{if(S.mode=='play'&&h.state!='down'&&near(o,h)<r+h.r*.6)hurtHero(o)};
 for(let i=S.roots.length-1;i>=0;i--){const r=S.roots[i],a=r.t;r.t+=dt;if(r.t<.72){if(r.t>0){out.push(spot(r.x,r.z,.6+.55*clamp(r.t/.5,0,1)));if(Math.random()<dt*16)fx.puff(r.x+rnd(-.5,.5),r.z,1,{c:'#b9b4e6'})}}else{if(a<.72){sfx.root();shake(.14);fx.puff(r.x,r.z,8,{s:1.6,c:'#b9b4e6'})}const q=kf(r.t-.72,[[0,0],[.1,1.12],[.18,1],[.75,1],[1.05,0]]);out.push({k:r.k||'root',x:r.x,z:r.z,y:-2.4*(1-q),yaw:r.x*3,s:1.05});if(r.t<1.4)hit(r,.8);if(r.t>1.8)S.roots.splice(i,1)}}
 for(let i=S.falls.length-1;i>=0;i--){const f=S.falls[i];f.t+=dt;const q=f.t/.95,cake=f.k=='pancake';if(q<0)continue;if(q<1){out.push(spot(f.x,f.z,(.35+.45*q)*(f.r?1.9:cake?1.35:1)),{k:f.k,x:f.x,z:f.z,y:(f.k=='wafer'?.9:.5)+(cake||f.r?10:15)*(1-q*q),yaw:f.yaw+f.t*5,roll:Math.sin(f.t*8)*(cake?.9:.5),s:cake?1.05:f.r?1.2:1.5})}else{f.k=='bomb'||f.k=='cherry'?(sfx.boom(),shake(.3),rumble(.6,200),fx.puff(f.x,f.z,16,{s:2.6,r:1.6,c:'#ffd08a'}),fx.stars(f.x,1,f.z,8,'#ff9a3c')):f.k=='burger'||f.k=='pancake'?sfx.splat():sfx.acorn();if(f.hop)S.falls.push({x:clamp(f.x+rnd(-2.6,2.6),-SIDE,SIDE),z:f.z+rnd(-.5,1.5),t:.12,k:f.k,yaw:f.yaw});fx.puff(f.x,f.z,5,{c:f.k=='burger'?'#a6e07a':f.k=='pancake'?'#f2b25a':'#d8b48a'});fx.stars(f.x,.6,f.z,2,'#ffc05a');hit(f,f.r||.62);S.falls.splice(i,1)}}
 return out}

// ---- swords, forks and jelly in the air ----
function airStep(dt){const h=S.hero;
 for(let i=S.shots.length-1;i>=0;i--){const s=S.shots[i];s.t+=dt;s.x+=s.vx*dt;s.z+=s.vz*dt;s.roll=Math.sin(s.t*30)*.25;if(s.drop){s.t+=dt;s.yaw+=dt*16;s.s=Math.max(.05,s.s-dt*4)}let gone=s.z<top_-1.2||Math.abs(s.x)>wide||s.z>low_+1||s.t>3;
  if(!gone&&!s.back){for(const e of S.foes)if(e.state!='dead'&&!e.deep&&e!=s.done&&Math.abs(e.x-s.x)<e.r+.22&&Math.abs(e.z-s.z)<e.r+.5){
    if((e.state=='guard'||hall&&e.mood&&hall.toast(e,s))&&s.z>e.z){s.back=true;s.drop=e.kind==BU;s.vz=s.drop?2.5:9;s.vx=rnd(-5,5);s.yaw+=Math.PI;s.t=2.4;sfx.pot();fx.stars(s.x,1.6,s.z,2,'#fff');break}
    hurtFoe(e);fx.stars(s.x,1.4,s.z,2);if(s.cut&&!e.chief){s.cut=0;s.done=e;break}gone=true;break}
   if(!gone)for(const c of S.chests)if(c.open==0&&c.g.visible&&Math.abs(c.x-s.x)<(c.fly?1.35:.95)&&Math.abs(c.z-s.z)<(c.fly?1.1:.8)){gone=true;c.shake=.25;sfx.wood();fx.stars(s.x,1.1,s.z,2,'#ffc531');if(--c.hp<=0){c.open=1;c.t=0;sfx.chest()}break}
   if(!gone)for(const r of S.rocks){const z=S.at-r.d;if(Math.hypot(s.x-r.x,s.z-z)<r.r*.85){gone=true;sfx.pot();fx.puff(s.x,s.z,2,{y:.9});break}}}
  if(gone)S.shots.splice(i,1)}
 if(S.stage==4)frost.darts(dt);if(S.stage==6)ruin.darts(dt);for(let i=S.darts.length-1;i>=0;i--){const s=S.darts[i];s.t+=dt;s.x+=s.vx*dt;s.z+=s.vz*dt;if(s.wv!==undefined){s.yaw=0;s.roll=Math.sin(s.t*8)*.28}else if(s.k=='slice')s.yaw+=dt*7;else if(s.k=='jelly'||s.k=='soup')s.s=(s.big||1.15)+Math.sin(s.t*14)*.1;else if(s.k=='bone'||s.k=='skull')s.yaw+=dt*(s.k=='bone'?13:9);else if(s.k=='flame'){s.s=1.25+Math.sin(s.t*26)*.12;s.roll=Math.sin(s.t*17)*.25;if(Math.random()<dt*9)fx.add({x:s.x,y:s.y,z:s.z,vy:1.2,r:.13,life:.35,c:'#ffb04a'})}else if(s.k=='iron'){s.roll=Math.sin(s.t*16)*.22;if(Math.random()<dt*14)fx.add({x:s.x,y:s.y,z:s.z,r:.10,life:.25,c:'#d5d4e6'})}else if(s.k=='carrot'||s.k=='fish')s.roll=Math.sin(s.t*14)*.3;else if(s.k=='bigsnow')s.pitch=0,s.yaw+=dt*3;else if(s.k=='pie'||s.k=='crumb'||s.k=='plate'||s.k=='cake'||s.k=='toast'||s.k=='snow'||s.k[0]=='s'&&s.k[1]=='c')s.yaw+=dt*5;else if(s.k=='tomato')s.roll=Math.sin(s.t*9)*.5;else if(s.k=='eek')s.s=.8+Math.min(.5,s.t*.6)+Math.sin(s.t*22)*.06;else s.roll=s.t*9;
  // his head flies out, stops, and flies home
  if(s.home){const e=s.home;if(e.state=='dead'||e.mood!='lost')s.home=null;else if(s.t<1)s.vx*=1-dt*1.9,s.vz*=1-dt*1.9;else{const a=toward(s,e),v=Math.min(12,(s.t-1)*20);s.vx=lerp(s.vx,Math.sin(a)*v,Math.min(1,dt*9));s.vz=lerp(s.vz,Math.cos(a)*v,Math.min(1,dt*9));if(near(s,e)<1){S.darts.splice(i,1);continue}}}
  let gone=s.z>low_+1||s.z<top_-1||Math.abs(s.x)>wide;
  if(!gone&&S.mode=='play'&&h.state!='down'&&Math.hypot(s.x-h.x,s.z-h.z)<s.r+h.r*.72){if(rolling(h)){hurtHero(s)}else if(h.hurt<=0){hurtHero(s);gone=!s.home}}
  if(gone)S.darts.splice(i,1)}}

// ---- chests and what is in them ----
// golden chests fly in from one side, wave their way across, and leave at the top if nobody opens them
function flyStep(c,dt){const g=c.g,on=S.at>=c.d&&c.ft<15&&(S.mode=='play'||c.ft>0);g.visible=on;if(!on){c.z=-99;return}const T=11.5,side=Math.sign(c.d%2-.5);c.ft+=c.open?dt*.0:dt;c.t+=dt;c.shake=Math.max(0,c.shake-dt);
 if(!c.open){const q=c.ft,a=side*Math.cos(q*.82)*(SIDE-1.3),out=Math.max(0,q-T);if(q<1.2)c.x=lerp(side*(wide+3),a,ease(q/1.2));else c.x=a;c.z=Math.max(top_+6.8,-11)+3*Math.sin(q*1.25)-out*out*3;c.y=1.5+Math.sin(q*3)*.25+out*2;if(out>2.4)c.ft=99;if(Math.random()<dt*9)fx.add({k:'star',x:c.x+rnd(-.9,.9),y:c.y+rnd(0,.9),z:c.z+.3,vy:-1.2,g:2,r:.75,life:.6,c:'#ffe58a',spin:3})}
 else{if(c.open==1){c.open=2;fx.stars(c.x,2.6,c.z,20);const two=golden_()=='shoes';loot('up',c.x,c.z,{y:c.y,vy:6,vz:3.5,vx:two?-2.2:0,fly:true});clover(c);if(two)loot('shoes',c.x,c.z,{y:c.y,vy:6.5,vz:3.5,vx:2.2,fly:true});burst('coin',c.x,c.z,3);burst('gem',c.x,c.z,3)}if(c.t>.7){c.y+=dt*(c.t-.5)*12;c.z-=dt*(c.t-.5)*14;if(c.z<top_-6)c.ft=99}}
 const f=Math.sin((c.ft+c.t)*(c.open?26:15));for(const w of g.userData.wings)w.rotation.z=.25+f*.75;g.userData.lid.rotation.x=c.open?kf(c.t,[[0,0],[.15,-2.1],[.28,-1.75]]):0;
 g.position.set(c.x,c.y+f*-.09,c.z);g.rotation.set(.12,0,Math.sin(c.shake*60)*c.shake*.6);g.scale.setScalar(1.3+c.shake*.5)}
function chestStep(c,dt){if(c.fly){flyStep(c,dt);return}c.z=S.at-c.d;const on=c.z>top_-3&&c.z<low_+3;c.g.visible=on;if(!on)return;c.shake=Math.max(0,c.shake-dt);c.g.position.set(c.x,0,c.z);c.g.rotation.z=Math.sin(c.shake*60)*c.shake*.4;c.g.scale.setScalar(1.15+c.shake*.4);if(!c.open)return;c.t+=dt;const l=c.g.userData.lid;if(c.t<.22){c.g.rotation.z=Math.sin(c.t*55)*.08;return}l.rotation.x=kf(c.t-.22,[[0,0],[.15,-2.1],[.28,-1.75]]);
 if(c.open==1){c.open=2;fx.stars(c.x,1.2,c.z,12);const k={food:'drumstick'}[c.what]||c.what;if(k!='coins')loot(k,c.x,c.z,{vy:7,vz:2.2,fly:true});clover(c);burst('coin',c.x,c.z,c.what=='coins'?10:2);burst('gem',c.x,c.z,c.what=='coins'?4:1)}}
// now and then a clover leaf jumps out of a chest: about one chest in six, and at the latest the ninth. Four leaves make one more continue
const LEAVES=4,LUCK=.17;
function clover(c){if(Math.random()<LUCK||++S.dry>=9){S.dry=0;loot('clover',c.x,c.z,{y:c.y||.8,vy:8,vz:3.6,vx:c.x>0?-2.6:2.6,fly:true})}}
function extraLife(){S.leaves-=LEAVES;S.tries++;const e=$('clover');e.className='';void e.offsetWidth;e.className='on';clearTimeout(extraLife.t);extraLife.t=setTimeout(()=>e.className='',2700);S.hero.safe=Math.max(S.hero.safe||0,2.5);sfx.life();rumble(.5,250);fx.stars(S.hero.x,2,S.hero.z,20,'#8ff07a')}
// a golden chest: better swords, and sometimes the fast shoes too. Never in the first one of a stage
function golden_(){const h=S.hero;S.golds=(S.golds||0)+1;return S.golds>1&&!h.shoes&&!S.run&&Math.random()<(h.arms>=ARMS.length-1?.75:.4)?'shoes':'up'}
let heels=null;
function heelStep(){const h=S.hero,on=h.shoes&&S.mode=='play'&&h.g.visible&&!(h.frog>0)&&h.state!='roll'&&h.state!='down';if(!on){if(heels)heels.visible=false;return}
 if(!heels){heels=new THREE.Group;for(const q of[1,-1]){const w=World.thing('wing');w.scale.set(.82,.82,.82*q);if(q<0)w.rotation.y=Math.PI;w.position.set(q*.30,.42,.25);heels.add(w)}scene.add(heels)}
 heels.visible=true;heels.position.set(h.x,h.y||0,h.z);heels.rotation.y=h.face-Math.PI;const f=Math.sin(S.t*22)*.45;heels.children[0].rotation.z=.35+f;heels.children[1].rotation.z=-.35-f}
function lootStep(l,dt){const h=S.hero;l.t+=dt;l.age+=dt;l.z+=S.speed*dt*(l.k=='coin'||l.k=='gem'?1:.55);if(l.fly){l.vy-=17*dt;l.x=clamp(l.x+l.vx*dt,-SIDE,SIDE);l.z+=l.vz*dt;l.y+=l.vy*dt;const f=l.k=='basket'?0:.6;if(l.y<f){l.y=f;l.vy*=-.4;l.vx*=.5;l.vz*=.4;if(Math.abs(l.vy)<1){l.fly=false;l.vz=0}}}
 l.g.position.set(l.x,l.y+(l.fly||l.k=='basket'?0:Math.sin(l.t*3.4)*.1),l.z);l.g.rotation.set(l.k=='basket'?0:-.75,l.k=='basket'?Math.sin(l.t*2)*.15:l.k=='coin'||l.k=='gem'||l.k=='drumstick'?l.t*2.6:Math.sin(l.t*2.4)*.5,0);
 if(l.z>low_+1.5&&l.k!='basket'){gone();return}if(l.k=='basket')l.z=Math.min(l.z,low_-2);if(S.boss&&(l.k=='up'||l.k=='drumstick'||l.k=='shoes'||l.k=='clover'))l.z=Math.min(l.z,low_-1.6);
 if(S.mode!='play'||h.state=='down'||l.age<.3)return;const d=near(l,h),small=l.k=='coin'||l.k=='gem';if(d<(h.guard?6:3.4)&&small&&l.age>.5){const q=Math.min(1,dt*8);l.x+=(h.x-l.x)*q;l.z+=(h.z-l.z)*q}
 if(d>(small?.9:1.3)||l.k=='basket'&&l.fly)return;
 if(l.k=='coin'){S.coins++;S.rich++;if(S.coins%Spells.COST==0&&S.coins<=Spells.COST*4){sfx.gem();say.pop(Spells.LIST[S.coins/Spells.COST-1].name+' ready!',h.x,3.4,h.z,'#d9c2ff',.8)}points(100);sfx.coin();fx.stars(l.x,1,l.z,2)}
 else if(l.k=='gem'){points(300);sfx.gem();if(++S.gems>=GEMS){S.gems-=GEMS;S.rush+=RUSH;banner('Double speed!',1.8);sfx.clear();sfx.charge2();shake(.2);fx.stars(h.x,2,h.z,24,'#8fe6ff');rumble(.5,200)}fx.stars(l.x,1,l.z,5,'#8fe6ff')}
 else if(l.k=='up'){if(h.arms<ARMS.length-1){h.arms++;banner(ARMS[h.arms].name+'!',1.7)}else{points(1000,l.x,2.4,l.z)}sfx.charge2?sfx.charge2():sfx.gem();sfx.gem();fx.stars(h.x,1.8,h.z,14,'#8fe6ff');shake(.12)}
 else if(l.k=='clover'){S.leaves++;fx.stars(l.x,1.4,l.z,12,'#8ff07a');if(S.leaves>=LEAVES)extraLife();else{sfx.leaf();say.pop('Clover leaf '+S.leaves+' of '+LEAVES,h.x,3.3,h.z,'#a6f58f',.85)}}
 else if(l.k=='shoes'){h.shoes=true;banner('Fast shoes!',1.8);say.pop('Wheee!',h.x,3.3,h.z,'#ffe05c',.9);sfx.charge2?sfx.charge2():sfx.gem();sfx.clear();fx.stars(h.x,.8,h.z,18,'#ffffff');shake(.12)}
 else if(l.k=='shield'){h.guard=3;h.p.show(['shield'],true);banner('Chick shield!',1.6);sfx.chest();fx.stars(h.x,1.8,h.z,10)}
 else if(l.k=='bell'){banner('Dinner bell! Everybody out!',2);sfx.clear();shake(.45);S.darts.length=0;for(const e of[...S.foes])if(!e.chief&&e.state!='dead')kill(e,true)}
 else if(l.k=='drumstick'){if(h.hp>=h.max)points(500,l.x,1.9,l.z);else{h.hp=Math.min(h.max,h.hp+2);say.pop('Yum!',h.x,3.1,h.z,'#a6e85f',.9)}sfx.eat()}
 else win();
 hud();gone();function gone(){scene.remove(l.g);const i=S.loot.indexOf(l);if(i>=0)S.loot.splice(i,1)}}

// ---- the end, good or bad ----
function win(){const last=S.stage==STAGES.length-1;if(!last){banner('Stage clear!',2);setTimeout(()=>S.mode=='won'&&banner(['Hey! The basket is empty!','Lunch! And now a nap.','','Lunch! It needs a fridge.','','','Lunch! But who cooked it?','Only a receipt: "Sold to the Queen"!'][S.stage]||'',2.4),2300)}S.mode='won';S.mt=0;S.score+=1000+S.hero.hp*500;const h=S.hero;set(h,'win');h.hurt=0;h.p.play('win',1);S.shots.length=S.darts.length=0;S.slow=1;SND.mood('won',false);sfx.win();S.endT=last?0:5;if(last){const T=S;banner('Lunch! And now...',2.4);setTimeout(()=>S==T&&$('dark').classList.add('on'),2700);setTimeout(()=>S==T&&finale(),3250)}for(let i=0;i<7;i++)setTimeout(()=>S.mode=='won'&&fx.stars(h.x+rnd(-1.5,1.5),rnd(2,3.6),h.z,9,['#ffd84a','#ff8fb3','#8fe6ff','#a6e85f'][i%4]),900+i*340)}
// everybody dances
function finale(){S.mode='cut';S.endT=0;disco.open();setTimeout(()=>$('dark').classList.remove('on'),120)}
function record(){let b=0;const key='clonk3d-shooter'+(level?'-'+level:'');try{b=+localStorage.getItem(key)||0;if(S.score>b)localStorage.setItem(key,S.score)}catch{}return Math.max(b,S.score)}
function ended(){if(S.mode=='won'&&S.stage==5)enter(6,true,true);else if(S.mode=='won'&&S.stage<STAGES.length-1)enter(S.stage+1,true);else if(S.mode=='won'){const b=record();panel('The end!',`Lunch is saved, and there is enough for everybody. `+`Score ${S.score}, ${S.rich} coins${S.kills?`, ${S.kills} lunch thieves`:''}. Best score on ${S.lv.name}: ${b}.`,'Play again','again')}else{S.mode='over';const b=S.tries?0:record();S.tries>0?panel('Nap time!',`Sir Clonk will be back. Continues left: ${S.tries}. ${LEAVES} clover leaves give one more.`,'Continue','cont'):panel('Game over',`Score ${S.score}. Best score on ${S.lv.name}: ${b}.`,'Try again','again')}}
function again(){S.tries--;const h=S.hero;if(S.thin){h.hp=h.max;S.score=0;S.slow=1;S.mode='play';hide();hud();return thin.again()}Object.assign(h,{hp:h.max,hurt:3,thud:false,x:0,z:S.run?chase.home():HOME,face:Math.PI,arms:Math.max(2,h.arms),guard:3});h.p.show(['shield'],true);set(h,'move');h.p.play(S.run?'flee':'march');S.score=0;S.slow=1;S.mode='play';S.darts.length=0;S.falls.length=S.roots.length=0;for(const e of[...S.foes])if(!e.chief&&e.state!='dead')kill(e,true);fx.stars(h.x,1.6,h.z,12);hide();hud()}
function panel(t,m,b,act){$('panel').dataset.act=act;$('title').textContent=t;$('msg').textContent=m;$('go').textContent=b;$('go').dataset.act=act;$('panel').className='card';$('panel').hidden=false;document.body.classList.remove('playing');if(!LITE)$('go').focus()}
function hide(){$('panel').hidden=true;document.body.classList.add('playing');$('go').blur();for(const k in keys)keys[k]=false}
// Start: he raises his sword, then the camera flies up
// the curtain: browsers only allow sound after a touch, so that touch opens the show
let gated=true,since=0;
function openGate(){if(!gated||!ready)return;gated=false;SND.wake();const g=$('gate'),b=document.body;g.classList.add('open');b.classList.remove('gated');b.classList.add('opening');setTimeout(()=>{b.classList.remove('opening');if(!LITE&&!$('panel').hidden)$('go').focus()},800);setTimeout(()=>g.remove(),1900)}
function gateStep(t){since=since||t;if(SND.ac?.state=='running'&&SND.now=='title'){openGate();return}const w=SND.bufs.overture||t-since>6000?inp=='touch'?'Tap to begin':inp=='pad'?'Press a button to begin':'Click or press any key to begin':'Loading…';if($('begin').textContent!=w){$('begin').textContent=w;$('gate').classList.toggle('set',w!='Loading…')}}
$('gate').addEventListener('click',openGate);
addEventListener('keydown',e=>{if(!gated||e.metaKey||e.ctrlKey||e.altKey)return;e.stopImmediatePropagation();if(e.key!='Tab')e.preventDefault();if(e.key!='Shift')openGate()},true);
// from one stage to the next: a round curtain closes, the next road is built behind it, and it opens again
const nap=ms=>new Promise(r=>setTimeout(r,ms));let moving=false;
async function enter(n,keep,quick){if(moving)return;moving=true;const I=$('iris'),h=S.hero,old=keep?{score:S.score,coins:S.coins,rich:S.rich,gems:S.gems,tries:S.tries,leaves:S.leaves,dry:S.dry,kills:S.kills}:null,me=keep?{arms:h.arms,guard:h.guard,shoes:h.shoes,hp:Math.min(h.max,h.hp+2)}:{arms:2,guard:3};
 try{if(!quick){I.querySelector('span').textContent='Stage '+(n+1);I.querySelector('strong').textContent=STAGES[n].name;I.hidden=false;I.className='open';void I.offsetWidth;I.className='';await nap(700)}
  $('panel').hidden=true;document.body.classList.remove('playing');const t=performance.now();await stageReady(n);if(!quick)await nap(Math.max(0,1500-(performance.now()-t)));
  if(S)S.az=.5;start(n);if(old)Object.assign(S,old);Object.assign(S.hero,me);S.hero.p.show(['shield'],me.guard>0&&n<2);hud()}
 catch(e){console.error(e);S.endT=0;$('panel').hidden=false;panel('The forest is dark','The next stage could not load. Check the internet and try again.','Try again','next');GAME.next=()=>enter(n,keep)}
 if(!quick){I.className='open';await nap(650);I.hidden=true}moving=false}
function start(n=0){if(typeof n!='number')n=0;openGate();SND.open(n);reset(n);if(n==2){document.body.classList.remove('playing');document.body.classList.add('run');chase.open(S)}else if(n==3){document.body.classList.remove('playing');cavern.open(S)}else if(n==6)ruin.open(S);else if(n==5){hide();thin.open(S,cameWhite);cameWhite=false}else if(n==4&&toTears){document.body.classList.remove('playing');S.boss=true;const e=spawn(HG,'',0,{chief:true,hp:640})||S.foes.find(o=>o.chief);set(e,'dead');frost.film(e,true)}else if(n==8&&toEnd){S.hero.hp=4;finale()}else if(n==8)intro.open(S);else{S.mode='raise';S.hero.p.play('raise',1)}toTears=toEnd=false;$('panel').hidden=true;$('go').blur();for(const k in keys)keys[k]=false;n>1||sfx.charge()}
function pause(){if(S.mode!='play')return;S.mode='pause';panel('Paused','Sir Clonk is catching his breath.','Resume','resume')}
function resume(){S.mode='play';hide()}
const toast=s=>{$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),4500)};
function act(){if(!ready||moving)return;SND.wake();stayAwake();const a=$('go').dataset.act;a=='resume'?resume():a=='cont'?again():a=='next'?GAME.next():start()}

// ---- magic: coins pay for it. The button casts the strongest spell he can pay for ----
function cast(){const h=S.hero,n=Math.min(4,Math.floor(S.coins/Spells.COST))-1;if(magic.busy())return;if(n<0){say.pop(Spells.COST+' coins for magic',h.x,3.2,h.z,'#d9c2ff',.62);sfx.pot();return}
 S.coins-=(n+1)*Spells.COST;h.safe=.7;banner(Spells.LIST[n].name+'!',1.5);sfx.charge2();fx.stars(h.x,2.4,h.z,18,'#c9a6ff');shake(.2);rumble(.5,200);magic.cast(n);hud()}

// ---- numbers on the screen ----
let shown='';function hud(){const h=S.hero,k=[h.hp,S.score,S.coins,h.arms,h.guard,h.shoes,S.gems,S.leaves,S.tries,Math.ceil(S.rush)].join();if(k==shown)return;shown=k;$('life').innerHTML=Array.from({length:h.max},(_,i)=>`<i class="${i<h.hp?'on':''}"></i>`).join('');$('life').setAttribute('aria-label',`Life ${h.hp} of ${h.max}`);$('life').classList.toggle('low',h.hp==1);$('score').textContent=String(S.score).padStart(6,'0');for(const[i,v,t]of[['coins',S.coins,S.coins],['gems',S.gems,S.gems+'/'+GEMS],['leaves',S.leaves,S.leaves+'/'+LEAVES],['tries',S.tries,'×'+S.tries]]){const e=$(i);if(v>(e.was||0)){e.classList.remove('got');void e.offsetWidth;e.classList.add('got')}e.was=v;e.textContent=t}$('rush').hidden=!(S.rush>0);$('rush').classList.toggle('end',S.rush<=3);$('rushbar').style.width=Math.min(1,S.rush/RUSH)*100+'%';$('rushsec').textContent=Math.ceil(S.rush);{const n=Math.min(4,Math.floor(S.coins/Spells.COST));[...$('spells').children].forEach((x,i)=>{x.className=i<n?i==n-1?'on best':'on':''});$('spellname').textContent=n?Spells.LIST[n-1].name:'';$('magicb').classList.toggle('off',!n);$('magicb').firstElementChild.innerHTML=Spells.LIST[Math.max(0,n-1)].icon+`<small>${Math.max(1,n)*Spells.COST}</small>`}$('combo').textContent=ARMS[h.arms].name+(S.rush>0?' ×2':'')+(h.guard?' + shield':'')+(h.shoes?' + shoes':'')}

// ---- camera: around him at chest height on the title, straight up after Start, and back down when he has won ----
const eye=new V3,look=new V3,e2=new V3;
function above(e,l){l.set(0,0,MID);e.set(0,Math.sin(EL)*dist,MID+Math.cos(EL)*dist)}
function camera(dt){const h=S.hero;S.mt+=dt;let k=1;
 if(S.mode=='cut'||disco&&disco.on||S.thin||S.run&&(S.mode=='cave'||S.mode=='won')){S.view=film().camera(eye,look,cam,above);S.shake=Math.max(0,S.shake-dt*1.4);const q=CALM?0:S.shake*S.shake*1.2;cam.position.copy(eye).add(e2.set(rnd(-q,q),rnd(-q,q)*.4,rnd(-q,q)));cam.lookAt(look);cam.up.set(0,1,0);return}
 if(S.mode=='title'){S.az+=dt*(CALM?.05:.32);k=0}
 else if(S.mode=='raise'){k=0;S.az+=dt*.32*Math.max(0,1-S.mt*2);if(S.stage==6&&S.mt>0&&h.p.clip=='idle'){h.p.play('raise',1);sfx.charge()}if(S.mt>.42&&!S.gleam){S.gleam=true;const p=h.p.at('sword');fx.stars(p.x,3.6,p.z,16,'#ffffff');fx.stars(p.x,3.6,p.z,8);sfx.clear();shake(.12)}if(S.mt>1.25){S.mode='rise';S.mt=0;S.az=wrap(S.az)}}
 else if(S.mode=='rise'){const q=S.mt/1.9;k=ease(clamp(q,0,1));if(S.stage==4&&h.p.clip=='raise'&&S.mt>.12){h.p.play('whoops',1);sfx.whoops();say.pop('Whoa!',h.x,3.4,h.z,'#ffe05c',.8);h.thump=1}if(h.thump&&S.mt>.5){h.thump=0;sfx.heavy();shake(.25);fx.puff(h.x,h.z,10,{s:1.4,c:'#ffffff'})}if(S.mt>(S.stage==4?1.25:.5)&&(h.p.clip=='raise'||h.p.clip=='whoops')){h.p.go=.4;h.p.play('march')}if(q>=1){S.mode='play';S.mt=0;S.az=0;hide();banner(stage().name,2);if(S.stage==4)setTimeout(()=>S.mode=='play'&&banner('Careful, slippery!',2),2300);if(S.stage==7)setTimeout(()=>S.mode=='play'&&say.pop('Mmm... I smell lunch!',S.hero.x,3.6,S.hero.z,'#ffe6a8',.9),1200);if(S.stage==8)setTimeout(()=>S.mode=='play'&&say.pop('So many cakes! Where is my lunch?',S.hero.x,3.6,S.hero.z,'#ffe6a8',.85),1200)}}
 else if(S.mode=='won'){k=1-ease(clamp((S.mt-.4)/2.2,0,1));if(S.mt>.4)S.az+=dt*.3}
 const tall=cam.aspect<1.1,az=S.mode=='rise'?S.az*(1-k):S.mode=='won'||k<1?S.az:0,el=lerp(.035,EL,k),r=Math.exp(lerp(Math.log((tall?15:8.8)+(S.mode=='raise'?ease(clamp(S.mt/.5,0,1))*1.9:S.mode=='rise'?1.9:0)),Math.log(dist),k));
 look.set(lerp(h.x,0,k),lerp(S.mode=='raise'||S.mode=='rise'?1.5+.35*Math.min(1,S.mode=='rise'?1:S.mt*2):1.5,0,k),lerp(h.z,MID,k));if(k<1&&S.mode!='won'){const o=(1-k)*(tall?0:-1.9*Math.min(1.2,cam.aspect/1.78));look.x+=Math.cos(az)*o;look.z-=Math.sin(az)*o;if(tall)look.y-=(1-k)*1.5}
 eye.set(look.x+Math.sin(az)*Math.cos(el)*r,look.y+Math.sin(el)*r,look.z+Math.cos(az)*Math.cos(el)*r);if(tall&&k<1)eye.y=Math.max(eye.y,.5+(1-k)*.6);if(S.stage>=6&&k<1){eye.x=clamp(eye.x,-9.4,9.4);if(S.at>LEN-6)eye.z=Math.max(eye.z,-6.5)}
 // the chef makes his entrance: come closer
 if(hall&&(hall.zoom>0||S.hid)){const far=hall.zoom<.35;if(S.hid&&far){S.hid=false;h.p.group.visible=true}else if(!S.hid&&!far){S.hid=true;h.p.group.visible=false}}
 if(hall&&hall.zoom>0){const b=S.foes.find(e=>e.chief),q=hall.zoom;if(b){e2.set(b.x*.6,(tall?6.2:5.4)+(b.kind==SP?1.3:0),b.z+(tall?17:12.5)+(b.kind==SP?2.6:0));eye.lerp(e2,q);e2.set(b.x*.6,b.kind==SP?3.5:2.7,b.z);look.lerp(e2,q)}}
 S.shake=Math.max(0,S.shake-dt*1.4);const q=CALM?0:S.shake*S.shake*2.6;cam.position.copy(eye).add(e2.set(rnd(-q,q),rnd(-q,q)*.4,rnd(-q,q)));cam.lookAt(look);S.view=k;
 if(inp=='touch'&&S.mode=='play'){e2.set(h.x,1.6,h.z).project(cam);const x=(e2.x+1)/2*innerWidth,y=(1-e2.y)/2*innerHeight,b=$('rollb').getBoundingClientRect(),m=S.run||S.thin?b:$('magicb').getBoundingClientRect();$('touch').classList.toggle('under',x>Math.min(b.left,m.left)-64&&y>Math.min(b.top,m.top)-30)}
 wide=Math.max(SIDE+2.5,Math.min(19,dist*Math.tan(cam.fov*Math.PI/360)*cam.aspect+1))}
const h1=()=>S.hero;
function step(dt){S.t+=dt;if(S.slowT>0){S.slowT-=dt;if(S.slowT<=0)S.slow=1}let d=dt*S.slow;if(S.stop>0){S.stop-=dt;d=0}
 const boss=S.foes.find(e=>e.chief);
 // the road rolls by itself, until the captain stands in the way
 const want=S.thin?thin.speed():S.run?chase.speed():S.mode=='play'?S.at>=LEN?0:S.hero.state=='down'?0:SPEED:S.mode=='rise'?SPEED*ease(clamp(S.mt/1.9,0,1)):0;S.speed=lerp(S.speed,want,Math.min(1,d*4));S.at+=S.speed*d;
 if(S.mode=='play'&&d&&!S.run&&!S.thin){while(S.next<stage().road.length&&S.at>=stage().road[S.next][0]){const w=stage().road[S.next++];wave(w);S.dbl=(S.dbl||0)+S.lv.twice;if(S.dbl>=1&&!/^(cheese|fight|sweets|pillar|sneeze)$/.test(w[1])){S.dbl-=1;S.queue.push({t:2.6,f:()=>S.boss||wave([0,w[1],w[2],w[3],w[4],-(w[5]||0)])})}if(S.lv.hard&&/^(guard|tray|flip)$/.test(w[1]))S.queue.push({t:1.6,f:()=>wave([0,'cross','snoot',S.next%2?'red':'blue',2,0])})}
  // the waiters do not leave the chef alone
  if(S.stage==7&&S.boss&&boss&&boss.state!='dead'&&(S.help=(S.help??5)-d)<0){S.help=[15,12,9][level];if(S.foes.length<4)wave([0,'cross','snoot',Math.random()<.5?'red':'blue',2,0])}
  // the kitchen: pancakes never stop falling, one above him and on the harder levels more around him
  if(S.stage==7&&S.at>6&&(S.pan=(S.pan??2)-d)<0){S.pan=[1.5,1.2,.95][level]*(S.boss?1.6:1);for(let i=0;i<level+(S.boss?1:2);i++)S.falls.push({x:clamp(h1().x+(i?rnd(-5,5):h1().vx*.35),-SIDE,SIDE),z:clamp(h1().z+(i?rnd(-3.5,2):rnd(-.4,.4)),top_+8,low_-1.5),t:-i*.18,k:'pancake',yaw:rnd(0,6)});sfx.flip()}
  if(S.stage==1&&S.at>=LEN-11&&!S.boss){S.boss=true;spawn(T,'',0,{chief:true,hp:820,z:-30})}
  if(S.stage==6&&S.at>=LEN-.5&&!S.boss){S.boss=true;S.queue.push({t:.2,f:()=>ruin.gate(1)},{t:1.5,f:()=>ruin.gate(2)},{t:2.4,f:()=>{banner(stage().boss+'!',2.6);sfx.alarm&&sfx.alarm();spawn(LU,'',0,{chief:true,hp:720,z:-19})}})}
  if(S.stage==7&&S.at>=LEN-.5&&!S.boss){S.boss=true;S.queue.push({t:.2,f:()=>ruin.gate(1)},{t:1.5,f:()=>hall.knock()},{t:2.4,f:()=>{banner(stage().boss+'!',2.6);sfx.alarm&&sfx.alarm();spawn(BL,'',0,{chief:true,hp:960,z:-19})}})}
  if(S.stage==8&&S.at>=LEN-.5&&!S.boss){S.boss=true;S.queue.push({t:.2,f:()=>ruin.gate(1)},{t:1.6,f:()=>{sfx.horn();say.pop('Make way for the Queen!',0,2,-7,'#ffe05c',1.1)}},{t:2.8,f:()=>{banner(stage().boss+'!',2.6);sfx.alarm&&sfx.alarm();spawn(SP,'',0,{chief:true,hp:1150,z:-19})}})}
   if(S.at>=LEN-.5&&!S.boss){S.boss=true;banner(stage().boss+'!',2.6);sfx.alarm&&sfx.alarm();S.queue.push(S.stage==4?{t:.8,f:()=>spawn(HG,'',0,{chief:true,hp:640})}:S.stage==3?{t:.8,f:()=>spawn(N,'',0,{chief:true,hp:520})}:{t:.8,f:()=>spawn(G,'gold',0,{chief:true,scale:2.7,hp:300})})}
  for(const q of[...S.queue])if((q.t-=d)<=0){S.queue.splice(S.queue.indexOf(q),1);q.f()}}
 if(d&&S.thin)thin.step(d);else if(d){heroStep(d);if(S.run)chase.step(d);else if(S.mode=='cut'||disco&&disco.on)film().step(d);if(S.mode!='title'&&S.mode!='raise'){if(S.mode=='cut'&&S.stage==4)S.foes.forEach(place);else{const v=S.speed,k=S.lv.foe;S.speed=v/k;for(const e of[...S.foes])foeStep(e,d*k);S.speed=v}airStep(d);S.extra=groundStep(d)}magic.step(d);field.step(d,S.hero,S.hero.guard>0&&S.hero.state!='down'&&S.mode=='play'&&!S.hid);for(const l of[...S.loot])lootStep(l,d)}
 for(const c of S.chests)chestStep(c,d);
 if(S.endT>0){S.endT-=dt;if(S.endT<=0)ended()}
 if(S.banner>0){S.banner-=dt;if(S.banner<=0)$('banner').classList.remove('on')}
 const bar=boss&&boss.state!='dead'&&boss.state!='walk'||boss&&boss.kind==G;$('boss').hidden=!bar;if(bar)$('bossbar').style.width=clamp(boss.hp/boss.max,0,1)*100+'%';
 if(d){S.hero.p.update(d);for(const e of S.foes)e.p.update(d);fx.update(d);say.update(d)}
 camera(dt);world.update(dt,S.at,S.view<.999,-far_,S.hero);for(const k in flock)flock[k](k=='sword'||k=='gsword'?S.shots:GROUND[k]?S.extra||[]:S.darts);heelStep();if(ruin)ruin.hall(dt,S.stage>=6);if(hall)hall.tick(d);if(S.run)chase.draw();if(S.thin)thin.draw();hud()}
const GROUND={wafer:1,cherry:1,pancake:1,bomb:1,slab:1,curl:1,burger:1,mark:1,root:1,acorn:1};

// ---- what he plays with right now: keys, a joypad or thumbs. The help and the buttons on the screen follow ----
let inp='';
const NAMES={xbox:['A','B','X','Y','Menu','View','RB','LB'],sony:['✕','○','□','△','Options','Create','R1','L1'],nintendo:['B','A','Y','X','+','−','R','L']};
function using(m,again){if(m==inp&&!again)return;inp=m;const c=document.body.classList;c.toggle('lite',m=='touch');c.toggle('padon',m=='pad');const N=NAMES[joy.kind];for(const[i,s,b]of[['go2','Stage 2: Night',1],['go3','Stage 3: Bats',3],['go4','Stage 4: Cave',2],['go5','Stage 5: Ice',6],['go6','Stage 6: Run',7],['go7','Stage 7: Ruins',-1],['go8','Stage 8: Kitchen',-1],['go9','Stage 9: Banquet',-1],['goend','The end: Disco',-1]])$(i).textContent=s+(m=='pad'&&b>0?' ('+N[b]+')':'');const k=s=>`<kbd>${s}</kbd>`;
 $('joy').innerHTML=`Joypad ready! Stick or arrows walk<br>Hold ${k(N[0])} to throw, ${k(N[1])} roll and dodge<br>${k(N[3])} magic, ${k(N[4])} pause<br>${k(N[5])} sound on or off`;
 $('magickey').textContent=m=='pad'?N[3]:m=='key'?'C':'';if(m!='touch'){pad.x=pad.y=0}}
// a phone must not fall asleep while only a joypad is used
let awake=null;async function stayAwake(){try{if(!awake&&navigator.wakeLock){awake=await navigator.wakeLock.request('screen');awake.addEventListener('release',()=>awake=null)}}catch{}}

// ---- joypad: any pad the browser knows ----
// the level can change on the title and after the end, never in the middle of a game
const choosing=()=>!$('panel').hidden&&!moving&&(S.mode=='title'||$('panel').dataset.act=='again'),pick2=n=>{n=clamp(n,0,2);if(n!=level){setLevel(n);SND.wake();sfx.swing()}};
document.querySelectorAll('#levels button').forEach((b,i)=>b.addEventListener('click',()=>{if(choosing())pick2(i)}));setLevel(level);
addEventListener('keydown',e=>{if(!gated&&S&&choosing()&&(e.code=='ArrowLeft'||e.code=='ArrowRight')){pick2(level+(e.code=='ArrowLeft'?-1:1));e.preventDefault()}});
// the stage buttons are for testing only: open the page with #stages to see them
const TEST=/stages/.test(location.hash);document.body.classList.toggle('stages',TEST);
function pads(){try{return[...(navigator.getGamepads?.()||[])].filter(p=>p&&p.connected)}catch{return[]}}
function rumble(v,ms){if(inp=='touch'&&!CALM)try{if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(ms*.35)}catch{}if(joy.on)for(const p of pads())try{p.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:v,weakMagnitude:v*.6})?.catch(()=>{})}catch{}}
function readPads(now){const list=pads(),on=list.length>0;if(on!=joy.on){joy.on=on;if(on){const id=list[0].id;joy.kind=/054c|playstation|dualsense|dualshock/i.test(id)?'sony':/057e|nintendo|joy-con|switch/i.test(id)?'nintendo':'xbox';using('pad',true);joy.was={hit:1,go:1,roll:1,mag:1,b0:1,b2:1,b3:1,b4:1,b5:1}}else{joy.x=joy.y=0;joy.hit=false;using(LITE?'touch':'key');pause()}}
 if(!on)return;
 let x=0,y=0,run=false,hit=false,roll=false,go=false,mag=false,b0=false,b2=false,b3=false,b4=false,b5=false;for(const p of list){const b=i=>!!p.buttons[i]?.pressed;let ax=p.axes[0]||0,ay=p.axes[1]||0;const d=Math.hypot(ax,ay);if(d<.25)ax=ay=0;else{const k=Math.min(1,(d-.25)/.65)/d;ax*=k;ay*=k}
  if(b(14))ax=-1;if(b(15))ax=1;if(b(12))ay=-1;if(b(13))ay=1;if(p.mapping!='standard'&&p.axes.length>9&&Math.abs(p.axes[9])<=1.01){const a=Math.round((p.axes[9]+1)*3.5)*Math.PI/4;ax=Math.sin(a);ay=-Math.cos(a)}
  const l=Math.hypot(ax,ay);if(l>1){ax/=l;ay/=l}if(l>Math.hypot(x,y)){x=ax;y=ay}mag=mag||b(3);b0=b0||b(0);b2=b2||b(8);b3=b3||b(2);b4=b4||b(4);b5=b5||b(5);roll=roll||b(1)||b(4)||b(5)||b(6)||b(7);hit=hit||b(0)||b(2);go=go||b(9)}
 const was=joy.was;joy.x=x;joy.y=y;joy.hit=hit;if(x||y||hit||roll||mag||go)using('pad');
 const H=b0&&!was.b0,GO=go&&!was.go,L=roll&&!was.roll,M=mag&&!was.mag,X3=b3&&!was.b3,X4=b4&&!was.b4,X5=b5&&!was.b5;joy.was={hit,go,roll,mag,b0,b2,b3,b4,b5};if(H||GO||L||M)SND.wake();if(b2&&!was.b2){SND.wake();const v=!(SND.on.sound||SND.on.music);for(const n of['sound','music'])if(SND.on[n]!=v)$(n).click();toast(v?'Sound on':'Sound off')}
 if(SND.on.sound&&SND.ac&&SND.ac.state!='running'&&S.mode!='title')toast('For sound: touch the screen or press a key once');
 if(gated){if(H||GO||L||M)openGate()}else if(!$('panel').hidden){const X=Math.abs(x)>.6?Math.sign(x):0;if(X&&X!=joy.wasX&&choosing())pick2(level+X);joy.wasX=X;if(H||GO)act();else if(TEST&&S.mode=='title'&&(L||M||X3))$(X4?'go6':X5?'go5':L?'go2':M?'go3':'go4').click()}else if(S.mode=='cut'){if(H||GO)film().skip()}else if(GO)pause();else{if(L)press('roll');if(M)press('magic')}}

// ---- keys and thumbs ----
const MAP={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ShiftLeft:'roll',ShiftRight:'roll',Space:'hit',KeyJ:'hit',KeyZ:'hit',KeyX:'roll',KeyK:'roll',KeyC:'magic',KeyL:'magic',KeyE:'magic'};
addEventListener('keydown',e=>{if(S&&S.mode=='cut'){if(!e.repeat&&['Space','Enter','Escape','KeyX','KeyJ','KeyZ'].includes(e.code)){e.preventDefault();film().skip()}return}if((e.code=='KeyP'||e.code=='Escape')&&!e.repeat&&S){S.mode=='pause'?resume():pause();return}const k=MAP[e.code];if(!k||!$('panel').hidden)return;e.preventDefault();if(e.repeat)return;using('key');if(k=='roll'||k=='magic')press(k);else keys[k]=true});
addEventListener('keyup',e=>{const k=MAP[e.code];if(!k)return;keys[k]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&!GAME.hold)pause()});
$('go').addEventListener('click',act);$('pause').addEventListener('click',()=>{$('pause').blur();pause()});
for(const[k,n]of[['sound','Sound'],['music','Music']])$(k).addEventListener('click',()=>{const v=SND.on[k]=!SND.on[k];$(k).textContent=n+': '+(v?'on':'off');$(k).setAttribute('aria-pressed',v);$(k).blur();if(k=='sound')sfx.coin()});
addEventListener('pointerdown',e=>{if(e.pointerType=='touch')using('touch')},true);using(LITE?'touch':'key');
{$('rollb').addEventListener('pointerdown',e=>{e.preventDefault();press('roll')});$('magicb').addEventListener('pointerdown',e=>{e.preventDefault();press('magic')});
 // the stick starts wherever the thumb lands; a quick tap or a second finger rolls (on the ice the right half jumps at once); two thirds of the way out is already running
 const pd=$('pad'),nub=$('nub'),zone=$('zone');let id=null,cx=0,cy=0,r=1,t0=0,far=0,sx=0,sy=0;
 const lift=()=>{id=null;pad.x=pad.y=0;pad.run=false;nub.style.transform='';pd.classList.remove('run');pd.style.cssText=''},put=()=>{pd.style.cssText=`right:auto;bottom:auto;left:${cx-r}px;top:${cy-r}px`},
 pull=e=>{let x=e.clientX-cx,y=e.clientY-cy,d=Math.hypot(x,y);if(d>r*1.25){const k=(d-r*1.25)/d;cx+=x*k;cy+=y*k;x-=x*k;y-=y*k;d=r*1.25;put()}const a=d/r,m=a<.1?0:Math.min(1,a/.4);pad.x=d?x/d*m:0;pad.y=d?y/d*m:0;const s=Math.min(1,r/(d||1))*.62;nub.style.transform=`translate(${x*s}px,${y*s}px)`;pd.classList.toggle('run',a>.45)};
 zone.addEventListener('pointerdown',e=>{e.preventDefault();if(id!==null||S.thin&&e.clientX>innerWidth/2){press('roll');return}id=e.pointerId;t0=e.timeStamp;far=0;sx=e.clientX;sy=e.clientY;try{zone.setPointerCapture(id)}catch{}r=pd.offsetWidth/2;cx=e.clientX;cy=e.clientY;put();pull(e)});zone.addEventListener('pointermove',e=>{if(e.pointerId===id){far=Math.max(far,Math.hypot(e.clientX-sx,e.clientY-sy));pull(e)}});for(const n of['pointerup','pointercancel','lostpointercapture'])zone.addEventListener(n,e=>{if(e.pointerId!==id)return;if(n=='pointerup'&&far<12&&e.timeStamp-t0<200)press('roll');lift()});
 addEventListener('contextmenu',e=>e.preventDefault());for(const n of['gesturestart','dblclick'])document.addEventListener(n,e=>e.preventDefault());addEventListener('blur',lift);
 const el=document.documentElement,ask=el.requestFullscreen||el.webkitRequestFullscreen,can=ask&&(document.fullscreenEnabled||document.webkitFullscreenEnabled);
 if(can&&LITE)$('go').addEventListener('click',async()=>{if(document.fullscreenElement||document.webkitFullscreenElement)return;try{await ask.call(el);await screen.orientation?.lock?.('landscape')}catch{}})}
const soon=()=>{fit();for(const t of[120,350,800,1500])setTimeout(fit,t)};addEventListener('resize',soon);addEventListener('orientationchange',soon);window.visualViewport?.addEventListener('resize',fit);
$('c').addEventListener('webglcontextlost',e=>{e.preventDefault();$('msg').textContent='The picture was lost. Please reload the page.';$('panel').hidden=false});

// ---- loop. If the device is slow, the picture gets a little coarser, then loses its soft shadows ----
let capped=false,before=0,full=0,last=0,slowN=0,sumT=0,cnt=0;const perf={fps:0,ms:0};
function tune(ms){if(ms>100)return;sumT+=ms;if(++cnt<90)return;const a=sumT/cnt;perf.ms=a;perf.fps=1000/a;sumT=cnt=0;
 // a phone that saves its battery draws 30 pictures a second whatever we do: then give the good picture back
 if(before){if(a>before*.9&&a>30&&a<37){capped=true;ratio=full;fit()}before=0}
 if(capped)return;if(a>21&&S.mode=='play'){if(++slowN>=2){slowN=0;if(ratio>1){before=a;full=full||ratio;ratio=Math.max(1,ratio-.35);fit()}else if(R.shadowMap.enabled&&sun.castShadow){sun.castShadow=false}}}else slowN=0}
const draw=()=>R.render(scene,cam);
function frame(t){requestAnimationFrame(frame);if(GAME.hold)return;const ms=t-last;last=t;tune(ms);readPads(t);const dt=Math.min(.033,ms/1000||0);if(S.mode!='pause')step(dt);if(gated)gateStep(t);{const q=!(S.mode=='title'&&!gated&&ready&&SND.on.music&&SND.bufs.overture&&SND.ac?.state!='running');if($('hear').hidden!=q){$('hear').textContent=inp=='touch'?'Tap the picture for music':'Click the picture for music';$('hear').hidden=q}}SND.mood(disco&&disco.on?'disco':S.mode=='rise'||S.mode=='raise'?'play':S.mode=='cut'||S.mode=='cave'?film().mood():S.mode,S.mode=='play'&&(S.boss||S.foes.length>3),S.boss);draw()}
function portrait(){// his face, for the corner of the screen
 const p=new Puppet('clonk'),s=new THREE.Scene,c=new THREE.PerspectiveCamera(24,1,.1,50),r=new THREE.WebGLRenderTarget(192,192);s.add(p.group,new THREE.HemisphereLight(0xffffff,0xd8c0b0,.6));const l=new THREE.DirectionalLight(0xffffff,.7);l.position.set(-3,5,6);s.add(l);p.group.rotation.y=.42;p.show(['sword','shield'],false);p.update(.5);p.life=1;p.update(.5);c.position.set(0,2.05,6.4);c.lookAt(0,2.02,0);const o=R.getPixelRatio();R.setPixelRatio(1);R.setSize(192,192,false);R.setClearColor(0xffc531,1);R.render(s,c);$('face').src=R.domElement.toDataURL('image/png');r.dispose()}
// the night: its monsters come over the internet while stage 1 is played; the forest itself is built behind the curtain
let nightFile=null;
function fetchNight(){return nightFile=nightFile||new Promise((ok,no)=>{const s=document.createElement('script');s.src='models-night.js';s.onload=ok;s.onerror=()=>{nightFile=null;s.remove();no(new Error('night models'))};document.body.append(s)})}
// the cave folk come while stage 2 or 3 is played
let caveFile=null;
function fetchCave(){return caveFile=caveFile||new Promise((ok,no)=>{const s=document.createElement('script');s.src='models-cave.js';s.onload=ok;s.onerror=()=>{caveFile=null;s.remove();no(new Error('cave models'))};document.body.append(s)})}
function golden(){if(flock.gsword)return;reskin('clonk','golden',{only:'sword',swap:{'#c9d3e6':'#ffd84a','#ffc531':'#4f7df0','#8a5236':'#6a3a8f','#ee3b4b':'#ff5a6e'}});flock.gsword=World.swarm(scene,'gsword',230)}
// the North Pole comes while stage 4 is played
let iceFile=null;
function fetchIce(){return iceFile=iceFile||new Promise((ok,no)=>{const s=document.createElement('script');s.src='models-ice.js';s.onload=ok;s.onerror=()=>{iceFile=null;s.remove();no(new Error('ice models'))};document.body.append(s)})}
async function iceReady(){if(worlds[4])return;await fetchIce().catch(()=>nap(800).then(fetchIce));if(!Cast.hugo)await loadCast();golden();
 reskin(WD,'plum',{swap:{'#46528c':'#8a4a86','#2c3563':'#5c2b5e'}});reskin(NM,'pink',{swap:{'#4b4470':'#c0507f','#4fb87a':'#8f62d0','#d6f5c8':'#f0dcff'}});reskin(HG,'mad',{fur:[.42,.74,1]});reskin(IG,'ginger',{swap:{'#e4f5ff':'#c98a4c','#8fc3e6':'#fff3e0','#a5d2ee':'#96592c'}});
 const T=['fish','plate','carrot','snow','bigsnow','scoopA','scoopB','scoopC'];T.forEach((k,i)=>flock[k]=World.swarm(scene,k,[50,50,50,70,10,30,30,30][i]));
 frost=Frost.make({fx,say,sfx,dart,leaves,shake,rumble,near,steer,place,spawn,hurtHero,bossZ,SIDE,LEN,drop,breaking:()=>World.breaking(worlds[4],scene),clean(e){for(const o of[...S.foes])if(o!=e)drop(o);for(const l of[...S.loot,...S.chests])scene.remove(l.g);S.loot.length=S.chests.length=0;fx.clear()},end(){S.mode='won';S.mt=0;cameWhite=true;enter(5,true,true)},get S(){return S},get top(){return top_},get low(){return low_}});
 const w=World.build(scene,LEN,false,null,'ice');light(4);worlds.forEach(o=>o&&o.show(false));world.show(false);const warm=[WD,NM,IG,HG].map((k,i)=>{const p=new Puppet(k);p.group.position.set(i*4-6,0,-4);scene.add(p.group);p.update(.1);return p});w.update(.01,0,true,11,{x:0,z:0});const L=['gsword',...T].map(k=>({k,x:0,y:1,z:-2,yaw:0}));for(const k of['gsword',...T])flock[k](L);worlds[4]=w;frost.warm(true);draw();frost.warm(false);warm.forEach(p=>scene.remove(p.group));w.show(false);
 const run=World.build(scene,820,false,[['snowman',70,9.4],['snowman',165,-9.4],['snowman',262,9.4],['snowman',372,-9.4],['snowman',480,9.4],['snowman',590,-9.4]],'ice');run.see=LITE?72:92;
 thin=Thin.make({fx,say,sfx,shake,rumble,banner,steer,scene,cracking:()=>World.cracking(run,scene),input(){const I=input();return{x:I.x,jump:!!(keys.hit||keys.up||joy.hit)}},lens(f){if(cam.fov!=f){cam.fov=f;cam.updateProjectionMatrix()}}});thin.warm(true);run.update(.01,20,true,11,{x:0,z:0});draw();thin.warm(false);run.show(false);worlds[5]=run}
async function caveReady(){if(worlds[3])return;await fetchCave().catch(()=>nap(800).then(fetchCave));if(!Cast.nom)await loadCast();
 golden();
 reskin(U,'blue',{swap:{'#ffc93f':'#6fb4ee','#e29a22':'#3f7cc0','#2f9e78':'#d2603f'}});reskin(U,'sand',{swap:{'#ffc93f':'#ee5a5a','#e29a22':'#b5333f','#2f9e78':'#5a62c8','#8b6673':'#c79a63','#5d4054':'#8a6238'}});reskin(M_,'clay',{swap:{'#ee3b4b':'#4f7df0','#b5273a':'#3458b8','#e8f56a':'#ffb04a'}});
 for(const[k,c]of[['flame',60],['pie',40],['crumb',70],['burger',30]])flock[k]=World.swarm(scene,k,c);
 cavern=Cavern.make({fx,say,sfx,dart,loot,shake,rumble,banner,near,steer,place,spawn,scene,hurtHero,drop,bossZ,SIDE,HOME,get S(){return S},get low(){return low_},get world(){return world},dim(k){sky.intensity=.46*k;sun.intensity=.68*k}});
 const w=World.build(scene,LEN,true,null,true);light(3);worlds.forEach(o=>o&&o.show(false));world.show(false);const warm=[U,M_,N].map((k,i)=>{const p=new Puppet(k);p.group.position.set(i*4-4,0,-4);scene.add(p.group);p.update(.1);return p});cavern.warm(true);w.update(.01,0,true,11,{x:0,z:0});const L=['gsword','flame','pie','crumb','burger'].map(k=>({k,x:0,y:1,z:-2,yaw:0}));for(const k of['gsword','flame','pie','crumb','burger'])flock[k](L);draw();cavern.warm(false);warm.forEach(p=>scene.remove(p.group));worlds[3]=w}
let ruinFile=null;
function fetchRuin(){return ruinFile=ruinFile||new Promise((ok,no)=>{const s=document.createElement('script');s.src='models-ruin.js';s.onload=ok;s.onerror=()=>{ruinFile=null;s.remove();no(new Error('ruin models'))};document.body.append(s)})}
async function ruinReady(){await nightReady(1);await iceReady();if(worlds[6])return;await fetchRuin().catch(()=>nap(800).then(fetchRuin));if(!Cast.ludwig)await loadCast();
 reskin(CO,'red',{swap:{'#f0d9b0':'#f0a898','#c99f6c':'#c06a64','#9a6f48':'#9a4a50'}});reskin(CO,'night',{swap:{'#f0d9b0':'#8088c4','#c99f6c':'#565ea0','#9a6f48':'#3e4583'}});reskin(SH,'fever',{swap:{'#fff4dc':'#ffc2b4','#ff8a3d':'#8f62d0','#27b3a6':'#ff8a3d'}});reskin(LU,'mad',{swap:{'#f4f1ff':'#ff9ad0','#c3b8e6':'#c0408c'}});
 [...['note0','note1','note2','note3','note4'],'slice','curl'].forEach((k,i)=>flock[k]=World.swarm(scene,k,i<5?24:20));
 reskin(K,'frost',{swap:{'#3f62d8':'#7fd4f2','#2f49a8':'#4a9fd0','#ee3b4b':'#ffffff','#5ff0dc':'#ffffff'}});reskin(V,'frost',{swap:{'#d9804a':'#a8dcf5','#a4502f':'#6fb0dc','#54437f':'#4a62b8','#40335f':'#34468c'}});
 ruin=Ruin.make({fx,say,sfx,shake,rumble,dart,leaves,steer,bossZ,SIDE,LEN,doors:()=>World.doors(scene),get top(){return top_},get low(){return low_},vault:()=>World.vault(scene),lens(f){if(cam.fov!=f){cam.fov=f;cam.updateProjectionMatrix()}},get S(){return S}});
 const w=World.build(scene,LEN,true,null,'ruin');world.show(false);ruin.warm(true);light(6);const cast=[CO,SH,LU].map((k,i)=>{const p=new Puppet(k);p.group.position.set(i*4-4,0,-4);scene.add(p.group);p.update(.1);return p});for(const k of['note0','note1','slice','curl'])flock[k]([{k,x:0,y:1,z:-2,yaw:0}]);w.update(.01,0,true,11,{x:0,z:0});draw();for(const p of cast)scene.remove(p.group);for(const k of['note0','note1','slice','curl'])flock[k]([]);ruin.warm(false);w.show(false);world.show(true);light(S.stage);worlds[6]=w}
let hallFile=null;
function fetchHall(){return hallFile=hallFile||new Promise((ok,no)=>{const s=document.createElement('script');s.src='models-hall.js';s.onload=ok;s.onerror=()=>{hallFile=null;s.remove();no(new Error('hall models'))};document.body.append(s)})}
async function hallReady(){await ruinReady();if(worlds[7])return;await fetchHall().catch(()=>nap(800).then(fetchHall));if(!Cast.bleurgh)await loadCast();
 reskin(BU,'brown',{swap:{'#474559':'#8a5a44','#2f2d42':'#5c382f','#6d6b88':'#c08c6c','#ee3b4b':'#ffc53d'}});reskin(BU,'ash',{swap:{'#474559':'#dcd6e4','#2f2d42':'#a79fb8','#6d6b88':'#ffffff','#9a8fa6':'#c9c0d2','#ee3b4b':'#8a7fd0'}});
 reskin(SO,'blue',{swap:{'#b03c54':'#3f8f9c','#b9d8b4':'#e8c9a8'}});reskin(SO,'head',{swap:{'#b03c54':'#6a5aa8','#b9d8b4':'#d9d3ea'}});
 reskin(PE,'green',{swap:{'#f2a06a':'#9cc97a','#c9713f':'#6a9a55','#e2703f':'#5f8f45','#4f9fc4':'#e2685f','#2f7499':'#a8404a'}});reskin(PE,'purple',{swap:{'#f2a06a':'#b79ae0','#c9713f':'#8468b5','#e2703f':'#7a5ab0','#4f9fc4':'#ffc53d','#2f7499':'#d08a1e'}});reskin(BL,'mad',{swap:{'#f4a59c':'#e8574c','#ec7f7a':'#ff8a72'}});
 const T=['pancake','cake','toast','bomb','slab','flame','iron'];T.forEach((k,i)=>flock[k]=flock[k]||World.swarm(scene,k,[24,30,30,8,60,48,16][i]));
 hall=Hall.make({scene,kill,burst,banner,fx,say,sfx,shake,rumble,dart,leaves,steer,bossZ,spawn,hurtHero,SIDE,LEN,get top(){return top_},get low(){return low_},get S(){return S}});
 const w=World.build(scene,LEN,true,null,'hall');world.show(false);light(7);const cast=[BU,SO,PE,BL].map((k,i)=>{const p=new Puppet(k);p.group.position.set(i*4-6,0,-4);scene.add(p.group);p.update(.1);return p});for(const k of T)flock[k]([{k,x:0,y:1,z:-2,yaw:0}]);w.update(.01,0,true,11,{x:0,z:0});draw();for(const p of cast)scene.remove(p.group);for(const k of T)flock[k]([]);w.show(false);world.show(true);light(S.stage);worlds[7]=w}
let feastFile=null;
function fetchFeast(){return feastFile=feastFile||new Promise((ok,no)=>{const s=document.createElement('script');s.src='models-feast.js';s.onload=ok;s.onerror=()=>{feastFile=null;s.remove();no(new Error('feast models'))};document.body.append(s)})}
async function feastReady(){await hallReady();if(worlds[8])return;await fetchCave().catch(()=>nap(800).then(fetchCave));await fetchFeast().catch(()=>nap(800).then(fetchFeast));if(!Cast.sponge||!Cast.nom)await loadCast();
 reskin(RK,'white',{swap:{'#9c5f42':'#f3e0bd','#643a36':'#b98f5c','#e9a468':'#ff9ec4'}});reskin(RK,'mint',{swap:{'#9c5f42':'#62c9a6','#643a36':'#2f7f69','#e9a468':'#6b3f38'}});
 reskin(FZ,'lime',{swap:{'#ff5f8a':'#9be04e','#d93468':'#5aa82e','#5a4fc4':'#e0447a','#40379a':'#a82c5c'}});reskin(FZ,'cola',{swap:{'#ff5f8a':'#a5674a','#d93468':'#6b3d32','#5a4fc4':'#e0344f','#40379a':'#a02238'}});
 reskin(FK,'hot',{swap:{'#dd6b45':'#b03a4a','#a94331':'#6e2132','#f2a07c':'#e07a80','#f0bd72':'#9a6248','#4a67d6':'#3a3550','#33489f':'#252238'}});reskin(FK,'veggie',{swap:{'#dd6b45':'#93c760','#a94331':'#5c8f3c','#f2a07c':'#cdeaa6','#4a67d6':'#e8704a','#33489f':'#b04a2c'}});reskin(SP,'mad',{swap:{'#f8d27f':'#ffb08a','#ff9ec4':'#ff6a8a'}});
 const T=['fist','cap','cube','cream','drop','wafer','cherry'];T.forEach((k,i)=>flock[k]=flock[k]||World.swarm(scene,k,[8,10,20,40,40,40,16][i]));
 feast=Feast.make({scene,burst,banner,fx,say,sfx,shake,rumble,dart,leaves,steer,bossZ,spawn,hurtHero,loot,cheese:n=>hall.cheese(n),SIDE,LEN,get top(){return top_},get low(){return low_},get S(){return S}});
 reskin('clonk','disco',{swap:{'#c9d3e6':'#fffdf6','#93a1c4':'#e9dfff','#3568d4':'#ffffff','#8a5236':'#4a2f8f','#5f3427':'#33206b'}});
 intro=Intro.make({scene,cam,fx,sfx,shake,rumble,fit,done(){S.mode='raise';S.mt=0;S.gleam=false;S.hero.p.play('raise',1);sfx.charge()}});
 disco=Disco.make({scene,cam,sun,sky,fx,fit,empty(){world.show(false);for(const a of[...S.foes,...S.loot,...S.chests,S.hero])scene.remove(a.p?a.p.group:a.g);S.foes.length=S.loot.length=S.chests.length=S.shots.length=S.darts.length=S.falls.length=S.queue.length=0;S.next=99;S.hid=true},done(){S.mode='won';S.mt=0;ended()}});
 const w=World.build(scene,LEN,false,null,'feast');world.show(false);light(8);const cast=[RK,FZ,FK,SP].map((k,i)=>{const p=new Puppet(k);p.group.position.set(i*4-6,0,-4);scene.add(p.group);p.update(.1);return p});for(const k of T)flock[k]([{k,x:0,y:1,z:-2,yaw:0}]);w.update(.01,0,true,11,{x:0,z:0});draw();for(const p of cast)scene.remove(p.group);for(const k of T)flock[k]([]);w.show(false);world.show(true);light(S.stage);worlds[8]=w}
async function stageReady(n){if(n==8)return feastReady();if(n==7)return hallReady();if(n==6)return ruinReady();if(n>=4)return iceReady();await nightReady(n);if(n==3){await caveReady();fetchIce().catch(()=>{});return}if(n)fetchCave().catch(()=>{});if(n<2||worlds[2])return;
 flock.eek=World.swarm(scene,'eek',90);
 chase=Chase.make({fx,say,sfx,dart,loot,shake,rumble,banner,points,hurtHero,near,toward,steer,place,spawn,scene,World,hide,get top(){return top_},get low(){return low_},get wide(){return wide},get world(){return world}});
 const w=World.build(scene,470,true,RUN);light(2);worlds.forEach(o=>o.show(false));chase.warm(true);w.update(.01,0,true,11,{x:0,z:0});flock.eek([{k:'eek',x:0,y:1,z:-2,yaw:0}]);draw();chase.warm(false);worlds[2]=w}
async function nightReady(n){if(n<1||worlds[1])return;await fetchNight().catch(()=>nap(800).then(fetchNight));if(!Cast.grumbark)await loadCast();
 reskin(K,'red',{swap:{'#3f62d8':'#d8434f','#2f49a8':'#a02c3c','#ee3b4b':'#3f62d8','#5ff0dc':'#ffd84d'}});reskin(V,'grey',{swap:{'#d9804a':'#8f94bd','#a4502f':'#5e6390','#54437f':'#7c2f4c','#40335f':'#352c52'}});reskin(Y,'teal',{swap:{'#d6487c':'#2fa39a','#a82f5e':'#1f7a75','#66709f':'#8a5a4a','#4b5480':'#5e3a34','#8e99c8':'#c08a70','#ffcf56':'#ff9a5c'}});reskin(T,'angry',{hue:.07,sat:2.2,light:1.0});
 for(const[k,c]of[['bone',50],['skull',6],['tomato',50],['soup',60],['leaf',70],['mark',40],['root',24],['acorn',24]])flock[k]=World.swarm(scene,k,c);frog=World.thing('frog');frog.visible=false;scene.add(frog);
 const w=World.build(scene,LEN,true);light(1);worlds[0].show(false);world.show(false);const warm=[K,V,Y,T].map((k,i)=>{const p=new Puppet(k);p.group.position.set(i*3-5,0,-4);scene.add(p.group);p.update(.1);return p});w.update(.01,0,true,11,{x:0,z:0});frog.visible=true;S.darts=['bone','skull','tomato','soup','leaf'].map(k=>({k,x:0,y:1,z:-2,yaw:0}));for(const k in flock)flock[k](GROUND[k]?[{k,x:0,y:0,z:0,yaw:0}]:S.darts);draw();frog.visible=false;warm.forEach(p=>scene.remove(p.group));worlds[1]=w}
const fonts=Promise.race([Promise.all(["800 60px 'Baloo 2'","800 60px 'Grenze Gotisch'","200 20px 'Outfit'"].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
Promise.all([loadCast(),fonts]).then(()=>{
 const gob={red:{'#8ed15c':'#f0825c','#5b9f3e':'#bd4f3c','#f2a7a0':'#ffd0a8','#79c04b':'#d9603f','#2f5f2a':'#6e2320','#8f55cf':'#2fa8a0','#6b7396':'#5a5568','#444a6b':'#383449','#a9b1d1':'#9a93ad'},blue:{'#8ed15c':'#6fb4ee','#5b9f3e':'#3f7cc0','#f2a7a0':'#f5b3c8','#79c04b':'#4f97d8','#2f5f2a':'#214a7c','#8f55cf':'#f08a2e','#6b7396':'#b9763f','#444a6b':'#7d4a2a','#a9b1d1':'#eab583'},gold:{'#8ed15c':'#f2cb55','#5b9f3e':'#c08f2c','#f2a7a0':'#f7a88f','#79c04b':'#dba938','#2f5f2a':'#6d4a12','#8f55cf':'#c93f55','#6b7396':'#4f7a68','#444a6b':'#305347','#a9b1d1':'#92c0ab','#ffe667':'#ffffff'}};
 for(const k in gob)reskin('grubnik',k,{swap:gob[k]});for(const[k,hue,sat,light]of[['blue',.56,1.05,1.05],['pink',.91,1.1,1.12],['orange',.095,1.25,.98],['purple',.72,1.05,1.08]])reskin('blorp',k,{hue,sat,light});
 portrait();worlds[0]=World.build(scene,LEN);fx=World.particles(scene);say=World.words(scene);field=World.bubble(scene);$('spells').innerHTML=Spells.LIST.map((s,i)=>`<span>${s.icon}<small>${(i+1)*Spells.COST}</small></span>`).join('');magic=Spells.make(scene,{get S(){return S},get top(){return top_},get low(){return low_},SIDE,hit:hurtFoe,fx,shake});flock={sword:World.swarm(scene,'sword',230),fork:World.swarm(scene,'fork',60),jelly:World.swarm(scene,'jelly',80)};fit();reset();soon();
 // draw every kind once now, so that nothing stutters the first time it appears
 const warm=[new Puppet('grubnik','gold'),new Puppet('blorp','blue')];warm.forEach((p,i)=>{p.group.position.set(i*2-1,0,-3);scene.add(p.group);p.update(.1)});for(const k of['coin','gem','drumstick','basket','up','shield','bell','shoes','clover'])World.thing(k);magic.warm(true);field.step(9,{x:0,z:0,guard:1},true);step(.016);S.shots.push({k:'sword',x:0,y:1,z:0,yaw:0});flock.sword(S.shots);S.shots.length=0;draw();magic.warm(false);field.step(9,{x:0,z:0},false);warm.forEach(p=>scene.remove(p.group));
 ready=true;$('go').textContent='Start';$('go').dataset.act='start';$('go').disabled=$('go2').disabled=$('go3').disabled=$('go4').disabled=$('go5').disabled=$('go6').disabled=$('gocry').disabled=$('go7').disabled=$('go8').disabled=$('go9').disabled=$('goend').disabled=false;try{delete sessionStorage.clonkRetry}catch{}requestAnimationFrame(frame)
}).catch(e=>{console.error(e);document.body.classList.remove('gated');$('gate').remove();$('msg').textContent='Could not start the game. Reload the page to try again.';$('go').hidden=true});
for(const[i,n]of[['go2',1],['go3',2],['go4',3],['go5',4],['gocry',4],['go6',5],['go7',6],['go8',7],['go9',8],['goend',8]])$(i).addEventListener('click',()=>{if(ready&&!moving){toTears=i=='gocry';toEnd=i=='goend';SND.wake();stayAwake();enter(n)}});$('skip').addEventListener('click',()=>film().skip());if(document.readyState=='complete')setTimeout(()=>fetchNight().catch(()=>{}),2500);else addEventListener('load',()=>setTimeout(()=>fetchNight().catch(()=>{}),2500));
window.GAME={enter,get chase(){return chase},get cavern(){return cavern},get frost(){return frost},get thin(){return thin},get ruin(){return ruin},get hall(){return hall},get feast(){return feast},get disco(){return disco},get intro(){return intro},get LEVELS(){return LEVELS},get level(){return level},set level(n){setLevel(n)},get film(){return film()},get worlds(){return worlds},spawn,LEN,frogify,get S(){return S},step,readPads,get inp(){return inp},draw,start,press,pad,keys,perf,R,scene,cam,sun,hold:false,ARMS,hurt:()=>{S.hero.hurt=0;S.hero.safe=0;return hurtHero(S.hero)},get magic(){return magic},get top(){return top_},get low(){return low_},get dist(){return dist},get ratio(){return ratio},get world(){return world}}; // for testing from the console
}
// some computers let the music start by itself; the others wait for the first click
if(!LITE)SND.wake();
