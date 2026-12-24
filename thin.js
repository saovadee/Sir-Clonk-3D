// Stage 6, Thin Ice: a run into the picture, after Penguin Adventure (Konami, MSX 1986). The camera is behind him,
// the ice breaks at his heels, holes come towards him, and sixty seconds later there is a hole that nobody can jump.
'use strict';
{const old=Clips.clonk;Clips.clonk=(p,t,l)=>{old(p,t,l);const c=p.clip,s=Math.sin(l*30),w=Math.cos(l*30);
 // up and over: legs apart, arms like wings
 if(c=='leap'){p.k=26;p.faces=['eyes','ouch'];const q=clamp(t/.7,0,1);p.r('root',lerp(-.12,.34,q));p.r('legL',-.95+.5*q);p.r('legR',.85-.5*q);p.r('armL',-.2,0,1.9-.7*q+s*.08);p.r('armR',-.2,0,-1.9+.7*q-s*.08);p.m('chick',0,.25+.25*Math.sin(q*Math.PI));p.r('plume',.6-1.1*q)}
 // in a hole up to his arms
 else if(c=='dunk'){p.k=30;p.faces=['eyes','ouch'];p.r('armL',-.4,0,1.55+s*.25);p.r('armR',-.4,0,-1.55-s*.25);p.r('root',.1,0,w*.07);p.r('head',-.12,s*.10);p.m('chick',0,.5+Math.abs(w)*.3);p.r('legL',s*.6);p.r('legR',-s*.6)}
 // he stands in the air, and only now looks down
 else if(c=='hang'){p.k=22;p.faces=['eyes','ouch'];const d=t>.75?1:0,r=t<.75?1:.12;p.r('legL',s*1.0*r);p.r('legR',-s*1.0*r);p.r('head',.42*d);p.r('armL',0,0,d?.5:1.2+s*.3);p.r('armR',0,0,d?-.5:-1.2-s*.3);p.s('eyes',1+.25*d,1+.25*d);p.m('chick',0,.12)}
 else if(c=='tumble'){p.k=20;p.faces=['eyes','ouch'];p.r('legL',-1+s*.5,0,.4);p.r('legR',-1-s*.5,0,-.4);p.r('armL',-.6,0,2.1+w*.4);p.r('armR',-.6,0,-2.1-w*.4);p.r('root',-1.15)}}}

const Thin={TIME:60,make(c){const{fx,say,sfx,shake,rumble,banner,steer,input,scene}=c,T=Thin.TIME,$=i=>document.getElementById(i),pick=a=>a[Math.random()*a.length|0];
 const ice=c.cracking(),holes=World.holes(scene),coins=World.swarm(scene,'coin',70),balls=World.swarm(scene,'bigsnow',8),V0=8.6,V1=11.2,HZ=0,GAP=3.8,EDGE=7.6;
 const blob=new THREE.Mesh(new THREE.CircleGeometry(.62,20),new THREE.MeshBasicMaterial({color:0x2a4f86,transparent:true,opacity:.30,depthWrite:false}));blob.rotation.x=-Math.PI/2;blob.position.y=.07;blob.visible=false;blob.renderOrder=2;scene.add(blob);
 const cast=[['waddle','night'],['waddle','plum'],['waddle','night'],['iggy','ice'],['iggy','ginger']].map(([k,s])=>{const p=new Puppet(k,s);p.group.visible=false;p.group.scale.setScalar(k=='iggy'?1.25:1.15);scene.add(p.group);return{k,p,g:p.group,on:false}});
 let S=null,h,r=null,white=0;
 function open(state,fromWhite){S=state;h=S.hero;r=S.thin={t:0,left:T,phase:'intro',v:V0,gap:7,front:7,holes:[],coins:[],balls:[],food:[],next:0,n:0,last:'',fed:0,tick:T,pit:null};white=fromWhite?1:0;S.mode='play';S.at=4;S.speed=V0;h.x=0;h.z=HZ;h.y=0;h.vy=0;h.vx=0;h.face=Math.PI;h.safe=0;h.state='move';h.p.play('flee');h.p.show(['shield','sword'],false);ice.g.visible=true;
  $('white').style.opacity=white;document.body.classList.add('run','thin');$('rollb').textContent='Jump';const pad=document.body.classList.contains('padon'),k=s=>`<kbd>${s}</kbd>`;
  $('how').innerHTML=`<h2>Thin Ice</h2><p>The ice is breaking behind you. Run for <b>60 seconds</b>!</p><p>${LITE&&!pad?`Left thumb: move ${k('◀&nbsp;▶')} &nbsp; Right thumb: ${k('Jump')}`:pad?`Stick: move &nbsp; ${k('A')} jump`:`${k('◀&nbsp;▶')} move &nbsp; ${k('Space')} jump`}</p><p>Jump over the holes and the monsters.</p>`;$('how').hidden=false;$('clock').textContent=T;$('clock').classList.remove('low');sfx.rumbling()}
 function go(){r.phase='run';r.t=0;r.next=S.at+30;$('how').hidden=true;banner('Run!',1.2);sfx.alert()}
 // ---- what lies ahead. D: how far away it appears ----
 const D=88,hole=(d,x,rx=1.7,o={})=>{const a={k:'o'+(Math.random()*3|0),d,x,rx,rz:rx*.8,...o};r.holes.push(a);return a},arc=(d,x,n=5,w=5.2)=>{for(let i=0;i<n;i++){const q=i/(n-1)*2-1;r.coins.push({k:'coin',d:d+q*w/2,x,y:1.0+2.0*(1-q*q),yaw:i*.4})}},row=(d,x,n)=>{for(let i=0;i<n;i++)r.coins.push({k:'coin',d:d+i*1.5,x,y:.9,yaw:i*.4})};
 function more(){const p=1-r.left/T,L=['one','one','two'];if(p>.08)L.push('wide','waddle');if(p>.2)L.push('iggy','three','waddle');if(p>.45)L.push('wide','stairs','iggy','both');let k;do k=pick(L);while(k==r.last);if(r.n==0)k='one';else if(r.n==1)k='wide';else if(r.n==3)k='waddle';else if(r.n==5)k='iggy';r.last=k;r.n++;const d=r.next,x=rnd(-4.6,4.6),s=x<0?-1:1;let len=0;
  if(k=='one'){hole(d,x,rnd(1.6,2.1));arc(d,x)}
  else if(k=='two'){hole(d,-s*rnd(3.6,4.8),1.9);hole(d+rnd(-1,1),s*rnd(1.6,2.6),1.8);row(d-2,-s*.9,4)}
  else if(k=='three'){hole(d,-4.9,1.9);hole(d,0,1.8);hole(d,4.9,1.9);arc(d,pick([-4.9,0,4.9]))}
  else if(k=='stairs'){for(let i=0;i<3;i++)hole(d+i*5.5,s*(-4+i*4),1.8);row(d+1,s*3.6,5);len=11}
  else if(k=='wide'){hole(d,0,8.9,{k:'wide',rz:lerp(.85,1.25,p),wide:true});arc(d,rnd(-4,4))}
  else if(k=='waddle')hole(d,x*.8,2.1,{guest:pick([0,1])});
  else if(k=='iggy'){r.holes.push({k:'side',d:d+4,x:s*EDGE,s,shots:p>.5?2:1,rx:0,rz:0});if(p>.35)hole(d-3,-s*rnd(1,4),1.6)}
  else if(k=='both'){hole(d,s*3,2.1,{guest:0});r.holes.push({k:'side',d:d+15,x:-s*EDGE,s:-s,shots:1,rx:0,rz:0});len=8}
  if(r.fed<3&&p>[.22,.48,.72][r.fed]&&h.hp<h.max){r.fed++;const g=World.thing('drumstick');g.scale.setScalar(1.7);scene.add(g);r.food.push({g,d:d+len+7,x:rnd(-3,3)})}
  r.next=d+len+r.v*lerp(1.8,1.3,p)*(S.lv.close||1)}
 // ---- who comes out of the hole, and who waits at the side ----
 const free=k=>cast.find(e=>e.k==k&&!e.on),off=e=>{e.on=false;e.g.visible=false};
 function guests(dt){for(const o of r.holes){const z=S.at-o.d;
   if(o.guest!==undefined&&!o.told&&z>-30){o.told=true;say.pop('!',o.x,2.4,z,'#ff5a5a',1.6);sfx.quack()}if(o.told&&!o.out&&Math.random()<dt*26)fx.add({x:o.x+rnd(-1,1),y:.2,z:z+rnd(-.6,.6),vy:rnd(1.5,4),vz:S.speed,g:9,r:rnd(.12,.24),life:.5,c:'#a8e2ff'});
   if(o.guest!==undefined&&!o.out&&z>-21){o.out=true;const e=free('waddle');if(e){Object.assign(e,{on:true,st:'up',t:0,x:o.x,z,y:-1.4,face:0,vx:0});e.g.visible=true;e.p.play('toss',1);sfx.plop();fx.puff(o.x,z,12,{s:2.2,c:'#a8e2ff'})}}
   if(o.k=='side'&&!o.out&&z>-46){o.out=true;const e=free('iggy');if(e){Object.assign(e,{on:true,st:'in',t:0,x:o.s*13,z,y:0,s:o.s,d:o.d,shots:o.shots,face:-o.s*1.57});e.g.visible=true;e.p.play('walk',1)}}}
  for(const e of cast){if(!e.on)continue;e.t+=dt;const p=e.p;
   if(e.k=='waddle'){
    if(e.st=='up'){const q=clamp(e.t/.72,0,1);e.y=-1.4+1.4*q+Math.sin(q*Math.PI)*3.0;e.z+=(S.speed*.35)*dt;if(q>=1){e.st='slide';e.t=0;e.y=0;p.play('slide',1);sfx.icy();sfx.quack();fx.puff(e.x,e.z,8,{s:1.6,c:'#ffffff'});const time=Math.max(.5,(h.z-e.z)/(S.speed+2.2));e.vx=clamp((h.x-e.x)/time*.75,-3.4,3.4)}}
    else if(e.st=='slide'){e.z+=(S.speed+2.2)*dt;e.x+=e.vx*dt;e.face=clamp(e.vx*.12,-.6,.6);if(Math.random()<dt*20)fx.puff(e.x,e.z-.8,1,{c:'#ffffff'})}
    else{e.y+=e.vy*dt;e.vy-=22*dt;e.z+=S.speed*.4*dt;e.x+=e.vx*dt}}
   else{if(e.st!='out')e.z=S.at-e.d;else{e.y+=e.vy*dt;e.vy-=22*dt;e.z+=S.speed*dt;e.x+=e.vx*dt}
    const to=Math.atan2(h.x-e.x,h.z-e.z);
    if(e.st=='in'){const q=clamp(e.t/1.3,0,1);e.x=lerp(e.s*13,e.s*EDGE,q);if(q>=1){e.st='aim';e.t=0;p.play('windup',1);sfx.fuse();say.pop('!',e.x-e.s*.4,3.4,e.z,'#ff5a5a',1.7)}}
    else if(e.st=='aim'){e.face=steer(e.face,to,dt*9);if(e.t>.55){e.st='shot';e.t=0;e.shots--;p.play('toss',1);sfx.throw();sfx.pop();
      // the snowball needs this long to reach him. He can step aside or jump
      const time=Math.max(.8,(h.z-e.z)/(S.speed+3));r.balls.push({k:'bigsnow',x:e.x,y:.6,z:e.z,vx:(h.x-e.x)/time,vz:(h.z-e.z)/time,s:.95,yaw:0})}}
    else if(e.st=='shot'&&e.t>.45){if(e.shots>0&&e.z<-13){e.st='aim';e.t=.2;p.play('windup',1)}else{e.st='shut';p.play('shut',1);sfx.wood()}}}
   if(e.st!='out'&&e.st!='up'&&h.state!='dunk'&&h.state!='down'&&r.phase=='run'){const d=Math.hypot(e.x-h.x,(e.z-h.z)*.9);
    if(d<1.6&&h.y>.3&&h.vy<0){// right on the head
     e.st='out';e.t=0;e.vy=6;e.vx=(e.x<h.x?-1:1)*5;p.play('down',1);h.vy=10.5;h.p.play('leap',1);S.score+=300;say.pop('Bonk! +300',h.x,3.4,h.z,'#a6e85f',.95);sfx.bonk();sfx.boing();shake(.2);rumble(.4,120);fx.stars(e.x,1.6,e.z,10)}
    else if(d<1.0&&h.y<.55&&!(h.safe>0))trip(e.x)}
   e.g.position.set(e.x,e.y,e.z);e.g.rotation.y=e.face;p.update(dt);if(e.z>9||e.y<-6)off(e)}
  for(let i=r.balls.length-1;i>=0;i--){const b=r.balls[i];b.x+=b.vx*dt;b.z+=b.vz*dt;b.yaw+=dt*8;b.roll=0;if(Math.random()<dt*18)fx.puff(b.x,b.z-.3,1,{c:'#ffffff',s:.6});if(Math.hypot(b.x-h.x,b.z-h.z)<.88&&h.y<.6&&h.state!='down'&&h.state!='dunk'&&r.phase=='run'){if(!(h.safe>0)){trip(b.x);sfx.smash()}fx.puff(b.x,b.z,12,{y:.8,s:2,c:'#ffffff'});r.balls.splice(i,1)}else if(b.z>9)r.balls.splice(i,1)}}
 // ---- bad luck ----
 function life(){h.hp--;rumble(.8,180);$('life').classList.remove('hit');void $('life').offsetWidth;$('life').classList.add('hit');if(h.hp>0)return false;h.state='down';h.t=0;h.y=Math.max(0,h.y);h.p.play('down',1);S.slow=.4;S.endT=2;sfx.lose();return true}
 function trip(x){sfx.hurt();shake(.35);fx.stars(h.x,1.8,h.z,8);r.gap-=1.2;h.safe=2.3;if(life())return;say.pop(pick(['Ow!','Clonk!','Hey!']),h.x,3.2,h.z,'#ff9a92',.95);h.state='trip';h.t=0;h.vx=(h.x<x?-1:1)*4;if(h.y<=0)h.p.play('hurt',1)}
 function dunk(o){h.state='dunk';h.t=0;h.y=-1.2;h.vx=h.vy=0;if(!o.wide)h.x=lerp(h.x,o.x,.6);h.z0=S.at;sfx.plop();sfx.hurt();shake(.3);fx.puff(h.x,h.z+.4,16,{s:2.4,c:'#a8e2ff'});fx.puff(h.x,h.z,8,{s:1.4,c:'#ffffff'});if(life()){h.y=-1.2;return}say.pop(pick(['Brrr!','Cold!','Glub!']),h.x,2.6,h.z,'#8fd8ff',1)}
 function caught(){sfx.bigcrack();sfx.splash();shake(.6);r.gap=4.4;h.safe=2.2;h.state='move';if(life())return;h.vy=14;h.y=Math.max(h.y,.05);h.p.play('leap',1);say.pop('Too close!',h.x,3.6,h.z,'#ffe05c',1.1);sfx.yelp()}
 // ---- him ----
 function run(dt){const I=input(),jump=h.wantRoll>0||I.jump&&!h.held;if(I.jump&&!h.held)h.wantRoll=.16;h.held=I.jump;h.t+=dt;h.safe=Math.max(0,h.safe-dt);h.wantRoll=Math.max(0,h.wantRoll-dt);
  if(h.state=='down'){r.v=0;return}
  if(h.state=='dunk'){r.v=0;S.speed=0;r.gap-=dt*1.7;h.y=-1.2+Math.sin(h.t*9)*.10;if(Math.random()<dt*20)fx.add({x:h.x+rnd(-.8,.8),y:.2,z:h.z+rnd(-.2,.6),vy:rnd(2,4),g:10,r:rnd(.1,.2),life:.5,c:'#a8e2ff'});if(h.t>.85||h.t>.35&&jump){h.state='move';h.vy=13;h.y=.02;h.safe=2.2;h.wantRoll=0;h.p.play('leap',1);S.speed=6;sfx.jump();sfx.splash();fx.puff(h.x,h.z,10,{s:2,c:'#a8e2ff'})}return}
  if(h.state=='trip'&&h.t>.45)h.state='move';
  const p=1-r.left/T;r.v=(h.state=='trip'?.62:1)*lerp(V0,V1,p)*S.lv.run;r.gap=Math.min(r.phase=='intro'?6:GAP,r.gap+dt*.45);if(r.phase=='intro')r.gap=Math.max(5,r.gap);
  if(h.state!='trip')h.vx=lerp(h.vx,I.x*8.6,1-Math.exp(-dt*(h.y>0?5:8)));h.x=clamp(h.x+h.vx*dt,-7.9,7.9);h.p.tip=h.vx>0?-1:1;h.p.slip=lerp(h.p.slip||0,h.y>0?0:clamp((Math.abs(I.x*8.6-h.vx)-3)/9,0,.55),Math.min(1,dt*9));
  if(h.y<=0&&jump&&h.state=='move'){h.wantRoll=0;h.vy=12.6;h.y=.01;h.p.play('leap',1);h.p.slip=0;sfx.jump();fx.puff(h.x,h.z+.2,5,{c:'#ffffff'})}
  if(h.y>0){h.vy-=33*dt;h.y+=h.vy*dt;if(h.y<=0){h.y=0;h.vy=0;fx.puff(h.x,h.z,5,{c:'#ffffff'});sfx.step();h.p.play('flee')}}
  else if(h.state=='move'){h.p.play('flee');h.steps+=dt*6;if(h.steps>1){h.steps=0;sfx.step()}}
  h.face=steer(h.face,Math.PI-clamp(h.vx*.07,-.5,.5),dt*10);
  if(r.phase!='run')return;
  if(h.y<=0&&!(h.safe>0))for(const o of r.holes){if(!o.rx)continue;const z=S.at-o.d;if(o.wide?Math.abs(z-h.z)<o.rz*.8&&Math.abs(h.x)<o.rx*.99:((o.x-h.x)/(o.rx*.86))**2+((z-h.z)/(o.rz*.86))**2<1)return dunk(o)}
  if(r.gap<.7)caught()}
 function things(dt){for(let i=r.coins.length-1;i>=0;i--){const q=r.coins[i];q.z=S.at-q.d;q.yaw+=dt*4;if(Math.abs(q.x-h.x)<1&&Math.abs(q.z-h.z)<.8&&Math.abs(q.y-h.y-.95)<1.25&&h.state!='down'&&h.state!='dunk'){r.coins.splice(i,1);S.coins++;S.rich++;S.score+=10;sfx.coin();fx.stars(q.x,q.y,q.z,2)}else if(q.z>8)r.coins.splice(i,1)}
  for(let i=r.food.length-1;i>=0;i--){const q=r.food[i],z=S.at-q.d;q.g.position.set(q.x,1+Math.sin(S.t*4)*.12,z);q.g.rotation.y+=dt*2;const got=Math.hypot(q.x-h.x,z-h.z)<1.3&&h.state!='down';if(got){h.hp=Math.min(h.max,h.hp+2);sfx.eat();say.pop('Yum!',h.x,3.1,h.z,'#a6e85f',.9)}if(got||z>8){scene.remove(q.g);r.food.splice(i,1)}}
  r.holes=r.holes.filter(o=>S.at-o.d<10+o.rz)}
 // ---- the last hole ----
 function pit(dt){const P=r.pit,z=S.at-P.d,edge=z+P.rz;r.pt=(r.pt||0)+dt;const t=r.pt,at=x=>t-dt<x&&t>=x;h.safe=9;h.held=true;h.wantRoll=0;
  if(r.phase=='pit'){r.v=V1;h.vx=lerp(h.vx,-h.x*1.4,Math.min(1,dt*6));h.x+=h.vx*dt;h.p.slip=0;h.face=steer(h.face,Math.PI,dt*8);if(h.state!='move')h.state='move';
   if(h.y>0){h.vy-=33*dt;h.y=Math.max(0,h.y+h.vy*dt)}else h.p.play('flee');if(at(.05)){say.pop('!!!',h.x,3.6,h.z,'#ff5a5a',1.6);sfx.alert()}
   if(edge>h.z-1.6){r.phase='fly';r.pt=0;h.y=Math.max(h.y,.01);h.y0=h.y;h.p.play('leap',1);sfx.jump();sfx.yelp();say.pop('Heeeeyaaa!',h.x,4.2,h.z,'#ffe05c',1.15);fx.puff(h.x,h.z,12,{s:1.8,c:'#ffffff'})}}
  else if(r.phase=='fly'){r.v=V1;S.speed=lerp(S.speed,V1,.2);const q=clamp(t/1.15,0,1);h.y=lerp(h.y0,3.4,Math.sin(q*Math.PI/2));if(q>=1){r.phase='hang';r.pt=0;r.v=0;S.speed=0;h.p.play('hang',1);sfx.boing()}}
  else if(r.phase=='hang'){r.v=0;S.speed=0;h.y=3.4+Math.sin(t*5)*.06;h.face=steer(h.face,0,dt*9);if(at(.95)){say.pop('...',h.x,6.3,h.z,'#ffffff',1.3);sfx.drip()}if(at(1.75)){say.pop('Oh no.',h.x,6.3,h.z,'#ffe05c',1.1)}if(t>2.35){r.phase='fall';r.pt=0;h.p.play('tumble',1);sfx.falling();sfx.yelp()}}
  // seen from high above, he gets smaller and smaller
  else if(r.phase=='fall'){r.v=0;S.speed=0;const q=clamp((t-.25)/2.0,0,1);h.y=lerp(3.4,.6,clamp(t/.5,0,1));h.g.scale.setScalar(r.size*lerp(1,.03,q**.7));h.face+=dt*(3+q*8);if(q>=1)h.g.visible=false;$('white').style.background='#0d1a3e';$('white').style.opacity=clamp((t-2.0)/.8,0,1);if(at(2.3))sfx.plop();if(t>3.3&&S.mode=='play'){S.score+=5000+h.hp*500;S.mode='won';S.mt=0;S.endT=.2;r.phase='gone';document.body.classList.remove('playing')}}}
 function step(dt){if(!r||S.mode!='play'&&S.mode!='over'&&S.mode!='won')return;r.t+=dt;S.shake=S.shake||0;
  if(white>0){white=Math.max(0,white-dt/1.3);$('white').style.opacity=ease(white)}r.size=r.size||h.g.scale.x;
  const film=r.pit&&r.phase!='run';if(film)pit(dt);else run(dt);
  if(r.phase=='intro'){if(r.t>6.5||r.t>1.2&&h.y>0)go()}
  else if(r.phase=='run'&&h.state!='down'){r.left=Math.max(0,r.left-dt);
   if(!r.pit){const last=S.at+r.v*(r.left-5.5);while(r.next<S.at+D&&r.next<last)more();
    if(r.left<=5.2){const d=S.at+V1*5.2+17;r.pit={k:'pit',d,x:0,rx:9.6,rz:17};r.holes=r.holes.filter(o=>o.d<d-20);r.coins=r.coins.filter(o=>o.d<d-19);r.holes.push(r.pit)}}
   else if(S.at-r.pit.d+r.pit.rz>-9&&h.state=='move'&&h.y<=0){r.phase='pit';r.pt=0;r.left=0}
   const s=r.pit?Math.max(1,Math.ceil(r.left)):Math.ceil(r.left);if(r.tick!=s){r.tick=s;$('clock').textContent=s;$('clock').classList.toggle('low',s<=10);$('clock').classList.remove('beat');void $('clock').offsetWidth;$('clock').classList.add('beat');if(s<=5)sfx.tick&&sfx.tick();if(s==30)banner('Half way!',1.4)}}
  if(film&&r.tick){r.tick=0;$('clock').textContent=''}
  if(h.state=='down')r.gap=Math.max(1.5,r.gap-dt*2);
  guests(dt);things(dt);
  let f=h.z+r.gap;if(r.pit&&film)f=Math.max(f,S.at-r.pit.d+r.pit.rz+2.2);r.front=lerp(r.front,f,Math.min(1,dt*6));if(film&&f>r.front+3)r.front=f;ice.u.front.value=r.front;ice.u.shift.value=S.at;ice.u.time.value=r.t+T-r.left;
  // pieces and drops behind him, and now and then a loud crack
  if(S.speed>1&&Math.random()<dt*(LITE?10:18)){fx.add({x:rnd(-7,7),y:.3,z:r.front+rnd(-.4,.6),vx:rnd(-2,2),vy:rnd(3,7),vz:rnd(0,3),g:15,r:rnd(.12,.3),life:.7,c:Math.random()<.5?'#ffffff':'#7cc8f0'})}
  r.noise=(r.noise||.4)-dt;if(r.noise<0&&S.speed>1){r.noise=rnd(1.3,2.6);Math.random()<.35?sfx.bigcrack():sfx.crack();shake(.10)}
  h.g.position.set(h.x,h.y,h.z);h.g.rotation.y=h.face;if(r.phase!='fall'&&r.phase!='gone')h.g.visible=!(h.safe>0&&r.phase=='run'&&h.state!='dunk'&&(S.t*14|0)%2);
  const over=r.holes.some(o=>o.rx&&(o.wide?Math.abs(S.at-o.d-h.z)<o.rz:((o.x-h.x)/o.rx)**2+((S.at-o.d-h.z)/o.rz)**2<1));blob.visible=h.y>.05&&!over&&r.phase!='fall';blob.position.x=h.x;blob.position.z=h.z;blob.scale.setScalar(1.25-h.y*.18)}
 function draw(){if(!r)return;for(const o of r.holes)o.z=S.at-o.d;holes(r.holes);coins(r.coins);balls(r.balls)}
 // he gets up again where he fell, with some empty ice before him
 function again(){h.state='move';h.t=0;h.y=0;h.vy=0;h.vx=0;h.safe=2.6;r.gap=5;r.balls.length=0;cast.forEach(off);if(!r.pit){r.holes=r.holes.filter(o=>o.d>S.at+26);r.next=Math.max(r.next,S.at+30)}h.p.play('flee',1)}
 function clear(){ice.g.visible=blob.visible=false;holes([]);coins([]);balls([]);cast.forEach(off);if(r){for(const q of r.food)scene.remove(q.g);S.thin=null;$('white').style.opacity=0;$('white').style.background='';document.body.classList.remove('run','thin');$('rollb').textContent='Roll'}$('how').hidden=true;c.lens(32);S=r=null}
 const e1=new THREE.Vector3,l1=new THREE.Vector3;
 function camera(eye,look,cam){const a=cam.aspect;c.lens(a<1?62:a<1.6?54:48);const k=r.phase=='hang'?.5:1,x=h.x*(a<1?.75:.42);look.set(x,.2,-7.5);eye.set(x,7.3,12.6);
  if(r.phase=='hang'||r.phase=='fly'){r.near=lerp(r.near||0,r.phase=='hang'?1:0,.06);look.lerp(l1.set(h.x,3.6,0),r.near);eye.lerp(e1.set(h.x,5.4,a<1?15:11.5),r.near)}
  if(r.phase=='fall'||r.phase=='gone'){r.top=lerp(r.top||0,1,.07);look.set(h.x,lerp(3.6,.5,r.top),0);eye.set(h.x,lerp(5.4,19,r.top),lerp(11.5,3.5,r.top))}return 0}
 return{open,step,draw,again,clear,camera,go,skip(){},mood:()=>'play',speed:()=>r.v,get r(){return r},cast,
  warm(on){ice.g.visible=on;ice.u.front.value=0;holes(on?['o0','o1','o2','wide','pit'].map((k,i)=>({k,x:i-2,z:-4,rx:1,rz:1})):[]);coins(on?[{k:'coin',x:0,y:1,z:-2,yaw:0}]:[]);balls(on?[{k:'bigsnow',x:0,y:1,z:-2,yaw:0}]:[]);blob.visible=on;cast.forEach(e=>{e.g.visible=on;if(on)e.p.update(.1)})}}}};
