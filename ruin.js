// Stage 7, the Frozen Dungeon. It opens with what Sir Clonk sees when he wakes up at the bottom of the hole.
'use strict';
// ---- how they move ----
Object.assign(Clips,{
 // a column, until he is not. hide: only stone. wake: eyes first, then feet. roll: on his side, down the hall
 colin(p,t,l){const c=p.clip,s=Math.sin(l*2.2);p.faces=['eyes','angry','sly'];p.s('eyes',1,blink(l));p.k=13;p.r('root',-.50);p.r('top',-.22+s*.03);p.r('armL',.05+s*.05);p.r('armR',.05-s*.05);
  const walk=(w,a)=>{const s=Math.sin(l*w),q=Math.cos(l*w);p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.16);p.m('legR',0,Math.max(0,-q)*.16);p.m('root',0,Math.abs(s)*.08);p.r('root',0,0,q*.13);p.r('top',0,0,-q*.08);p.r('armL',s*.5);p.r('armR',-s*.5)};
  if(c=='hide'){p.k=40;p.faces=[];p.r('root',.50);p.r('top',.22);p.m('root',0,-.17);for(const b of['armL','armR','legL','legR'])p.s(b,.01,.01)}
  else if(c=='peek'){p.k=30;p.faces=['eyes'];p.s('eyes',1.25,1.25);p.m('root',0,-.17);for(const b of['armL','armR','legL','legR'])p.s(b,.01,.01)}
  else if(c=='wake'){p.k=26;const q=ease(clamp(t/.22,0,1)),j=Math.sin(clamp(t/.4,0,1)*Math.PI),z=Math.sin(l*46)*.04;p.m('root',0,j*.8);p.r('armL',-.4,0,1.5*q+z*3);p.r('armR',-.4,0,-1.5*q-z*3);p.r('top',0,z*2);p.m('top',0,j*.25);p.faces=['eyes','angry','laugh']}
  else if(c=='walk')walk(8,.6);
  else if(c=='windup'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*44)*.03*q;p.k=18;p.r('armR',-2.2*q,.3*q);p.r('mid',-.14*q,-.35*q+z);p.r('armL',-.3*q,0,.5*q);p.faces=['eyes','angry','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.18,1],[.5,0]]);p.k=36;p.r('armR',-.2*q,.6*q);p.r('mid',.30*q,.35*q);p.faces=['eyes','angry','laugh']}
  else if(c=='tip'){p.k=30;const q=clamp(t/.45,0,1);p.r('root',0,0,-(q*q)*Math.PI/2);p.m('root',-1.3*q*q,.60*q*q+Math.sin(q*Math.PI)*.4);p.r('armL',0,0,1.6);p.r('armR',0,0,-1.6);p.faces=['eyes','laugh'];p.s('eyes',1.2,1.2)}
  else if(c=='roll'){p.k=60;p.r('root',.50+t*(p.spin||12),0,-Math.PI/2);p.m('root',-1.3,.60);for(const b of['armL','armR','legL','legR'])p.s(b,.01,.01);p.faces=['happy','laugh']}
  else if(c=='hurt'){p.k=36;const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.r('mid',-.18*q,Math.sin(t*36)*.2*q);p.m('top',0,.35*q);p.faces=['dizzy','laugh']}
  // the hat goes up, the rest goes down
  else if(c=='down'){p.k=24;const q=ease(clamp(t/.3,0,1));p.m('top',.2*q,kf(t,[[0,0],[.25,1.3],[.6,-.75],[2,-.75]]),.3*q);p.r('top',0,t<.6?t*7:4.2,.3*q);p.m('mid',-.5*q,-.45*q,.2*q);p.r('mid',0,0,.35*q);p.r('base',0,0,-.1*q);p.r('legL',-.3,0,1.1*q);p.r('legR',-.3,0,-1.1*q);p.r('armL',.4*q,0,.9*q);p.r('armR',.4*q,0,-.9*q);p.faces=['dizzy','laugh']}},
 // always cold: everything trembles, all the time
 shivers(p,t,l){const c=p.clip,z=Math.sin(l*47)*.035,s=Math.sin(l*2.6);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=22;p.r('root',-.14);p.r('head',-.24,z);p.m('body',z*.6);p.r('armL',-.55,-.75+z,-.15);p.r('armR',-.55,.75+z,.15);p.m('pom',0,Math.abs(z)*.8);p.r('flapL',0,0,z*3);p.r('flapR',0,0,z*3);p.r('scarf',s*.1);
  if(c=='walk'){const s=Math.sin(l*11),q=Math.cos(l*11);p.r('legL',-s*.8);p.r('legR',s*.8);p.m('legL',0,Math.max(0,q)*.13);p.m('legR',0,Math.max(0,-q)*.13);p.m('root',0,Math.abs(s)*.10);p.r('root',0,0,q*.09);p.r('head',0,0,-q*.10);p.m('pom',0,Math.abs(q)*.10);p.r('flapL',0,0,.25*Math.abs(s));p.r('flapR',0,0,-.25*Math.abs(s))}
  // aaa... aaa...
  else if(c=='windup'){const q=ease(clamp(t/.5,0,1)),w=Math.sin(t*13)*.10*q;p.k=20;p.r('head',-.55*q+w,z*2);p.r('body',-.20*q+w*.5);p.m('head',0,.10*q);p.s('hat',1+.06*q,1+.08*q);p.r('armL',.7*q,.4*q,.6*q);p.r('armR',.7*q,-.4*q,-.6*q);p.faces=['happy','laugh'];p.s('laugh',.8,.8+.5*q)}
  // ...tchoo!
  else if(c=='toss'){const q=kf(t,[[0,1],[.14,1],[.5,0]]);p.k=48;p.r('head',.34*q);p.r('body',.30*q);p.m('root',0,.12*q,-.35*q);p.s('laugh',1.4,1.5);p.m('hat',0,.38*q);p.r('hat',.25*q);p.r('armL',.9*q,0,.8*q);p.r('armR',.9*q,0,-.8*q);p.r('flapL',0,0,1.2*q);p.r('flapR',0,0,-1.2*q);p.faces=['happy','laugh']}
  else if(c=='hurt'){const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.k=36;p.r('head',-.25*q,Math.sin(t*36)*.3*q);p.m('hat',0,.3*q);p.faces=['dizzy','laugh']}
  else if(c=='down'){p.k=26;const q=ease(clamp(t/.28,0,1)),j=Math.sin(clamp(t/.32,0,1)*Math.PI);p.m('body',0,-.36*q);p.s('body',1,1-.55*q);p.r('legL',-1.4*q,.7*q);p.r('legR',-1.4*q,-.7*q);p.s('head',1,1+1.1*q);p.m('head',0,j*1.4-.1*q);p.r('head',0,t*5*(1-clamp(t/.8,0,1)),.4*q);p.m('hat',0,kf(t,[[0,0],[.3,1.5],[.7,.15]]));p.r('armL',0,0,1.5*q);p.r('armR',0,0,-1.5*q);p.faces=['dizzy','laugh']}},
 // the maestro. play: both sticks on his own ribs
 ludwig(p,t,l){const c=p.clip,s=Math.sin(l*2.1),mad=p.rage;p.faces=mad?['eyes','angry','sly']:['eyes','sly'];p.s('eyes',1,blink(l));p.k=13;p.r('root',-.46);p.r('head',-.06,0,s*.03);p.s('hair',1+s*.012,1-s*.012);p.r('tail',.06+s*.04);p.r('armL',-.15,-.25);p.r('armR',-.15,.25);
  const drum=(w,big=1)=>{const a=Math.sin(l*w),b=-a;p.r('armL',-.35-Math.max(0,a)*.75*big,-.35);p.r('armR',-.35-Math.max(0,b)*.75*big,.35);p.r('stickL',Math.max(0,a)*-.7);p.r('stickR',Math.max(0,b)*-.7);p.r('head',Math.abs(a)*.12,a*.12);p.s('ribs',1+.05*Math.abs(a),1);p.m('hair',0,Math.abs(a)*.05)};
  const steps=(w,a)=>{const s=Math.sin(l*w),q=Math.cos(l*w);p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.14);p.m('legR',0,Math.max(0,-q)*.14);p.m('root',0,Math.abs(s)*.06);p.r('root',0,0,q*.06);p.r('hair',0,0,-q*.05)};
  if(c=='walk')steps(7,.6);
  else if(c=='play'){p.k=34;p.r('root',-.24);p.r('head',-.10);p.m('head',0,.14);drum(p.beat||13.8);p.faces=[mad?'eyes':'happy',...(mad?['angry']:[]),'laugh']}
  else if(c=='lift'){const q=ease(clamp(t/.35,0,1)),z=Math.sin(l*46)*.03*q;p.k=20;p.r('armL',-2.3*q,0,.5*q);p.r('armR',-2.3*q,0,-.5*q);p.r('head',-.22*q,z);p.r('body',-.12*q);p.s('hair',1+.10*q,1+.08*q);p.faces=['eyes','angry','laugh']}
  else if(c=='crash'){const q=kf(t,[[0,1],[.2,1],[.6,0]]);p.k=44;p.r('armL',-.9*q,-.5*q);p.r('armR',-.9*q,.5*q);p.r('body',.22*q);p.r('head',.10*q);p.m('hair',0,.18*q);p.m('root',0,-.05*q);p.faces=['eyes','angry','laugh']}
  else if(c=='stuck'){const z=Math.sin(l*8);p.k=20;const q=ease(clamp(t/.25,0,1));p.m('body',0,-.32*q);p.s('body',1,1-.42*q);p.s('head',1,1+.7*q);p.r('head',.12,z*.25,z*.13);p.r('legL',-1.4*q,.6*q);p.r('legR',-1.4*q,-.6*q);p.r('armL',.2,0,1.1*q);p.r('armR',.2,0,-1.1*q);p.faces=['dizzy','laugh']}
  else if(c=='bow'){const q=kf(t,[[0,0],[.3,1],[.9,1],[1.2,0]]);p.k=18;p.r('body',.75*q);p.r('head',.3*q);p.r('armR',-.2*q,1.1*q,.2*q);p.r('armL',.7*q,0,.4*q);p.faces=['happy','sly']}
  else if(c=='hurt'){const q=kf(t,[[0,0],[.06,1],[.4,0]]);p.k=30;p.r('head',-.2*q,Math.sin(t*30)*.12*q);p.faces=['dizzy','laugh']}
  else if(c=='down'){p.k=22;const q=ease(clamp(t/.35,0,1)),j=Math.sin(clamp(t/.4,0,1)*Math.PI),z=Math.sin(l*3);p.m('body',0,-.36*q);p.s('body',1,1-.5*q);p.s('head',1,1+.95*q);p.m('head',0,j*1.1);p.r('head',0,z*.12,.16*q+z*.08);p.r('legL',-1.4*q,.7*q);p.r('legR',-1.4*q,-.7*q);p.r('armL',.2,0,1.3*q);p.r('armR',.2,0,-1.3*q);p.faces=['dizzy','laugh']}}});
const Ruin={
 ROAD:[[9,'vee','shivers','cold',3,0],[20,'dash','baron','frost',2,0],[30,'pillar','colin','marble',2,0],[42,'sneeze','shivers','cold',2,0],[53,'cross','baron','frost',4,0],[63,'pillar','colin','red',1,0],[72,'line','shivers','cold',3,0],[82,'pillar','colin','marble',2,0],[92,'bomb','baron','grey',2,0],[102,'vee','shivers','cold',4,0],[113,'pillar','colin','red',2,0],[123,'dash','baron','frost',3,0],[132,'sneeze','shivers','fever',2,0],[143,'pillar','colin','night',3,0],[154,'snake','baron','frost',5,-2],[164,'line','shivers','cold',4,0],[174,'pillar','colin','red',2,0],[184,'cross','baron','frost',5,0],[194,'sneeze','shivers','fever',2,0],[204,'dash','baron','grey',3,0],[213,'vee','shivers','cold',3,0]],
 CHESTS:[[13,3.6,'coins'],[33,-3.9,'up'],[55,4.6,'shield'],[74,-4.8,'coins'],[85,4.4,'food'],[98,-.5,'up'],[117,-5,'bell'],[134,-4.7,'coins'],[147,4.6,'food'],[159,5,'up'],[178,-4.4,'shield'],[194,4.8,'coins'],[206,-4.5,'up'],[217,3.4,'food']],
 make(c){const{sfx,say,fx,dart,steer,shake}=c,s1=Math.sin,$=i=>document.getElementById(i),slit=$('lids').firstElementChild,canvas=$('c');let S,F=null,v=null;
  // the film, in seconds: he opens his eyes three times, better each time; then the chick; then a look around
  const OPEN=[[0,0],[1.3,0],[1.75,.24],[2.15,.30],[2.5,0],[3.2,0],[3.6,.46],[4.4,.52],[4.75,0],[5.2,0],[5.65,.92],[6.5,1],[6.62,0],[6.78,1],[7.5,1],[7.62,0],[7.78,1.05],[11.2,1.05],[11.32,0],[11.48,1.05],[15.0,1.05],[15.25,0]],
   BLUR=[[0,15],[2.5,13],[3.2,10],[4.75,8],[5.2,6.5],[6.6,3.2],[7.6,1],[8.3,0]],BIRD=8.5,GONE=10.9,LOOK=11.4,END=15.45;
  function lids(k){slit.style.height=Math.max(0,k*k*205+k*45)+'vh'}
  function clear(){if(!F)return;F=null;canvas.style.filter=canvas.style.transform='';$('lids').className='';v&&v.show(false);c.lens(32);document.body.classList.remove('cut')}
  function open(state){S=state;v=v||c.vault();clearTimeout(open.t);F={t:0,skip:0,note:0};S.mode='cut';S.mt=0;S.speed=0;const h=S.hero;h.p.play('idle',1);h.face=Math.PI;v.show(true);v.chick.visible=false;lids(0);$('lids').className='on';canvas.style.transform='scale(1.05)';canvas.style.filter='blur(15px)';document.body.classList.remove('playing');document.body.classList.add('cut')}
  function step(dt){if(!F)return;const f=F,was=f.t;f.t+=dt;const t=f.t,at=x=>was<x&&t>=x;
   if(f.skip){f.skip+=dt;lids(Math.min(f.k||0,1-f.skip/.18));if(f.skip>.3)done();return}
   if(at(.25))sfx.heavy();if(at(.4))sfx.grumble();for(const x of[1.0,2.7,4.9,7.0,13.2])if(at(x))sfx.drip();if(at(1.4)||at(3.3))sfx.wind&&sfx.wind();if(at(3.7))sfx.sob();if(at(5.3))sfx.inhale&&sfx.inhale();if(at(12.6)||at(13.9))sfx.icy();
   f.k=kf(t,OPEN);lids(f.k);const b=kf(t,BLUR);canvas.style.filter=b>.15?`blur(${(b*Math.min(1,innerHeight/600+.25)).toFixed(1)}px)`:'';if(b<=.15)canvas.style.transform='';
   v.update(t);
   if(at(BIRD))sfx.peep();if(at(BIRD+.9))sfx.peep();if(at(BIRD+1.5)){sfx.peep();sfx.peep()}
   const C=v.chick;C.visible=t>BIRD&&t<GONE;if(C.visible){const q=t-BIRD;f.bx=kf(q,[[0,2.6],[.4,.85],[1.0,.8],[1.25,.12],[1.95,.05],[2.4,-2.6]]);f.by=kf(q,[[0,-.7],[.2,-.1],[.4,-.42],[1.0,-.40],[1.12,-.05],[1.25,-.16],[1.95,-.16],[2.15,.25],[2.4,-.2]])+Math.abs(s1(q*9))*.03;f.bz=kf(q,[[0,2.9],[1.0,2.8],[1.25,1.75],[1.95,1.7],[2.4,2.6]]);f.br=kf(q,[[0,-.5],[.4,.12],[.7,-.22],[1.0,.1],[1.3,0],[1.5,.34],[1.75,-.3],[1.95,0],[2.4,.7]]);const wink=q>1.32&&q<1.44||q>.6&&q<.7;v.lids.forEach(m=>m.visible=wink)}
   if(t>=END)done()}
  function done(){const h=S.hero;canvas.style.filter=canvas.style.transform='';v.show(false);c.lens(32);document.body.classList.remove('cut');lids(0);h.g.visible=true;const E=$('lids');E.className='on wake';F=null;requestAnimationFrame(()=>requestAnimationFrame(()=>lids(1.06)));open.t=setTimeout(()=>{if(!F)E.className=''},650);S.az=.45;S.mode='raise';S.mt=-1.7;S.gleam=false;h.p.play('idle',1);say.pop('Where am I?',h.x,3.6,h.z,'#ffffff',.85);sfx.yelp()}
  const f0=new THREE.Vector3,r0=new THREE.Vector3,u0=new THREE.Vector3;
  function camera(eye,look,cam){const t=F.t,h=S.hero,a=cam.aspect,s=Math.sin;h.g.visible=false;c.lens(a<1?74:a<1.6?62:56);
   // lying on his back, head a little up. His head is heavy, and it wobbles
   const w=kf(t,[[0,1],[6,.6],[8,.12],[20,.12]]),yaw=kf(t,[[0,.10],[4,-.08],[8,0],[LOOK,0],[LOOK+1.0,.72],[LOOK+1.7,.74],[LOOK+2.8,-.72],[LOOK+3.5,-.70],[END,-.2]])+s(t*.9)*.05*w,pit=kf(t,[[0,.52],[5,.46],[8,.36],[LOOK,.36],[LOOK+1,.24],[END,.22]])+s(t*1.3)*.05*w,roll=kf(t,[[0,.34],[4,.22],[6.5,-.14],[8,0],[20,0]])+s(t*.8)*.05*w;
   eye.set(0,kf(t,[[0,.7],[LOOK,.9],[LOOK+1,1.5]]),2);f0.set(-s(yaw)*Math.cos(pit),s(pit),-Math.cos(yaw)*Math.cos(pit));look.copy(eye).addScaledVector(f0,10);r0.set(0,1,0).cross(f0).normalize().negate();u0.copy(r0).cross(f0);cam.up.copy(u0).multiplyScalar(Math.cos(roll)).addScaledVector(r0,s(roll));
   const C=v.chick;if(C.visible){C.position.copy(eye).addScaledVector(f0,F.bz).addScaledVector(r0,F.bx).addScaledVector(u0,F.by);C.up.copy(u0);C.lookAt(eye);C.rotateZ(F.br)}return 0}
  // ---- Colin Column: one of the columns is not a column ----
  function colin(e,dt,to){S=c.S;const p=e.p,go=m=>{e.mood=m;e.t=0};
   if(!e.mood){go('hide');p.play('hide')}
   if(e.mood=='hide'){e.safe=.1;e.z+=(S.speed+.25)*dt;e.face=0;if(e.z>e.stopAt){go('peek');p.play('peek',1);sfx.pop()}}
   else if(e.mood=='peek'){e.z+=S.speed*dt;if(e.t>.55){go('wake');p.play('wake',1);say.pop(['Boo!','My roof!','Surprise!','Who woke me?'][Math.random()*4|0],e.x,3.7,e.z,'#cfe8ff',.85);sfx.stomp();shake(.1);fx.puff(e.x,e.z,8,{s:1.5,c:'#ffffff'})}}
   else if(e.mood=='wake'){if(e.t>.6)go(e.skin=='red'?'aim':'walk')}
   else if(e.mood=='walk'){p.play('walk');e.z+=(S.speed*.5+.5)*dt;e.face=steer(e.face,to,dt*5);if(e.t>.7){if((e.shots||0)>=2)go('leave');else{go('windup');p.play('windup',1)}}}
   else if(e.mood=='windup'){e.face=steer(e.face,to,dt*6);if(e.t>.6){go('threw');e.shots=(e.shots||0)+1;p.play('toss',1);sfx.throw();for(const q of S.at>130?[-.2,.2]:[0])dart('slice',e.x+Math.sin(to+q),e.z+1+Math.cos(to+q),to+q,7,{s:1.25,r:.42,y:1})}}
   else if(e.mood=='threw'){if(e.t>.5)go('walk')}
   // over he goes, and down the hall
   else if(e.mood=='aim'){e.face=0;if(e.t>.25){go('tip');p.play('tip',1);say.pop('Whoa!',e.x,3.2,e.z,'#ffd0c4',.8);sfx.whoops()}}
   else if(e.mood=='tip'){if(e.t>.48){go('roll');sfx.heavy();shake(.2);p.spin=6;p.play('roll',1);e.r=1.15*e.scale;e.vx=clamp((S.hero.x-e.x)*.3,-1.6,1.6)}}
   else if(e.mood=='roll'){e.z+=(S.speed*.4+5.6)*dt;e.x+=e.vx*dt;if((e.t*6|0)!=((e.t-dt)*6|0)){sfx.wood();fx.puff(e.x+rnd(-1,1),e.z-.6,2,{c:'#ffffff'})}}
   else{p.play('walk');e.z+=(S.speed+1.6)*dt;e.face=steer(e.face,0,dt*4)}}
  // ---- Big Shivers: aaa... aaa... tchoo ----
  function shivers(e,dt,to){S=c.S;const p=e.p,go=m=>{e.mood=m;e.t=0};
   if(!e.mood)go('come');
   if(e.mood=='come'){p.play('walk');e.z+=3.6*dt;if(e.z>=e.stopAt)go('cold')}
   else if(e.mood=='cold'){p.play('idle');e.face=steer(e.face,to,dt*5);if(e.t>.8){if((e.shots||0)>=2)go('leave');else{go('aaa');p.play('windup',1);say.pop('Aaa... aaa...',e.x,3.5,e.z,'#9fe4ff',.8);sfx.inhale&&sfx.inhale()}}}
   else if(e.mood=='aaa'){e.face=steer(e.face,to,dt*4);if(e.t>.95){go('tchoo');e.shots=(e.shots||0)+1;p.play('toss',1);say.pop('TCHOO!',e.x,3.5,e.z,'#ffffff',1);sfx.sneeze();const n=e.skin=='fever'?5:S.at>130?4:3;for(let i=0;i<n;i++){const a=e.face+(i-(n-1)/2)*.30;dart('bone',e.x+Math.sin(a),e.z+1+Math.cos(a),a,7.6,{r:.3,s:1.2})}for(let i=0;i<12;i++)fx.add({x:e.x+Math.sin(e.face),y:1.4,z:e.z+1,vx:Math.sin(e.face)*6+rnd(-3,3),vy:rnd(0,2),vz:Math.cos(e.face)*6+rnd(-2,2),r:rnd(.06,.14),life:.5,c:'#cfefff'})}}
   // the sneeze pushes him back
   else if(e.mood=='tchoo'){e.z-=3.2*dt*Math.max(0,1-e.t*2.2);if(e.t>.8)go('cold')}
   else{p.play('walk');e.z+=(S.speed+1.7)*dt;e.face=steer(e.face,0,dt*4)}}
  // ---- Ludwig van Bonehoven, who plays his own ribs ----
  const NOTE=['note0','note1','note2','note3','note4'],HUE=['#ff5a6e','#ffa63d','#ffdc4a','#5fd08a','#4fb4f0'];
  function note(e,i,a,v,o){e.p.r;dart(NOTE[i%5],e.x+Math.sin(a)*1.6,e.z+1.6+Math.cos(a)*.8,a,v,Object.assign({s:1.3,r:.36,y:1.1,wv:i},o))}
  function ludwig(e,dt,H,p,to){S=c.S;const mad=e.hp<e.max*.5,Q=mad?1.2:1,Y=c.bossZ()+2.5,R=s=>{e.state=s;e.t=0;e.n=0},rest=t=>{R('pace');e.cool=t/Q},cry=(s,k='#ffffff',v=1.2)=>say.pop(s,clamp(e.x,-4,4),2,e.z+4.6,k,v);e.cool-=dt;
   const steps=()=>{if((e.t*2.6|0)!=((e.t-dt)*2.6|0))sfx.step()},strum=()=>fx.stars(e.x+rnd(-.8,.8),2.2,e.z+2,1,HUE[Math.random()*5|0]);
   if(mad&&!e.rage&&e.state=='pace'){e.rage=p.rage=true;c.leaves(e,'mad');R('angry');p.play('lift',1);cry('FASTER! FASTER!','#ff8fd0',1.3);sfx.roar();shake(.45);c.rumble(.9,500)}
   if(e.state=='walk'){e.z+=(Y-e.z)*dt*1.5;p.play('walk');steps();if(e.t>2.3){R('hello');p.play('bow',1);cry('Silence, please!','#ffe6a8',1.25)}}
   else if(e.state=='hello'){if(e.t>1.5)rest(.2)}
   else if(e.state=='angry'){if(e.t>1.2)rest(.2)}
   else if(e.state=='pace'){e.dir=e.dir||1;e.x+=e.dir*2.5*Q*dt;if(Math.abs(e.x)>4.8)e.dir=-Math.sign(e.x);e.z+=(Y-e.z)*dt*2.2;e.face=steer(e.face,clamp(to,-.5,.5),dt*4);p.play('walk');steps();
    if(e.cool<=0){e.acts=(e.acts||0)+1;let k;if(e.acts%3==0)k='solo';else{const L=mad?['scale','forte','song','hair']:['scale','forte','song'];do k=L[Math.random()*L.length|0];while(k==e.was);if(e.acts==1)k='scale';e.was=k}
     R(k);p.beat=k=='solo'?30:k=='song'?12:16;p.play({scale:'play',song:'play',solo:'play',forte:'lift',hair:'lift'}[k],1);if(k=='forte')cry('Fortissimo!','#ff9a5c',1.25);if(k=='solo')cry('My solo!','#ffe05c',1.2);if(k=='hair')cry('Mind my hair!','#ff8fd0',1.1)}}
   // do, re, mi, fa, so: a rainbow from one side to the other, and back again
   else if(e.state=='scale'){const N=mad?15:10,g=.24/Q;e.face=steer(e.face,0,dt*6);if(e.n<N&&e.t>.45+e.n*g){const i=e.n%5,b=(e.n/5|0)%2,q=(b?4-i:i)-2;note(e,b?4-i:i,q*.27*(e.x>0&&!e.n?1:1),6.6*Q);sfx.xylo(b?4-i:i);strum();e.n++}if(e.t>.45+N*g+.5)rest(.9)}
   // two and two, at the hero
   else if(e.state=='song'){const N=mad?5:4,g=.52/Q;e.face=steer(e.face,clamp(to,-.6,.6),dt*6);if(e.n<N&&e.t>.45+e.n*g){for(const s of[-1,1])note(e,e.n+(s>0?2:0),to+s*.11,7*Q);sfx.xylo([0,2,1,3,4][e.n%5]);sfx.xylo2([2,4,3,4,2][e.n%5]);strum();e.n++}if(e.t>.45+N*g+.4)rest(.9)}
   // one great chord; there is always a hole in it
   else if(e.state=='forte'){const N=mad?2:1;if(e.n<N&&e.t>.95+e.n*.85){const gap=2+Math.random()*5|0;for(let i=0;i<10;i++)if(i!=gap&&i!=gap+1)note(e,i,(i-4.5)*.23,6.2,{wv:null});e.n++;p.play('crash',1);sfx.chord();sfx.heavy();shake(.35);c.rumble(.6,250);fx.puff(e.x,e.z+1.5,14,{s:2.4,c:'#ffffff'})}if(e.n<N&&e.n&&e.t>1.35&&p.clip!='lift')p.play('lift',1);if(e.t>1.7+(N-1)*.85)rest(.9)}
   // curls fall out of the air. Look at the floor
   else if(e.state=='hair'){e.x+=s1(e.t*30)*.05;if(e.n<6&&e.t>.5+e.n*.28){S.falls.push({x:clamp(S.hero.x+(e.n%2?rnd(-4,4):rnd(-1,1)),-c.SIDE,c.SIDE),z:clamp(S.hero.z+rnd(-2,1.5),c.top+8,c.low-1.5),t:0,k:'curl',yaw:rnd(0,6)});e.n++;sfx.swing()}if(e.t>2.7)rest(.8)}
   // too fast for old bones: now is the time to hit him
   else if(e.state=='solo'){e.face=steer(e.face,0,dt*6);const g=.085;if((e.t/g|0)!=((e.t-dt)/g|0)&&e.t>.3){sfx.xylo((e.t/g|0)*2%5);strum()}if(e.n<3&&e.t>.5+e.n*.4){note(e,e.n+1,rnd(-.6,.6),5.6);e.n++}if(e.t>1.7){R('stuck');p.play('stuck',1);sfx.snap();sfx.whoops();shake(.3);cry('Broken string! Hit him now!','#8fe6ff',1.2);fx.stars(e.x,3,e.z+1.5,16,'#ffe05c')}}
   else if(e.state=='stuck'){fx.halo(e.x,4.6,e.z-.4,S.t,1.4);if(e.t>3.4){rest(.6);cry('Again, from the top!','#ffe6a8',1.05)}}}
  function darts(dt){S=c.S;for(const s of S.darts)if(s.wv!=null)s.x+=Math.cos(s.t*5+s.wv)*1.1*dt}
  // the last bow
  function bow(e){S=c.S;setTimeout(()=>{say.pop('...Applause?',clamp(e.x,-4,4),2,e.z+4.6,'#ffb3e0',1.2);sfx.sob()},700);setTimeout(()=>{for(let i=0;i<5;i++)fx.add({k:'star',x:e.x+rnd(-1.5,1.5),y:rnd(2,4),z:e.z+1,vy:rnd(1,3),r:1.4,life:1,c:HUE[i],spin:rnd(-4,4)})},1500)}
  // ---- the big door at the end of the hall ----
  let D=null,ajar=0;
  function hall(dt,on){if(!on){if(D)D.group.visible=false;return}S=c.S;D=D||c.doors();const z=S.at-c.LEN-15.5;D.group.visible=z>-60;D.group.position.z=z;ajar+=((S.boss?1:0)-ajar)*Math.min(1,dt*2.2);if(!S.boss&&S.at<c.LEN-20)ajar=0;D.L.rotation.y=-ajar*1.75;D.R.rotation.y=ajar*1.75}
  function gate(e){S=c.S;const h=S.hero,z=-15.5;if(e==0){sfx.heavy();c.shake(.25);say.pop('Hello?',h.x,3.5,h.z,'#ffffff',1)}else if(e==1){for(let i=0;i<3;i++)setTimeout(()=>{sfx.stomp();c.shake(.35);fx.puff(rnd(-3,3),z+1,8,{s:2,c:'#ffffff'})},i*420)}else say.pop('Who is late for my concert?!',0,2,z+8,'#ffe6a8',1.25)}
  return{colin,shivers,ludwig,darts,bow,hall,open,step,clear,camera,gate,skip(){if(F&&!F.skip)F.skip=.001},mood:()=>'hush',warm(on){v=v||c.vault();v.show(on);v.chick.visible=on;v.update(1)},get F(){return F}}}};
