// Stage 4, the Cavern: the short film with the sword in the stone, Digby the mole who shoots from his hole, and King Nom.
'use strict';
const Cavern={make(c){
 const{fx,say,sfx,dart,loot,shake,rumble,banner,near,steer,place,spawn,scene,hurtHero,dim}=c,St=World.stone(),X=.9,Z0=1.5;
 St.g.visible=false;scene.add(St.g);const digby=new Puppet('digby');digby.group.visible=false;digby.show(['flame'],false);scene.add(digby.group);
 let S,h,tm=0;
 // ---- the film: his eyes in the dark, a light, a sword, a stone, and whose stone it was ----
 const LIGHT=1.9,GRAB=3.6,OUT=6.0,ROOF=7.0,DIVE=8.55,END=9.3;
 function open(state){S=state;h=S.hero;tm=0;S.mode='cut';h.x=-4.6;h.z=Z0;h.face=.35;h.p.show(['sword','shield'],false);h.p.play('idle',1);St.g.visible=true;St.g.position.set(X,0,Z0);St.rock.position.set(0,0,0);St.sword.visible=true;St.sword.position.set(0,2.0,0);St.eyes.visible=true;St.light(0);digby.group.visible=false;digby.group.position.set(X,0,Z0);c.world.far.rotation.y=.6;dim(.05);document.body.classList.add('cut')}
 function step(dt){const t=S.mt-.35,was=t-dt,at=x=>was<x&&t>=x,p=h.p;tm=t;const lit=ease(clamp((t-LIGHT)/.55,0,1));
  dim(lerp(.05,1,lit));St.light(lit*(1-ease(clamp((t-OUT-.2)/.8,0,1)))*(1+Math.sin(t*3)*.05));
  St.eyes.visible=lit<.5;St.eyes.position.set(h.x-X+Math.sin(t*2)*.05+.1,1.92,.95);St.eyes.scale.y=t%1.25<.11?.08:1;
  if(at(.35)){say.pop('...hello?',h.x,3.4,Z0,'#ffffff',.75);sfx.drip()}if(at(1.05)){say.pop('hello? hello?',3.2,4.6,Z0-3,'#9d8fd0',.5);sfx.drip()}if(at(1.5))sfx.drip();
  if(at(LIGHT)){sfx.choir();fx.stars(X,2.6,Z0+.3,14,'#fff0b0')}
  if(t>LIGHT&&t<OUT&&Math.random()<dt*9)fx.add({k:'star',x:X+rnd(-.9,.9),y:rnd(1.2,3.6),z:Z0+rnd(-.2,.7),vy:.5,r:rnd(.4,.8),life:.7,c:'#fff0b0',spin:3});
  if(at(LIGHT+.35))say.pop('Ooooh!',h.x,3.7,Z0,'#ffe05c',.85);
  if(t>LIGHT+.55&&t<GRAB){const q=clamp((t-LIGHT-.55)/(GRAB-LIGHT-.65),0,1);h.x=lerp(-4.6,X-1.25,q);h.face=steer(h.face,Math.PI/2,dt*8);p.play(q<1?'walk':'tug');if((t*5|0)!=(was*5|0))sfx.step()}
  // he pulls: a little, more, and with everything he has
  if(t>=GRAB&&t<OUT){p.play('tug');h.face=1.05;const s=Math.sin(t*46)*.03*clamp((t-GRAB)/2,0,1);St.sword.position.set(s,2.0+clamp((t-GRAB-1.5)/.9,0,1)*.16,0);St.sword.rotation.z=s*1.5}
  if(at(GRAB+.25)){say.pop('Hnng!',-.4,3.35,Z0,'#ffffff',.7);sfx.creak()}if(at(GRAB+1.05)){say.pop('HNNNG!',-.4,3.4,Z0,'#ffe05c',.95);sfx.creak();shake(.2)}if(at(GRAB+1.8)){say.pop('HNNNNNG!!',-.4,3.4,Z0,'#ff9a92',1.2);sfx.creak();shake(.35);fx.puff(X,Z0+.6,6,{c:'#c9c6ea'})}
  if(at(OUT)){St.sword.visible=false;p.show(['sword'],true);p.play('raise',1);sfx.pop();sfx.clear();shake(.35);rumble(.7,220);fx.stars(X-.3,3,Z0+.4,26);fx.stars(X-.3,3,Z0+.4,12,'#ffffff');fx.puff(X,Z0+.5,10,{y:1.2,s:1.6,c:'#c9c6ea'})}
  if(t>=OUT){h.x=lerp(h.x,X-3.0,Math.min(1,dt*7));h.face=steer(h.face,.2,dt*9)}
  if(at(OUT+.35))sfx.metalring();
  // the stone was somebody's roof
  if(at(ROOF-.35)){sfx.rumbling();shake(.2)}if(t>ROOF-.35&&t<ROOF)St.rock.position.x=Math.sin(t*60)*.05;
  if(at(ROOF)){digby.group.visible=true;digby.play('up',1);sfx.root();shake(.35);fx.puff(X,Z0+.6,16,{s:2,c:'#b98a5e'})}
  if(at(ROOF+.4)){digby.play('roof');say.pop('Hey! My ROOF!',-.7,3.95,Z0+.5,'#ffd0a0',.95);sfx.grumble();p.play('hurt',1);h.hop=t}
  if(t>ROOF+.85&&t<DIVE&&p.clip=='hurt')p.play('idle');
  if(at(DIVE)){digby.play('dive',1);sfx.root();fx.puff(X,Z0+.6,14,{s:1.8,c:'#b98a5e'})}
  St.rock.position.y=kf(t,[[ROOF,0],[ROOF+.16,2.9],[ROOF+.30,2.0],[ROOF+.42,2.2],[DIVE,2.2],[DIVE+.12,2.6],[DIVE+.40,-3]]);if(t>=ROOF)St.rock.position.x=0;St.rock.rotation.z=t>ROOF+.4&&t<DIVE?Math.sin(t*9)*.05:0;
  digby.update(dt);place(h);if(t>=END)finish()}
 function finish(){if(!S||S.mode!='cut')return;shut();dim(1);h.x=0;h.z=c.HOME;h.face=.2;h.p.show(['sword'],true);h.p.show(['shield'],h.guard>0);h.p.play('raise',1);S.mode='raise';S.mt=0;S.az=.5;S.gleam=false;document.body.classList.remove('cut');sfx.charge();SND.begin()}
 function shut(){St.g.visible=digby.group.visible=false;document.body.classList.remove('cut')}
 function camera(eye,look,cam){const t=tm,far=cam.aspect<1.1?2.35:cam.aspect<1.5?1.3:1,q=ease(clamp((t-GRAB+.5)/.9,0,1)),o=ease(clamp((t-OUT)/.5,0,1)),r=ease(clamp((t-ROOF)/.3,0,1));
  look.set(lerp(lerp(-1.6,-.1,q),-1.0,o),lerp(lerp(1.75,1.7,q),1.75,o)+r*.55,Z0);eye.set(look.x+lerp(.8,-.6,q)+t*.05,lerp(2.3,1.9,q)+r*.4,Z0+(lerp(lerp(13,8.6,q),9.6,o)+r*2.2)*far);return 0}

 // ---- Digby: he does not walk. The ground shakes, he pops out, shoots with his candle, and is gone again ----
 function mole(e,dt,to){S=c.S;const H=S.hero,p=e.p,go=m=>{e.mood=m;e.t=0};e.z+=S.speed*dt;
  if(!e.mood){go('rumble');e.deep=true;p.play('under',1);p.update(.5);sfx.rumbling()}
  e.g.scale.setScalar(e.scale*(e.mood=='rumble'?.35+.65*ease(clamp(e.t/.5,0,1)):1));const late=e.z>c.low-4.6;
  if(e.mood=='rumble'){e.g.rotation.z=0;if(Math.random()<dt*22)fx.puff(e.x+rnd(-.9,.9),e.z+rnd(-.6,.6),1,{c:'#b98a5e',s:.7});if(e.t>.8)up()}
  else if(e.mood=='up'){if(e.t>.36){go('look');p.play('idle')}}
  else if(e.mood=='look'){e.face=steer(e.face,to,dt*9);if(e.t>.3){if(late||e.shots>=(S.at>120?3:2)){go('dive');p.play('dive',1);sfx.squish()}else{go('aim');p.play('aim',1);sfx.fuse()}}}
  else if(e.mood=='aim'){e.face=steer(e.face,to,dt*7);if(e.t>.55){e.shots=(e.shots||0)+1;go('shot');p.play('toss',1);sfx.candle();const a=clamp(near(e,H)<2?e.face:to,-9,9),v=7.4+S.at*.007,L=e.skin=='blue'?[-.3,0,.3]:e.skin=='sand'?[-.75,-.25,.25,.75]:S.at>110?[-.22,0,.22]:[-.09,.09];
    for(const q of L)dart('flame',e.x+Math.sin(a+q)*1.1,e.z+Math.cos(a+q)*1.1,a+q,v,{s:1.25,r:.32,y:1.1})}}
  else if(e.mood=='shot'){if(e.t>.5){go('look');p.play('idle')}}
  else if(e.mood=='dive'){if(e.t>.3)e.deep=true;if(e.t>1.5&&!late){e.shots=0;sfx.rumbling();go('rumble2')}}
  else if(e.mood=='rumble2'){if(Math.random()<dt*22)fx.puff(e.x+rnd(-.9,.9),e.z+rnd(-.6,.6),1,{c:'#b98a5e',s:.7});if(e.t>.6)up()}
  if(e.deep)e.safe=.1;function up(){go('up');e.deep=false;e.safe=0;e.face=to;p.play('up',1);sfx.root();sfx.pop();fx.puff(e.x,e.z,12,{s:1.7,c:'#b98a5e'});for(let i=0;i<7;i++)fx.add({x:e.x,y:.6,z:e.z,vx:rnd(-4,4),vy:rnd(3,7),vz:rnd(-3,3),g:15,r:rnd(.10,.2),life:.6,c:'#8a5638'})}
  if(!e.deep&&S.mode=='play'&&H.state!='down'&&near(e,H)<e.r*.75+H.r*.8)hurtHero(e);if(e.z>c.low+2.6)c.drop(e);else place(e)}

 // ---- King Nom: he has your lunch ----
 function king(e,dt,H,p,to){S=c.S;const mad=e.hp<e.max*.5,Q=mad?1.18:1,Y=c.bossZ()+1,R0=s=>{set(s);e.n=0},rest=t=>{R0('pace');e.cool=t/Q;e.vx=e.vz=0};e.cool-=dt;function set(s){e.state=s;e.t=0}
  if(mad&&!e.rage&&e.state=='pace'){e.rage=p.rage=true;R0('roar');p.play('roar',1);say.pop('Now I am HANGRY!',e.x,7.6,e.z,'#ff9a5c',1.2);sfx.roar();shake(.5);rumble(.9,500)}
  if(e.state=='walk'){e.z+=(Y-e.z)*dt*1.5;p.play('walk');if((e.t*1.9|0)!=((e.t-dt)*1.9|0)){sfx.stomp();shake(.16)}if(e.t>2.4){R0('roar');p.play('roar',1);sfx.roar();shake(.5);rumble(.8,500);say.pop('MY lunch!',e.x,7.6,e.z,'#ffe05c',1.25)}}
  else if(e.state=='roar'){if(e.t>1.6)rest(.3)}
  else if(e.state=='pace'){e.dir=e.dir||1;e.x+=e.dir*2.7*Q*dt;if(Math.abs(e.x)>5)e.dir=-Math.sign(e.x);e.z+=(Y-e.z)*dt*2.2;e.face=steer(e.face,clamp(to,-.6,.6),dt*4);p.play('walk');if((e.t*1.9|0)!=((e.t-dt)*1.9|0)){sfx.stomp();shake(.08)}
   if(e.cool<=0){const L=mad?['smash','bump','feast','call','bump']:['smash','bump','feast'];let k;do k=L[Math.random()*L.length|0];while(k==e.was);if(!e.met){e.met=1;k='smash'}e.was=k;R0(k);p.play(k=='smash'?'windup':k=='bump'?'brace':k=='feast'?'feast':'roar',1);if(k=='smash'||k=='bump')say.pop('!',e.x,7.2,e.z,k=='bump'?'#ff5a5a':'#ffe05c',1.2);if(k=='feast'){say.pop('Free lunch!',e.x,7.4,e.z,'#a6e85f',1.05);sfx.cackle()}if(k=='call'){say.pop('Moles! Dinner time!',e.x,7.4,e.z,'#ffd0a0',1);sfx.roar()}}}
  // the sandwich hits the ground: salad flies everywhere but for one hole
  else if(e.state=='smash'){const every=.95/Q,N=mad?3:2;e.face=steer(e.face,clamp(to,-.5,.5),dt*4);if(e.t>.62/Q+e.n*every&&e.n<N){e.n++;p.play('smash',1);e.boom=e.t+.09}
   if(e.boom&&e.t>e.boom){e.boom=0;const X=e.x+Math.sin(e.face)*2-1.2,Z=e.z+3,n=mad?17:14,hole=clamp(to+rnd(-.35,.35),-.8,.8);sfx.smash();sfx.stomp();sfx.splat();shake(.42);rumble(.8,220);fx.puff(X,Z,16,{s:2.6,r:1.6});for(let i=0;i<n;i++){const a=-1.2+2.4*i/(n-1);if(Math.abs(a-hole)>(mad?.15:.19))dart('crumb',X+Math.sin(a),Z+Math.cos(a)*.6,a,mad?9.4:8.4,{s:1.25,r:.34})}}
   if(e.n<N&&e.n>0&&e.t>.62/Q+(e.n-1)*every+.45&&p.clip!='windup')p.play('windup',1);if(e.n>=N&&e.t>.62/Q+N*every+.1)rest(.7)}
  // belly first. Then he lies on his back like a beetle
  else if(e.state=='bump'){if(e.n==0){e.face=steer(e.face,to,dt*6);if(e.t>.95/Q){e.n=1;const a=clamp(to,-.75,.75);e.vx=Math.sin(a)*14*Q;e.vz=Math.cos(a)*14*Q;p.play('bump');sfx.roar()}}
   else if(e.n==1){e.x+=e.vx*dt;e.z+=e.vz*dt;fx.puff(e.x,e.z+.5,1);shake(.12);if(e.z>c.low-2.6||Math.abs(e.x)>c.SIDE-1){e.n=2;e.t=0;e.z0=e.z;e.x0=e.x;e.vy=9;sfx.boing();shake(.5);rumble(.9,300);p.play('stuck',1)}}
   else{const q=clamp(e.t/.85,0,1);e.z=lerp(e.z0,-5.5,q);e.x=lerp(e.x0,clamp(e.x0,-4,4),q);e.face=steer(e.face,0,dt*6);if(q>=1){set('stuck');sfx.heavy();sfx.stomp();shake(.5);fx.puff(e.x,e.z,18,{s:2.6,r:1.6});say.pop('Stuck! Hit him now!',e.x,5.6,e.z,'#a6e85f',1.1)}}}
  else if(e.state=='stuck'){fx.halo(e.x,3.6,e.z-1.4,S.t,1.4);if(e.t>(mad?2.8:3.2)){sfx.boing();e.vy=6;rest(.9)}}
  else if(e.state=='feast'){const N=mad?26:18,g=mad?.12:.16;if(e.n<N&&e.t>.55+e.n*g){const aim=e.n%3==0||mad&&e.n%3==1;S.falls.push({k:'burger',x:clamp(aim?H.x+H.vx*rnd(0,.7)+rnd(-.6,.6):rnd(-c.SIDE,c.SIDE),-c.SIDE,c.SIDE),z:clamp(aim?H.z+rnd(-.4,.4):rnd(-6,c.low-1),-7,c.low-.8),t:0,yaw:rnd(0,6)});e.n++;if(e.n%2)sfx.throw()}if(e.t>.55+N*g+.8)rest(.6)}
  else if(e.state=='call'){if(!e.n&&e.t>.5){e.n=1;for(const s of[-1,1])S.queue.push({t:s>0?.3:0,f:()=>spawn('digby',mad?'blue':'brown',s*rnd(5.2,7),{z:rnd(-7,-4),way:'dig'})})}if(e.t>1.4)rest(.8)}}
 return{open,skip:finish,step,camera,mood:()=>'hush',clear:shut,mole,king,warm(on){St.g.visible=digby.group.visible=on;St.light(1)}}}};
