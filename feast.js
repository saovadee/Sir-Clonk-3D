// Stage 9, the last one: the Royal Banquet. Everybody here is food, and the Queen is a cake who is wearing your lunch.
'use strict';
{const stride=(p,l,w,a,hop=.08,tip=.08)=>{const s=Math.sin(l*w),q=Math.cos(l*w);p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.13);p.m('legR',0,Math.max(0,-q)*.13);p.m('root',0,Math.abs(s)*hop);p.r('root',0,0,q*tip);return s};
const jolt=(p,t,b='body',w=36)=>{const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.k=36;p.r(b,-.2*q,Math.sin(t*w)*.3*q);p.faces=['dizzy','laugh'];return q};
Object.assign(Clips,{
 // the chocolate golem
 rocky(p,t,l){const c=p.clip,s=Math.sin(l*2);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=13;p.r('root',-.42);p.s('body',1+s*.012,1-s*.015);p.r('top',0,0,s*.03);p.r('armL',s*.04);p.r('armR',-s*.04);p.hide.fistR=!!p.lost;
  if(c=='walk'){const s=stride(p,l,7.5,.7,.10,.13);p.r('armL',s*.45);p.r('armR',-s*.45);p.m('top',0,Math.abs(s)*.05)}
  else if(c=='windup'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*44)*.03*q;p.k=20;p.r('armR',.9*q,.2*q);p.r('body',-.12*q,-.55*q+z);p.r('armL',-.5*q);p.faces=['eyes','angry','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.3,1],[.7,.25]]);p.k=44;p.r('armR',-1.6*q);p.r('body',.18*q,.55*q);p.r('armL',.6*q);p.faces=['eyes','angry','laugh']}
  // both fists up, then down: the wafers come off the ceiling
  else if(c=='stomp'){const q=t<.45?ease(clamp(t/.4,0,1)):0,w=t>=.45?kf(t-.45,[[0,1],[.4,1],[.8,0]]):0;p.k=t<.45?20:46;p.r('armL',-2.7*q-.7*w);p.r('armR',-2.7*q-.7*w);p.m('root',0,.35*q-.08*w);p.r('body',-.2*q+.25*w);p.m('top',0,.25*w);p.faces=['eyes','angry','laugh']}
  // he falls to pieces; the pieces are dizzy
  else if(c=='stuck'){const q=ease(clamp(t/.25,0,1)),z=Math.sin(l*8);p.k=30;p.m('body',0,-.42*q);p.s('body',1+.18*q,1-.42*q);p.r('body',0,z*.12,z*.05);p.m('top',0,-.55*q);p.m('armL',.35*q,-.72*q,.3*q);p.r('armL',-.5*q,0,.5*q);p.m('armR',-.35*q,-.72*q,.3*q);p.r('armR',-.5*q,0,-.5*q);p.s('legL',1,.4);p.s('legR',1,.4);p.faces=['dizzy','laugh']}
  else if(c=='hurt'){const q=jolt(p,t);p.m('top',0,.3*q);p.r('armL',0,0,.6*q);p.r('armR',0,0,-.6*q)}
  else if(c=='down'){p.k=26;const q=ease(clamp(t/.3,0,1)),j=Math.sin(clamp(t/.36,0,1)*Math.PI);p.s('body',1+.4*q,1-.78*q);p.m('body',0,-.15*q);p.m('top',0,j*1.6-1.45*q);p.r('top',0,0,.3*q);p.m('armL',.5*q,-1.0*q,.4*q);p.r('armL',-1.1*q,0,.9*q);p.m('armR',-.5*q,-1.0*q,.4*q);p.r('armR',-1.1*q,0,-.9*q);p.s('legL',1,.2);p.s('legR',1,.2);p.faces=['dizzy','sly']}},
 // the royal soda. p.flat: no bubbles left
 fizz(p,t,l){const c=p.clip,s=Math.sin(l*2.6);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=15;p.r('root',-.44);p.r('body',0,0,s*.03);p.r('armR',-.15+s*.05);p.r('armL',-.1-s*.05,0,.1);p.hide.crown=!!p.bare;
  if(c=='walk'){const s=stride(p,l,10,.6,.12,.09);p.r('armL',-s*.3);p.r('armR',s*.25);p.r('crown',0,0,s*.04)}
  else if(c=='windup'){const z=Math.sin(l*52),q=clamp(t/.7,0,1);p.k=60;p.m('root',z*.05*q,Math.abs(Math.sin(l*21))*.12*q);p.r('body',0,0,z*.11*q);p.s('body',1+.10*q,1-.05*q);p.r('armL',-1.5*q,0,.8*q);p.r('armR',-1.5*q,0,-.8*q);p.m('crown',0,.08*q*Math.abs(z));p.faces=['happy','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.22,1],[.6,0]]);p.k=46;p.r('body',.75*q);p.m('body',0,0,-.15*q);p.r('armL',.8*q,0,.6*q);p.r('armR',.8*q,0,-.6*q);p.faces=['eyes','angry','laugh']}
  // straight up, foam at the bottom
  else if(c=='rocket'){p.k=26;const up=p.dive?Math.PI:0;p.r('root',.44+up*.0);p.r('body',0,l*14);p.s('body',.88,1.16);p.r('legL',.3);p.r('legR',.3);p.r('armL',.5,0,-.2);p.r('armR',.5,0,.2);p.faces=['happy','laugh']}
  else if(c=='stuck'){const q=ease(clamp(t/.3,0,1)),z=Math.sin(l*5);p.k=22;p.s('body',1+.10*q,1-.20*q);p.r('body',.12*q,0,z*.16*q);p.r('armL',.15,0,.7*q);p.r('armR',.15,0,-.7*q);p.r('crown',0,0,.3*q);p.faces=['dizzy','laugh']}
  else if(c=='hurt'){const q=jolt(p,t);p.m('crown',0,.35*q)}
  else if(c=='down'){p.k=24;const q=ease(clamp(t/.3,0,1)),j=Math.sin(clamp(t/.4,0,1)*Math.PI);p.r('root',-1.05*q);p.m('root',0,j*.8+.30*q);p.r('legL',-.8*q,0,.3);p.r('legR',-.8*q,0,-.3);p.r('armL',0,0,1.3*q);p.r('armR',0,0,-1.3*q);p.m('crown',0,j*1.8+.25*q);p.faces=['dizzy','laugh']}},
 // the sausage dog. p.len: how far his front half is ahead of his back half
 frank(p,t,l){const c=p.clip,s=Math.sin(l*3);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=17;p.r('root',-.12);p.r('head',-.30,0,s*.04);p.r('tail',0,0,Math.sin(l*9)*.35);p.r('earL',0,0,.06+s*.04);p.r('earR',0,0,-.06-s*.04);p.r('hat',0,0,s*.03);
  if(c=='walk'||c=='run'){const w=c=='run'?17:10,a=c=='run'?1.0:.6,s=Math.sin(l*w),q=Math.cos(l*w);p.r('legL',-s*a);p.r('legR',(c=='run'?-1:1)*s*a);p.r('legBL',s*a);p.r('legBR',(c=='run'?1:-1)*s*a);p.m('front',0,Math.max(0,s)*.16,Math.abs(s)*.10*(c=='run'?2:.6));p.m('body',0,Math.max(0,-s)*.16);p.r('earL',-.2,0,.25+Math.abs(q)*.6);p.r('earR',-.2,0,-.25-Math.abs(q)*.6);if(c=='run')p.faces=['eyes','angry','laugh'];p.r('head',.05*q)}
  else if(c=='windup'){const q=ease(clamp(t/.35,0,1)),z=Math.sin(l*40)*.02;p.k=22;p.m('front',0,-.16*q,.0);p.m('body',0,.10*q+z,-.25*q);p.r('head',-.1*q);p.r('tail',0,0,Math.sin(l*30)*.5);p.faces=['eyes','angry','laugh']}
  else if(c=='toss'){p.k=38;p.m('front',0,.1,p.len||0);p.r('earL',-.4,0,.9);p.r('earR',-.4,0,-.9);p.r('legL',-.6);p.r('legR',.6);p.faces=['eyes','angry','laugh']}
  else if(c=='shake'){const z=Math.sin(l*34);p.k=60;p.r('front',0,0,z*.35);p.r('body',0,0,-z*.35);p.r('head',0,z*.3);p.r('earL',0,0,.9);p.r('earR',0,0,-.9);p.faces=['happy','laugh']}
  // a knot
  else if(c=='stuck'){const q=ease(clamp(t/.25,0,1)),z=Math.sin(l*7);p.k=26;p.m('front',.75*q,0,-1.05*q);p.r('front',0,1.9*q);p.m('body',-.4*q,.25*q,-.2*q);p.r('body',-.5*q,-.7*q);p.r('head',.1,z*.2-.9*q,z*.15);p.r('tail',0,0,z*.8);p.faces=['dizzy','laugh']}
  else if(c=='hurt'){const q=jolt(p,t,'head');p.m('hat',0,.4*q);p.m('body',0,.2*q)}
  else if(c=='down'){p.k=24;const q=ease(clamp(t/.3,0,1)),j=Math.sin(clamp(t/.4,0,1)*Math.PI),z=Math.sin(l*12)*.2;p.r('root',.12*q,0,Math.PI*.98*q);p.m('root',0,1.15*q+j*.9);for(const k of['legL','legR','legBL','legBR'])p.r(k,z*(k.length%2?1:-1));p.r('head',.35*q);p.m('hat',0,-.3*q+j*.8);p.faces=['dizzy','laugh']}},
 // Her Majesty. p.form: tiers left; p.out: her candles are out
 sponge(p,t,l){const c=p.clip,f=p.form||3,s=Math.sin(l*2.2),lift=f==3?0:f==2?-.84:-1.15;p.hide.t1=f<3;p.hide.t2=f<2;p.hide.cup=f>1;p.hide.legL=p.hide.legR=f>1;p.hide.flames=!!p.out;
  p.faces=f==1?['eyes','angry','laugh']:p.rage?['eyes','angry','sly']:['eyes','sly'];p.s('eyes',1,blink(l));p.k=f==1?20:14;p.r('root',-.40);p.m('root',0,lift);if(f==1){p.m('legL',0,1.15);p.m('legR',0,1.15)}
  // the tiers sway a little late, like jelly
  p.r('t2',0,0,Math.sin(l*2.2-.5)*.02);p.m('t2',Math.sin(l*2.2-.5)*.02);p.r('head',-.04,0,Math.sin(l*2.2-1)*.035);p.m('head',Math.sin(l*2.2-1)*.05);p.s('flames',1+Math.sin(l*19)*.06,1+Math.sin(l*23)*.12);p.r('armL',s*.05);p.r('armR',-s*.05,0,-.1);if(f<3){p.m('armL',0,f==1?.12:0);p.m('armR',0,f==1?.12:0)}
  const both=(x,z)=>{p.r('armL',x,0,z);p.r('armR',x,0,-z)};
  if(c=='walk'){const w=f==1?13:6.5,h=Math.abs(Math.sin(l*w));p.m('root',0,h*(f==1?.55:.12));p.r('root',0,0,Math.cos(l*w)*(f==1?.12:.05));if(f==1){p.r('legL',Math.sin(l*w)*.9);p.r('legR',-Math.sin(l*w)*.9);p.s('head',1-.05*h,1+.08*h)}p.r('armL',Math.sin(l*w)*.2)}
  else if(c=='roar'){const q=ease(clamp(t/.3,0,1)),z=Math.sin(l*46)*.03*q;p.k=20;both(-2.0*q,.6*q);p.r('head',-.18*q,z);p.m('crown',0,.10*Math.abs(Math.sin(l*18))*q);p.faces=['eyes','angry','laugh']}
  else if(c=='windup'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*44)*.03*q;p.k=20;p.r('armR',-2.3*q,.2*q,-.5*q);p.r('root',0,-.35*q+z);p.r('head',0,.2*q);p.faces=['eyes','angry','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.2,1],[.55,0]]);p.k=44;p.r('armR',-.5*q,1.0*q,.5*q);p.r('whisk',1.3*q);p.r('root',.12*q,.5*q);p.faces=['eyes','angry','laugh']}
  else if(c=='juggle'){const z=Math.sin(l*14);p.k=26;p.r('armL',-2.5+z*.4,0,.3);p.r('armR',-2.5-z*.4,0,-.3);p.faces=['happy','laugh']}
  else if(c=='burn'){const q=ease(clamp(t/.4,0,1));p.k=22;both(-.5*q,1.0*q);p.s('flames',1+1.3*q,1+1.9*q);p.r('head',.12*q);p.r('root',0,t*3.5*(f==1?2:1));p.faces=['eyes','angry','laugh']}
  // hop, and the table jumps
  else if(c=='thump'){const q=kf(t,[[0,0],[.28,-.18],[.62,1],[.86,0],[.95,-.14],[1.2,0]]);p.k=34;p.m('root',0,Math.max(0,q)*1.7);p.s('root',1-Math.min(0,q)*.6,1+Math.min(0,q)*.9);both(-1.6*Math.max(0,q),.9);p.m('head',0,Math.max(0,q)*.2);p.m('crown',0,Math.max(0,q)*.25);p.faces=['eyes','angry','laugh']}
  // a wish! pfff
  else if(c=='wish'){const q=ease(clamp(t/.6,0,1)),b=t>.75?1:0;p.k=18;p.s('head',1+.14*q*(1-b),1+.05*q*(1-b));p.r('head',(b?.38:-.2)*q);both(-.6*q,.2);p.faces=['happy',b?'laugh':'sly']}
  else if(c=='stuck'){const z=Math.sin(l*5),q=clamp(t/.3,0,1);p.k=20;p.r('head',.16*q,z*.12,z*.13);p.r('t2',0,0,-z*.06);p.r('root',0,0,z*.05);both(.1,.55*q);p.r('crown',0,0,.22*q);p.faces=['dizzy','laugh']}
  // the layer under her goes
  else if(c=='lose'){const j=Math.sin(clamp(t/.5,0,1)*Math.PI),z=Math.sin(l*40)*.05;p.k=34;p.m('root',z,j*1.6);both(-2.4,.4+z*3);p.m('crown',0,j*.7);p.s('root',1,1+.14*j);p.faces=['dizzy','laugh']}
  else if(c=='hurt')jolt(p,t,'head',30);
  // the end: a very sorry cupcake
  else if(c=='down'){const q=ease(clamp(t/.5,0,1)),j=Math.sin(clamp(t/.5,0,1)*Math.PI);p.k=20;p.m('root',0,j*1.2);p.r('head',.16*q,0,s*.05);p.s('cup',1+.06*q,1-.12*q);both(-1.0*q,-.35*q);p.r('crown',0,0,.35*q);p.m('crown',.1*q,j*.8);p.r('legL',-1.2*q);p.r('legR',-1.2*q);p.faces=['happy','sly']}
  else if(c=='dance'){const z=Math.sin(l*8.2);p.m('root',0,Math.abs(z)*.3);p.r('root',0,z*.3,z*.10);both(-2.2,.35+z*.3);p.faces=['happy','laugh']}}})}
const Feast={
 // how far, how they come, who, colour, how many, where
 ROAD:[[9,'dogs','frank','classic',2,0],[20,'feast','fizz','cherry',2,0],[30,'feast','rocky','milk',1,0],[40,'dogs','frank','classic',3,0],[50,'feast','fizz','lime',2,0],[60,'cheese','','',2,0],[65,'feast','rocky','milk',2,0],[76,'bite','frank','hot',2,0],[86,'feast','fizz','cola',1,0],[94,'feast','rocky','white',1,0],[97,'dogs','frank','classic',2,0],[108,'sweets','','',0,0],[124,'feast','fizz','cherry',3,0],[134,'bite','frank','veggie',2,0],[144,'feast','rocky','mint',1,0],[148,'feast','fizz','cola',1,0],[157,'cheese','','',3,0],[163,'dogs','frank','hot',4,0],[174,'feast','rocky','white',2,0],[185,'feast','fizz','lime',2,0],[190,'bite','frank','hot',1,0],[199,'feast','rocky','mint',1,0],[202,'feast','fizz','cola',2,0],[212,'cheese','','',2,0],[215,'dogs','frank','classic',4,0]],
 CHESTS:[[14,3.8,'coins'],[28,-4.4,'up'],[46,4.6,'shield'],[58,-2.6,'coins'],[72,4.4,'food'],[90,-.5,'up'],[104,-4.8,'bell'],[122,4.4,'coins'],[132,-4.4,'food'],[152,5,'up'],[170,-4.6,'shield'],[182,4.8,'coins'],[196,-2.6,'up'],[210,-4.6,'food'],[220,3.4,'food']],
 make(c){const{sfx,say,fx,dart,steer,shake,scene}=c,any=L=>L[Math.random()*L.length|0],CON=['#ff9ec4','#ffe05c','#8fe6ff','#a6e85f','#b894f5','#ffffff'];let S;
  const mood=e=>(m,clip)=>{e.mood=m;e.t=0;e.n=0;if(clip)e.p.play(clip,1)},home=(e,dt,v,clip='walk')=>{e.p.play(clip);e.z+=(S.speed+v)*dt;e.face=steer(e.face,0,dt*4)},come=(e,dt,v,go)=>{e.p.play('walk');e.z+=v*dt;e.face=steer(e.face,0,dt*5);if(e.z>=e.stopAt)go('aim','windup')},
   crumbs=(x,y,z,n,C,k=1)=>{for(let i=0;i<n;i++)fx.add({x:x+rnd(-1,1)*k,y:y+rnd(-.4,.8),z:z+rnd(-.6,.6),vx:rnd(-6,6)*k,vy:rnd(3,9),vz:rnd(-4,5),g:17,r:rnd(.12,.34)*k,life:rnd(.6,1.1),c:C[i%C.length]})};
  // ---- Rocky Road: his fist comes back; then he stamps, and falls to pieces ----
  function rocky(e,dt,to){S=c.S;const p=e.p,go=mood(e),q=e.skin=='mint'?1.25:1;if(!e.mood)go('come');
   if(e.mood=='come')come(e,dt,3.4,go);
   else if(e.mood=='aim'){e.face=steer(e.face,to,dt*6);if(e.t>.75/q){go('lost','toss');p.lost=true;e.fist=dart('fist',e.x+Math.sin(to)*1.4,e.z+Math.cos(to)*1.2,to,15*q,{s:1.25,r:.5,y:1.0,home:e});sfx.throw();shake(.12)}}
   else if(e.mood=='lost'){if(!S.darts.includes(e.fist)||e.t>3.4){const i=S.darts.indexOf(e.fist);if(i>=0)S.darts.splice(i,1);p.lost=false;sfx.wood();fx.stars(e.x-1,1.4,e.z,3,'#ffffff');go('stomp','stomp')}}
   else if(e.mood=='stomp'){e.face=steer(e.face,0,dt*6);if(!e.n&&e.t>.5){e.n=1;sfx.stomp();shake(.4);c.rumble(.6,220);fx.puff(e.x,e.z+.8,10,{s:2,c:'#e9c9a8'});const N=e.skin=='milk'?3:4;for(let i=0;i<N;i++)S.falls.push({x:clamp(i?S.hero.x+(i-N/2)*2.6+rnd(-.6,.6):S.hero.x,-c.SIDE,c.SIDE),z:i?S.hero.z+rnd(-3,1.2):S.hero.z,t:-.12*i,k:'wafer',yaw:rnd(0,6)})}
    if(e.t>1.2){go('stuck','stuck');sfx.collapse();crumbs(e.x,1,e.z,12,['#9c5f42','#643a36','#fff8f4']);say.pop(any(['I am crumbling!','Oh, fudge.','Eighty percent broken.']),e.x,3.4,e.z,'#ffe6a8',.8)}}
   else if(e.mood=='stuck'){fx.halo(e.x,2.6,e.z,S.t,.8);if(e.t>2){e.turn=(e.turn||0)+1;fx.puff(e.x,e.z,8,{c:'#b97a56'});sfx.wood();e.turn>1?go('leave'):go('aim','windup')}}
   else home(e,dt,1.2)}
  // ---- Lady Fizzabeth: shake, bang, flat. The cola one is a rocket ----
  function fizz(e,dt,to){S=c.S;const p=e.p,go=mood(e),h=S.hero;if(!e.mood)go('come');
   if(e.mood=='come'){come(e,dt,4,go);if(e.mood=='aim')say.pop(any(['How rude!','Do not shake me!','One is cross!']),e.x,3.8,e.z,'#ffd6dc',.75)}
   else if(e.mood=='aim'){e.face=steer(e.face,to,dt*6);if(Math.random()<dt*26)fx.add({x:e.x+rnd(-.5,.5),y:rnd(1,2.8),z:e.z+.6,vy:rnd(1,3),r:rnd(.05,.13),life:.4,c:'#ffffff'});
    if(e.t>.95){if(e.skin=='cola'){go('rocket','rocket');e.safe=1.75;e.vy=17;e.tx=clamp(h.x,-c.SIDE,c.SIDE);e.tz=Math.min(h.z,3);S.falls.push({x:e.tx,z:e.tz,t:.95-1.7,k:'nothing',yaw:0,r:1});sfx.fire();shake(.2)}
     else{go('toss','toss');p.bare=true;sfx.boom();if(e.skin=='lime')for(const a of[-.34,0,.34])dart('cube',e.x+Math.sin(to+a),e.z+Math.cos(to+a),to+a,6.6,{s:1.1,r:.3});dart('cap',e.x+Math.sin(to),e.z+Math.cos(to),to,8.2,{s:1.25,r:.34});for(let i=0;i<16;i++)fx.add({x:e.x+Math.sin(to)*1.2,y:1.8,z:e.z+Math.cos(to)*1.2,vx:Math.sin(to)*rnd(2,8)+rnd(-2,2),vy:rnd(0,3),vz:Math.cos(to)*rnd(2,8),r:rnd(.12,.3),life:.5,c:i%3?'#ffffff':'#ffd6dc'})}}}
   else if(e.mood=='rocket'){e.x+=(e.tx-e.x)*dt*2.6;e.z+=(e.tz-e.z)*dt*2.6;for(let i=0;i<2;i++)fx.add({x:e.x+rnd(-.3,.3),y:Math.max(.2,e.y-.2),z:e.z,vx:rnd(-1,1),vy:-3,r:rnd(.15,.38),life:.45,c:i?'#ffffff':'#ffd6dc'});if(e.t>.3&&!e.y){go('stuck','stuck');sfx.splash();sfx.heavy();shake(.35);fx.puff(e.x,e.z,14,{s:2.4,r:1.6,c:'#ffd6dc'})}}
   else if(e.mood=='toss'){if(e.t>.6){go('stuck','stuck');sfx.sizzle();say.pop(any(['I am flat...','Pffff.','No bubbles left.']),e.x,3.4,e.z,'#c9f0ee',.8)}}
   else if(e.mood=='stuck'){fx.halo(e.x,3.2,e.z,S.t,.8);if(e.t>1.8){p.bare=false;e.turn=(e.turn||0)+1;e.turn>1?go('leave'):go('aim','windup')}}
   else home(e,dt,1.6)}
  // ---- Duke Frankfurter: a runner, or a very long bite and a knot ----
  function frank(e,dt,to){S=c.S;const p=e.p,go=mood(e),h=S.hero;if(!e.mood)go(e.way2=='run'?'trot':'come');
   if(e.mood=='trot'){e.p.play('walk');e.z+=4.4*dt;if(e.z>-9.5){go('bark','windup');sfx.bark?sfx.bark():sfx.grumble();say.pop(any(['WOOF!','Walkies!','Ankles!']),e.x,3,e.z,'#ffe05c',.8)}}
   else if(e.mood=='bark'){e.face=steer(e.face,to,dt*7);if(e.t>.55){go('dash');e.dirx=Math.sin(to)*7.6;e.dirz=Math.max(4,Math.cos(to)*8.4)}}
   else if(e.mood=='dash'){p.play('run');e.x+=e.dirx*dt;e.z+=e.dirz*dt;if(Math.abs(e.x)>c.SIDE+.4)e.dirx=-e.dirx;e.face=steer(e.face,Math.atan2(e.dirx,e.dirz),dt*9);if(Math.random()<dt*18)fx.puff(e.x,e.z-1,1,{c:'#ffe9d0'})}
   else if(e.mood=='come')come(e,dt,4.4,go);
   else if(e.mood=='aim'){e.face=steer(e.face,to,dt*7);p.len=0;if(e.t>.7){if(e.skin=='veggie'||e.skin=='hot'&&e.turn){go('shake','shake')}else{go('bite','toss');e.a=e.face;sfx.swing()}}}
   else if(e.mood=='bite'){p.len=kf(e.t,[[0,0],[.22,4.2],[.55,4.4],[.9,.2]]);const L=p.len*e.scale+1;for(const k of[.4,.7,1])if(e.t<.7&&h.state!='down'&&Math.hypot(h.x-e.x-Math.sin(e.a)*L*k,h.z-e.z-Math.cos(e.a)*L*k)<.95)c.hurtHero(e);if(e.t>.95){p.len=0;go('stuck','stuck');sfx.squeak();say.pop(any(['I am a knot!','Which end is me?','Help, a pretzel!']),e.x,3.2,e.z,'#ffe6a8',.8)}}
   else if(e.mood=='shake'){if(!e.n&&e.t>.35){e.n=1;sfx.splat();for(let i=0;i<7;i++){const a=to+(i-3)*.42;dart('drop',e.x+Math.sin(a),e.z+Math.cos(a),a,5.4,{s:1.2,r:.27})}}if(e.t>.9)go('stuck','stuck')}
   else if(e.mood=='stuck'){fx.halo(e.x,2.6,e.z,S.t,.8);if(e.t>1.7){e.turn=(e.turn||0)+1;e.turn>1?go('leave'):go('aim','windup')}}
   else home(e,dt,2.6,'run')}
  // ---- Queen Victoria Sponge ----
  const LINES={cream:'Royal whisking!',cherry:'Cherry on top!',burn:'Happy birthday to ME!',thump:'Tea time!',wish:'I shall make a wish...'};
  function sponge(e,dt,H,p,to){S=c.S;p.form=e.form=e.form||3;const f=e.form,Q=f==3?1:f==2?1.15:1.32,Y=c.bossZ()+(f==1?4.4:3.2),R=s=>{e.state=s;e.t=0;e.n=0},rest=t=>{R('pace');e.cool=t/Q},cry=(s,k='#ffffff',v=1.15)=>say.pop(s,clamp(e.x,-4,4),2,e.z+4.6,k,v),top=f==3?5.6:f==2?4.4:3.6;e.cool-=dt;
   if(Math.random()<dt*(p.out?14:5))fx.add({x:e.x+rnd(-.5,.5),y:top+1,z:e.z-1.6,vy:rnd(1,2.6),r:rnd(.10,.24),life:.7,c:p.out?'#c9c4d6':'#ffb52e'});
   const want=e.hp<e.max*.34?1:e.hp<e.max*.67?2:3;
   if(want<f&&(e.state=='pace'||e.state=='stuck')){p.out=false;R('lose');p.play('lose',1);e.safe=1.7;sfx.collapse();sfx.beaten();shake(.6);c.rumble(1,500);S.slow=.4;S.slowT=.5;crumbs(e.x,1.4,e.z,40,['#f8d27f','#ff9ec4','#fffaf6','#e0344f'],1.8);cry(f==3?'MY BOTTOM TIER!':'MY OTHER TIER!','#ff9ec4',1.35);for(const o of[...S.darts])S.darts.length=0;c.loot('drumstick',clamp(e.x,-4,4),e.z+3,{vy:7,fly:true});c.burst('coin',e.x,e.z+2,6)}
   if(e.state=='walk'){e.z+=(Y-e.z)*dt*1.5;p.play('walk');if((e.t*2.2|0)!=((e.t-dt)*2.2|0)){sfx.step();shake(.12)}if(e.t>2.1){R('hello');p.play('roar',1);say.pop('We are NOT amused.',e.x*.6,1.2,e.z+2.8,'#ffd6e6',innerHeight>innerWidth?.42:.62);sfx.horn();sfx.granny();shake(.45);c.rumble(.9,400);crumbs(e.x,5,e.z,26,CON,1.6)}}
   else if(e.state=='hello'){if(e.t>2)rest(.2)}
   else if(e.state=='lose'){if(e.n==0&&e.t>.28){e.n=1;e.form--;p.form=e.form;fx.puff(e.x,e.z+1,20,{s:3,r:2.2,c:'#fff1dc'})}if(e.t>1.5){if(e.form==1&&!e.wild){e.wild=e.rage=p.rage=true;c.leaves(e,'mad');SND.tempo(1.08);c.banner('One furious cupcake!',2);sfx.alarm&&sfx.alarm();S.rush=Math.max(S.rush,10);c.cheese(2)}rest(.4)}}
   else if(e.state=='pace'){p.play('walk');e.dir=e.dir||1;e.x+=e.dir*(f==1?5.2:2.3*Q)*dt;if(Math.abs(e.x)>(f==1?6.4:4.4))e.dir=-Math.sign(e.x);e.z+=(Y+(f==1?Math.sin(S.t*1.7)*2.2:0)-e.z)*dt*2.2;e.face=steer(e.face,clamp(to,-.5,.5),dt*4);
    if(e.cool<=0){e.acts=(e.acts||0)+1;let k;if(e.acts%3==0)k='wish';else{const L=['cream','cherry','burn','thump'];do k=L[Math.random()*4|0];while(k==e.was);if(e.acts==1)k='cream';e.was=k}
     R(k);p.play({cream:'windup',cherry:'juggle',burn:'burn',thump:'thump',wish:'wish'}[k],1);cry(LINES[k],{cream:'#ffffff',cherry:'#ff9a92',burn:'#ffb52e',thump:'#8fe6ff',wish:'#ffe6a8'}[k]);if(k=='burn')sfx.fire();if(k=='cherry')sfx.cackle()}}
   // a fan of cream with a hole in it
   else if(e.state=='cream'){const N=f==3?2:3,g=.95/Q;e.face=steer(e.face,clamp(to,-.6,.6),dt*6);if(e.n<N&&e.t>.55+e.n*g){const L=e.n%2?[-.62,-.38,.38,.62,0]:[-.5,-.25,0,.25,.5];for(const q of L)dart('cream',e.x+Math.sin(to+q)*1.8,e.z+1.6+Math.cos(to+q)*.6,to+q,5.9*Q,{s:1.5,r:.38,y:1.1});p.play('toss',1);sfx.swing();sfx.splash();e.n++}if(e.n&&e.n<N&&p.clip=='toss'&&p.t>.45)p.play('windup',1);if(e.t>.55+N*g+.3)rest(.8)}
   // cherries from above. They go bang
   else if(e.state=='cherry'){const N=f==3?5:f==2?7:8;while(e.n<N&&e.t>.4+e.n*.2){const i=e.n++;S.falls.push({x:clamp(i%2?rnd(-c.SIDE,c.SIDE):S.hero.x+rnd(-1,1),-c.SIDE,c.SIDE),z:clamp(S.hero.z+(i%2?rnd(-4,1):rnd(-.6,.4)),-7,c.low-1.5),t:0,k:'cherry',yaw:rnd(0,6)});sfx.throw()}if(e.t>.4+N*.2+.9)rest(.7)}
   // candle flames all around, with gaps to stand in
   else if(e.state=='burn'){const N=f==1?3:2;if(e.n<N&&e.t>.6+e.n*.95){for(let i=0;i<9;i++){const a=-1.35+i*.3375+(e.n%2?.169:0);dart('flame',e.x+Math.sin(a)*1.5,e.z+1+Math.cos(a),a,5.2,{s:1.9,r:.36,y:1.1})}e.n++;sfx.fire();shake(.15)}if(e.t>.6+N*.95+.3)rest(.8)}
   // she jumps, and everything on the table jumps too: three lines of wafers
   else if(e.state=='thump'){const N=f==3?1:2;if(!e.n&&e.t>.84){e.n=1;e.k=(e.k||0)+1;sfx.stomp();sfx.dishes();shake(.6);c.rumble(1,350);fx.puff(e.x,e.z+1,18,{s:3,r:2,c:'#ffffff'});const x0=clamp(S.hero.x,-c.SIDE,c.SIDE);for(const q of[0,-5.2,5.2])for(let i=0;i<5;i++){const x=x0+q;if(Math.abs(x)<=c.SIDE)S.falls.push({x,z:-5+i*2.6,t:-.10*i-.1,k:'wafer',yaw:rnd(0,6)})}}if(e.t>1.7){if(e.k%N==0||f==3)rest(.9);else{R('thump');p.play('thump',1)}}}
   // she blows out her own candles. Now!
   else if(e.state=='wish'){if(!e.n&&e.t>.78){e.n=1;p.out=true;sfx.whoops?sfx.whoops():sfx.poof();for(let i=0;i<26;i++)fx.add({x:e.x+rnd(-.6,.6),y:top+.4,z:e.z,vx:rnd(-3,3),vy:rnd(1,4),vz:rnd(1,5),r:rnd(.14,.34),life:.8,c:'#dcd8e6'})}if(e.t>1.15){R('stuck');p.play('stuck',1);cry('Oh no. My candles!','#ff9ec4',1.2);sfx.sizzle()}}
   else if(e.state=='stuck'){fx.halo(e.x,top+.6,e.z-1,S.t,1.5);if(e.t>3){p.out=false;sfx.fire();rest(.5)}}}
  // ---- it is raining sweets ----
  function sweets(){S=c.S;c.banner('Sweet shower!',2.2);sfx.horn();sfx.clear();S.rush=Math.max(S.rush,9);for(let i=0;i<26;i++)S.queue.push({t:.3+i*.22,f:()=>{c.loot(i%4==3?'gem':'coin',rnd(-7,7),rnd(-9,2),{y:9,vy:0,fly:true});return{}}});for(const[x,k,n]of[[-5,'classic',0],[5,'classic',1],[0,'veggie',2]])S.queue.push({t:2+n*1.2,f:()=>c.spawn('frank',k,x,{way:'feast',way2:'run'})})}
  // ---- the end of the Queen ----
  function over(e){S=c.S;SND.tempo(1);e.p.form=1;e.p.out=true;e.p.rage=false;crumbs(e.x,2,e.z,50,['#f8d27f','#ff9ec4','#fffaf6','#4f7be8'],2);const at=(t,f)=>setTimeout(()=>c.S==S&&f(),t);at(800,()=>{say.pop('I only wanted a birthday party...',clamp(e.x,-3,3),1.6,e.z+4.4,'#ffd6e6',.95);sfx.sob()});for(let k=0;k<5;k++)at(350+k*360,()=>boom(k?rnd(-6,6):e.x,k?rnd(-9,-2):e.z,k))}
  function boom(x,z,k){const q=CON[k%6];sfx.boom();shake(.12);fx.stars(x,5,z,10,q);for(let i=0;i<20;i++){const a=i/20*TAU,v=rnd(4,8);fx.add({x,y:5,z,vx:Math.cos(a)*v,vy:rnd(3,8),vz:Math.sin(a)*v,g:9,r:rnd(.14,.32),life:rnd(.7,1.2),c:i%3?q:CON[i%6]})}}
  return{rocky,fizz,frank,sponge,sweets,over}}};
