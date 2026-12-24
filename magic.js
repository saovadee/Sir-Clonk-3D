// Magic, paid for with coins (COST for the first, twice that for the second, and so on): thunder, a small tornado, a ghost army, and breath of fire.
'use strict';
const Spells=(()=>{
 const svg=d=>`<svg viewBox="0 0 24 24" stroke="#2a2142" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`;
 const COST=50,LIST=[
  {name:'Thunder',icon:svg('<path fill="#ffd21f" d="M14 2 5 13h6l-2 9 10-12h-6z"/>')},
  {name:'Tornado',icon:svg('<path fill="#a9dcf5" d="M3 4h18l-2 4H5zM6 10h12l-2 4H8zM9 16h6l-3 6z"/>')},
  {name:'Ghost army',icon:svg('<path fill="#fff" d="M4 21V11a8 8 0 0 1 16 0v10l-3-2-2.500 2-2.500-2-2.500 2L7 19z"/><path d="M9.500 10v2M14.500 10v2"/>')},
  {name:'Breath of fire',icon:svg('<path fill="#ff7a2a" d="M12 2c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-4 2.500-7 2 1 2.500 2 2.500 3 2-2 2-6 2-9z"/><path fill="#ffe05c" stroke="none" d="M12 21a3.500 3.500 0 0 1-3.500-3.500c0-2 2-3 3.500-5 1.500 2 3.500 3 3.500 5A3.500 3.500 0 0 1 12 21z"/>')}];
 function make(scene,g){
  const {fx,SIDE}=g,V=new THREE.Object3D,C=new THREE.Color,put=o=>{o.visible=false;scene.add(o);return o};
  // bolts are drawn over everything, or the captain would hide them
  const bolts=[0,1,2,3,4].map(()=>{const b=put(World.thing('bolt',false));b.traverse(m=>{if(!m.isMesh)return;const ink=m.material.side===THREE.BackSide;m.material=ink?Look.ink():Look.body();m.material.depthTest=m.material.depthWrite=false;m.material.transparent=true;m.renderOrder=ink?12:13});return b});
  const ghosts=Array.from({length:12},()=>put(World.thing('ghost')));
  const twister=put(new THREE.Group),rings=Array.from({length:7},(_,i)=>{const r=World.thing('ring');twister.add(r);return r});
  // fire: big dark balls below, bright ones on top, so it looks painted
  const N=170,fire=[0,1].map(()=>{const m=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,7),new THREE.MeshBasicMaterial,N);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3).fill(1),3);m.frustumCulled=false;m.count=0;scene.add(m);return m}),flames=[];
  const HOT=['#ffcf3a','#ff9a2a','#f2542d','#b32c3a'].map(c=>new THREE.Color(c).convertSRGBToLinear()),CORE=['#ffffff','#fff3a0','#ffd23a','#ff8a2a'].map(c=>new THREE.Color(c).convertSRGBToLinear());
  let now=null,t=0,n=0;const live=()=>g.S.foes.filter(e=>e.state!='dead'),pick=(a,f,c)=>C.copy(a[Math.min(3,f*4|0)]);
  const eat=(x,z,r)=>{const D=g.S.darts;for(let i=D.length-1;i>=0;i--)if(Math.hypot(D[i].x-x,D[i].z-z)<r){fx.puff(D[i].x,D[i].z,2,{y:.9});D.splice(i,1)}};
  const START=[
   ()=>{for(const b of bolts)b.life=0},
   ()=>{const h=g.S.hero;Object.assign(twister,{px:h.x,pz:h.z-2.5,next:0});SND.sfx.wind()},
   ()=>{SND.sfx.ghosts();ghosts.forEach((o,i)=>{const row=i%6-2.5;Object.assign(o,{px:row*2.7+(i>5?1.2:-.2),pz:g.low+1.5+(i>5?2.6:0)+Math.abs(row)*.5,met:new Set,w:rnd(0,6),gone:0})})},
   ()=>{SND.sfx.burp();g.fx.puff(g.S.hero.x,g.S.hero.z-.6,8,{y:2,c:'#6b6480'})}];
  const STEP=[
   // five bolts, each on a random enemy (or a random spot)
   dt=>{if(n<5&&t>.25+n*.3){const L=live().filter(e=>e.z>g.top+.5),e=L[Math.random()*L.length|0],b=bolts[n++],x=e?e.x+(e.chief?rnd(-1.5,1.5):0):rnd(-SIDE,SIDE),z=e?e.z+(e.chief?1.7:0):rnd(g.top+3,g.S.hero.z-3),big=e&&e.chief?1.45:1;b.position.set(x,0,z);b.rotation.set(-.3,0,rnd(-.12,.12));b.life=.46;b.scale.set((e&&e.chief?1.7:1)*1.1,big*.9,1);if(e&&e.chief){fx.stars(x,5.5,z,16,'#ffffff');fx.stars(x,4,z,12,'#ffe95c')}SND.sfx.thunder();g.shake(.34);fx.stars(x,.8,z,12,'#ffe95c');fx.puff(x,z,10,{s:2.6,c:'#fff3b0'});for(let i=0;i<7;i++)fx.add({x:x+rnd(-1.7,1.7),y:8.8+rnd(-.3,.6),z:z-2.6+rnd(-.5,.5),r:rnd(.7,1.15),life:.5,c:i%2?'#8b86a8':'#6b6480'});for(const f of live())if(Math.hypot(f.x-x,f.z-z)<2.1+f.r)g.hit(f,f.chief?9:12);eat(x,z,2.6)}
    for(const b of bolts){b.life=(b.life||0)-dt;b.visible=b.life>0&&!(b.life<.31&&b.life>.26)}return t>2.2},
   // walks from enemy to enemy, pulls them in, swallows what they throw
   dt=>{const o=twister,L=live().sort((a,b)=>Math.hypot(a.x-o.px,a.z-o.pz)-Math.hypot(b.x-o.px,b.z-o.pz)),e=L[0],k=Math.min(1,t*3,(6.2-t)*3);const tx=e?e.x:Math.sin(t*1.4)*5,tz=e?e.z+(e.chief?2.9:0):g.top*.45,d=Math.hypot(tx-o.px,tz-o.pz)||1,v=Math.min(6.5*dt,d);o.px+=(tx-o.px)/d*v;o.pz+=(tz-o.pz)/d*v;
    o.visible=k>0;o.position.set(o.px,0,o.pz);o.scale.setScalar(Math.max(.01,k));rings.forEach((r,i)=>{const w=.42+i*.21;r.position.set(Math.sin(t*5+i*.7)*.09*i,.25+i*.62,Math.cos(t*4+i*.7)*.09*i);r.rotation.set(Math.sin(t*6+i)*.12,-t*(15-i)-i,0);r.scale.set(w,1.15,w)});
    if(Math.random()<dt*30)fx.puff(o.px,o.pz,2,{s:2,c:'#e8d3ac'});eat(o.px,o.pz,2.6);
    for(const f of L){const q=Math.hypot(f.x-o.px,f.z-o.pz);if(!f.chief&&q<4.2){f.x+=(o.px-f.x)*dt*3;f.z+=(o.pz-f.z)*dt*3}}
    o.next-=dt;if(o.next<=0){o.next=.22;for(const f of L)if(Math.hypot(f.x-o.px,f.z-o.pz)<1.5+f.r+(f.chief?1:0)){g.hit(f,f.chief?3:2);fx.stars(f.x,1.6,f.z,2,'#d8f3ff')}}
    if(t>2.8&&!n){n=1;SND.sfx.wind()}return t>6.2},
   // two rows of ghosts sweep up the road
   dt=>{let left=0;for(const o of ghosts){if(o.gone){o.visible=false;continue}left++;o.pz-=(7.5+Math.sin(o.w)*1)*dt;const e=live().filter(f=>!o.met.has(f)&&f.z<o.pz+1).sort((a,b)=>Math.abs(a.x-o.px)+Math.abs(a.z-o.pz)*.3-Math.abs(b.x-o.px)-Math.abs(b.z-o.pz)*.3)[0];if(e&&Math.abs(e.x-o.px)<4)o.px+=clamp(e.x-o.px,-1,1)*3*dt;const y=.35+Math.sin(t*5+o.w)*.25;o.visible=true;o.position.set(o.px+Math.sin(t*3+o.w)*.3,y,o.pz);o.rotation.set(-.55,Math.sin(t*4+o.w)*.4,Math.sin(t*5+o.w)*.12);o.scale.setScalar(1.25);
     if(Math.random()<dt*5)fx.puff(o.px,o.pz+.6,1,{y:.6,c:'#d9e9ff'});eat(o.px,o.pz,1.3);for(const f of live())if(!o.met.has(f)&&Math.hypot(f.x-o.px,f.z-o.pz)<.8+f.r){o.met.add(f);g.hit(f,f.chief?9:8);fx.stars(f.x,1.8,f.z,4,'#d9c2ff');if(f.chief){o.gone=1;fx.puff(o.px,o.pz,8,{s:2,c:'#ffffff'})}}
     if(o.pz<g.top-2)o.gone=1}return!left||t>7},
   // the chick on his helmet had something spicy
   dt=>{const h=g.S.hero,on=t>.35&&t<3.6&&h.state!='down';if(on){n-=dt;if(n<=0){n=.1;for(const f of live()){const dz=h.z-f.z;if(dz>-.5&&dz<19&&Math.abs(f.x-h.x)<1.3+dz*.26+f.r*.6)g.hit(f,f.chief?5:3)}const D=g.S.darts;for(let i=D.length-1;i>=0;i--){const dz=h.z-D[i].z;if(dz>-.5&&dz<17&&Math.abs(D[i].x-h.x)<1.4+dz*.26)D.splice(i,1)}g.shake(.14);SND.sfx.fire()}
     for(let i=0;i<Math.ceil(dt*170);i++)if(flames.length<N){const a=rnd(-.27,.27);flames.push({x:h.x+rnd(-.15,.15),y:2.3,z:h.z-.9,vx:Math.sin(a)*19+h.vx*.3,vz:-Math.cos(a)*rnd(16,21),vy:rnd(-1.8,-.4),t:0,L:rnd(.55,.95),r:rnd(.75,1.25)})}}
    return t>4.6}];
  const burn=dt=>{let k=0;for(let i=flames.length-1;i>=0;i--){const p=flames[i];p.t+=dt;if(p.t>p.L){flames.splice(i,1);continue}p.x+=p.vx*dt;p.z+=p.vz*dt;p.y=Math.max(.7,p.y+p.vy*dt);const f=p.t/p.L,r=p.r*(.3+1.1*Math.sqrt(f))*(f>.7?(1-f)/.3:1);V.rotation.set(0,0,0);V.position.set(p.x,p.y,p.z);V.scale.setScalar(Math.max(.01,r));V.updateMatrix();fire[0].setMatrixAt(k,V.matrix);fire[0].setColorAt(k,pick(HOT,f));V.position.y+=r*.75;V.scale.setScalar(Math.max(.01,r*.62));V.updateMatrix();fire[1].setMatrixAt(k,V.matrix);fire[1].setColorAt(k++,pick(CORE,f))}
   for(const m of fire){m.count=k;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true}};
  const hide=()=>{for(const o of[...bolts,...ghosts,twister])o.visible=false};
  return{busy:()=>now!==null,cast(k){now=k;t=0;n=0;START[k]()},step(dt){if(dt&&(now!==null||flames.length)){if(now!==null){t+=dt;if(g.S.mode!='play'||STEP[now](dt)){now=null;hide()}}burn(dt)}},clear(){now=null;flames.length=0;burn(0);hide()},
   warm(on){for(const o of[...bolts,...ghosts,twister]){o.visible=on;o.position.set(0,0,-4)}if(!on)hide()}}}
 return{LIST,COST,make}})();
