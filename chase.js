// Stage 3, No Sleep Tonight: the camp (a short film), sixty seconds of running from the bats, and the cave.
// The hero runs up the screen, near the top; the bats follow from below and shout at him.
'use strict';
window.Chase={TIME:60,make(c){
 const{fx,say,sfx,dart,loot,shake,rumble,banner,points,hurtHero,near,toward,place,spawn,scene,World}=c,T=Chase.TIME,$=i=>document.getElementById(i);
 const camp=World.camp(),cave=World.cave(),FIRE={x:-1.6,z:1.4},ROLL=.35;let S,h,r,dark=0;const flash=()=>{dark=.5},dim=dt=>{if(dark<=0&&!dt)return;dark=Math.max(0,dark-dt);$('flash').style.opacity=dark?clamp(Math.min((.5-dark)/.12+.25,dark/.3),0,1):0};
 for(const o of[camp,cave]){o.g.visible=false;scene.add(o.g)}
 const N=LITE?14:17,home=()=>c.top+(c.low-c.top)*.40,pick=a=>a[Math.random()*a.length|0];
 // ---- a herd of Baron Slurps. Every one with his own bones would be too much for a phone, so his moves are
 // turned into a few still models once (wings up, wings down, ...), and each is drawn for many bats at a time ----
 const FLAPS=LITE?6:9,POSES=[...Array(FLAPS).keys(),'charge','dive','down'],MAX=48,herd=[];
 function bake(){const p=new Puppet('baron','grey'),C=p.C,sk=p.skel,add=(g,m,skin,pose,shadow)=>{const im=new THREE.InstancedMesh(g,m,MAX);im.frustumCulled=false;im.count=0;im.castShadow=shadow;scene.add(im);(herd[pose]=herd[pose]||{})[skin]=im};
  const body=Look.body(),ink=Look.ink(),A=C.g.attributes,n=A.position.count,P=A.position.array,NO=A.normal.array,SM=A.smoothN.array,si=A.skinIndex,sw=A.skinWeight,M=new Float32Array(16);
  POSES.forEach((c,i)=>{if(typeof c=='number'){p.play('idle',1);p.life=c/FLAPS*Math.PI*2/11+Math.PI*2*4/11-.5;p.update(.5)}else{p.play(c,1);p.life=.5;for(let k=0;k<(c=='down'?90:36);k++)p.update(1/60)}
   p.group.updateMatrixWorld(true);sk.update();const B=sk.boneMatrices,a=new Float32Array(n*3),b=new Float32Array(n*3),d=new Float32Array(n*3);
   for(let v=0;v<n;v++){M.fill(0);const W=[sw.getX(v),sw.getY(v),sw.getZ(v),sw.getW(v)],I=[si.getX(v),si.getY(v),si.getZ(v),si.getW(v)];for(let q=0;q<4;q++)if(W[q])for(let k=0;k<15;k++)M[k]+=B[I[q]*16+k]*W[q];
    const f=(o,s,w)=>{const x=s[v*3],y=s[v*3+1],z=s[v*3+2];o[v*3]=M[0]*x+M[4]*y+M[8]*z+M[12]*w;o[v*3+1]=M[1]*x+M[5]*y+M[9]*z+M[13]*w;o[v*3+2]=M[2]*x+M[6]*y+M[10]*z+M[14]*w};f(a,P,1);f(b,NO,0);f(d,SM,0)}
   const mk=(src,keys)=>{const g=new THREE.BufferGeometry;for(const[k,t]of keys)g.setAttribute(k,t);g.setIndex(src.index);return g},pos=new THREE.BufferAttribute(a,3),nor=new THREE.BufferAttribute(b,3),smo=new THREE.BufferAttribute(d,3);
   for(const skin of['brown','grey'])add(mk(C.g,[['position',pos],['normal',nor],['uv',A.uv],['color',(C.skins[skin]||C.g).attributes.color]]),body,skin,i,!LITE);
   add(mk(C.ink,[['position',pos],['smoothN',smo],['uv',A.uv]]),ink,'ink',i,false)})}
 const m4=new THREE.Matrix4,qq=new THREE.Quaternion,eu=new THREE.Euler,vp=new THREE.Vector3,vs=new THREE.Vector3;
 function show(list){for(const h of herd)for(const k in h)h[k].count=0;for(const b of list){if(b.hide)continue;const pose=b.stuck?FLAPS+2:b.st=='dive'&&b.t>.5?FLAPS+1:b.st=='aim'||b.st=='dive'?FLAPS:Math.floor((r.t*1.9+b.ph)%1*FLAPS),q=(b.s||1)*SIZE;
   m4.compose(vp.set(b.x,b.y-1.1*q,b.z+(b.lean||0)),qq.setFromEuler(eu.set(b.pitch||0,b.yaw||0,b.tilt||0,'YXZ')),vs.setScalar(q));for(const k of[b.i%3?'brown':'grey','ink']){const im=herd[pose][k];if(im.count<MAX)im.setMatrixAt(im.count++,m4)}}
  for(const h of herd)for(const k in h)if(h[k].count)h[k].instanceMatrix.needsUpdate=true}
 const SIZE=.74;
 const bat=(i,o)=>Object.assign({i,x:0,y:1.3,z:0,ph:i*.37%1,t:0,st:'fly',s:1},o);
 // ---- the film ----
 const WAKE=5.5,OUT=9.3;
 function open(state){S=state;h=S.hero;r=S.run={t:0,lvl:0,left:T,bats:[],q:[],next:2.6,coin:1.2,fan:4,tick:T,n:0,scared:false};S.mode='cut';h.x=FIRE.x-3.9;h.z=FIRE.z+.1;h.face=Math.PI/2;h.p.play('sleep',1);h.p.show(['sword','shield'],false);camp.g.visible=true;camp.sword.visible=true;camp.roast.visible=true;camp.g.position.set(FIRE.x,0,FIRE.z);cave.g.visible=false;c.world.far.rotation.y=2.78;document.body.classList.add('cut')}
 function film(dt){const t=S.mt-.5,was=t-dt,at=x=>was<x&&t>=x;r.t+=dt;
  if(t<WAKE)for(const x of[.4,1.6,2.8,4.0])if(at(x)){say.pop('Zzz',h.x+1.3,2.0,h.z-.2,'#cfe0ff',.62);sfx.snore()}
  for(const x of[1.9,2.7,3.3,3.8])if(at(x))sfx.bat(.35);
  // one of them takes the dinner
  if(at(3.7))r.bats.push(bat(1,{thief:true,s:1.15,yaw:Math.PI,pitch:.45}));
  const th=r.bats.find(b=>b.thief);if(th){const q=(t-3.7)/1.0,g=(t-4.8)/1.15;if(q<1){const k=ease(clamp(q,0,1));th.x=lerp(7,FIRE.x,k);th.y=lerp(7,2.35,k);th.z=lerp(17,FIRE.z,k)}else if(g>0){const k=g*g;th.x=lerp(FIRE.x,3.5,k);th.y=lerp(2.35,4.2,k);th.z=lerp(FIRE.z,-13,k)}if(at(4.8)){camp.roast.visible=false;r.dinner=World.thing('drumstick');r.dinner.scale.setScalar(1.6);scene.add(r.dinner);sfx.flap();sfx.bat(.6)}if(r.dinner){r.dinner.position.set(th.x,th.y-.75,th.z);if(g>1){scene.remove(r.dinner);r.dinner=null;th.hide=true}}}
  if(at(WAKE)){r.scared=true;h.p.play('wake',1);say.pop('!',h.x+.4,4.0,h.z,'#ff5a5a',1.5);sfx.alert();shake(.15)}
  if(at(WAKE+.75)){sfx.swarm();for(let i=1;i<=(LITE?20:32);i++)r.bats.push(bat(i,{x0:rnd(-13,13),y0:rnd(2,9),x1:rnd(-7,7),y1:rnd(1.2,5),d:i*.045+rnd(0,.2),s:rnd(1.0,1.35),y:-9,yaw:Math.PI,pitch:.45}))}
  if(t>WAKE+.55&&t<WAKE+1.6)h.face=c.steer(h.face,.35,dt*14);
  if(at(WAKE+1.0)){say.pop('BATS!',h.x+.6,3.9,h.z,'#ffe05c',1.25);sfx.yelp()}
  if(at(WAKE+1.6)){h.p.play('flee',1);sfx.roll();fx.puff(h.x,h.z,9)}
  if(t>WAKE+1.6){h.face=c.steer(h.face,Math.PI-.28,dt*16);const v=6.5*clamp((t-WAKE-1.6)*2.5,0,1);h.z-=v*dt;h.x+=v*.30*dt;if((t*7|0)!=(was*7|0)){sfx.step();fx.puff(h.x,h.z+.4,2)}}
  for(const b of r.bats)if(b.d!==undefined){const q=(t-WAKE-.75-b.d)/1.75;b.hide=q<0||q>1.25;const k=q*q*.35+q*.65;b.x=lerp(b.x0,b.x1,k)+Math.sin(q*9+b.i)*.7;b.y=lerp(b.y0,b.y1,k)+Math.sin(q*13+b.i)*.35;b.z=lerp(26,-9,k)}
  if(at(WAKE+2.1)){fx.puff(FIRE.x,FIRE.z,14,{y:.8,s:1.5,r:1.5,c:'#8f90b8'});sfx.poof()}
  r.fire=clamp(t<WAKE+2.1?1:1-(t-WAKE-2.1)*6,0,1);if(r.fire>.5&&Math.random()<dt*9)fx.add({x:FIRE.x+rnd(-.3,.3),y:1.1,z:FIRE.z,vx:rnd(-.4,.4),vy:rnd(1.2,2.4),r:rnd(.03,.06),life:rnd(.5,1.1),c:'#ffd06a'});if(r.fire>.5&&Math.random()<dt*5)sfx.crackle();
  if(t>=OUT-.15)flash();if(t>=OUT)run()}
 const skip=()=>{if(S&&S.mode=='cut'&&S.mt>.5){flash();sfx.swarm();run()}};
 function run(){if(r.dinner)scene.remove(r.dinner);S.mode='play';S.mt=0;S.at=9;S.speed=5;h.x=0;h.z=home();h.face=Math.PI;h.vx=h.vz=0;h.safe=1.5;h.p.play('flee');h.p.show(['shield'],h.guard>0);r.fire=0;camp.g.position.x=0;c.world.far.rotation.y=0;document.body.classList.remove('cut');
  r.bats=Array.from({length:N},(_,i)=>bat(i,{row:i%2,pitch:-.45,s:rnd(.92,1.12),x:rnd(-9,9),z:c.low+rnd(3,9)}));c.hide();$('banner').classList.add('mid');banner('Survive for '+T+' seconds',3)}
 // ---- the chase ----
 const spread=()=>Math.min(c.wide-1.2,10.5);
 function flock(dt,on){const W=spread();for(const b of r.bats){b.t+=dt;if(b.st=='dive'){b.pitch=-.95;b.tilt=0;b.t<.5?(b.z+=dt*2.2,b.x+=Math.sin(b.t*50)*.03,b.x=lerp(b.x,clamp(h.x+h.vx*.18,-W,W),Math.min(1,dt*6))):(b.z-=dt*(12.5+4*r.lvl),b.trail=(b.trail||0)+dt,b.trail>.06&&(b.trail=0,fx.add({x:b.x,y:b.y,z:b.z+.4,vz:3,r:.12,life:.3,c:'#cbb6ff'})));b.y=lerp(b.y,.95,Math.min(1,dt*6));if(on&&b.t>.5&&near(b,h)<h.r+.45)hurtHero({k:'bat'});if(b.z<c.top-2){b.st='fly';b.z=c.low+4;b.s=1}continue}
   const cols=Math.ceil(N/2),k=((b.i>>1)+(b.row?.5:0))/(cols-.5)*2-1,x=k*W+h.x*.14+Math.sin(r.t*1.1+b.i*2.4)*.7,z=c.low-1.9+b.row*1.7+Math.sin(r.t*1.9+b.i*4)*.38,q=Math.min(1,dt*2.6);b.x+=(x-b.x)*q;b.z+=(z-b.z)*q;b.y=1.35+Math.sin(r.t*3+b.i*2)*.18;b.tilt=clamp((b.x-h.x)*.035,-.35,.35);b.pitch=-.45;
   if(b.st=='aim'){const g=Math.min(1,b.t/.42);b.s=1+.38*g;b.x+=Math.sin(b.t*60)*.03;b.z-=dt*2.2;if(b.t>.45){b.st='fly';b.s=1.3;b.shot(b)}}else b.s=lerp(b.s,1,Math.min(1,dt*7))}}
 const shout=(b,a,v)=>{dart('eek',b.x,b.z-.7,a,v,{r:.36,s:.85,y:1.1})},UP=Math.PI;
 const call=(b,f)=>{if(!b||b.st!='fly')return;b.st='aim';b.t=0;b.shot=f},free=()=>r.bats.filter(b=>b.st=='fly'&&b.z<c.low+1.2);
 const nearX=x=>free().sort((a,b)=>Math.abs(a.x-x)+a.row*.7-Math.abs(b.x-x)-b.row*.7)[0],later=(t,f)=>r.q.push({t,f});
 const PLAN={
  aim(l){const n=1+(l*3.2|0);for(let i=0;i<n;i++)later(i*.32,()=>call(pick(free()),b=>{shout(b,toward(b,h),8+3*l);sfx.bat(.6)}))},
  fan(l){for(let j=0;j<(l>.45?2:1);j++)later(j*.55,()=>call(nearX(rnd(-6,6)),b=>{const a=toward(b,h),n=l>.35?2:1;for(let i=-n;i<=n;i++)dart('tomato',b.x,b.z-.9,a+i*.27,7.2+2.4*l);sfx.throw();sfx.bat(.5)}))},
  // all of them together, with one hole
  wall(l){const W=spread(),g=clamp(h.x+pick([-1,1])*rnd(2.5,5),-W+2,W-2),w=2.15-.5*l;for(const b of free())call(b,()=>{});later(.45,()=>{for(let x=-W;x<=W+.01;x+=1.55)if(Math.abs(x-g)>w)dart('eek',x,c.low-3,UP,6.4+2.2*l,{r:.36,s:.85,y:1.1});sfx.swarm(.5)})},
  sweep(l){const d=pick([-1,1]),W=spread(),n=11;for(let i=0;i<n;i++)later(i*(.15-.04*l),()=>{const b=nearX(d*(i/(n-1)*2-1)*W);if(b){b.s=1.4;shout(b,UP+(h.x-b.x)*-.012,8.4+2.4*l);sfx.bat(.3)}})},
  dive(l){const n=1+Math.round(l*3);for(let i=0;i<n;i++)later(i*.55,()=>{const b=nearX(h.x+rnd(-1,1));if(!b)return;b.st='dive';b.t=0;b.s=1.25;say.pop('!',b.x,2.6,b.z,'#ff5a5a',1);sfx.dive()})}};
 function volley(){const l=r.lvl,a=l<.12?['aim','aim','fan']:l<.3?['aim','fan','dive','sweep']:['fan','dive','sweep','wall','aim','wall'],n=pick(a.filter(x=>x!=r.last));r.last=n;PLAN[n](l);if(l>.4&&Math.random()<(n=='wall'?.3:.6))later(.7,()=>PLAN[pick(['aim','dive'])](l*.5));r.next=({wall:2.3,sweep:2.0,fan:1.5,aim:1.25,dive:1.5}[n])*(1.0-.42*l)/S.lv.bats}
 function gifts(dt){if((r.coin-=dt)<0){r.coin=rnd(2.2,3.1);const x0=rnd(-6.5,6.5),a=pick([-1,1])*rnd(.6,1.3);for(let i=0;i<5;i++)loot('coin',clamp(x0+Math.sin(i*.7)*a*1.6,-8,8),c.top-1-i*1.15)}
  for(const[t,k]of[[41,'drumstick'],[29,'shield'],[14,'drumstick']])if(r.left<=t&&!(r.gave=r.gave||{})[t]){r.gave[t]=1;loot(k,rnd(-6,6),c.top-1)}}
 function chase(dt){const on=h.state!='down';r.t+=dt;r.lvl=1-r.left/T;flock(dt,on);if(!on){r.q.length=0;return}
  r.left=Math.max(0,r.left-dt);for(const q of[...r.q])if((q.t-=dt)<=0){r.q.splice(r.q.indexOf(q),1);q.f()}
  if(r.left>2.2&&(r.next-=dt)<=0)volley();gifts(dt);
  const s=Math.ceil(r.left);if(s!=r.tick){r.tick=s;S.score+=20;if(s==T/2)banner('Halfway!',1.4);if(s==10)banner('10 seconds!',1.4);if(s<=5&&s>0)sfx.tick()}
  if(r.left<=0)escape()}
 // ---- the cave ----
 function escape(){S.mode='cave';S.mt=0;r.q.length=0;r.caveD=S.at+23+Math.max(0,h.z+2);cave.g.visible=true;cave.eyes.visible=false;for(const d of S.darts)fx.stars(d.x,1.2,d.z,2,'#ff9dbd');S.darts.length=0;for(const l of[...S.loot]){scene.remove(l.g)}S.loot.length=0;h.hurt=0;h.vx=h.vz=0;if(h.state!='move'){h.state='move';h.t=0}h.p.play('flee');h.p.show(['shield'],false);$('banner').classList.remove('mid');banner('A cave! Run!',1.8);sfx.clear();for(const b of r.bats){b.st='fly';b.stuck=false}}
 // he is stuck at .42; at POP the first bat hits him from behind and knocks him in, the others hit the wall at once
 const POP=.72,FLY=.5,crash=i=>POP+i*.05;
 function escaping(dt){const z=S.at-r.caveD;cave.g.position.set(0,0,z);r.t+=dt;h.face=c.steer(h.face,Math.PI,dt*9);h.x=lerp(h.x,0,Math.min(1,dt*2.6));
  if(r.jump!==undefined)r.jump+=dt;
  if(!r.in){r.close=z>h.z-10;
   if(r.jump===undefined){if(r.close)h.z-=7*dt;if((r.t*7|0)!=((r.t-dt)*7|0)){sfx.step();fx.puff(h.x,h.z+.4,2)}if(r.close&&h.z<z+5){r.jump=0;r.z0=h.z;h.p.play('plunge',1);sfx.jump()}}
   else{const a=r.jump-dt,at=x=>a<x&&r.jump>=x;h.x=lerp(h.x,0,Math.min(1,dt*14));const q=clamp(r.jump/.42,0,1);
    if(r.jump<POP){h.z=lerp(r.z0,z+.75,q);h.y=1.02*Math.min(1,q*1.4)+Math.sin(q*Math.PI)*.75}
    if(at(.42)){sfx.bonk();shake(.3);rumble(.7,140);fx.stars(0,2.3,z+.8,9);fx.puff(0,z+.8,8,{y:1.2,s:1.5,c:'#c9c6ea'})}if(at(.44)){say.pop('Stuck!',0,4.5,z+1,'#ffe05c',1.25);sfx.yelp()}
    if(at(POP-.45))sfx.swarm();if(at(POP)){sfx.pop();fx.stars(0,1.5,z+.7,14);fx.puff(0,z+.8,12,{y:1.2,s:1.8,c:'#c9c6ea'});shake(.2)}
    if(r.jump>POP)h.z-=dt*32;if(r.jump>POP+.13){r.in=.001;h.x=60;h.y=0;S.mode='won';S.mt=0;S.endT=5.2;S.score+=5000+h.hp*500}}}
  else{const a=r.in;r.in+=dt;const at=x=>a<x&&r.in>=x;cave.eyes.visible=r.in>1.9;cave.eyes.scale.y=r.in%1.7<.12?.1:1;cave.eyes.position.x=Math.sin(r.in*1.6)*.12;
   if(at(2.3)){say.pop('Phew!',0,4.6,z+2,'#a6e85f',1.3);sfx.win()}}
  // eight of them try to follow him: too wide
  r.bats.forEach((b,i)=>{b.t+=dt;b.yaw=lerp(b.yaw||0,Math.PI,Math.min(1,dt*6));b.pitch=lerp(b.pitch||0,.2,Math.min(1,dt*6));if(!b.hit)b.tilt=0;b.s=lerp(b.s,1.1,dt*3);if(i<8&&r.jump>crash(i)-FLY){if(b.hit){const u=r.jump-b.hit;const f=1.1*b.s*SIZE+.5;b.stuck=true;b.yaw=u<.55?0:lerp(b.yaw,(i%2?1:-1)*1.25,.15);b.pitch=lerp(1.35,0,ease(clamp((u-.5)*2.5,0,1)));if(!i&&u>.5)b.x=lerp(b.x,-2.6,Math.min(1,dt*5));b.y=u<.55?b.y:Math.max(f,b.y-dt*Math.min(6,(u-.5)*11));b.z=z+1.45+(u>.55?Math.min(.5+(i%2)*1.0,(u-.55)*3):0);if(b.y<=f+.01){if(!b.thud){b.thud=true;sfx.flop();if(!i)sfx.birds();fx.puff(b.x,b.z,5)}fx.halo(b.x,1.3,b.z,r.t+i,.4)}return}
     {const k=clamp((r.jump-crash(i)+FLY)/FLY,0,1);b.x0=b.x0??b.x;b.z0=b.z0??b.z;b.y0=b.y0??b.y;const tx=[0,2.1,-2.1,3.4,-3.4,1.2,-1.3,4.3][i],ty=[1.7,2.3,2.6,1.7,2.0,4.0,4.2,3.1][i];b.x=lerp(b.x0,tx,k);b.y=lerp(b.y0,ty,k);b.z=lerp(b.z0,z+1.25,k*k);if(k==1){b.hit=r.jump;if(!i){shake(.7);rumble(1,260);fx.puff(0,z+1.2,16,{y:1.6,s:2.4,r:1.6,c:'#c9c6ea'})}b.y1=ty;fx.stars(b.x,b.y,b.z+.4,5);sfx.crash(i);if(i==7)sfx.rubble();shake(.3)}return}}
    if(r.in>.6&&i>=8){b.z-=dt*9;b.y+=dt*7;b.x+=Math.sign(b.x||1)*dt*4;b.hide=b.y>16;return}
    const a=b.i*2.4,x=(b.i%2?1:-1)*(4.2+(b.i*1.7%6))+Math.sin(r.t*1.4+b.i)*.8,y=2.4+(b.i%5)*.8+Math.sin(r.t*3+b.i)*.25,zz=(r.in?z+5:h.z+1)+(b.i%4)*1.1,q=Math.min(1,dt*2.8);b.x+=(x-b.x)*q;b.y+=(y-b.y)*q;b.z+=(zz-b.z)*q})}
 const e0=new THREE.Vector3,l0=new THREE.Vector3;let e1=new THREE.Vector3,l1=new THREE.Vector3;
 return{get active(){return!!(S&&S.run)},open,skip,draw:()=>S&&S.run&&show(r.bats),home,
  clear(){dark=0;$('flash').style.opacity=0;camp.g.visible=cave.g.visible=false;if(r&&r.dinner)scene.remove(r.dinner);for(const h of herd)for(const k in h)h[k].count=0;S=r=null;$('banner').classList.remove('mid');document.body.classList.remove('cut','run')},
  // everything visible once behind the curtain, so that nothing stutters later
  warm(on){if(on){r={t:0};S={run:r};if(!herd.length)bake();show(POSES.map((_,i)=>bat(i*3+(i&1),i<FLAPS?{ph:i/FLAPS+.01,x:i-5}:{st:'dive',t:i==FLAPS?0:1,stuck:i>FLAPS+1})))}else{show([]);S=r=null}for(const o of[camp,cave]){o.g.visible=on;o.g.position.set(0,0,-4)}},
  speed:()=>S.mode=='play'?h.state=='down'?0:5.6+1.5*r.lvl:S.mode=='cave'?r.close||r.in?0:7:0,
  mood:()=>S.mode=='cut'?r.scared?'hush':'cut':'play',
  step(dt){if(!r)return;if(dark>0)dim(dt);if(S.mode=='cut')film(dt);else if(S.mode=='play')chase(dt);else if(S.mode=='cave'||S.mode=='won')escaping(dt);else{r.t+=dt;r.lvl=1-r.left/T;flock(dt,false)}if(r){const z=S.mode=='cut'?FIRE.z:FIRE.z+S.at;camp.g.position.z=z;camp.g.visible=S.mode=='cut'||z<c.low+6;camp.update(r.t,r.fire||0,S.mode=='cut'?clamp((S.mt-2.2)/3.4,0,1)*(r.scared&&S.mt>WAKE+2?0:1):0);if(r.close)S.speed=0;const s=Math.ceil(r.left)||'';if($('clock').textContent!=s){$('clock').textContent=s;$('clock').classList.toggle('low',r.left<=10);$('clock').classList.remove('beat');void $('clock').offsetWidth;$('clock').classList.add('beat')}}},
  // returns how much the picture is still the one from above
  camera(eye,look,cam,above){const t=S.mt-.5,tall=cam.aspect<1.1,far=tall?1.75:Math.max(1,1.5/cam.aspect);
   if(S.mode=='cut'){const q=ease(clamp(t/WAKE,0,1)),k=ease(clamp((t-WAKE-.3)/1.1,0,1)),b=clamp((t-WAKE-1.6)/2,0,1);look.set(lerp(-3.1,lerp(-3.0,-2.4,k),q),lerp(1.45,2.5,k),FIRE.z);eye.set(lerp(-1.4,-2.2,q),lerp(lerp(2.6,2.1,q),1.5,k),FIRE.z-lerp(lerp(11.5,8.4,q),11.2,k)*far-b*1.5);return 0}
   const k=ease(clamp(((S.mode=='won'?9:0)+S.mt)/1.7,0,1)),z=S.at-r.caveD,close=r.in?1:0;r.cz=r.cz===undefined?h.z:lerp(r.cz,r.in?z+3.2:h.z,.09);l0.set(0,lerp(1.8,2.2,close),r.cz-5);e0.set(0,4.2,r.cz+13*far);above(e1,l1);eye.lerpVectors(e1,e0,k);look.lerpVectors(l1,l0,k);return Math.min(.99,1-k)}}}};
