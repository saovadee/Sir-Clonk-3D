// Before stage 9: the Queen is about to eat Sir Clonk's lunch, and then the door opens. 16 seconds, Skip jumps out.
'use strict';
const Intro={make(c){const{scene,sfx,fx}=c,V=(x,y,z)=>new THREE.Vector3(x,y,z),mix=(a,b,q)=>a+(b-a)*q,DZ=17,QZ=-14.6,TOP=1.62;
 let on=false,t=0,out=0,root=null,sway=[],L=[],queen,snack,basket,door,light,S,hz,said='',text;
 const LINES=[[4.7,7.4,'Queen Victoria Sponge','Mmm... one’s birthday lunch!'],[8.5,10.5,'Sir Clonk','That is MY lunch!'],[12.3,14.2,'Queen Victoria Sponge','OFF WITH HIM!']];
 const flat=(g,k,o={})=>new THREE.Mesh(g,new THREE.MeshBasicMaterial(Object.assign({color:new THREE.Color(k).convertSRGBToLinear()},o)));
 function put(k,x,z,s=1,y=TOP,yaw=0){const m=World.prop(k);m.position.set(x,y,z);m.scale.setScalar(s);m.rotation.y=yaw;root.add(m);return m}
 // everybody stands straight here: the camera is not above them
 function act(p){const d=p.d,b=Math.sin(d.b*5.6+d.i*1.3);p.B[p.ix.root].to[0]=0;p.k=24;
  if(p.name=='sponge'){p.faces=t>12.1?['eyes','angry','laugh']:t>7.7?['eyes','laugh']:t>4.6?['happy',t>7.1?'laugh':'sly']:['eyes','sly'];
   if(t>4.6&&t<7.8){const q=ease(clamp((t-4.6)/.6,0,1));p.r('armL',-1.45*q,-.25*q);p.r('armR',-1.45*q,.25*q);p.r('head',(t>6.9?.16:-.06)*q);p.hide.whisk=true}
   else if(t>12.2){const q=ease(clamp((t-12.2)/.18,0,1));p.hide.whisk=false;p.r('armR',(-2.0+Math.sin(t*22)*.12)*q,.5*q);p.r('armL',-.3*q,0,.9*q);p.r('head',.10*q,Math.sin(t*40)*.03)}else if(t>7.8){p.r('armL',-1.2,0,.5);p.r('armR',-1.2,0,-.5)}return}
  if(t<7.7){p.faces=['happy','laugh'];if('armL'in p.ix){p.r('armL',-.6-.5*b,0,.5);p.r('armR',-.6+.5*b,0,-.5)}p.r('body',0,0,b*.06)}
  else if(t<12.4){p.faces=['eyes'];p.s('eyes',1.12,1.18)}
  else p.faces=['eyes','angry','laugh']}
 // wallpaper, painted once: stripes with little crowns
 let paper;const wallpaper=()=>{if(paper)return paper;const v=document.createElement('canvas');v.width=v.height=256;const g=v.getContext('2d');g.fillStyle='#8a3763';g.fillRect(0,0,256,256);g.fillStyle='#7b2d58';g.fillRect(0,0,64,256);g.fillRect(128,0,64,256);g.fillStyle='#b0597f';for(const[x,y]of[[96,64],[224,192]]){g.beginPath();g.moveTo(x-20,y+14);g.lineTo(x-24,y-14);g.lineTo(x-10,y);g.lineTo(x,y-20);g.lineTo(x+10,y);g.lineTo(x+24,y-14);g.lineTo(x+20,y+14);g.fill()}for(const[x,y]of[[32,192],[160,64]]){g.beginPath();g.arc(x,y,7,0,7);g.fill()}paper=new THREE.CanvasTexture(v);paper.encoding=THREE.sRGBEncoding;paper.wrapS=paper.wrapT=THREE.RepeatWrapping;return paper};
 function room(){const H=17,X=15.2,Z0=-22,Z1=DZ+2.3,wall=(w,x,z,yaw)=>{const T=wallpaper().clone();T.needsUpdate=true;T.repeat.set(w/5,H/5);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,H),new THREE.MeshBasicMaterial({map:T}));m.position.set(x,H/2,z);m.rotation.y=yaw;root.add(m)},P=(k,x,y,z,yaw=0,s=1)=>{const m=put(k,x,z,s,y,yaw);m.children[0].castShadow=false;return m},cur=(k,x,y,z,yaw,s)=>{const m=P(k,x,y,z,yaw,s);sway.push({m,k:1,i:sway.length})};
  wall(X*2,0,Z0,0);wall(X*2,0,Z1,Math.PI);wall(Z1-Z0,-X,(Z0+Z1)/2,Math.PI/2);wall(Z1-Z0,X,(Z0+Z1)/2,-Math.PI/2);
  const top=flat(new THREE.PlaneGeometry(X*2,Z1-Z0),'#4b2348');top.rotation.x=Math.PI/2;top.position.set(0,H,(Z0+Z1)/2);root.add(top);
  P('throne',0,0,-19.4);cur('throncurtain',0,12.2,Z0+.5,0);P('pelmet',0,12.3,Z0+.7,0,1.4);
  for(const q of[-1,1]){P('bigwin',q*9.6,2.4,Z0+.05);cur('redcurtain',q*9.6,11,Z0+.45,0);P('pelmet',q*9.6,11.1,Z0+.6);
   for(const z of[-14,-1,12]){P('bigwin',q*(X-.05),4,z,-q*Math.PI/2);cur('redcurtain',q*(X-.45),12.6,z,-q*Math.PI/2);P('pelmet',q*(X-.6),12.7,z,-q*Math.PI/2)}
   for(const z of[-7.5,5.5])P('portrait',q*(X-.2),9.4,z,-q*Math.PI/2,1.15)}
  for(const[x,y,z]of[[-5.6,6.7,-13],[5.6,6.7,-13],[-6.4,5.7,12.5],[6.4,5.7,12.5]]){const m=P('lamp',x,y,z);sway.push({m,k:0,i:x+z})}}
 // the bang shakes the whole room: the curtains blow, the lamps swing
 function gust(){const a=t<7.7?0:Math.exp(-(t-7.7)*.75);for(const o of sway)if(o.k){o.m.rotation.x=(a*.16*Math.abs(Math.sin((t-7.7)*3.2+o.i*.4)))*-1;o.m.scale.x=1+Math.sin(t*1.3+o.i)*.008+a*Math.sin((t-7.7)*8+o.i)*.05}else{o.m.rotation.z=Math.sin(t*1.2+o.i)*.015+a*Math.sin((t-7.7)*3+o.i)*.16;o.m.rotation.x=a*Math.sin((t-7.7)*2.6)*.14}}
 function open(s){clear();S=s;on=true;t=out=0;said='';hz=S.hero.z;text=document.getElementById('credits');root=new THREE.Group;scene.add(root);S.mode='cut';S.mt=0;S.speed=0;document.body.classList.remove('playing');document.body.classList.add('cut');
  sway=[];room();put('longtable',0,-5.4,1,0);
  for(const[k,x,z,h]of[['cupcake',-.6,.2,.8],['jelly',.7,-.6,.8],['donuts',-.6,-1.9,.75],['macs',.75,-2.4,.75],['tower',-.85,-4.1,.6],['cupmint',-.9,-5.6,.75],['jelly',.8,-6,.8],['donuts',-.7,-7.5,.75],['sweets',.1,-1.2,.8],['sweets',.2,-6.9,.8],['sweets',.7,-9.4,.8]])put(k,x,z,h);
  // the door behind him, with the light of the corridor in it
  const g=put('fgate',0,DZ,1,0,Math.PI);light=flat(new THREE.CircleGeometry(4.1,30),'#fff3c4');light.position.set(0,4.2,DZ+.25);light.rotation.y=Math.PI;const lb=flat(new THREE.PlaneGeometry(8.2,4.4),'#fff3c4');lb.position.set(0,-2.1,0);light.add(lb);light.visible=false;root.add(light);
  door=World.doors(scene);door.group.position.set(0,0,DZ);door.group.rotation.y=Math.PI;door.group.visible=true;
  const who=(k,skin,s,x,z,yaw,i)=>{const p=new Puppet(k,skin||undefined,s);p.d={i,b:0};p.extra=act;p.play('idle');p.group.position.set(x,0,z);p.group.rotation.y=yaw;scene.add(p.group);L.push({p,x,z,yaw,yaw0:yaw,i});return p};
  queen=who('sponge','',1.45,0,QZ,0,0);[['rocky','milk',1.15,-3.4,-8.6],['fizz','cherry',1.1,3.3,-8.8],['frank','classic',1.15,-3.8,-5],['rocky','white',1.1,3.5,-5.2],['fizz','lime',1.1,-3.3,-1.6],['frank','hot',1.15,3.8,-1.5]].forEach(([k,s,z,x,d],i)=>who(k,s,z,x,d,x<0?Math.PI/2:-Math.PI/2,i+1));
  basket=World.thing('basket');basket.scale.setScalar(1.15);basket.position.set(-1.45,TOP,-10.7);root.add(basket);snack=World.prop('sandwich');snack.position.set(0,TOP+.4,-10.9);root.add(snack);
  const h=S.hero;h.p.play('idle',1);h.p.show(['shield'],false);h.p.group.visible=false}
 function step(dt){if(!on||!dt)return;const was=t,at=x=>was<x&&t>=x;t+=dt;const h=S.hero,g=h.p.group;
  if(out){out+=dt;if(out>.55)end();return}
  // the sandwich: out of the basket, up to her mouth, and down again when the door bangs
  {const a=ease(clamp((t-4.7)/.9,0,1)),n=ease(clamp((t-6.7)/.6,0,1)),f=clamp((t-11.3)/.38,0,1);snack.position.set(mix(-1.45,0,a),mix(mix(TOP+.5,4.75,a),TOP+.22,f*f),mix(-10.9,mix(-12.15,-12.5,n),a)+f*1.3);snack.rotation.set(.35*a*(1-f),0,f>0&&f<1?f*5:Math.sin(t*3)*.05*(1-f))}
  if(at(4.75))sfx.clear();if(at(6.8))sfx.charge();
  gust();if(at(7.7)){sfx.doorbang();c.shake(1);c.rumble(1,350);light.visible=true;g.visible=true;for(let i=0;i<22;i++)fx.add({x:rnd(-5,5),y:rnd(.2,3),z:DZ-1.5,vx:rnd(-5,5),vy:rnd(0,4),vz:rnd(-7,-1),r:rnd(.2,.6),life:rnd(.5,1),c:i%2?'#fff3e0':'#ffd3b4'})}
  {const q=t<7.7?0:1-Math.exp(-(t-7.7)*13)*Math.cos((t-7.7)*17);door.L.rotation.y=-q*1.75;door.R.rotation.y=q*1.75}
  if(at(8.45)){h.p.play('raise',1);sfx.swing()}if(at(9.0)){const p=h.p.at('sword');fx.stars(p.x,p.y+2.2,p.z,12,'#ffffff')}
  if(at(10.75)){sfx.squeak();c.shake(.05)}if(at(11.65)){sfx.splat();fx.puff(0,-11.2,6,{y:TOP+.2,s:.8,c:'#ffffff'})}
  if(at(12.2)){basket.visible=snack.visible=false;queen.rage=true;sfx.horn();sfx.granny();c.shake(.5);c.rumble(.8,300);for(let i=0;i<16;i++)fx.add({x:rnd(-1,1),y:6,z:QZ,vx:rnd(-3,3),vy:rnd(2,6),r:rnd(.12,.3),g:3,life:.8,c:i%2?'#ffb52e':'#ffe05c'})}
  if(at(14.2)){sfx.bark();sfx.stomp();h.p.play('raise',1)}if(at(14.7))sfx.charge();if((t>14.2)&&(t*7|0)!=(was*7|0))sfx.step();
  g.position.set(0,0,t<14.2?DZ-2.6:9);g.rotation.y=Math.PI;
  for(const o of L){const p=o.p,q=p.group,d=p.d;d.b=t;if(p!=queen){let yaw=o.yaw0,y=t<7.7?Math.abs(Math.sin(t*5.6+d.i))*.22:0;if(t>=10.6){const k=ease(clamp((t-10.6-d.i*.05)/.16,0,1));yaw=o.yaw0*(1-k);y=Math.sin(k*Math.PI)*.35}
    if(t>12.5&&t<14.2)y=Math.abs(Math.sin(t*9+d.i))*.25;if(t>=14.2){const r=t-14.2;p.play(p.name=='frank'?'run':'walk');q.position.set(o.x*(1+.12*r),0,-8+(o.z+8.8)*.55+r*(p.name=='frank'?8.2:6.6))}else q.position.y=y;q.rotation.y=yaw}p.update(dt)}
  if(t>=14.2&&t-dt<14.2)for(const o of L)if(o.p==queen)o.p.group.position.z=QZ+1;
  const n=LINES.find(a=>t>=a[0]&&t<a[1]),k=n?n[3]:'';if(k!=said){said=k;if(!n)text.className='small';else{text.innerHTML='';const x=document.createElement('b'),y=document.createElement('span');x.textContent=n[2];y.textContent=n[3];text.append(x,y);text.className='small';void text.offsetWidth;text.className='small on'}}
  if(t>16)skip()}
 function skip(){if(!on||out)return;out=.001;text.className='small';document.getElementById('dark').classList.add('on')}
 function end(){const s=S;clear();const h=s.hero;h.p.group.position.set(h.x,0,hz);h.p.group.rotation.y=h.face;h.p.group.visible=true;setTimeout(()=>document.getElementById('dark').classList.remove('on'),60);c.done()}
 function camera(eye,look){const W=clamp(1.5/c.cam.aspect,1,2.6),A=(ex,ey,ez,lx,ly,lz,f)=>{eye.set(ex,ey,ez);look.set(lx,ly,lz);const v=c.cam.aspect<1.1?Math.min(70,f*1.25):f;if(c.cam.fov!=v){c.cam.fov=v;c.cam.updateProjectionMatrix()}};for(const o of S.chests)o.g.visible=false;
  if(t<4.5){const q=ease(clamp(t/4.4,0,1));A(mix(3.6,.9,q),mix(4.2,4.9,q)-Math.sin(q*Math.PI)*.4,mix(8.5,-3.6,q),0,mix(1.6,3.3,q),mix(-3,QZ,q),42)}
  else if(t<7.7){const q=(t-4.5)/3.2;A(mix(1.2,.5,q),4.4,mix(-4.6,-6.0,ease(q))+(W-1)*2,0,3.7,QZ,38)}
  else if(t<10.6){const q=ease(clamp((t-7.7)/2.7,0,1));A(mix(-1.6,-.7,q),mix(1.0,1.5,q),mix(3.2,7.4,q)-(W-1)*1.5,0,mix(3.0,1.9,q),DZ-1,40)}
  else if(t<12.2)A(mix(.6,0,(t-10.6)/1.6),6.6,mix(7.2,6.2,(t-10.6)/1.6)+(W-1)*6,0,1.6,-7,42);
  else if(t<14.2){const q=ease(clamp((t-12.2)/.35,0,1));A(-.9,3.4,mix(-5.2,-7.2,q)+(W-1)*.8,0,3.6,QZ,42)}
  else{const q=ease(clamp((t-14.2)/1.8,0,1));A(mix(2.2,2.8,q)/W,mix(3.0,4.0,q),mix(15.6,16.4,q),.9/W,1.6,2,42)}return 0}
 function clear(){if(!on)return;on=false;for(const o of L)scene.remove(o.p.group);L=[];scene.remove(root);scene.remove(door.group);root=null;document.body.classList.remove('cut');if(text)text.className='';c.fit()}
 // the party sounds far away; then nobody makes a sound; then it all starts
 return{open,step,skip,camera,clear,mood:()=>t<7.3?'pause':t<12.2?'hush':'play',get on(){return on},get t(){return t}}}};
