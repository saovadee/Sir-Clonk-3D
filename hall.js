// Stage 8, the Dining Hall: a black knight, a waiter, a cook, and the chef who stole the lunch.
'use strict';
// ---- how they move ----
{const stride=(p,l,w,a,hop=.08,tip=.08)=>{const s=Math.sin(l*w),q=Math.cos(l*w);p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.13);p.m('legR',0,Math.max(0,-q)*.13);p.m('root',0,Math.abs(s)*hop);p.r('root',0,0,q*tip);p.r('head',0,0,-q*tip*.8);return s};
const jolt=(p,t,w=36)=>{const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.k=36;p.r('head',-.25*q,Math.sin(t*w)*.3*q);p.faces=['dizzy','laugh'];return q};
Object.assign(Clips,{
 // the black knight. p.up: the toast is in front of him
 burns(p,t,l){const c=p.clip,s=Math.sin(l*2.1);p.faces=['eyes','angry','sly'];p.s('eyes',1,blink(l));p.k=15;p.r('root',-.42);p.s('smoke',1+s*.05,1+Math.sin(l*3.1)*.07);p.m('smoke',0,Math.abs(s)*.05);p.r('armR',-.1+s*.04);p.r('cape',.10+s*.06+(c=='walk'?.28+Math.sin(l*9)*.12:c=='toss'?.9:c=='windup'?-.1:0),0,Math.sin(l*1.7)*.05);
  if(p.up){p.r('armL',-.55,-1.0);p.m('armL',-.12,.10,-.10)}else p.r('armL',.05-s*.04);
  if(c=='walk'){const s=stride(p,l,p.up?7:9.5,.6);p.r('armR',s*.25);if(!p.up)p.r('armL',-s*.4)}
  else if(c=='windup'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*44)*.03*q;p.k=20;p.r('armR',-2.5*q,.2*q,-.2*q);p.r('body',-.15*q,-.4*q+z);p.r('armL',.2*q,0,.7*q);p.s('smoke',1+.35*q,1+.35*q);p.faces=['eyes','angry','laugh']}
  else if(c=='toss'){const q=clamp(t/.16,0,1);p.k=46;p.r('armR',lerp(-2.5,-.25,q),.7*q);p.r('sword',1.5*q);p.r('body',.30*q,.5*q);p.r('legL',-.5*q);p.r('legR',.6*q);p.faces=['eyes','angry','laugh']}
  // the sword is in the floor and does not want to come out
  else if(c=='stuck'){const z=Math.sin(l*24);p.k=26;p.r('armR',-.95,.55);p.r('armL',-.85,-.85);p.r('sword',2.55);p.r('body',.18+z*.10,.25);p.m('root',0,Math.max(0,z)*.08);p.r('head',-.1+z*.08,0,z*.06);p.m('smoke',0,Math.abs(z)*.12);p.faces=['dizzy','laugh']}
  else if(c=='hurt'){const q=jolt(p,t);p.r('armL',0,0,1.0*q);p.r('armR',0,0,-1.0*q);p.m('smoke',0,.4*q)}
  else if(c=='down'){p.k=24;const q=ease(clamp(t/.3,0,1));p.m('body',0,-.30*q);p.s('body',1,1-.5*q);p.s('head',1,1+.95*q);p.m('head',0,kf(t,[[0,0],[.22,1.1],[.5,-.15],[2,-.15]]));p.r('head',0,t<.5?t*8:4,.25*q);p.r('legL',-.3,0,1.1*q);p.r('legR',-.3,0,-1.1*q);p.m('armL',.5*q,-.45*q);p.r('armL',.8*q,0,.7*q);p.m('armR',-.5*q,-.35*q);p.r('armR',.9*q,0,-.9*q);p.faces=['dizzy','laugh']}},
 // the waiter: nose in the air
 snoot(p,t,l){const c=p.clip,s=Math.sin(l*2.4);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=15;p.r('root',-.46);p.r('head',-.10,0,s*.05);p.r('tail',.06+s*.05);p.r('tray',.42,0,s*.05);p.r('stack',.4,0,-s*.06);
  if(c=='walk'){const s=stride(p,l,11,.8,.09,.05);p.r('tail',.25+Math.abs(s)*.2);p.r('tray',0,0,s*.10);p.m('stack',0,Math.abs(s)*.05)}
  else if(c=='windup'){const q=ease(clamp(t/.35,0,1));p.k=22;p.r('armL',.5*q,.9*q,.3*q);p.r('body',-.05*q,.55*q);p.r('head',0,-.45*q);p.faces=['eyes','angry','sly']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.18,1],[.5,0]]);p.k=44;p.r('armL',-.6*q,-1.2*q);p.r('body',.12*q,-.55*q);p.r('head',0,.4*q);p.s('stack',1,1-.35*q);p.faces=['eyes','angry','laugh']}
  // and today's special is...
  else if(c=='lift'){const q=ease(clamp(t/.3,0,1));p.k=24;p.m('lid',.25*q,.75*q,.1*q);p.r('lid',0,0,-.5*q);p.r('head',-.15*q,.2*q);p.r('armR',-.2*q);p.faces=['happy','laugh']}
  else if(c=='stuck'){const q=clamp(t/.24,0,1),z=Math.sin(l*9);p.k=30;p.r('root',-1.0*q);p.m('root',0,Math.sin(q*Math.PI)*.8+.28*q,.5*q);p.r('legL',-.9*q+z*.25,0,.35*q);p.r('legR',-.9*q-z*.25,0,-.35*q);p.r('armL',-.4,0,1.3*q);p.r('armR',-.4,0,-1.2*q);p.m('tray',-.5*q,kf(t,[[0,0],[.3,1.2],[.6,-.8],[3,-.8]]));p.m('lid',-.4*q,kf(t,[[0,0],[.35,1.5],[.8,-.1],[3,-.1]]));p.s('stack',.01,.01);p.r('head',.2,0,z*.12);p.faces=['dizzy','laugh']}
  else if(c=='hurt'){const q=jolt(p,t);p.m('lid',0,.4*q);p.m('stack',0,.3*q)}
  else if(c=='down'){p.k=26;const q=ease(clamp(t/.3,0,1)),j=Math.sin(clamp(t/.36,0,1)*Math.PI);p.m('body',0,-.55*q);p.s('body',1,1-.45*q);p.s('head',1,1+.7*q);p.m('head',0,j*1.0-.1*q);p.r('head',0,0,.3*q);p.r('legL',-1.4*q,.6*q);p.r('legR',-1.4*q,-.6*q);p.r('armL',.2,0,1.4*q);p.r('armR',.2,0,-1.4*q);p.m('lid',-.5*q,j*1.6-.9*q,.6*q);p.s('stack',.01,.01);p.faces=['dizzy','laugh']}},
 // the cook: always happy
 pete(p,t,l){const c=p.clip,s=Math.sin(l*3.2);p.faces=['eyes','laugh'];p.s('eyes',1,blink(l));p.k=15;p.r('root',-.46);p.s('hat',1+s*.02,1-s*.03);p.r('armR',-.1,.35);p.r('armL',-.15+s*.06,-.15);p.m('cake',0,Math.max(0,s)*.12);p.hide.cake=!!p.empty;
  if(c=='walk'){const s=stride(p,l,10,.7,.12,.12);p.r('armL',-s*.3);p.m('hat',0,Math.abs(s)*.05);p.m('cake',0,Math.abs(s)*.14);p.faces=['happy','laugh']}
  else if(c=='windup'){const q=ease(clamp(t/.35,0,1));p.k=22;p.r('armR',.55*q,.1*q);p.m('root',0,-.10*q);p.s('root',1+.05*q,1-.07*q);p.r('head',.12*q)}
  else if(c=='toss'){const q=kf(t,[[0,1],[.2,1],[.55,0]]);p.k=42;p.r('armR',-1.6*q);p.m('root',0,.25*q);p.r('head',-.4*q);p.r('armL',-1.2*q,0,.5*q);p.m('hat',0,.15*q);p.faces=['happy','laugh']}
  // his own pan, on his own head
  else if(c=='stuck'){const q=ease(clamp(t/.16,0,1)),z=Math.sin(l*8);p.k=34;p.r('armR',-2.75*q,.75*q,-.5*q);p.r('pan',.9*q);p.s('hat',1+.25*q,1-.6*q);p.s('head',1+.06*q,1-.10*q);p.r('head',.1,z*.2,z*.14);p.r('root',0,0,z*.08);p.r('armL',.2,0,.9*q);p.faces=['dizzy','laugh']}
  else if(c=='hurt'){const q=jolt(p,t);p.m('hat',0,.4*q)}
  else if(c=='down'){p.k=26;const q=ease(clamp(t/.28,0,1)),j=Math.sin(clamp(t/.34,0,1)*Math.PI);p.m('body',0,-.20*q);p.s('body',1+.15*q,1-.45*q);p.s('head',1,1+.6*q);p.m('head',0,j*.9);p.m('hat',0,kf(t,[[0,0],[.3,1.5],[.7,0]]));p.r('hat',0,0,.4*q);p.r('legL',-1.3*q,.6*q);p.r('legR',-1.3*q,-.6*q);p.r('armL',.2,0,1.2*q);p.r('armR',.2,0,-1.2*q);p.faces=['dizzy','laugh']}},
 // the chef
 bleurgh(p,t,l){const c=p.clip,s=Math.sin(l*2.1),mad=p.rage;p.hide.pot=c!='stuck'&&c!='down';p.faces=mad?['eyes','angry','laugh']:['eyes','angry','sly'];p.s('eyes',1,blink(l));p.k=13;p.r('root',-.46);p.r('head',-.04,0,s*.03);p.r('tache',0,0,Math.sin(l*(mad?17:3.1))*(mad?.09:.05));p.m('tache',0,Math.abs(Math.sin(l*2.1))*.02);p.s('hat',1+s*.015,1-s*.02+(mad?Math.abs(Math.sin(l*9))*.05:0));p.r('armL',-.1+s*.03,-.1);p.r('armR',-.1-s*.03,.1);p.s('body',1+s*.01,1-s*.012);
  if(c=='walk'){const s=stride(p,l,7,.6,.07,.07);p.r('armL',-s*.2);p.r('armR',s*.2)}
  else if(c=='roar'){const q=ease(clamp(t/.3,0,1)),z=Math.sin(l*46)*.03*q;p.k=20;p.r('armL',-1.9*q,0,.7*q);p.r('armR',-1.9*q,0,-.7*q);p.r('head',-.2*q,z);p.m('hat',0,.12*Math.abs(Math.sin(l*18))*q);p.faces=['eyes','angry','laugh']}
  else if(c=='scoop'){const q=ease(clamp(t/.35,0,1));p.k=20;p.r('armL',.5*q,.8*q,.3*q);p.r('ladle',.5*q);p.r('body',0,.45*q);p.r('head',0,-.35*q);p.faces=['eyes','angry','laugh']}
  else if(c=='fling'){const q=kf(t,[[0,1],[.2,1],[.5,0]]);p.k=42;p.r('armL',-.8*q,-1.0*q);p.r('ladle',1.1*q);p.r('body',.14*q,-.45*q);p.faces=['eyes','angry','laugh']}
  else if(c=='windup'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*44)*.03*q;p.k=20;p.r('armR',-2.6*q,0,-.25*q);p.r('body',-.16*q,-.25*q+z);p.m('root',0,.10*q);p.faces=['eyes','angry','laugh']}
  else if(c=='chop'){const q=kf(t,[[0,1],[.3,1],[.7,0]]);p.k=48;p.r('armR',-.5*q,.35*q);p.r('knife',1.5*q);p.r('body',.34*q,.2*q);p.r('head',-.15*q);p.m('hat',0,.16*q);p.faces=['eyes','angry','laugh']}
  // both hands up, hat off
  else if(c=='hat'){const q=kf(t,[[0,0],[.35,1],[1.5,1],[1.9,0]]),z=Math.sin(l*30)*.05*(t>.35&&t<1.5?1:0);p.k=24;p.r('armL',-2.7*q,0,-.35*q);p.r('armR',-2.7*q,0,.35*q);p.s('ladle',1-.9*q,1-.9*q);p.s('knife',1-.9*q,1-.9*q);p.m('hat',z,1.0*q,.3*q);p.r('hat',-.5*q,0,z*2);p.faces=['happy','laugh']}
  else if(c=='taste'){const q=ease(clamp(t/.4,0,1));p.k=18;p.r('armL',-.75*q,-1.05*q);p.m('armL',-.1*q,.25*q);p.r('ladle',.9*q);p.r('head',-.15*q+Math.sin(t*9)*.05*q,.15*q);p.faces=t<1?['happy','laugh']:['dizzy','sly']}
  // in his own soup
  else if(c=='stuck'){const z=Math.sin(l*7),q=clamp(t/.3,0,1);p.k=28;p.m('body',0,Math.sin(q*Math.PI)*1.7-.10*q+z*.05);p.s('legL',.01,.01);p.s('legR',.01,.01);p.r('body',0,z*.12,z*.07);p.r('head',.06,z*.2,z*.10);p.r('armL',-.9,0,.75+z*.35);p.r('armR',-.9,0,-.75+z*.35);p.r('hat',0,0,.32);p.s('ladle',.01,.01);p.s('knife',.01,.01);p.s('pot',1,1-.05*Math.abs(z));p.faces=['dizzy','laugh']}
  else if(c=='hurt'){jolt(p,t,30)}
  // beaten: down in the pot, and the hat slides over his eyes
  else if(c=='down'){p.k=22;const q=ease(clamp(t/.4,0,1)),j=Math.sin(clamp(t/.45,0,1)*Math.PI),z=Math.sin(l*3);p.m('body',0,j*1.2-.22*q+z*.03);p.s('legL',.01,.01);p.s('legR',.01,.01);p.r('body',0,z*.05);p.r('head',.16*q,0,z*.08);p.r('armL',-.2,0,.9*q);p.r('armR',-.2,0,-.9*q);p.m('hat',0,kf(t,[[0,0],[.35,1.6],[.8,-.42],[4,-.42]]),-.12*q);p.r('hat',.18*q,0,.12*q);p.s('ladle',.01,.01);p.s('knife',.01,.01);p.faces=['dizzy','sly']}}})}
const Hall={
 // how far, how they come, who, colour, how many, where
 ROAD:[[9,'vee','pete','plain',3,0],[20,'flip','pete','plain',2,0],[31,'guard','burns','black',1,0],[42,'tray','snoot','red',2,0],[53,'line','pete','plain',3,0],[61,'cheese','','',1,0],[65,'guard','burns','black',1,0],[74,'cross','snoot','red',4,0],[84,'flip','pete','green',2,0],[94,'tray','snoot','blue',2,0],[102,'guard','burns','brown',1,0],[110,'fight','','',0,0],[135,'flip','pete','purple',2,0],[146,'snake','snoot','red',5,-2],[156,'cheese','','',2,0],[159,'guard','burns','ash',1,0],[166,'line','pete','green',4,0],[176,'tray','snoot','head',2,0],[186,'guard','burns','brown',2,0],[196,'flip','pete','purple',2,0],[205,'cross','snoot','blue',4,0],[210,'cheese','','',3,0],[214,'vee','pete','plain',3,0]],
 CHESTS:[[13,-3.6,'coins'],[33,4.2,'up'],[54,-4.6,'shield'],[73,2.6,'coins'],[82,-4.6,'food'],[99,.5,'up'],[118,4.8,'bell'],[134,-4.4,'coins'],[146,4.4,'food'],[160,-5,'up'],[179,4.6,'shield'],[196,-4.8,'coins'],[208,2.6,'up'],[218,-3.4,'food']],
 make(c){const{sfx,say,fx,dart,steer,shake,scene}=c,any=L=>L[Math.random()*L.length|0];let S;
  const mood=e=>m=>{e.mood=m;e.t=0},home=(e,dt,v)=>{e.p.play('walk');e.z+=(S.speed+v)*dt;e.face=steer(e.face,0,dt*4)},near=e=>clamp(S.hero.x+rnd(-1.2,1.2),-c.SIDE,c.SIDE);
   // ---- giant cheese! It rolls down the hall and does not care who is in the way ----
  const rolls=[];let zoom=0,last=null;
  const laneTex=(()=>{const q=document.createElement('canvas');q.width=64;q.height=128;const g=q.getContext('2d');g.fillStyle='rgba(255,70,70,.42)';g.fillRect(4,0,56,128);g.fillStyle='rgba(255,60,60,.95)';g.fillRect(0,0,5,128);g.fillRect(59,0,5,128);g.fillStyle='rgba(255,236,170,.95)';for(const y of[18,82]){g.beginPath();g.moveTo(14,y);g.lineTo(32,y+20);g.lineTo(50,y);g.lineTo(50,y+13);g.lineTo(32,y+33);g.lineTo(14,y+13);g.fill()}const t=new THREE.CanvasTexture(q);t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,9);t.encoding=THREE.sRGBEncoding;return t})(),laneGeo=new THREE.PlaneGeometry(2.3,38).rotateX(-Math.PI/2),drop=r=>{scene.remove(r.g);scene.remove(r.lane);rolls.splice(rolls.indexOf(r),1)},crumble=r=>{r.end=true;sfx.strike();for(let i=0;i<18;i++)fx.add({x:r.x+rnd(-1,1),y:rnd(.5,2.4),z:r.z+rnd(-1,1),vx:rnd(-6,6),vy:rnd(3,8),vz:rnd(-5,5),g:16,r:rnd(.16,.36),life:.8,c:c.S.stage==8?(i%3?'#ff8ab4':'#e6a95c'):i%3?'#ffd872':'#f0b83e'})};
  function cheese(n=1){S=c.S;const x0=S.hero.x;for(let i=0;i<n;i++)S.queue.push({t:i*1.15,f:()=>{if(S.boss&&!S.foes.some(e=>e.chief&&e.state!='dead'))return{};const x=clamp(i?x0+rnd(-6,6):S.hero.x,-c.SIDE+.8,c.SIDE-.8),g=new THREE.Group,wh=World.thing(S.stage==8?'donutW':'wheel');g.add(wh);g.wheel=wh;g.rotation.z=x>0?.72:-.72;g.scale.setScalar(1.45);g.visible=false;scene.add(g);const lane=new THREE.Mesh(laneGeo,new THREE.MeshBasicMaterial({map:laneTex,transparent:true,depthWrite:false}));lane.position.set(x,.07,-6);lane.renderOrder=1;scene.add(lane);rolls.push({g,lane,x,z:c.top-3,t:0,hp:16,v:15});sfx.rolling();say.pop(i?'And another!':any(S.stage==8?['DONUT!','Hole in one!','Fresh donut!']:['CHEESE!','Cheese wheel!','Roll over!']),x,2.4,-5.5,'#ffe05c',1.15);return{}}})}
  function tick(dt){const N=c.S;if(N!=last||N.stage<7){while(rolls.length)drop(rolls[0]);last=N;zoom=0;if(N.stage<7)return}S=N;const h=S.hero;
   const b=S.foes.find(e=>e.chief&&(e.kind=='bleurgh'||e.kind=='sponge')),want=S.mode=='play'&&b&&(b.state=='hello'&&b.t<1.55||b.state=='walk'&&b.t>.7)?1:0;zoom+=(want-zoom)*Math.min(1,dt*(want?3.2:4.5));if(zoom<.002)zoom=0;
   for(const r of[...rolls]){r.t+=dt;
    // first a red lane on the floor, then the cheese
    laneTex.offset.y+=dt*1.1/rolls.length;r.lane.material.opacity=r.t<1.05?.62+.38*Math.sin(r.t*18):clamp(2.3-r.t,0,.8);if(r.t<1.05)continue;
    r.g.visible=true;r.z+=r.v*dt;const y=1.9+Math.abs(Math.sin(r.t*7))*.3;r.g.position.set(r.x,y,r.z);r.g.wheel.rotation.x+=r.v*dt/1.9;r.g.rotation.z=(r.x>0?1:-1)*(.72+Math.sin(r.t*6)*.10);
    if(Math.random()<dt*26)fx.puff(r.x+rnd(-.6,.6),r.z-1.2,1,{c:'#d8c9b4'});if((r.t*6|0)!=((r.t-dt)*6|0))shake(.10);
    for(const e of[...S.foes])if(e.state!='dead'&&!r.end&&Math.abs(e.x-r.x)<1.1+e.r&&Math.abs(e.z-r.z)<1.5){if(e.chief)continue;c.kill(e,true);r.n=(r.n||0)+1;sfx.strike();say.pop(r.n>1?'Double strike!':'Strike!',e.x,3.4,e.z,'#ffe05c',1.1);S.score+=200}
    for(let i=S.shots.length-1;i>=0;i--){const s=S.shots[i];if(!s.back&&Math.abs(s.x-r.x)<1.1&&Math.abs(s.z-r.z)<1.3){S.shots.splice(i,1);sfx.squish();fx.stars(s.x,1.6,s.z,1,'#ffd872');if(--r.hp<=0&&!r.end){crumble(r);c.burst('coin',r.x,r.z,6);say.pop('Grated!',r.x,3.2,r.z,'#ffe05c',1.1)}}}
    if(!r.end&&S.mode=='play'&&h.state!='down'&&Math.abs(h.x-r.x)<.85+h.r*.6&&Math.abs(h.z-r.z)<1.1)c.hurtHero({x:r.x,z:r.z,k:'wheel'});
    if(r.end||r.z>c.low+4)drop(r)}
   for(const s of S.darts)if(s.fire&&Math.random()<dt*7)fx.add({x:s.x+rnd(-.5,.5),y:rnd(.6,1.6),z:s.z-.4,vy:rnd(1.5,3.5),r:rnd(.16,.38),life:.45,c:Math.random()<.5?'#ffb52e':'#ff7a2b'});
   for(const q of S.chests)if(q.fly){if(zoom>.15){q.away=true;q.g.visible=false}else if(q.away){q.away=false;q.g.visible=true}}
   // food that flies over the hall lands in somebody's face
   for(const s of S.darts)if(s.food&&!s.hitWall&&s.vx*s.x>0&&Math.abs(s.x)>c.SIDE-1.6){s.hitWall=true;s.x=99;const o=S.foes.find(e=>e.way=='food'&&e.state!='dead'&&e.x*s.vx>0&&Math.abs(e.z-s.z)<1.6);sfx.splat();if(o){o.p.play('hurt',1);fx.puff(o.x,o.z,7,{y:2.2,s:1.4,c:s.k=='tomato'?'#f2503b':s.k=='soup'?'#8fce4e':'#ffffff'});if(Math.random()<.4)say.pop(any(['Splat!','Hey!','Yum.','My eye!']),o.x*.86,3.6,o.z,'#ffffff',.8)}}
   if(S.brawl&&!S.brawl.done){S.brawl.t+=dt;const L=S.foes.filter(e=>e.way=='food'&&e.state!='dead').length;if(S.brawl.t>2.5&&!L||S.brawl.t>13){S.brawl.done=true;if(!L){say.pop('Kitchen cleaned!',0,3,-3,'#8fe6ff',1.3);sfx.horn();c.burst('gem',S.hero.x,-7,5);c.burst('coin',S.hero.x,-7,8)}}}}
  // ---- FOOD FIGHT! Waiters on the left, cooks on the right, and Clonk in the middle ----
  function fight(){S=c.S;S.brawl={t:0};c.banner('FOOD FIGHT!',2.4);sfx.horn();sfx.dishes();shake(.3);S.rush=Math.max(S.rush,S.lv.hard?6:12);for(let i=0;i<3;i++)for(const q of[-1,1])S.queue.push({t:.2+i*.35,f:()=>c.spawn(q<0?'snoot':'pete',q<0?['red','blue','red'][i]:['plain','green','purple'][i],q*(c.SIDE-.6),{way:'food',stopAt:-7.6+(2-i)*3.7+(q>0?1.85:0),q,hp:3,shot:i*.5+(q>0?.7:0)})})}
  function food(e,dt){const p=e.p;e.shot-=dt;if(!e.mood){e.mood='come'}
   if(e.mood=='come'){p.play('walk');e.z+=9*dt;if(e.z>=e.stopAt){e.mood='throw';e.t=0}}
   else if(e.mood=='throw'){e.face=steer(e.face,-e.q*1.25,dt*7);p.empty=false;if(p.clip=='walk'||p.t>.6)p.play('idle');if(e.shot<=0){e.shot=1.75;p.play('toss',1);sfx.throw();const k=any(e.q<0?['plate','tomato']:['cake','tomato','soup']),d=dart(k=='soup'?'tomato':k,e.x-e.q,e.z,-e.q*Math.PI/2+rnd(-.05,.05),6.4,{s:1.15,r:.36});if(d)d.food=true}if(S.brawl?.t>10.5)e.mood='leave'}
   else{p.play('walk');e.face=steer(e.face,0,dt*5);e.z+=(S.speed+6)*dt}}
  // ---- Sir Burnsalot: the toast stops ten swords, and his own sword gets stuck in the floor ----
  function burns(e,dt,to){S=c.S;const p=e.p,go=mood(e),h=S.hero,quick=e.skin=='brown'?1.35:1;
   if(!e.mood){go('come');e.toast=8}
   const shut=e.toast>0&&(e.mood=='come'||e.mood=='guard');p.up=shut;
   if(e.mood=='come'){p.play('walk');e.z+=3.8*dt;e.face=steer(e.face,0,dt*5);if(e.z>=e.stopAt)go('guard')}
   else if(e.mood=='guard'){p.play('walk');e.z+=(S.speed*.25+.9*quick)*dt;e.x+=clamp(h.x-e.x,-1,1)*1.2*quick*dt;e.face=steer(e.face,to,dt*5);if(e.t>(e.toast>0?1.7:.8)/quick){if((e.shots||0)>=2)go('leave');else{go('aim');p.play('windup',1);say.pop('!',e.x,3.6,e.z,'#ff5a5a',1)}}}
   else if(e.mood=='aim'){e.face=steer(e.face,to,dt*6);if(e.t>.6/quick)swing()}
   else if(e.mood=='swing'){e.x+=e.vx*dt*Math.max(0,1-e.t*2);e.z+=e.vz*dt*Math.max(0,1-e.t*2);if(e.t<.3&&Math.hypot(h.x-e.x-Math.sin(e.face)*1.6,h.z-e.z-Math.cos(e.face)*1.6)<1.45)c.hurtHero(e);
    if(e.t>.34){if(e.skin=='ash'&&!e.twice){e.twice=true;e.face=to;swing()}else{e.twice=false;go('stuck');p.play('stuck',1);sfx.clink();shake(.16);fx.puff(e.x+Math.sin(e.face)*1.4,e.z+Math.cos(e.face)*1.4,8,{s:1.3,c:'#d8c9b4'});say.pop(any(['It is stuck!','Oh, crumbs.','One moment...','Not again!']),e.x,3.7,e.z,'#ffe6a8',.8)}}}
   else if(e.mood=='stuck'){if((e.t*3|0)!=((e.t-dt)*3|0)){sfx.wood();fx.puff(e.x+Math.sin(e.face)*1.3,e.z+Math.cos(e.face)*1.3,2,{c:'#d8c9b4'})}fx.halo(e.x,3.4,e.z-.3,S.t,.8);if(e.t>1.9)go('guard')}
   else if(e.mood=='ow'){if(e.t>.8)go('guard')}
   else home(e,dt,1.5);
   function swing(){go('swing');e.shots=(e.shots||0)+(e.twice?0:1);p.play('toss',1);sfx.swing();e.vx=Math.sin(e.face)*8;e.vz=Math.cos(e.face)*8;dart('iron',e.x+Math.sin(e.face)*1.3,e.z+Math.cos(e.face)*1.3,e.face,7.5,{s:1.3,r:.32});fx.stars(e.x+Math.sin(e.face)*1.8,1,e.z+Math.cos(e.face)*1.8,4,'#ffffff')}}
  // a sword hits the toast. true: it bounces off
  function toast(e,s){if(e.kind!='burns'||!(e.toast>0)||e.mood!='guard'&&e.mood!='come')return false;e.toast--;sfx.toast();for(let i=0;i<3;i++)fx.add({x:s.x,y:1.4,z:s.z,vx:rnd(-3,3),vy:rnd(1,4),vz:rnd(0,3),g:14,r:rnd(.05,.12),life:.45,c:'#8a5636'});
   if(!e.toast){e.p.show(['shield'],false);e.p.up=false;mood(e)('ow');e.p.play('hurt',1);say.pop(any(['My toast!','My breakfast!','Only crumbs!']),e.x,3.7,e.z,'#ffd0a8',.9);sfx.snap();fx.puff(e.x,e.z+1,10,{y:1,s:1.6,c:'#8a5636'})}return true}
  // ---- Mister Snootsby: plates, and sometimes the special of the day ----
  function snoot(e,dt,to){S=c.S;if(e.way=='food')return food(e,dt);const p=e.p,go=mood(e),boss=e.skin=='head';
   if(!e.mood)go('come');
   if(e.mood=='come'){p.play('walk');e.z+=4.2*dt;if(e.z>=e.stopAt)go('wait')}
   else if(e.mood=='wait'){p.play('walk');e.wob=(e.wob||0)+dt*1.4;const x=clamp(e.x0+Math.sin(e.wob)*2.2,-c.SIDE,c.SIDE);e.x+=(x-e.x)*Math.min(1,dt*4);e.face=steer(e.face,to,dt*5);
    if(e.t>.85){if((e.shots||0)>=3){go('stuck');p.play('stuck',1);sfx.whoops();setTimeout(()=>{sfx.dishes()},260);say.pop(any(['Oh dear.','Butter!','My plates!','Whoops!']),e.x,3.6,e.z,'#ffe6a8',.85)}
     else{go('aim');p.play(boss?'lift':'windup',1);if(boss){sfx.pop();say.pop(any(["Today's special!",'Surprise!','Bon appetit!']),e.x,3.9,e.z,'#ffd0c4',.8)}}}}
   else if(e.mood=='aim'){e.face=steer(e.face,to,dt*6);if(e.t>(boss?.7:.45)){go('threw');e.shots=(e.shots||0)+1;
     if(boss){sfx.throw();S.falls.push({x:near(e),z:clamp(S.hero.z+rnd(-1.5,.8),c.top+8,c.low-1.5),t:-.15,k:'bomb',r:1.35,yaw:0})}
     else{p.play('toss',1);sfx.throw();const n=e.skin=='blue'?5:S.at>100?3:1;for(let i=0;i<n;i++){const a=to+(i-(n-1)/2)*.30;dart('plate',e.x+Math.sin(a),e.z+1+Math.cos(a),a,e.skin=='blue'?6.6:7.6,{s:1.15,r:.36})}}}}
   else if(e.mood=='threw'){if(e.t>.5)go('wait')}
   else if(e.mood=='stuck'){e.z+=S.speed*.5*dt;if(e.t>.3)fx.halo(e.x,1.9,e.z-1.0,S.t,.8);if(e.t>1.9)go('leave')}
   else home(e,dt,1.8)}
  // ---- Pancake Pete: up they go. Look at the floor ----
  function pete(e,dt,to){S=c.S;if(e.way=='food')return food(e,dt);const p=e.p,go=mood(e);
   if(!e.mood)go('come');
   if(e.mood=='come'){p.play('walk');e.z+=3.8*dt;if(e.z>=e.stopAt)go('cook')}
   else if(e.mood=='cook'){p.empty=false;p.play('idle');e.face=steer(e.face,to*.6,dt*5);if(e.t>.9){if((e.shots||0)>=2){go('stuck');p.empty=true;p.play('stuck',1);sfx.bonk();sfx.clink();say.pop(any(['Ding!','Who did that?','My pan!']),e.x,3.8,e.z,'#ffe6a8',.85)}else{go('aim');p.play('windup',1)}}}
   else if(e.mood=='aim'){if(e.t>.45){go('threw');e.shots=(e.shots||0)+1;p.empty=true;p.play('toss',1);sfx.flip();if(e.shots==1)say.pop(any(['Order up!','Hop!','Flip!','Catch!']),e.x,3.8,e.z,'#ffe05c',.8);const n=(e.skin=='purple'?4:S.at>120?3:2)+(S.lv.hard?1:0);for(let i=0;i<n;i++){fx.add({x:e.x-1,y:2+i*.3,z:e.z,vx:rnd(-1,1),vy:rnd(14,18),vz:0,r:.3,life:.4,c:'#f2b25a'});S.falls.push({x:i?clamp(S.hero.x+rnd(-4.5,4.5),-c.SIDE,c.SIDE):near(e),z:clamp(S.hero.z+rnd(-2.5,1),c.top+8,c.low-1.5),t:-.25-i*.22,k:'pancake',yaw:rnd(0,6),hop:e.skin=='green'})}}}
   else if(e.mood=='threw'){if(e.t>.8)go('cook')}
   else if(e.mood=='stuck'){fx.halo(e.x,3.6,e.z-.3,S.t,.8);if(e.t>1.9){go('leave');p.empty=false}}
   else home(e,dt,1.6)}
  // ---- Chef Cordon Bleurgh ----
  const little=()=>S.foes.filter(o=>!o.chief&&o.state!='dead').length;
  function bleurgh(e,dt,H,p,to){S=c.S;const mad=e.hp<e.max*.5,Q=mad?1.18:1,Y=c.bossZ()+3.3,R=s=>{e.state=s;e.t=0;e.n=0},rest=t=>{R('pace');e.cool=t/Q},cry=(s,k='#ffffff',v=1.2)=>say.pop(s,clamp(e.x,-4,4),2,e.z+4.6,k,v);e.cool-=dt;
   const steps=()=>{if((e.t*2.3|0)!=((e.t-dt)*2.3|0))sfx.step()};
   if(e.rage&&Math.random()<dt*7)fx.add({x:e.x+rnd(-.8,.8),y:7.5,z:e.z-1,vy:rnd(1,2.5),r:rnd(.18,.34),life:.7,c:'#ffffff'});
   // the last quarter: everything at once, and the band plays faster
   if(e.rage&&!e.wild&&e.hp<e.max*.24&&e.state=='pace'){e.wild=true;c.banner('Kitchen frenzy!',2);SND.tempo(1.09);sfx.alarm&&sfx.alarm();sfx.horn();shake(.5);S.rush=Math.max(S.rush,S.lv.hard?4:9);cheese(2)}
   if(e.wild&&Math.random()<dt*22)fx.add({x:e.x+rnd(-.9,.9),y:rnd(5.5,7.5),z:e.z-1,vy:rnd(2,4),r:rnd(.18,.42),life:.5,c:Math.random()<.5?'#ff7a2b':'#ffb52e'});
   if(mad&&!e.rage&&e.state=='pace'){e.rage=p.rage=true;c.leaves(e,'mad');R('angry');p.play('roar',1);cry('OUT OF MY KITCHEN!','#ff9a8c',1.3);sfx.roar();sfx.sizzle();shake(.45);c.rumble(.9,500)}
   if(e.state=='walk'){e.z+=(Y-e.z)*dt*1.5;p.play('walk');steps();if(e.t>2.1){R('hello');p.play('roar',1);say.pop('A knight for my soup!',e.x*.6,1.2,e.z+2.6,'#ffe6a8',innerHeight>innerWidth?.42:.62);sfx.roar();sfx.dishes();sfx.horn();shake(.5);c.rumble(.9,400);fx.puff(e.x,e.z+1,18,{s:3,r:2,c:'#d8c9b4'})}}
   else if(e.state=='hello'){if(e.t>2)rest(.2)}
   else if(e.state=='angry'){if(e.t>1.3)rest(.2)}
   else if(e.state=='pace'){e.dir=e.dir||1;e.x+=e.dir*2.6*Q*dt;if(Math.abs(e.x)>4.6)e.dir=-Math.sign(e.x);e.z+=(Y-e.z)*dt*2.2;e.face=steer(e.face,clamp(to,-.5,.5),dt*4);p.play('walk');steps();
    if(e.cool<=0){e.acts=(e.acts||0)+1;let k;if(e.acts%(e.wild?2:3)==0)k='taste';else{const L=['soup','chop',...(little()<3?['hat']:[]),...(mad?['rain','fire','fire']:[])];do k=L[Math.random()*L.length|0];while(k==e.was);if(e.acts==1)k='soup';e.was=k}
     R(k);p.play({soup:'scoop',chop:'windup',hat:'hat',rain:'roar',taste:'taste',fire:'scoop'}[k],1);if(e.wild&&k!='taste'&&k!='fire')cheese(1);if(k=='fire'){cry('Flambé!','#ff9a3c',1.35);sfx.fire()}if(k=='soup')cry('Soup is ready!','#c4ec8a',1.15);if(k=='chop')cry('Chop chop!','#ff9a5c',1.2);if(k=='hat')cry('Little helpers!','#8fe6ff',1.15);if(k=='rain'){cry('Pancakes for everybody!','#ffe05c',1.1);sfx.cackle()}if(k=='taste'){cry('Mmm... needs salt.','#ffe6a8',1.15);sfx.slurp()}}}
   // the ladle: three green blobs, and again. Who gets wet says "ribbit"
   else if(e.state=='soup'){const N=mad?3:2,g=.85/Q;e.face=steer(e.face,clamp(to,-.6,.6),dt*6);if(e.n<N&&e.t>.55+e.n*g){for(const q of S.lv.hard?[-.62,-.31,0,.31,.62]:[-.27,0,.27])dart('soup',e.x+Math.sin(to+q)*2,e.z+1.8+Math.cos(to+q)*.6,to+q,6.4*Q,{big:1.6,r:.42,y:1.1});p.play('fling',1);sfx.splash();e.n++}if(e.n&&e.n<N&&p.clip=='fling'&&p.t>.4)p.play('scoop',1);if(e.t>.55+N*g+.3)rest(.9)}
   // the knife: the floor jumps up in a line. Step to the side
   else if(e.state=='chop'){const N=(mad?3:2)+(S.lv.hard?1:0),g=1.0/Q;if(e.n<N&&e.t>.6+e.n*g){const a=toHero(e);p.play('chop',1);sfx.chop();shake(.35);c.rumble(.6,220);for(const q of mad&&e.n==2?[-.32,.32]:[0])for(let i=0;i<9;i++)S.roots.push({x:e.x+Math.sin(a+q)*(3+i*1.55),z:e.z+Math.cos(a+q)*(3+i*1.55),t:.12-i*.07,k:'slab'});e.n++}if(e.n&&e.n<N&&p.clip=='chop'&&p.t>.45)p.play('windup',1);if(e.t>.6+N*g+.3)rest(.9)}
   // brandy, and a match. Every wall of fire has a hole in it
   else if(e.state=='fire'){if(e.n<2&&e.t>.7+e.n*1.5){const g=clamp(S.hero.x+(e.n?rnd(3,5)*(S.hero.x>0?-1:1):rnd(-2.5,2.5)),-c.SIDE+2,c.SIDE-2);for(let x=-c.SIDE;x<=c.SIDE;x+=1.15)if(Math.abs(x-g)>2.6)dart('flame',x,e.z+2+Math.abs(x-e.x)*.12,0,6.2,{s:2.5,r:.42,y:1.1,fire:true});e.n++;p.play('fling',1);sfx.fire();shake(.25);c.rumble(.5,250);for(let i=0;i<14;i++)fx.add({x:e.x+rnd(-3,3),y:rnd(.5,3),z:e.z+2,vx:rnd(-3,3),vy:rnd(2,6),r:rnd(.2,.5),life:.6,c:i%2?'#ffb52e':'#ff7a2b'})}if(e.t>1.1&&e.n==1&&p.clip=='fling'&&p.t>.5)p.play('scoop',1);if(e.t>3.4)rest(.9)}
   // there is somebody in his hat
   else if(e.state=='hat'){if(!e.n&&e.t>.6){e.n=1;sfx.pop();sfx.giggle();for(const s of mad?[-1,0,1]:[-1,1]){const o=c.spawn('pete',any(['plain','green','purple']),e.x+s*.8,{z:e.z+1.5,y:5,vy:4,scale:.8,small:true,hp:1,way:'twin',dir:s});o.p.empty=true}fx.puff(e.x,e.z,10,{y:5,s:2})}if(e.t>2)rest(.9)}
   else if(e.state=='rain'){if(e.n<(S.lv.hard?12:7)&&e.t>.4+e.n*(S.lv.hard?.15:.24)){S.falls.push({x:clamp(S.hero.x+(e.n%2?rnd(-4.5,4.5):rnd(-1,1)),-c.SIDE,c.SIDE),z:clamp(S.hero.z+rnd(-2,1.5),c.top+8,c.low-1.5),t:0,k:'pancake',yaw:rnd(0,6)});e.n++;sfx.flip()}if(e.t>2.6)rest(.8)}
   // he tastes it himself, and it is as bad as everybody says
   else if(e.state=='taste'){e.face=steer(e.face,0,dt*6);if(!e.n&&e.t>1){e.n=1;cry('Bleurgh!','#a6e85f',1.4);sfx.hungry()}if(e.n==1&&e.t>1.55){R('stuck');p.play('stuck',1);sfx.whoops();setTimeout(()=>{if(e.state!='stuck')return;sfx.splash();sfx.clink();shake(.35);for(let i=0;i<16;i++)fx.add({x:e.x+rnd(-1,1),y:2,z:e.z+rnd(-1,1),vx:rnd(-6,6),vy:rnd(4,9),vz:rnd(-4,6),g:16,r:rnd(.15,.32),life:.8,c:'#8fce4e'})},280);setTimeout(()=>e.state=='stuck'&&cry('Hot! Hot! Hit him now!','#8fe6ff',1.15),420)}}
   else if(e.state=='stuck'){fx.halo(e.x,5.6,e.z-.6,S.t,1.4);if(Math.random()<dt*9)fx.add({x:e.x+rnd(-1.8,1.8),y:2.2,z:e.z+rnd(-1,1.4),vy:rnd(1,2),r:rnd(.12,.24),life:.5,c:'#c4ec8a'});if(e.t>3.6){rest(.6);sfx.pop();fx.puff(e.x,e.z,12,{s:2,c:'#c4ec8a'});if(!mad||e.rage)cry('Nobody saw that!','#ffe6a8',1.05)}}}
  const toHero=e=>Math.atan2(S.hero.x-e.x,S.hero.z-e.z);
  function over(e){S=c.S;const at=(t,f)=>setTimeout(f,t);SND.tempo(1);for(const r of rolls)crumble(r);
   // the whole kitchen goes up in the air
   const C=['#f2b25a','#ff5a5a','#8fce4e','#ffe05c','#ffffff','#ff9ad0','#8fe6ff'];for(let k=0;k<6;k++)at(250+k*330,()=>{if(c.S!=S)return;const x=k?rnd(-6,6):e.x,z=k?rnd(-9,-1):e.z,q=C[k%7];sfx.boom();shake(.22);fx.stars(x,5,z,14,q);for(let i=0;i<22;i++){const a=i/22*TAU,v=rnd(4,8);fx.add({x,y:5,z,vx:Math.cos(a)*v,vy:rnd(3,8),vz:Math.sin(a)*v,g:9,r:rnd(.14,.34),life:rnd(.7,1.2),c:i%3?q:C[i%7]})}});at(350,()=>{sfx.splash();for(let i=0;i<16;i++)fx.add({x:e.x+rnd(-1,1),y:2,z:e.z+rnd(-1,1),vx:rnd(-6,6),vy:rnd(4,9),vz:rnd(-4,6),g:16,r:rnd(.15,.32),life:.8,c:'#8fce4e'})});at(900,()=>{say.pop('Nobody likes my soup...',clamp(e.x,-4,4),2,e.z+4.6,'#c4ec8a',1.15);sfx.sob()})}
  const knock=()=>{say.pop('WHO TOUCHED MY SOUP?!',0,2,-7.5,'#ff9a8c',1.3);sfx.roar()};
  return{burns,snoot,pete,bleurgh,toast,over,knock,tick,cheese,fight,get zoom(){return zoom}}}};
