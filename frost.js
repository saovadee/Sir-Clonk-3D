// Stage 5, the North Pole: slippery ice, Monsieur Waddle, Upside Norman, Iggy Loo, and Hugo Brrr who only wants a hug.
'use strict';
// ---- how they move ----
Object.assign(Clips,{
 waddle(p,t,l){const c=p.clip;p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.r('body',-.36);p.k=14;p.r('armL',0,0,.10+Math.sin(l*3)*.05);p.r('armR',-.35,0,-.35+Math.sin(l*2.3)*.04);p.r('towel',0,0,Math.sin(l*4)*.12);
  const walk=(w,a)=>{const s=Math.sin(l*w),q=Math.cos(l*w);p.r('root',0,s*.10,s*a);p.m('root',0,Math.abs(q)*.07);p.r('legL',-q*.5);p.r('legR',q*.5);p.r('hat',0,0,-s*.07);p.r('armL',0,0,.25);p.r('tray',0,0,s*a*-.8)};
  if(c=='walk')walk(8,.17);
  else if(c=='windup'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*46)*.03*q;p.k=18;p.r('armR',-1.5*q,0,-.5*q);p.r('tray',1.2*q);p.r('body',-.12*q,-.3*q+z);p.r('armL',-.3*q,0,.5*q);p.faces=['eyes','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.18,1],[.5,0]]);p.k=36;p.r('armR',.5*q,.5*q,-.3*q);p.r('body',.38*q,.3*q);p.s('fish',.02,.02);p.faces=['eyes','laugh']}
  else if(c=='slide'){p.k=22;p.r('root',1.36,0,Math.sin(l*9)*.10);p.m('root',0,.62,-.9);p.r('body',.1);p.r('armL',.8,0,.9+Math.sin(l*24)*.2);p.r('armR',1.1,0,-.6-Math.sin(l*24)*.2);p.s('tray',.02,.02);p.r('legL',.9);p.r('legR',.9);p.m('hat',0,-.06);p.faces=['eyes','laugh']}
  else if(c=='hurt'){p.k=36;const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.r('body',-.2*q,Math.sin(t*36)*.25*q);p.m('hat',0,.35*q);p.faces=['dizzy','laugh']}
  else if(c=='down'){p.k=26;const q=kf(t,[[0,0],[.28,1]]),s=Math.sin(l*24);p.r('root',-1.25*q,t*3);p.m('root',0,Math.sin(clamp(t/.35,0,1)*Math.PI)*.8+.55*q,.6*q);p.r('legL',-.5+s*.6);p.r('legR',-.5-s*.6);p.r('armL',0,0,1.2+s*.3);p.r('armR',0,0,-1.1+s*.3);p.m('hat',0,kf(t,[[0,0],[.3,1.7],[.7,.5]]),0);p.r('hat',0,0,t*5);p.s('tray',.02,.02);p.faces=['dizzy','laugh']}},
 // he leans back a long way, or his own bottom would hide his face from above
 norman(p,t,l){const c=p.clip,s=Math.sin(l*2.3);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=11;const lean=k=>{p.r('root',-.16*k);p.r('mid',-.34*k,0,s*.07);p.r('top',-.24*k,0,-Math.sin(l*2.3+.7)*.13)};
  p.r('bootL',Math.sin(l*3.1)*.12);p.r('bootR',-Math.sin(l*3.1)*.12);p.r('armL',0,0,Math.sin(l*2.9)*.10);p.r('armR',0,0,-Math.sin(l*2.9)*.10);
  if(c=='down'){p.k=17;const q=ease(clamp(t/.34,0,1)),j=Math.sin(clamp(t/.34,0,1)*Math.PI);p.faces=['dizzy','laugh'];p.m('mid',-1.15*q,-.86*q+j*.5,.1*q);p.r('mid',0,0,.7*q);p.m('top',1.9*q,-.5*q+j*.9,.5*q);p.r('top',0,0,-1.5*q);p.r('head',0,Math.sin(t*9)*.3);return}
  lean(1);
  if(c=='walk'){const h=Math.abs(Math.sin(l*5.2));p.k=20;p.m('root',0,h*.42);p.s('root',1+.10*(1-h)-.04,1-.12*(1-h)+.05);p.r('armL',0,0,.35*h);p.r('armR',0,0,-.35*h);p.m('top',0,h*.10);p.r('bootL',-.4*h);p.r('bootR',.4*h)}
  else if(c=='windup'){const q=ease(clamp(t/.45,0,1)),z=Math.sin(l*46)*.03*q;p.k=18;p.r('mid',-.12*q,z);p.r('head',-.15*q,z);p.r('armL',-.2*q,0,.85*q);p.r('armR',-.2*q,0,-.85*q);p.s('nose',1+.5*q,1+.5*q);p.faces=['eyes','laugh']}
  else if(c=='toss'||c=='drop'){const q=kf(t,[[0,1],[.16,1],[.5,0]]);p.k=36;p.r('mid',.42*q);p.r('head',.25*q);if(c=='toss')p.s('nose',.02,.02);else p.s('top',.02,.02);p.faces=['eyes','laugh']}
  else if(c=='hurt'){p.k=36;const q=kf(t,[[0,0],[.06,1],[.4,0]]);p.r('mid',0,0,Math.sin(t*30)*.2*q);p.r('top',0,0,-Math.sin(t*30)*.35*q);p.faces=['dizzy','laugh']}},
 iggy(p,t,l){const c=p.clip,b=Math.sin(l*2.6);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=14;let shut=c=='shut',pants=.02;p.r('house',-.10);p.r('crab',-.30);p.m('crab',0,.10+b*.02,.18);p.r('armL',0,0,.12+b*.10);p.r('armR',0,0,-.12+b*.10);{const q=(l*.6)%1;p.m('smoke',0,q*.4);p.s('smoke',.75+q*.4,.75+q*.4)}
  if(c=='walk'){const s=Math.sin(l*13);p.k=24;p.m('root',0,Math.abs(s)*.07);p.r('root',0,0,s*.05);p.r('legL',s*.3,0,s*.10);p.r('legR',-s*.3,0,s*.10);p.r('armL',-.2,0,.3+s*.2);p.r('armR',-.2,0,-.3+s*.2)}
  else if(c=='windup'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*48)*.03*q;p.k=18;p.r('root',-.12*q,z);p.s('house',1+.05*q,1-.07*q);p.m('crab',0,0,-.25*q);p.r('armL',0,0,.6*q);p.r('armR',0,0,-.6*q);p.faces=['eyes','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.10,.6],[.24,0]]);p.k=40;p.r('root',-.10*q);p.m('crab',0,0,.25*q);p.s('house',1-.04*q,1+.07*q);p.faces=['eyes','laugh']}
  else if(c=='shut'){p.k=30;const q=kf(t,[[0,0],[.08,1],[.3,0]]);p.s('house',1+.05*q,1-.10*q);p.m('house',0,-.05)}
  else if(c=='hurt'){p.k=36;const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.r('root',0,Math.sin(t*36)*.15*q);p.faces=['dizzy','laugh']}
  // the house goes one way, he goes the other, in his best pants
  else if(c=='down'){p.k=30;pants=1;const s=Math.sin(l*30);p.m('house',kf(t,[[0,0],[1.2,1.6]]),kf(t,[[0,0],[.45,3.2],[1.2,2.2]]),kf(t,[[0,0],[1.2,-3.4]]));p.r('house',-t*3,0,t*1.5);p.m('crab',-kf(t,[[0,0],[.4,0],[1.2,3.2]]),Math.abs(s)*.14+kf(t,[[0,0],[.18,.7],[.36,0]]),0);{const x=kf(t,[[0,0],[.4,0],[1.2,3.2]]),n=kf(t,[[0,0],[.2,1]]);p.m('legL',-x-.62*n,0,.75*n);p.m('legR',-x+.62*n,0,.75*n);p.r('legL',s*.4);p.r('legR',-s*.4)}p.m('pants',0,.12,-.42);p.r('armL',-.3,0,.9+s*.3);p.r('armR',-.3,0,-.9+s*.3);p.faces=['eyes','laugh'];p.s('eyes',1.2,1.2)}
  p.s('door',shut?1:.02,shut?1:.02);p.s('pants',pants*1.25,pants*1.25);if(shut){p.s('crab',.02,.02);p.s('legL',.02,.02);p.s('legR',.02,.02)}},
 hugo(p,t,l){const c=p.clip,b=Math.sin(l*2.1);let ice=.02;p.faces=p.rage?['eyes','laugh']:['eyes','sly'];p.s('eyes',1,blink(l));p.k=11;p.r('root',-.14);p.r('head',-.24);p.s('body',1+b*.012,1-b*.014);p.r('scarf',.05+b*.06,0,Math.sin(l*1.7)*.08);p.r('armL',b*.05);p.r('armR',-b*.05);
  const steps=(w,a)=>{const s=Math.sin(l*w),q=Math.cos(l*w);p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.2);p.m('legR',0,Math.max(0,-q)*.2);p.m('root',0,Math.abs(s)*.08);p.r('root',0,0,q*.08);return s};
  if(c=='walk'){const s=steps(6,.55);p.k=16;p.r('armL',s*.35);p.r('armR',-s*.35)}
  else if(c=='roar'){const q=kf(t,[[0,0],[.3,1],[1.3,1],[1.6,0]]),z=Math.sin(l*44)*.03*q;p.k=16;p.r('body',-.12*q,z);p.r('armL',-.5*q,0,1.45*q);p.r('armR',-.5*q,0,-1.45*q);p.faces=[p.rage?'eyes':'happy','laugh']}
  else if(c=='brace'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*50)*.03*q;p.k=16;p.r('body',-.24*q,z);p.m('root',0,-.06,-.25*q);p.r('armL',.2*q,0,1.25*q);p.r('armR',.2*q,0,-1.25*q);p.faces=['happy','laugh']}
  else if(c=='hug'){steps(17,.8);p.k=24;p.r('body',.26);p.r('armL',-1.25,-.35,.45);p.r('armR',-1.25,.35,-.45);p.r('scarf',.9);p.faces=['happy','laugh']}
  else if(c=='heave'){const q=ease(clamp(t/.35,0,1)),z=Math.sin(l*40)*.03*q;p.k=18;p.r('armL',-2.5*q,0,-.25*q);p.r('armR',-2.5*q,0,.25*q);p.r('body',-.18*q,z);p.faces=['eyes','laugh']}
  else if(c=='throw'){const q=kf(t,[[0,1],[.2,1],[.6,0]]);p.k=38;p.r('armL',-.9*q);p.r('armR',-.9*q);p.r('body',.42*q);p.m('root',0,-.08*q,.2*q);p.faces=['eyes','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,0],[.06,1],[.14,1],[.32,0]]);p.k=34;p.r('armR',-1.9+1.7*q,.4*q);p.r('body',.2*q,.28*q-.14);p.faces=['eyes','laugh']}
  else if(c=='eat'){ice=1;const q=ease(clamp(t/.3,0,1)),z=t>.45?Math.abs(Math.sin(t*20)):0;p.k=18;p.r('armR',-1.5*q,.75*q+z*.06,.1*q);p.r('head',.16*z*q);p.r('armL',.1,0,.3*q);ice=1-.75*clamp((t-.5)/.7,0,1);p.faces=['happy','laugh']}
  else if(c=='stuck'){const q=ease(clamp(t/.15,0,1)),z=Math.sin(l*46)*.045;p.k=26;p.r('armL',-2.1*q,-.75*q);p.r('armR',-2.1*q,.75*q);p.r('head',.10,z*2,z);p.r('body',.06,z);p.m('root',z,-.06);p.s('body',1.03,.96);p.faces=['dizzy','laugh']}
  else if(c=='hurt'){const q=kf(t,[[0,0],[.06,1],[.4,0]]);p.k=30;p.faces=['dizzy','laugh'];p.r('body',-.2*q,Math.sin(t*30)*.1*q)}
  // beaten: he sits down and gets a hug after all, from himself
  else if(c=='down'){const q=kf(t,[[0,0],[.35,1]]),s=Math.sin(l*3);p.k=14;p.r('legL',-1.3*q,.3*q);p.r('legR',-1.3*q,-.3*q);p.m('legL',0,.1*q,.5*q);p.m('legR',0,.1*q,.5*q);p.m('root',0,-.12*q);p.r('armL',-.8*q,-1.0*q);p.r('armR',-.8*q,1.0*q);p.r('body',0,0,s*.10*q);p.faces=['happy','laugh']}
  // after the fight: he cries, he sulks, and he jumps like a baby who may not have the toy. p.air: feet off the ground
  else if(c=='cry'){const q=ease(clamp(t/.4,0,1)),w=Math.sin(l*9),z=Math.sin(l*31)*.03;p.k=16;p.r('legL',-1.3*q,.35*q,w*.08);p.r('legR',-1.3*q,-.35*q,w*.08);p.m('legL',0,.1*q,.5*q);p.m('legR',0,.1*q,.5*q);p.m('root',0,-.14*q);p.s('body',1+w*.02,1-w*.035);p.r('head',(-.16+w*.09)*q,z);p.r('body',-.10*q,0,Math.sin(l*4.5)*.07);p.r('armL',-.35*q,0,(.95+w*.28)*q);p.r('armR',-.35*q,0,(-.95+w*.28)*q);p.s('laugh',1.35+w*.1,1.5+w*.25);p.faces=['happy','laugh']}
  else if(c=='sulk'){const q=ease(clamp(t/.3,0,1)),z=t>1?Math.sin(l*50)*.035:0,f=Math.max(0,Math.sin(l*13));p.k=16;p.r('armL',-.62*q,-1.0*q,-.1*q);p.r('armR',-.62*q,1.0*q,.1*q);p.r('head',.05*q,z+kf(t,[[0,0],[.35,-.5],[.95,-.5],[1.15,0]]));p.r('body',.04,z);p.s('body',1+.05*q,1-.03*q);p.r('legR',-.4*f);p.m('legR',0,.05*f);p.s('eyes',1.1,1.0);p.faces=['eyes','sly']}
  else if(c=='tantrum'){const a=p.air||0,s=Math.sin(l*24),u=p.squash||0;p.k=40;p.s('root',1+.16*u,1-.24*u);p.r('body',-.12*a+.12*u);p.r('head',-.22*a+.1*u);p.r('armL',(-2.3+s*.35)*a-.5*u,0,.5*a+.5*u);p.r('armR',(-2.3-s*.35)*a-.5*u,0,-.5*a-.5*u);p.r('legL',(-.7+s*.5)*a);p.r('legR',(-.7-s*.5)*a);p.m('legL',0,.25*a);p.m('legR',0,.25*a);p.r('scarf',-1.2*a);p.s('laugh',1.4,1.5);p.faces=['eyes','laugh'];p.s('eyes',1.12,1.12)}
  p.s('treat',ice,ice)}});
// Sir Clonk on ice. p.slip: how badly he slides, 0 to 1. p.tip: which way. whoops: feet up, bottom down
{const old=Clips.clonk;Clips.clonk=(p,t,l)=>{old(p,t,l);
 if(p.clip=='whoops'){p.k=34;const up=kf(t,[[0,0],[.16,.55],[.34,1],[.78,1],[1.12,0]]),air=Math.sin(clamp(t/.38,0,1)*Math.PI),b=t>.38?Math.abs(Math.sin((t-.38)*16))*Math.max(0,.75-t)*.5:0,w=Math.sin(t*34),k=t<.75?1:Math.max(0,1-(t-.75)/.3);
  p.faces=t<.42?['eyes','ouch']:t<.9?['dizzy','ouch']:['eyes'];if(t<.42)p.s('eyes',1.25,1.25);p.r('root',-1.22*up,(p.tip||1)*up*.5);p.m('root',0,air*1.05+.42*up+b,.55*up);p.r('legL',(-1.15+w*.4)*k);p.r('legR',(-.9-w*.4)*k);p.r('armR',-.7*k,0,(-1.3+w*.5)*k);p.r('armL',-.7*k,0,(1.3+w*.5)*k);p.r('head',.35*up);p.m('chick',0,kf(t,[[0,0],[.35,1.9],[.8,0]]));p.r('chick',0,t<.8?t*14:0);p.r('plume',.5*up);return}
 const s=p.slip||0;if(s>.03){const w=Math.sin(l*19),v=Math.cos(l*15),d=p.tip||1;p.k=26;p.r('root',(-.62+v*.22)*s,0,(d*.62+w*.20)*s);p.m('root',w*.16*s,.05*s);p.r('body',-.15*s,v*.3*s,-d*.35*s);p.r('head',-.30*s,-v*.25*s,-d*.35*s);p.r('armL',(-.5+w*1.1)*s,0,(1.45+v*.4)*s);p.m('armL',.34*s,.18*s,.1*s);if(p.thr>.24){p.r('armR',(-.5-w*1.1)*s,0,(-1.3+v*.4)*s);p.m('armR',-.34*s,.18*s,.1*s)}p.r('legL',(-.5+w*1.0)*s,0,.45*s);p.r('legR',(-.5-w*1.0)*s,0,-.45*s);p.m('legL',.14*s,0,.42*s);p.m('legR',-.14*s,0,.42*s);p.m('chick',v*.2*s,(.25+Math.abs(w)*.6)*s);if(s>.3)p.faces=['eyes','ouch']}}}

const Frost={
 // what comes when. serve: penguins with fish. slide: on their bellies. hop: snowmen. carrot: snowmen who stay back and shoot. shell: Iggy
 ROAD:[[7,'line','waddle','night',2,0],[15,'vee','norman','snow',3,0],[26,'dash','waddle','night',2,0],[36,'serve','waddle','night',2,0],[46,'shell','iggy','ice',1,0],[56,'cross','norman','snow',4,0],[67,'dash','waddle','plum',3,0],[77,'carrot','norman','snow',2,0],[82,'vee','norman','snow',3,0],[88,'shell','iggy','ice',2,0],[99,'vee','norman','pink',3,0],[109,'serve','waddle','plum',2,0],[114,'cross','norman','snow',4,0],[119,'dash','waddle','night',4,0],[130,'carrot','norman','pink',2,0],[136,'dash','waddle','night',3,0],[141,'shell','iggy','ginger',2,0],[147,'snake','norman','snow',4,1],[152,'cross','norman','snow',4,0],[163,'serve','waddle','plum',3,0],[168,'vee','norman','snow',3,0],[173,'dash','waddle','plum',4,0],[184,'shell','iggy','ginger',2,0],[189,'snake','waddle','night',4,-1],[195,'carrot','norman','pink',3,0],[206,'dash','waddle','night',4,0],[214,'vee','norman','snow',3,0]],
 CHESTS:[[12,-3.6,'coins'],[31,3.9,'up'],[51,-4.6,'shield'],[70,4.8,'coins'],[83,-4.2,'food'],[96,.5,'up'],[114,5,'bell'],[127,-4.7,'coins'],[146,4.6,'food'],[158,-5,'up'],[177,4.4,'shield'],[190,-4.8,'coins'],[203,4.5,'up'],[216,-3.4,'food']],
 make(c){const{fx,say,sfx,dart,shake,rumble,near,steer,place,spawn,hurtHero}=c;let S,falls=0;
 // ---- sliding: the push of the feet is weak, so he keeps going the way he was going ----
 function skate(h,dt,I,mag,v){S=c.S;const on=S.slicks.some(q=>((h.x-q.x)/(q.r*1.15))**2+((S.at-q.d-h.z)/(q.r*.8))**2<1),tx=I.x*v,tz=I.y*v*.95,dx=tx-h.vx,dz=tz-h.vz,d=Math.hypot(dx,dz),k=1-Math.exp(-dt*(on?1.0:mag>.1?4.2:2.0));h.vx+=dx*k;h.vz+=dz*k;
  const want=clamp((d-(on?2:3.6))/6,0,1)*(mag>.1?1:.6);h.slip=lerp(h.slip||0,want,1-Math.exp(-dt*(want>(h.slip||0)?14:2.2)));h.p.slip=h.slip;if(Math.abs(h.vx)>1)h.p.tip=lerp(h.p.tip||1,h.vx>0?1:-1,Math.min(1,dt*8));
  if(h.slip>.4&&Math.random()<dt*16)fx.add({x:h.x+rnd(-.4,.4),y:.15,z:h.z+.2,vx:-h.vx*.3+rnd(-1,1),vy:rnd(1,2.5),vz:-h.vz*.3,g:9,r:rnd(.07,.15),life:.4,c:'#ffffff'});
  h.squeak=(h.squeak||0)-dt;if(h.slip>.5&&h.squeak<=0){h.squeak=.7;sfx.icy()}
  h.loose=clamp((h.loose||0)+dt*(h.slip>.5?(on?2.6:1):-1.4),0,1);if(h.loose>.75&&S.t>(h.sure||0))whoops(h)}
 function whoops(h){h.sure=S.t+11;h.loose=0;h.slip=h.p.slip=0;h.state='slip';h.t=0;h.landed=false;h.safe=Math.max(h.safe||0,1.5);h.p.play('whoops',1);sfx.whoops();say.pop(['Whoa!','Whoops!','Not again!','Wah!'][falls++%4],h.x,3.3,h.z,'#ffe05c',.95)}
 function fallen(h,dt){const k=Math.exp(-dt*1.1);h.vx*=k;h.vz*=k;if(h.t>.36&&!h.landed){h.landed=true;sfx.heavy();shake(.22);rumble(.5,160);fx.puff(h.x,h.z+.3,10,{s:1.4,c:'#ffffff'})}if(h.t>.4&&h.t<.95)fx.halo(h.x,1.9,h.z+1.2,S.t);if(h.t>1.12){h.state='move';h.t=0;h.vx*=.4;h.vz*=.4}}
 // ---- Iggy Loo: sideways, three snowballs, door shut ----
 function iggy(e,dt,to){S=c.S;const p=e.p,go=m=>{e.mood=m;e.t=0;e.n=0};
  if(!e.mood){e.z+=4.4*dt;p.play('walk');if(e.z>=e.stopAt){e.dir=e.x>0?-1:1;go('side')}}
  else if(e.mood=='side'){p.play('walk');e.x+=e.dir*3.4*dt;if(Math.abs(e.x)>7)e.dir=-Math.sign(e.x);e.face=steer(e.face,to*.5,dt*5);if(e.t>1.1){if(e.rounds>=3)go('leave');else{go('aim');p.play('windup',1);sfx.fuse()}}}
  else if(e.mood=='aim'){e.face=steer(e.face,to,dt*8);if(e.t>.5)go('fire')}
  else if(e.mood=='fire'){const N=e.skin=='ginger'?5:4;if(e.n<N&&e.t>e.n*.26){e.n++;const a=to+rnd(-.05,.05);e.face=a;dart('snow',e.x+Math.sin(a)*1.5,e.z+Math.cos(a)*1.5,a,8.6+S.at*.008,{s:1.3,r:.34,y:1});if(e.skin=='ginger'&&e.n==N)for(const q of[-.3,.3])dart('snow',e.x+Math.sin(a+q)*1.5,e.z+Math.cos(a+q)*1.5,a+q,8.4,{s:1.3,r:.34,y:1});p.play('toss',1);sfx.pop();sfx.throw()}if(e.t>N*.26+.35){go('shut');e.rounds=(e.rounds||0)+1;p.play('shut',1);sfx.wood()}}
  else if(e.mood=='shut'){e.safe=.1;e.z+=S.speed*.35*dt;if(e.t>1.3){e.dir=Math.random()<.5?-1:1;go('side');sfx.pop()}}
  else{p.play('walk');e.z+=(S.speed+2)*dt;e.x+=Math.sin(e.t*4)*2*dt;e.face=steer(e.face,0,dt*5)}}
 // ---- Hugo Brrr ----
 function hugo(e,dt,H,p,to){S=c.S;const mad=e.hp<e.max*.5,Q=mad?1.15:1,Y=c.bossZ()+1,set=s=>{e.state=s;e.t=0},R=s=>{set(s);e.n=0},rest=t=>{R('pace');e.cool=t/Q;e.vx=e.vz=0};e.cool-=dt;
  const step=()=>{if((e.t*1.9|0)!=((e.t-dt)*1.9|0)){sfx.stomp();shake(.08)}};
  if(mad&&!e.rage&&e.state=='pace'){e.rage=p.rage=true;c.leaves(e,'mad');R('roar');p.play('roar',1);say.pop('I SAID HUG!',clamp(e.x,-4,4),2,e.z+4.4,'#ff9a5c',1.2);sfx.roar();shake(.5);rumble(.9,500)}
  if(e.state=='walk'){e.z+=(Y-e.z)*dt*1.5;p.play('walk');step();if(e.t>2.4){R('roar');p.play('roar',1);sfx.roar();shake(.4);rumble(.8,500);say.pop('Hug?',clamp(e.x,-4,4),2,e.z+4.4,'#ffb3cb',1.3)}}
  else if(e.state=='roar'){if(e.t>1.6)rest(.3)}
  else if(e.state=='pace'){e.dir=e.dir||1;e.x+=e.dir*2.6*Q*dt;if(Math.abs(e.x)>5)e.dir=-Math.sign(e.x);e.z+=(Y-e.z)*dt*2.2;e.face=steer(e.face,clamp(to,-.6,.6),dt*4);p.play('walk');step();
   if(e.cool<=0){let k;e.acts=(e.acts||0)+1;if(e.acts%3==0)k='eat';else{const L=mad?['hug','ball','scoops','call']:['hug','ball','scoops'];do k=L[Math.random()*L.length|0];while(k==e.was);if(!e.met){e.met=1;k='hug'}e.was=k}
    R(k);p.play({hug:'brace',ball:'heave',scoops:'toss',eat:'eat',call:'roar'}[k],1);if(k=='hug'){say.pop('HUUUG!',clamp(e.x,-4,4),2,e.z+4.4,'#ff8fb3',1.2);sfx.boing()}if(k=='eat'){say.pop('Ooh, ice cream!',clamp(e.x,-4,4),2,e.z+4.4,'#a8ecd0',1.05);sfx.spoon()}if(k=='call'){say.pop('Waiter!',clamp(e.x,-4,4),2,e.z+4.4,'#cfe8ff',1.1);sfx.roar()}}}
  // arms wide, and nothing stops him. Nothing can: it is ice
  else if(e.state=='hug'){if(e.n==0){e.face=steer(e.face,to,dt*6);if(e.t>.9/Q){e.n=1;const a=clamp(to,-.8,.8);e.vx=Math.sin(a)*13*Q;e.vz=Math.cos(a)*13*Q;p.play('hug');sfx.icy()}}
   else if(e.n==1){e.x+=e.vx*dt;e.z+=e.vz*dt;if(Math.abs(e.x)>c.SIDE-.6)e.vx=-Math.sign(e.x)*Math.abs(e.vx);fx.puff(e.x,e.z+.5,1,{c:'#ffffff'});if(e.z>c.low-2.4){e.n=2;e.t=0;e.x0=e.x;e.z0=e.z;sfx.icy();say.pop('Missed!',e.x,5.5,e.z-2,'#ffffff',.8)}}
   else{const q=ease(clamp(e.t/1.2,0,1));e.z=lerp(e.z0,Y,q);e.x=lerp(e.x0,clamp(e.x0,-4,4),q);e.face=e.t*9;if(q>=1){e.face=0;rest(.6)}}}
  // a snowball that grows as it rolls
  else if(e.state=='ball'){const N=mad?2:1;e.face=steer(e.face,clamp(to,-.6,.6),dt*5);if(e.n<N&&e.t>.85+e.n*1.0){e.n++;p.play('throw',1);const a=clamp(to,-.7,.7);dart('bigsnow',e.x+Math.sin(a)*2.4,e.z+Math.cos(a)*2.4,a,8.2*Q,{s:1.7,r:.8,y:1,grow:1});sfx.heavy();sfx.throw();shake(.25)}if(e.n&&e.n<N&&e.t>.85+(e.n-1)+.5&&p.clip!='heave')p.play('heave',1);if(e.n>=N&&e.t>.85+N)rest(.7)}
  else if(e.state=='scoops'){const N=mad?7:5,g=.36/Q;e.face=steer(e.face,clamp(to,-.6,.6),dt*6);if(e.n<N&&e.t>.35+e.n*g){p.play('toss',1);const a=clamp(to,-.9,.9),k='scoop'+['A','B','C'][e.n%3];for(const q of e.n%2?[-.36,-.12,.12,.36]:[-.24,0,.24])dart(k,e.x+Math.sin(a+q)*1.8-1,e.z+2,a+q,8.4*Q,{s:1.3,r:.36,y:1.1});e.n++;sfx.throw()}if(e.t>.35+N*g+.5)rest(.7)}
  else if(e.state=='eat'){e.face=steer(e.face,0,dt*5);if(e.t>.5&&(e.t*5|0)!=((e.t-dt)*5|0))sfx.spoon();if(e.t>1.3){R('stuck');p.play('stuck',1);say.pop('BRAIN FREEZE!',clamp(e.x,-4,4),2,e.z+4.4,'#8fe6ff',1.3);sfx.freeze();shake(.35);fx.stars(e.x,5,e.z+1,18,'#cfefff')}}
  else if(e.state=='stuck'){fx.halo(e.x,5.6,e.z-1,S.t,1.4);e.x+=Math.sin(e.t*60)*.02;if(e.t>(mad?3.0:3.4))rest(.6)}
  else if(e.state=='call'){if(!e.n&&e.t>.5){e.n=1;for(const s of[-1,1])S.queue.push({t:s>0?.5:0,f:()=>spawn('waddle','night',s*5.5,{way:'dash',stopAt:Math.max(c.top+2.4,-12)})})}if(e.t>1.6)rest(.8)}}
 // big snowballs grow, then burst into five
 function darts(dt){S=c.S;for(let i=S.darts.length-1;i>=0;i--){const s=S.darts[i];if(!s.grow)continue;s.s=Math.min(3.1,s.s+dt*2.4);s.r=s.s*.46;s.y=s.s*.5;s.roll=0;if(Math.abs(s.x)>c.SIDE)s.vx=-Math.sign(s.x)*Math.abs(s.vx);if(Math.random()<dt*20)fx.puff(s.x,s.z-1,1,{c:'#ffffff',s:.7});if(s.z>Math.min(-4,S.hero.z-5.5)){S.darts.splice(i,1);sfx.smash();fx.puff(s.x,s.z,16,{s:2,c:'#ffffff'});for(const q of[-1.0,-.5,0,.5,1.0])dart('snow',s.x+Math.sin(q),s.z+Math.cos(q)*.6,q,7.6,{s:1.4,r:.36,y:1})}}}
 // ---- the last film: tears, a sulk, three jumps, and the ice has had enough ----
 const CRY=.9,SULK=4.6,JUMP=6.7,HOP=.66,CRACK=JUMP+HOP*3,RUN=CRACK+1.25,WHITE=RUN+4.6,END=WHITE+1.7,DEEP=26,GAP=6.4,white=v=>{document.getElementById('white').style.opacity=v};
 let F=null,ice=null;
 function film(e,now){S=c.S;const h=S.hero;if(!ice)ice=c.breaking();F={e,t:-.35,front:-9,reach:-9,run:0,n:0,at:0,go:false,skip:0,hop:0};S.mode='cut';S.mt=0;S.slow=1;S.score+=1000+h.hp*500;S.shots.length=S.darts.length=0;S.rush=0;h.p.slip=0;h.hurt=0;h.vx=h.vz=0;document.body.classList.remove('playing');document.body.classList.add('cut');document.getElementById('flash').style.opacity=now?0:1;if(now){F.now=true;F.t=-.6;S.score=0;set()}}
 function set(){const e=F.e,h=S.hero;F.set=true;c.clean(e);S.at=F.at=c.LEN+30;S.speed=0;S.hero.p.show(['shield'],false);e.x=0;e.z=-GAP;e.y=0;e.face=0;e.g.visible=true;e.p.play('cry',1);h.x=-3.1;h.z=-1.6;h.y=0;h.face=2.6;h.p.play('idle',1);h.p.thr=9;ice.g.visible=true;ice.u.shift.value=S.at+GAP}
 function step(dt){if(!F)return;S=c.S;const f=F,e=f.e,h=S.hero,p=e.p,was=f.t,k=e.g.scale.x;f.t+=dt;const t=f.t,at=x=>was<x&&t>=x,say2=(s,a,b,col,z)=>f.tall?say.pop(s,.3,4.3*k,e.z,col,z*.9):say.pop(s,a,b,e.z+1.6*k,col,z);
  document.getElementById('flash').style.opacity=f.now?0:clamp(1-Math.abs(t)/.3,0,1);if(t<0)return;if(!f.set)set();
  // tears, from both eyes, all over the place
  if(t<SULK-.2&&t>.15){for(const s of[-1,1])if(Math.random()<dt*(LITE?26:44))fx.add({x:s*.42*k,y:2.55*k,z:e.z+1.15*k,vx:s*rnd(1.8,4.2),vy:rnd(2.5,5),vz:rnd(.5,2),g:12,r:rnd(.16,.32),life:1,c:Math.random()<.5?'#6fc6f5':'#a8e2ff'});if(Math.random()<dt*5)fx.puff(rnd(-3,3),e.z+2.6,1,{c:'#a8e2ff',s:.6})}
  if(at(.35)){say2('WAAAAH!',4.7,3.05*k,'#8fd8ff',1.35);sfx.bawl()}if(at(1.9)){sfx.bawl();say2('Nobody hugs me!',4.7,3.05*k,'#ffffff',1.0)}if(at(3.2)){sfx.bawl();shake(.12)}
  if(at(2.7))say.pop('Er... sorry?',h.x,3.5,h.z,'#ffe05c',.75);
  // and now he is cross
  if(at(SULK)){p.play('sulk',1);sfx.sob()}if(at(SULK+.35)){say2('Hmph!',4.7,3.05*k,'#ffb3cb',1.15);sfx.grumble()}
  if(at(SULK+1.1)){p.rage=true;c.leaves(e,'mad');sfx.kettle()}if(t>SULK+1.1&&t<JUMP&&Math.random()<dt*22)for(const s of[-1,1])fx.add({x:s*.9*k,y:3.0*k,z:e.z,vx:s*rnd(1.5,3),vy:rnd(1.5,3),vz:0,g:-1,r:rnd(.18,.34),life:.5,c:'#ffffff'});
  if(at(SULK+1.35))say.pop('?',h.x,3.5,h.z,'#ffffff',1);
  // jump, jump, jump
  if(at(JUMP))p.play('tantrum',1);
  if(t>=JUMP){const q=(t-JUMP)/HOP,n=Math.floor(q),u=q-n;if(n>f.n){f.n=n;const big=Math.min(1,n/3);sfx.stomp();shake(f.go?.28:.35+.3*big);rumble(.5+.5*big,160);fx.puff(e.x,e.z+1.2,LITE?8:14,{s:2,c:'#ffffff'});f.hop=.34;
     if(n<=4||n%3==0)say2(['','I','WANT','A HUG!','NOW!'][n]||'HUG!',4.9,2.9*k,n==3||n>4?'#ff9ab8':'#ffe05c',1+.18*Math.min(4,n));if(n==1){sfx.crack();f.lines=3.2}if(n==2){sfx.crack();sfx.icy();f.lines=6}}
    p.air=Math.sin(Math.PI*clamp((u-.12)/.80,0,1));p.squash=u<.12?1-u/.12:u>.92?(u-.92)/.08:0;e.y=p.air*1.15*Math.min(1.25,.7+n*.2)}
  // every landing throws Sir Clonk up a little
  if(f.hop>0){f.hop=Math.max(0,f.hop-dt);h.y=f.go?0:Math.sin(f.hop/.34*Math.PI)*(.25+.18*f.n)}
  if(at(CRACK)){sfx.bigcrack();sfx.rumbling();f.lines=8.5;f.wave=2.6;shake(.8);rumble(1,400);fx.puff(0,e.z+2.5,LITE?14:26,{s:2.4,c:'#ffffff'})}
  if(at(CRACK+.35)){say.pop('Uh-oh.',h.x,3.5,h.z,'#ffe05c',1);sfx.icy()}
  // feet first, body later: ice
  if(at(RUN-.45)){h.p.play('flee',1);h.p.tip=1;sfx.yelp();sfx.icy()}
  if(t>RUN-.45){h.face=c.steer(h.face,0,dt*12);h.p.slip=kf(t,[[RUN-.45,0],[RUN-.2,.75],[RUN+.35,.5],[RUN+.8,0],[RUN+2.1,0],[RUN+2.4,.8],[RUN+3.0,0]]);if(Math.random()<dt*24)fx.add({x:h.x+rnd(-.4,.4),y:.2,z:h.z-.3,vx:rnd(-1.5,1.5),vy:rnd(1,3),vz:rnd(-4,-1),g:9,r:rnd(.08,.17),life:.4,c:'#ffffff'})}
  if(at(RUN))f.go=true;
  if(at(RUN+.5))say.pop('RUN!',h.x,3.7,h.z,'#ffffff',1.2);if(at(RUN+2.15)){say.pop('Whoa-oa!',h.x,3.7,h.z,'#ffe05c',1);sfx.whoops()}if(at(RUN+3.5))say.pop('AAAAAH!',h.x,3.7,h.z,'#ffffff',1.35);
  let v=0;if(f.go){v=6.4*ease(clamp((t-RUN)/.9,0,1));f.run+=v*dt;S.at-=v*dt;h.z=lerp(-1.6,0,ease(clamp((t-RUN)/1.4,0,1)));h.x=lerp(-3.1,Math.sin((t-RUN)*1.7)*1.7,ease(clamp((t-RUN)/1.5,0,1)));if((t*6|0)!=(was*6|0))sfx.step()}
  e.z=-GAP-f.run;ice.g.position.set(0,0,e.z);
  // how far it has broken: always a step behind him, and at the end not even that
  const gone=f.run+GAP+h.z,gap=kf(t,[[RUN,3.6],[RUN+1.2,3.4],[RUN+2.4,1.9],[RUN+3.2,2.5],[WHITE,1.3],[WHITE+.8,-3]]),want=t<CRACK?-9:t<RUN?f.wave:Math.max(f.wave,gone-gap);f.front=t<CRACK?-9:Math.max(f.front,f.front<0?1.0:lerp(f.front,want,Math.min(1,dt*7)));f.reach=Math.max(f.reach,lerp(Math.max(0,f.reach),Math.max(f.lines||-9,t>=CRACK?f.front+5.5:-9),Math.min(1,dt*9)));if(!f.lines)f.reach=-9;
  ice.u.front.value=f.front;ice.u.reach.value=f.reach;ice.u.time.value=t;
  if(f.go){if((t*2.6|0)!=(was*2.6|0)){(t*2.6|0)%2?sfx.crack():sfx.bigcrack();sfx.splash();shake(.22)}if(Math.random()<dt*(LITE?14:26)){const a=rnd(-.55,.55),r=f.front-.6;fx.add({x:Math.sin(a)*r*1.1,y:.3,z:e.z+Math.cos(a)*r,vx:rnd(-2,2),vy:rnd(4,8),vz:rnd(-1,2),g:15,r:rnd(.14,.34),life:.8,c:Math.random()<.5?'#ffffff':'#7cc8f0'})}}
  if(f.skip){f.skip+=dt;white(clamp(f.skip/.4,0,1));if(f.skip>.7)finish();return}
  white(ease(clamp((t-WHITE)/1.1,0,1)));if(at(WHITE))sfx.choir();if(t>=END)finish()}
 function finish(){if(!F||S.mode!='cut')return;const e=F.e;white(1);ice.g.visible=false;S.hero.p.slip=0;S.hero.y=0;F.done=true;document.getElementById('flash').style.opacity=0;document.body.classList.remove('cut');c.drop(e);c.end()}
 function skip(){if(F&&!F.done&&!F.skip)F.skip=.001}
 function clear(){white(0);if(ice)ice.g.visible=false;if(F){document.body.classList.remove('cut');document.getElementById('flash').style.opacity=0}F=null}
 const e0=new THREE.Vector3,l0=new THREE.Vector3;
 function camera(eye,look,cam){const t=F.t,h=S.hero,a=cam.aspect,far=a<1.1?2.0:a<1.6?1.25:1;F.tall=a<1.6;if(!F.set){look.copy(l0.set(0,0,-4));eye.set(0,18,8);return 0}
  const j=ease(clamp((t-JUMP+.4)/.7,0,1)),r=ease(clamp((t-RUN+.15)/1.2,0,1)),z=-GAP;look.set(lerp(-.75,-.5,j),lerp(2.5,2.7,j),z);eye.set(lerp(1.6,.6,ease(clamp(t/JUMP,0,1))),lerp(3.6,4.6,j),z+lerp(lerp(16,14.5,clamp(t/SULK,0,1)),18,j)*far);
  l0.set(h.x*.45,1.7,h.z-3.2);e0.set(h.x*.3+.8,5.0,h.z+11.5*far);look.lerp(l0,r);eye.lerp(e0,r);return 0}
 return{skate,whoops,fallen,iggy,hugo,darts,film,step,skip,clear,camera,mood:()=>F&&F.go?'flight':'hush',warm(on){if(!ice)ice=c.breaking();ice.g.visible=on;ice.u.front.value=ice.u.reach.value=on?20:-9},get F(){return F},T:{CRY,SULK,JUMP,CRACK,RUN,WHITE,END}}}};
