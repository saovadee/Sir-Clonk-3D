// The cast: how the characters look (soft toon light, ink outline) and how they move.
// A character is one mesh whose parts hang on bones, so he costs two drawings: himself and his outline.
'use strict';
const INK=0x2a2142,TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,rnd=(a,b)=>a+Math.random()*(b-a),ease=t=>t*t*(3-2*t);
// values over time: kf(t,[[0,a],[.2,b],...])
const kf=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return lerp(K[i-1][1],K[i][1],ease((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K[K.length-1][1]};

const Look=(()=>{
 const n=64,d=new Uint8Array(n*4);for(let i=0;i<n;i++){const t=i/(n-1),v=lerp(.34,1,ease(clamp((t-.40)/.24,0,1)));d[i*4]=v*250;d[i*4+1]=v*250;d[i*4+2]=Math.min(255,v*250+(1-v)*26);d[i*4+3]=255}
 const ramp=new THREE.DataTexture(d,n,1,THREE.RGBAFormat);ramp.minFilter=ramp.magFilter=THREE.LinearFilter;ramp.needsUpdate=true;
 // body colour comes from the painted corners. wind: the top of the thing sways
 function body(o={}){const u={flash:{value:0},time:Look.time},m=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp,skinning:!!o.skinning,map:o.map||null,side:o.side||THREE.FrontSide});if(o.map)m.vertexColors=false;m.userData.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
   s.vertexShader='varying float vGl;uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGl='+(o.map?'0.':'uv.y')+';'+(o.wind?WIND:''));
   s.fragmentShader='varying float vGl;uniform float flash;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
    vec3 V=normalize(vViewPosition),N=normalize(normal);
    #if NUM_DIR_LIGHTS > 0
    vec3 H=normalize(V+directionalLights[0].direction);float sp=pow(max(dot(N,H),0.),60.);outgoingLight+=smoothstep(.35,.6,sp)*vGl*.55;
    #endif
    ${o.map?'':'float rim=pow(1.-max(dot(N,V),0.),3.)*(.5+.5*N.y);outgoingLight+=rim*vec3(.20,.22,.26);'}
    outgoingLight=mix(outgoingLight,vec3(1.),flash);
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );`)};
  m.customProgramCacheKey=()=>'body'+!!o.wind+!!o.map;return m}
 const WIND='\n#ifdef USE_INSTANCING\nfloat wx=instanceMatrix[3].x*.7+instanceMatrix[3].z;transformed.x+=sin(time*1.8+wx)*.05*transformed.y*transformed.y*.35;\n#endif\n';
 function ink(o={}){const m=new THREE.MeshBasicMaterial({color:new THREE.Color(INK).convertSRGBToLinear(),side:THREE.BackSide,skinning:!!o.skinning});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{time:Look.time});s.vertexShader='attribute vec3 smoothN;uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(o.wind?WIND:'')+'transformed+=smoothN*uv.x*.128;')};
  m.customProgramCacheKey=()=>'ink'+!!o.wind;return m}
 // the outline needs normals without breaks at hard edges
 function smoothNormals(g){const p=g.attributes.position,n=g.attributes.normal,M=new Map,out=new Float32Array(p.count*3),K=i=>Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3);
  for(let i=0;i<p.count;i++){const k=K(i);let v=M.get(k);if(!v)M.set(k,v=[0,0,0]);v[0]+=n.getX(i);v[1]+=n.getY(i);v[2]+=n.getZ(i)}
  for(let i=0;i<p.count;i++){const v=M.get(K(i)),l=Math.hypot(...v)||1;out[i*3]=v[0]/l;out[i*3+1]=v[1]/l;out[i*3+2]=v[2]/l}g.setAttribute('smoothN',new THREE.BufferAttribute(out,3))}
 // only the parts that have an outline
 function inkOnly(g){const o=new THREE.BufferGeometry;for(const k in g.attributes)if(k!='color'&&k!='normal')o.setAttribute(k,g.attributes[k]);const uv=g.attributes.uv,ix=[],I=g.index,n=I?I.count:uv.count;for(let i=0;i<n;i+=3){const a=I?I.getX(i):i;if(uv.getX(a)>.02)ix.push(a,I?I.getX(i+1):i+1,I?I.getX(i+2):i+2)}o.setIndex(ix);return o}
 return{time:{value:0},body,ink,smoothNormals,inkOnly}})();

// ---- models ----
const Cast={};
function loadCast(){return Promise.all(Object.entries(window.MODELS).filter(m=>m[1]).map(([name,b64])=>new Promise((ok,no)=>{
 const b=atob(b64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);window.MODELS[name]=null;
 new THREE.GLTFLoader().parse(u.buffer,'',gl=>{try{let m;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isSkinnedMesh)m=o});
  const g=m.geometry,c=g.attributes.color,f=new Float32Array(c.count*3),k=c.normalized?{Uint8Array:255,Uint16Array:65535}[c.array.constructor.name]:1;for(let i=0;i<c.count;i++){f[i*3]=c.getX(i)/k;f[i*3+1]=c.getY(i)/k;f[i*3+2]=c.getZ(i)/k}
  g.setAttribute('color',new THREE.BufferAttribute(f,3));Look.smoothNormals(g);let light=null;if(g.attributes.uv2){light=g.attributes.uv2;delete g.attributes.uv2;shade(f,light)}
  const bones=m.skeleton.bones.map(b=>{const isB=b.parent&&b.parent.isBone;return{name:b.name,up:isB?m.skeleton.bones.indexOf(b.parent):-1,p:b.position.clone(),q:b.quaternion.clone(),pw:b.parent.getWorldQuaternion(new THREE.Quaternion)}});
  Cast[name]={light,g,ink:Look.inkOnly(g),bones,inv:m.skeleton.boneInverses,skins:{}};ok()}catch(e){no(e)}},no)})))}
// painted light from sculpt.py: soft shadow in the corners, worn light edges, red cheeks
function shade(f,L){if(!L.flat)L.flat=f.slice();for(let i=0;i<L.count;i++){const a=clamp(L.getX(i),0,1),e=L.getY(i)-.5,h=Math.max(0,EDGE*e)*.55,b=Math.max(0,-EDGE*e)*2,k=i*3;for(let j=0;j<3;j++){const s=[.46,.36,.58][j],c=f[k+j]*(s+(1-s)*a)*(1-[0,.40,.34][j]*b);f[k+j]=c+(1-c)*h}}}
const EDGE=-1;
// other colours for the same model. how: {from:to} for flat colours, or {hue,sat,light} to turn all greens
function reskin(name,skin,how){const C=Cast[name],only=how.only&&C.bones.findIndex(b=>b.name==how.only),SI=C.g.attributes.skinIndex,g=C.g.clone(),a=g.attributes.color=C.g.attributes.color.clone(),_f=C.light&&a.array.set(C.light.flat),c=new THREE.Color,h={};
 const T=how.swap&&Object.entries(how.swap).map(([f,t])=>[new THREE.Color(f).convertSRGBToLinear(),new THREE.Color(t).convertSRGBToLinear()]);
 for(let i=0;i<a.count;i++){if(how.only&&SI.getX(i)!=only)continue;c.fromArray(a.array,i*3);if(how.fur){if(c.b>.7&&c.b-c.r>.04&&c.g>c.r&&c.g>.5){c.r*=how.fur[0];c.g*=how.fur[1];c.toArray(a.array,i*3)}continue}if(T){for(const[f,t]of T)if(Math.abs(f.r-c.r)+Math.abs(f.g-c.g)+Math.abs(f.b-c.b)<.02){t.toArray(a.array,i*3);break}}
  else{c.convertLinearToSRGB().getHSL(h);if(h.h>.2&&h.h<.45&&h.s>.25){c.setHSL(how.hue,clamp(h.s*how.sat,0,1),clamp(h.l*how.light,0,.95)).convertSRGBToLinear().toArray(a.array,i*3)}}}
 if(C.light)shade(a.array,C.light);
 for(const k in C.g.attributes)if(k!='color')g.attributes[k]=C.g.attributes[k];g.index=C.g.index;C.skins[skin]=g}

const _q=new THREE.Quaternion,_e=new THREE.Euler,_v=new THREE.Vector3;
class Puppet{
 constructor(name,skin,scale=1){const C=Cast[name];this.name=name;this.C=C;this.group=new THREE.Group;this.body=Look.body({skinning:true});this.scale=scale;
  this.B=C.bones.map(b=>{const o=new THREE.Bone;o.position.copy(b.p);o.quaternion.copy(b.q);return{o,p0:b.p,q0:b.q,pw:b.pw,pi:b.pw.clone().invert(),cur:[0,0,0,0,0,0,1,1,1],to:[0,0,0,0,0,0,1,1,1]}});
  this.ix={};C.bones.forEach((b,i)=>{this.ix[b.name]=i;b.up<0?this.group.add(this.B[i].o):this.B[b.up].o.add(this.B[i].o)});
  this.skel=new THREE.Skeleton(this.B.map(b=>b.o),C.inv);const I=new THREE.Matrix4;
  for(const[g,m]of[[C.skins[skin]||C.g,this.body],[C.ink,Look.inkSkin||(Look.inkSkin=Look.ink({skinning:true}))]]){const s=new THREE.SkinnedMesh(g,m);s.bind(this.skel,I);s.frustumCulled=false;if(m===this.body)s.castShadow=true;this.group.add(s)}
  this.group.scale.setScalar(scale);this.t=0;this.clip='idle';this.k=18;this.face='';this.hide={};this.life=rnd(0,9)}
 // turn a bone around the character's own axes: x nods forward, y turns left, z tips to his right
 r(n,x=0,y=0,z=0){const a=this.B[this.ix[n]].to;a[0]+=x;a[1]+=y;a[2]+=z}
 m(n,x=0,y=0,z=0){const a=this.B[this.ix[n]].to;a[3]+=x;a[4]+=y;a[5]+=z}
 s(n,w=1,h=1){const a=this.B[this.ix[n]].to;a[6]*=w;a[7]*=h;a[8]*=w}
 play(c,again){if(this.clip!=c||again){this.clip=c;this.t=0}return this}
 show(names,on){for(const n of names)this.hide[n]=!on}
 update(dt){this.t+=dt;this.life+=dt;for(const b of this.B){const a=b.to;a[0]=a[1]=a[2]=a[3]=a[4]=a[5]=0;a[6]=a[7]=a[8]=1}
  this.k=18;Clips[this.name](this,this.t,this.life);if(this.extra)this.extra(this);
  const k=1-Math.exp(-dt*this.k);this.B.forEach((b,i)=>{const c=b.cur,a=b.to,n=this.C.bones[i].name,snap=n in FACES||this.hide[n]!==undefined;for(let j=0;j<9;j++)c[j]=snap?a[j]:lerp(c[j],a[j],k);
   if(n in FACES||this.hide[n])if(this.hide[n]||!this.faces.includes(n))c[6]=c[7]=c[8]=.0001;
   b.o.quaternion.copy(b.pi).multiply(_q.setFromEuler(_e.set(c[0],c[1],c[2]))).multiply(b.pw).multiply(b.q0);
   b.o.position.copy(b.p0).add(_v.set(c[3],c[4],c[5]).applyQuaternion(b.pi));b.o.scale.set(c[6],c[7],c[8])})}
 // where a bone is in the world
 at(n,out=new THREE.Vector3){return this.B[this.ix[n]].o.getWorldPosition(out)}
}
const FACES={eyes:1,happy:1,dizzy:1,ouch:1,sly:1,laugh:1,smile:1,angry:1};
const blink=l=>(l%3.7)<.12||(l%3.7>.3&&l%3.7<.38&&l%7<3.7)?.12:1;
// tumbling around the middle of the body, not around the feet
const tumble=(p,a,h,lift=0)=>{p.r('root',a);p.m('root',0,h-h*Math.cos(a)+lift,-h*Math.sin(a))};

// ---- moves: each clip says where every bone should be at time t ----
const Clips={
 clonk(p,t,l){const c=p.clip;p.faces=['eyes'];const b=blink(l);p.s('eyes',1,b);
  // he breathes; Nugget the chick bobs along
  p.r('head',0,0,Math.sin(l*1.7)*.012);p.r('plume',Math.sin(l*2.1)*.05);p.m('chick',0,Math.abs(Math.sin(l*3))*.03);
  const walk=(w,a,lean,hop)=>{const s=Math.sin(l*w),q=Math.cos(l*w);p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.10*a,0);p.m('legR',0,Math.max(0,-q)*.10*a,0);p.m('root',0,Math.abs(s)*hop,0);p.r('root',lean,0,q*.045);p.r('body',0,s*.13);p.r('head',-lean*.6,-s*.10,-q*.05);p.r('armR',s*a*.5,.25);p.r('armL',-s*a*.4,-.1);p.r('plume',.15+Math.abs(s)*.22);p.m('chick',0,Math.abs(q)*.09)};
  if(c=='idle'){p.k=11;p.m('body',0,Math.sin(l*2.4)*.012,0);p.s('body',1,1+Math.sin(l*2.4)*.012);p.r('armR',Math.sin(l*2.4)*.05,.12);p.r('armL',-Math.sin(l*2.4+.5)*.04,-.08);if(l%9>7.6){const q=Math.sin((l%9-7.6)/1.4*Math.PI);p.r('head',0,Math.sin((l%9-7.6)*4.5)*.35*q)}}
  else if(c=='walk')walk(10.5,.62,.05,.06);
  else if(c=='run'){walk(16,1.0,.27,.13);p.r('sword',0,0,.5);p.r('armR',.5)}
  // march up the road and throw swords: legs and arm work on their own. p.go: how fast he walks, p.thr: seconds since the last throw
  else if(c=='march'){p.k=30;const g=p.go,s=Math.sin(l*(9+g*4)),q=Math.cos(l*(9+g*4)),a=.45+g*.35;p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.1);p.m('legR',0,Math.max(0,-q)*.1);p.m('root',0,Math.abs(s)*.07);p.r('root',.08+g*.08,0,q*.05);p.r('head',-.05,0,-q*.05);p.r('plume',.1+Math.abs(s)*.2);p.m('chick',0,Math.abs(q)*.09);p.r('armL',-s*.2,-.1);
   const t2=p.thr;if(t2<.24){const u=kf(t2,[[0,.15],[.09,.5],[.24,-1.7]]);p.r('armR',u,1.35);p.r('sword',0,0,1.4);p.r('body',.1,t2<.12?.3:-.12);if(t2<.12)p.s('sword',.02,.02)}else p.r('armR',s*.3,.2)}
  else if(c=='raise'){p.k=22;const q=kf(t,[[0,0],[.18,-.35],[.42,1],[2,1]]),up=Math.max(0,q);p.s('root',1,1+.07*q);p.r('armR',-.35*up,.1,-1.02*up);p.m('armR',-.26*up,.16*up);p.r('sword',0,0,1.12*up);p.s('sword',1+.25*up,1+.25*up);p.r('head',-.22*up);p.r('body',-.08*up,.12*up);p.r('armL',.2*up,.3*up);p.m('chick',0,Math.max(0,Math.sin((t-.4)*7))*(t<.85?.3:0));p.faces=t>.35?['happy','ouch']:['eyes']}
  // stage 3: asleep on his back, up like a shot, and away with his arms in the air
  else if(c=='sleep'){p.k=14;const q=Math.sin(l*1.9);p.s('eyes',1,.10);p.r('root',-1.5);p.m('root',0,.60,.7);p.s('body',1+.03*q,1+.02*q);p.r('body',0,.55);p.r('head',0,.75,Math.sin(l*.95)*.05);p.r('armR',.15,0,-.12);p.r('armL',.15,0,.12);p.r('legL',-.08,0,.16);p.r('legR',-.08,0,-.16);p.r('chick',1.45);p.m('chick',0,.15+q*.05,.9)}
  else if(c=='wake'){p.k=40;p.faces=['eyes','ouch'];p.s('eyes',1.22,1.25);const q=ease(clamp(t/.26,0,1)),j=t<.5?Math.sin(clamp(t/.5,0,1)*Math.PI):0,z=Math.sin(l*52)*.035;p.r('root',-1.5*(1-q));p.m('root',z,.62*(1-q)+j*1.3,.7*(1-q));p.r('armR',-.4,.1,-.95*q+z*3);p.r('armL',-.4,-.1,.95*q-z*3);p.r('legL',-.4*j,0,.2*j);p.r('legR',.4*j,0,-.2*j);p.r('head',-.1,z*2);p.m('chick',0,j*.8)}
  else if(c=='flee'){walk(19,1.05,.24,.15);p.k=32;p.faces=['eyes','ouch'];const w=l*17,b=Math.max(0,Math.sin(l*1.7)-.72)*3;p.r('armR',-.75,-.2,-1.05+Math.sin(w)*.38);p.r('armL',-.55,.2,1.05+Math.cos(w)*.38);p.r('head',-.1,b*.9);p.m('chick',Math.sin(w)*.06,.22+Math.abs(Math.sin(w))*.22);p.r('visor',.25+Math.abs(Math.sin(w))*.2)}
  // head first into the hole; his helmet is stuck, so his legs kick
  else if(c=='plunge'){p.k=26;p.faces=['eyes','ouch'];const q=ease(clamp(t/.24,0,1)),w=t>.36?1:0,s=Math.sin(l*30),e=Math.cos(l*30);p.r('root',1.45*q,0,w*Math.sin(l*21)*.10);p.r('head',-.12*q);p.r('armR',-2.7*q);p.r('armL',-2.7*q);p.r('legL',w*s*.85+.15*q);p.r('legR',-w*s*.85+.15*q);p.m('root',0,w*Math.abs(e)*.05);p.r('plume',.5*q)}
  // both hands on a sword that does not want to come out
  else if(c=='tug'){p.k=20;const q=ease(clamp(t/.25,0,1)),w=clamp(t/2.2,0,1),z=Math.sin(l*50)*.03*w;p.r('armR',-1.75*q,-.25*q);p.r('armL',-1.75*q,.25*q);p.r('body',(.12-.42*w)*q+z);p.r('head',(-.1-.3*w)*q,z*2);p.m('root',0,-.05*q,-.18*w);p.r('legL',-.75*w);p.r('legR',.25*w);p.r('visor',.25*w+z*4);p.m('chick',0,Math.abs(Math.sin(l*14))*.14*w);p.faces=w>.45?['happy','ouch']:['eyes']}
  else if(c=='slash'){p.k=34;p.s('sword',1.32,1.32);const a=kf(t,[[0,-.9],[.07,-1.0],[.17,2.2],[.34,1.7]]);p.r('armR',-.12,a);p.m('armR',0,0,.12);p.r('sword',0,0,1.5);p.r('body',.06,kf(t,[[0,-.55],[.07,-.6],[.17,.65],[.34,.3]]));p.r('head',0,-kf(t,[[0,-.5],[.17,.5],[.34,.2]]));p.m('root',0,0,kf(t,[[0,-.05],[.16,.22],[.34,.05]]));p.r('legR',.35);p.r('legL',-.4);p.r('armL',0,-.5)}
  else if(c=='upper'){p.k=34;p.s('sword',1.32,1.32);const a=kf(t,[[0,2.3],[.07,2.4],[.18,-.4],[.36,-.2]]);p.r('armR',kf(t,[[0,.25],[.07,.3],[.18,-.75],[.36,-.4]]),a);p.m('armR',0,0,.1);p.r('sword',0,0,kf(t,[[0,1.5],[.18,1.2],[.36,.6]]));p.r('body',-.05,kf(t,[[0,.7],[.07,.75],[.18,-.5],[.36,-.2]]));p.r('head',-.1,-kf(t,[[0,.6],[.18,-.4],[.36,-.1]]));p.m('root',0,kf(t,[[0,0],[.18,.16],[.36,0]]),.08);p.r('legL',.3);p.r('legR',-.35);p.r('armL',0,-.7)}
  else if(c=='smash'){p.k=30;p.s('sword',1.5,1.5);p.faces=t>.2?['happy','ouch']:['eyes','ouch'];const u=kf(t,[[0,-1.2],[.18,-2.75],[.24,-2.8],[.33,.42],[.62,.3]]);p.r('armR',u,1.35);p.m('armR',-.12,kf(t,[[0,0],[.2,.42],[.33,0]]),kf(t,[[0,0],[.2,.1],[.33,.2]]));p.r('sword',0,0,1.5);p.r('body',kf(t,[[0,0],[.2,-.32],[.33,.42],[.62,.12]]));p.r('head',-kf(t,[[0,0],[.2,-.2],[.33,.25],[.62,0]]));p.m('root',0,kf(t,[[0,0],[.2,.55],[.33,0]]),kf(t,[[0,0],[.33,.25],[.62,0]]));p.r('legL',kf(t,[[0,0],[.2,-.8],[.33,-.45],[.62,0]]));p.r('legR',kf(t,[[0,0],[.2,.6],[.33,.4],[.62,0]]));p.r('armL',kf(t,[[0,0],[.2,-1.1],[.33,.4],[.62,0]]));p.s('root',1,kf(t,[[0,1],[.2,1.08],[.33,.84],[.45,1.04],[.62,1]]))}
  else if(c=='spin'){p.k=40;p.s('sword',1.32,1.32);p.r('root',0,t*22);p.r('armR',-.1,.1);p.r('sword',0,0,1.55);p.r('armL',-.5);p.r('body',0,0,Math.sin(t*22)*.07);p.faces=['happy','ouch']}
  else if(c=='roll'){p.k=50;const a=ease(clamp(t/.42,0,1))*TAU;tumble(p,a,.95,-.12);p.s('root',.94,.86);p.r('head',.35);p.r('legL',-1.1);p.r('legR',-1.1);p.r('armR',-.8,.9);p.r('sword',0,0,-.9);p.r('armL',-.7);p.r('visor',1.2);p.faces=['happy']}
  else if(c=='hurt'){p.k=36;p.faces=['dizzy','ouch'];const q=kf(t,[[0,0],[.08,1],[.4,0]]);p.r('root',-.4*q);p.r('head',-.3*q,Math.sin(t*40)*.12*q);p.r('armR',-1*q,-.3*q);p.r('armL',-1.2*q);p.r('legL',-.6*q);p.m('root',0,.2*q);p.r('visor',1.1*q+Math.sin(t*50)*.1*q);p.m('chick',0,.35*q)}
  else if(c=='down'){p.k=26;p.faces=['dizzy','ouch'];const a=kf(t,[[0,0],[.12,-.25],[.5,-1.5],[.62,-1.36],[.75,-1.5]]);p.r('root',a);p.m('root',0,kf(t,[[0,0],[.2,.7],[.5,.42],[.62,.56],[.75,.42]]),kf(t,[[0,0],[.5,.7],[1,.7]]));p.r('armR',0,-.5,-.5);p.r('armL',.2,.7,.3);p.r('sword',0,0,1.3);p.r('legL',-.2,0,.25);p.r('legR',-.35+Math.max(0,.3-Math.abs(t-1.3))*-1.5,0,-.25);p.r('chick',1.45);p.m('chick',0,.15,.9);p.r('visor',t>1?1.25:0)}
  else if(c=='win'){const h=Math.abs(Math.sin(t*5.2));p.faces=['happy','ouch'];p.r('root',0,t<1.15?ease(t/1.15)*TAU:0);p.m('root',0,h*.42);p.s('root',1,1-.10*Math.pow(1-h,4));p.r('armR',-.2,.1,-.95+Math.sin(t*10)*.12);p.m('armR',-.28,.12);p.r('sword',0,0,1.25);p.s('sword',1.2,1.2);p.r('armL',-1.0,.2,.5);p.m('armL',.25,.05,.1);p.r('legL',-.5*h);p.r('legR',.4*h);p.r('head',-.12,0,Math.sin(t*5.2)*.09);p.m('chick',0,h*.25)}
 },
 grubnik(p,t,l){const c=p.clip;p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.r('earL',0,Math.sin(l*2.3)*.07,Math.sin(l*2.3)*.09);p.r('earR',0,-Math.sin(l*2.3)*.07,-Math.sin(l*2.3)*.09);p.r('cape',.05+Math.sin(l*2)*.04);
  if(c=='idle'){p.k=12;p.s('body',1,1+Math.sin(l*3)*.018);p.r('head',0,0,Math.sin(l*1.5)*.05);p.r('armL',Math.sin(l*3)*.07)}
  else if(c=='walk'||c=='sneak'){const w=c=='walk'?12:8,s=Math.sin(l*w),q=Math.cos(l*w),a=c=='walk'?.8:.6;p.r('legL',-s*a);p.r('legR',s*a);p.m('legL',0,Math.max(0,q)*.16);p.m('legR',0,Math.max(0,-q)*.16);p.m('root',0,Math.abs(s)*.09);p.r('root',c=='walk'?.16:.1,0,q*.08);p.r('head',-.1,0,-q*.09);p.r('armL',-.7-s*.3);p.r('armR',s*.25,.2);p.r('cape',.35+Math.abs(s)*.2);p.r('earL',0,.2*Math.abs(q));p.r('earR',0,-.2*Math.abs(q));p.r('pot',0,0,q*.06)}
  else if(c=='windup'){p.k=16;const q=ease(clamp(t/.3,0,1)),z=Math.sin(l*46)*.025*q;p.r('armR',.35*q,.55*q);p.m('armR',0,.05,-.42*q);p.r('fork',1.52*q);p.r('body',-.12*q,-.55*q+z);p.r('head',0,.5*q);p.m('root',0,-.06*q,-.12*q);p.s('root',1+.04*q,1-.06*q);p.r('legL',-.4*q);p.r('legR',.35*q);p.r('armL',-1*q);p.r('earL',0,0,.3*q);p.r('earR',0,0,-.3*q)}
  else if(c=='poke'){p.k=45;const q=kf(t,[[0,1],[.2,1],[.5,.0]]);p.r('armR',-.1*q,.9*q);p.m('armR',.05*q,0,.30*q);p.s('armR',1,1+.45*q);p.r('fork',1.55*q);p.r('fork',0,-.35*q);p.r('body',.34*q,.5*q);p.r('head',-.1*q,-.3*q);p.m('root',0,0,.35*q);p.r('legL',-.75*q);p.r('legR',.65*q);p.r('cape',.7*q);p.faces=['eyes','laugh']}
  else if(c=='toss'){p.k=40;const q=kf(t,[[0,1],[.18,1],[.4,0]]);p.r('armR',-.9*q,1.1*q);p.r('body',.3*q,.4*q);p.r('head',-.1*q);p.r('legL',-.5*q);p.r('legR',.5*q);p.r('cape',.6*q);p.s('fork',.02,.02);p.faces=['eyes','laugh']}
  else if(c=='whirl'){p.k=45;p.r('root',0,-t*15);p.r('armR',-.1,.1);p.r('fork',0,0,1.5);p.r('armL',-.4,0,.8);p.r('cape',.9);p.faces=['happy','laugh']}
  else if(c=='laugh'){p.faces=['happy','laugh'];const h=Math.abs(Math.sin(t*13));p.m('root',0,h*.10);p.r('head',-.28);p.r('body',-.1);p.r('armL',-.4,0,1.0);p.r('armR',-.3,0,-.7);p.r('pot',-.1*h);p.s('body',1,1+.05*h)}
  else if(c=='guard'){p.k=26;p.r('armL',-1.15,-.55);p.m('armL',-.05,.1,.15);p.r('body',.08,-.2);p.r('head',.05,.15);p.r('legL',-.3);p.r('legR',.3)}
  else if(c=='hurt'){p.k=38;const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.faces=['dizzy','laugh'];p.r('root',-.4*q);p.r('head',-.35*q,0,Math.sin(t*38)*.15*q);p.r('armL',-1.3*q);p.r('armR',-.8*q);p.r('earL',0,-.6*q);p.r('earR',0,.6*q);p.m('pot',0,.32*q);p.r('pot',.3*q);p.r('legL',-.5*q)}
  else if(c=='down'){p.k=26;p.faces=['dizzy','laugh'];p.r('root',kf(t,[[0,-.3],[.35,-1.5],[.48,-1.38],[.6,-1.5]]));p.m('root',0,kf(t,[[0,.1],[.35,.44],[.48,.55],[.6,.44]]),.6);p.r('armR',0,-.4,-.6);p.r('armL',0,.4,.6);p.r('legL',-.25,0,.3);p.r('legR',-.25,0,-.3);p.m('pot',0,.25);p.r('fork',0,0,1.4)}
  else if(c=='up'){p.k=16;p.r('root',kf(t,[[0,-1.4],[.3,.25],[.45,0]]));p.m('root',0,kf(t,[[0,.4],[.3,.12],[.45,0]]));p.r('head',0,Math.sin(t*26)*.25);p.faces=['eyes','sly']}
 },
 blorp(p,t,l){const c=p.clip;p.faces=['eyes','smile'];p.s('eyes',1,blink(l));const w=Math.sin(l*4);let W=1+w*.025,H=1-w*.035;p.r('mid',Math.cos(l*2)*.03,0,Math.sin(l*2.6)*.05);p.r('tip',Math.cos(l*3)*.12,0,Math.sin(l*3.1)*.16);
  if(c=='hop'){p.k=24;const d=.62,q=(t%d)/d,air=clamp((q-.28)/.6,0,1),h=Math.sin(air*Math.PI);p.lift=h*.75;H=q<.28?1-.32*Math.sin(q/.28*Math.PI):1+.20*h;W=1/Math.sqrt(H);p.r('mid',-.18*h);p.r('tip',.6*(air<.5?1:-1)*h);p.m('root',0,p.lift);p.faces=['happy','laugh'];if(q<.28)p.faces=['eyes','smile']}
  else if(c=='charge'){p.k=20;const q=ease(clamp(t/.45,0,1));H=1-.42*q+Math.sin(l*44)*.02*q;W=1+.24*q;p.r('mid',-.15*q);p.r('tip',-.3*q);p.faces=['eyes','angry','laugh']}
  else if(c=='leap'){p.k=24;const q=clamp(t/.62,0,1);H=q<.75?1.22:1.0;W=.92;p.r('root',lerp(-.35,1.05,q));p.faces=['eyes','angry','laugh'];p.r('tip',-.7)}
  else if(c=='splat'){p.k=32;H=kf(t,[[0,.30],[.12,.34],[.55,.42],[.8,1.12],[.95,1]]);W=kf(t,[[0,1.5],[.12,1.42],[.55,1.32],[.8,.95],[.95,1]]);p.faces=t<.62?['dizzy','smile']:['eyes','smile']}
  else if(c=='hurt'){p.k=36;const q=kf(t,[[0,0],[.06,1],[.36,0]]);H=1-.3*q*Math.cos(t*30);W=1+.25*q*Math.cos(t*30);p.r('mid',-.5*q);p.r('tip',-.8*q);p.faces=['dizzy','laugh']}
  else if(c=='melt'){p.k=14;const q=ease(clamp(t/.55,0,1));H=1-.86*q;W=1+.55*q;p.faces=['dizzy','smile']}
  p.s('root',W,H)},
 // ---- the Night Forest ----
 bonyparte(p,t,l){const c=p.clip;p.faces=['eyes'];p.s('eyes',1,blink(l));p.r('head',-.62);p.r('hat',0,0,Math.sin(l*2)*.03);
  if(c=='idle'){p.r('jaw',.04+Math.abs(Math.sin(l*3))*.05);p.s('body',1,1+Math.sin(l*3)*.015);p.r('armR',-.2);p.r('armL',Math.sin(l*3)*.06)}
  else if(c=='walk'){const s=Math.sin(l*9),q=Math.cos(l*9);p.r('legL',-s*.95);p.r('legR',s*.95);p.m('legL',0,Math.max(0,q)*.14);p.m('legR',0,Math.max(0,-q)*.14);p.m('root',0,Math.abs(s)*.11);p.r('root',.04,0,q*.05);p.r('body',0,s*.12);p.r('head',0,-s*.12,-q*.05);p.r('armL',s*.9);p.r('armR',-.75-s*.2);p.r('spoon',.5);p.r('tail',.15+Math.abs(s)*.15);p.r('hat',-Math.abs(s)*.06);p.r('jaw',Math.abs(q)*.12)}
  else if(c=='windup'){p.k=18;const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*50)*.03*q;p.r('armL',-2.5*q,0,-.35*q);p.r('armR',-2.4*q,0,.35*q);p.r('head',-.15*q,z*2);p.m('head',0,.1*q);p.r('body',-.2*q,z);p.m('root',0,-.05*q);p.r('jaw',.35*q);p.s('spoon',.02,.02)}
  else if(c=='lost'){p.k=26;const q=kf(t,[[0,1],[.18,1],[.5,0]]),s=Math.sin(l*13);p.r('armL',-1.4-q+s*.35,-.2);p.r('armR',-1.4-q-s*.35,.2);p.r('body',.3*q+.08,s*.2);p.r('legL',-s*.6);p.r('legR',s*.6);p.m('root',0,Math.abs(s)*.06);p.s('spoon',.02,.02)}
  else if(c=='caught'){p.k=30;const q=kf(t,[[0,1],[.35,0]]);p.s('head',1+.15*q,1-.22*q);p.r('head',0,Math.sin(t*30)*.4*q);p.r('armL',-2.4*q,0,-.3*q);p.r('armR',-2.4*q,0,.3*q);p.faces=['happy'];p.s('spoon',.02,.02)}
  else if(c=='hurt'){p.k=38;const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.faces=['dizzy'];p.r('root',-.35*q);p.r('head',-.4*q,Math.sin(t*40)*.3*q);p.m('head',0,.22*q);p.m('hat',0,.25*q);p.r('jaw',.5*q);p.r('armL',-1.2*q);p.r('armR',-1*q)}
  else if(c=='apart'||c=='down'){p.k=22;p.faces=['dizzy'];const f=kf(t,[[0,0],[.28,1],[.38,.9],[.48,1]]),z=c=='apart'?Math.sin(t*34)*kf(t,[[.9,0],[1.3,1],[1.6,1]])*.08:0;p.m('body',0,-.42*f);p.s('body',1+.2*f,1-.45*f);p.m('head',.5*f,-.18*f,.5*f);p.s('head',1/(1+.2*f),1/(1-.45*f));p.r('head',.2*f,.35*f+z*3,-.5*f+z);p.m('hat',-.95*f,-.6*f,-.1*f);p.r('hat',.2*f,.6*f,.35*f);p.m('armL',.3*f,-.4*f,.3*f);p.r('armL',.4*f,.5*f+z,.8*f);p.m('armR',-.35*f,-.4*f,.1*f);p.r('armR',-.4*f,-.6*f,-.9*f+z);p.r('legL',-1.4*f,.5*f);p.r('legR',-1.4*f,-.4*f);p.r('jaw',.4*f)}
  else if(c=='rebuild'){p.k=20;const q=kf(t,[[0,1],[.4,0]]);p.m('root',0,Math.sin(clamp(t/.45,0,1)*Math.PI)*.7);p.r('root',0,q*6);p.r('jaw',.3*q);p.faces=['happy']}
 },
 baron(p,t,l){const c=p.clip;p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.r('head',-.25);p.r('earL',0,0,Math.sin(l*2.3)*.07);p.r('earR',0,0,-Math.sin(l*2.3)*.07);p.r('root',-.55);p.r('head',.35);
  const beat=(w,a,o=0)=>{const s=Math.sin(l*w),q=Math.sin(l*w-.9);p.r('wingL',-.2,s*.25,s*a+o);p.r('wingR',-.2,-s*.25,-s*a-o);p.r('tipL',0,0,q*a*.8);p.r('tipR',0,0,-q*a*.8);p.m('root',0,-s*.10)};
  if(c=='idle'||c=='walk'){p.k=30;beat(11,.5);p.r('feet',Math.sin(l*5.5)*.12);p.r('body',0,0,Math.sin(l*1.7)*.10)}
  else if(c=='drop'){p.k=30;beat(15,.45,.2);const q=kf(t,[[0,0],[.25,1],[.5,0]]);p.r('body',-.35*q);p.r('feet',-.9*q);if(t<.7)p.s('tomato',.02,.02);p.faces=['happy','laugh']}
  else if(c=='charge'){p.k=16;const q=ease(clamp(t/.45,0,1));p.r('wingL',0,.4*q,.95*q);p.r('wingR',0,-.4*q,-.95*q);p.r('body',-.35*q,Math.sin(l*48)*.05*q);p.m('root',0,.35*q);p.faces=['eyes','laugh']}
  else if(c=='dive'){p.k=20;p.s('tomato',.02,.02);p.r('root',.35);p.r('wingL',-.3,.55,.5);p.r('wingR',-.3,-.55,-.5);p.r('tipL',0,.5,.1);p.r('tipR',0,-.5,-.1);p.r('earL',-.7);p.r('earR',-.7);p.r('head',-.1);p.faces=['eyes','laugh']}
  else if(c=='hurt'){p.k=38;const q=kf(t,[[0,0],[.06,1],[.36,0]]);beat(20,.3);p.r('root',-.6*q);p.r('head',0,0,Math.sin(t*38)*.2*q);p.faces=['dizzy','laugh']}
  else if(c=='down'){p.k=20;p.faces=['dizzy','laugh'];const f=kf(t,[[0,0],[.4,1]]);p.r('root',-1.6*f);p.m('root',0,.35*f,.6*f);p.r('head',0,0,.2);p.r('wingL',0,-.1,-.3*f);p.r('wingR',0,.1,.3*f)}
 },
 gristle(p,t,l){const c=p.clip;p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.r('head',-.25);p.r('tip',Math.sin(l*3)*.08,0,Math.sin(l*2.2)*.14);p.r('armL',Math.sin(l*3)*.08);
  if(c=='idle'){p.r('ladle',0,0,Math.sin(l*4)*.15);p.r('armR',-.3,Math.sin(l*4)*.2)}
  else if(c=='walk'){const s=Math.sin(l*8.5),q=Math.cos(l*8.5);p.r('legL',-s*.8);p.r('legR',s*.8);p.m('legL',0,Math.max(0,q)*.2);p.m('legR',0,Math.max(0,-q)*.2);p.m('root',0,Math.abs(s)*.09);p.r('pot',.05,0,q*.12);p.r('body',0,0,-q*.10);p.r('head',s*.12,0,-q*.08);p.r('armR',-.4,.2+s*.2);p.r('tip',0,0,-q*.35)}
  else if(c=='windup'){p.k=16;const q=ease(clamp(t/.45,0,1)),z=Math.sin(l*44)*.03*q;p.r('armR',-1.7*q,.4*q);p.r('ladle',.9*q);p.r('body',-.2*q,-.5*q+z);p.r('head',0,.4*q);p.r('pot',-.1*q);p.m('root',0,-.05*q);p.r('tip',-.4*q);p.faces=['eyes','laugh']}
  else if(c=='toss'){p.k=42;const q=kf(t,[[0,1],[.2,1],[.5,0]]);p.r('armR',-.7*q,.7*q);p.r('ladle',-1.5*q);p.r('body',.35*q,.5*q);p.r('head',-.1*q);p.r('pot',.14*q);p.r('tip',.6*q);p.faces=['happy','laugh']}
  else if(c=='hurt'){p.k=38;const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.faces=['dizzy','laugh'];p.r('pot',-.35*q);p.m('body',0,.18*q);p.m('hat',0,.25*q);p.r('head',0,Math.sin(t*38)*.25*q);p.r('armL',-1.3*q);p.r('armR',-1*q)}
  else if(c=='down'){p.k=22;p.faces=['dizzy','laugh'];const f=kf(t,[[0,0],[.35,1],[.46,.9],[.58,1]]);p.r('root',-1.45*f);p.m('root',0,.62*f,.7*f);p.r('legL',-.5+Math.sin(t*20)*.3*(1-f*.6));p.r('legR',-.5-Math.sin(t*20)*.3*(1-f*.6));p.r('hat',-.3*f);p.r('armL',0,0,.7*f);p.r('armR',0,0,-.7*f)}
 },
 // his bones carry a lot of wood: every move starts slowly
 grumbark(p,t,l){const c=p.clip,b=Math.sin(l*1.6);p.faces=p.rage?['eyes','laugh']:['eyes','sly'];p.s('eyes',1,blink(l));p.k=9;p.r('root',-.16);p.s('crown',1+b*.012,1-b*.015);p.r('crown',0,0,Math.sin(l*1.1)*.03);p.r('owl',0,Math.sin(l*.9)*.6);p.r('armL',0,0,b*.05);p.r('armR',0,0,-b*.05);
  if(c=='sleep'){p.faces=['happy'];p.r('body',.10);p.r('armL',0,0,-.25);p.r('armR',0,0,.25)}
  else if(c=='idle'){p.r('body',0,Math.sin(l*1.1)*.08,Math.sin(l*2.2)*.05);p.r('foreL',-.25+b*.1);p.r('foreR',-.25-b*.1)}
  else if(c=='roar'){const q=kf(t,[[0,0],[.35,1],[1.3,1],[1.7,0]]),z=Math.sin(l*46)*.025*q;p.k=14;p.faces=['eyes','laugh'];p.r('body',-.12*q,z,z);p.r('armL',-.5*q,0,1.5*q+z*3);p.r('armR',-.5*q,0,-1.5*q-z*3);p.r('foreL',-.3*q,0,.7*q);p.r('foreR',-.3*q,0,-.7*q);p.s('crown',1+.06*q,1+.08*q);p.r('crown',z*2)}
  else if(c=='liftL'||c=='liftR'){const s=c=='liftL'?1:-1,A=s>0?'L':'R',q=ease(clamp(t/.7,0,1)),z=Math.sin(l*40)*.02*q;p.k=12;p.r('body',-.05*q,-s*.5*q,-s*.12*q+z);p.r('arm'+A,-1.0*q,0,s*1.35*q);p.r('fore'+A,-.7*q,0,s*.5*q);p.faces=['eyes','laugh']}
  else if(c=='sweepL'||c=='sweepR'){const s=c=='sweepL'?1:-1,A=s>0?'L':'R',q=kf(t,[[0,0],[.45,1],[.8,1],[1.2,.3]]);p.k=22;p.r('body',.22*q,s*(-.5+1.25*q),s*.1*q);p.r('arm'+A,-1.15,-s*.5*q,s*.5*(1-q));p.r('fore'+A,-.25);p.r('hand'+A,-.4);p.faces=['eyes','laugh']}
  else if(c=='plant'||c=='stuck'){const q=ease(clamp(t/(c=='plant'?.45:.01),0,1)),z=c=='stuck'?Math.sin(l*24)*.07:0;p.k=16;p.r('body',.32*q+z*.5,z*.6);p.m('body',0,-.12*q);p.r('armL',-.75*q,0,-.1*q+z);p.r('armR',-.75*q,0,.1*q+z);p.r('foreL',.35*q);p.r('foreR',.35*q);p.m('armL',0,-.35*q,.3*q);p.m('armR',0,-.35*q,.3*q);p.r('crown',z);p.faces=c=='stuck'?['dizzy','laugh']:['eyes','laugh']}
  else if(c=='shake'){const z=Math.sin(l*30);p.k=26;p.r('body',0,0,z*.06);p.r('crown',0,z*.10,-z*.12);p.s('crown',1+Math.abs(z)*.04,1-Math.abs(z)*.05);p.r('armL',-.6,0,1.55+z*.1);p.r('armR',-.6,0,-1.55+z*.1);p.r('foreL',0,0,.8);p.r('foreR',0,0,-.8);p.r('owl',0,z*.4,z*.3);p.faces=['eyes','laugh']}
  else if(c=='down'){const q=kf(t,[[0,0],[.3,1],[1.4,1],[2.4,0]]);p.k=12;p.faces=t<1.7?['dizzy','laugh']:['happy'];p.r('body',.3*q,Math.sin(t*9)*.12*q,Math.sin(t*6)*.14*q);p.r('armL',-.3*q,0,-.2);p.r('armR',-.3*q,0,.2);if(t>1.8){const w=Math.sin(l*3.4);p.r('body',0,0,w*.06);p.r('armL',0,0,.35+w*.14);p.r('armR',0,0,-.35+w*.14);p.s('crown',1+Math.abs(w)*.02)}}
 },
 // ---- the Cavern ----
 // Digby stays in his hole: under, up, shoot with the candle, down again
 digby(p,t,l){const c=p.clip;p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.r('head',-.42);const f=1+Math.sin(l*19)*.10+Math.sin(l*31)*.06;let F=1;p.r('armL',0,0,Math.sin(l*3)*.05);p.r('armR',0,0,-Math.sin(l*3)*.05);
  if(c=='under'){p.k=30;p.m('body',0,-3.6);p.faces=['happy','sly']}
  else if(c=='up'){p.k=34;const y=kf(t,[[0,-3.4],[.16,.62],[.30,-.1],[.42,0]]),q=kf(t,[[0,1],[.45,1],[.7,0]]);p.m('body',0,y);p.s('body',1-.08*(y>0?y:0),1+.14*(y>0?y:0));p.r('armL',-.3*q,0,.95*q);p.r('armR',-.3*q,0,-.95*q);p.m('helmet',0,kf(t,[[.1,0],[.24,.42],[.42,0]]));p.faces=['happy','laugh']}
  else if(c=='idle'||c=='walk'){p.k=14;p.m('body',0,Math.sin(l*3)*.035);p.r('body',0,Math.sin(l*1.3)*.06,Math.sin(l*1.7)*.05)}
  else if(c=='aim'){p.k=20;const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*48)*.03*q;p.r('body',-.24*q,z);p.m('body',0,-.10*q);p.r('head',-.10*q);p.r('armL',.2*q,0,.35*q);p.r('armR',.2*q,0,-.35*q);F=1+.95*q;p.faces=['eyes','laugh']}
  else if(c=='toss'){p.k=42;const q=kf(t,[[0,1],[.14,1],[.42,0]]);p.r('body',.42*q);p.r('head',.30*q);p.m('helmet',0,0,.10*q);F=1-.8*q;p.faces=['eyes','laugh']}
  else if(c=='dive'){p.k=30;const y=kf(t,[[0,0],[.12,.35],[.36,-3.5]]);p.m('body',0,y);p.r('armL',-.4,0,1.2);p.r('armR',-.4,0,-1.2);p.faces=['happy','laugh']}
  else if(c=='roof'){p.k=16;p.r('armL',-.6,0,1.35);p.r('armR',-.6,0,-1.35);p.r('head',0,Math.sin(l*9)*.10,Math.sin(l*13)*.04);p.faces=['eyes','laugh']}
  else if(c=='hurt'){p.k=38;const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.m('body',0,-.3*q);p.r('head',0,Math.sin(t*38)*.25*q);p.m('helmet',0,.3*q);p.faces=['dizzy','laugh']}
  else if(c=='down'){p.k=24;p.faces=['dizzy','sly'];F=.01;p.r('body',.35,Math.sin(t*9)*.2,Math.sin(t*7)*.16);p.m('body',0,kf(t,[[0,0],[.10,.35],[.24,-.5],[.62,-.55],[.95,-3.2]]));p.r('helmet',.14,0,.22);p.r('armL',-.3,0,.7);p.r('armR',-.3,0,-.7)}
  p.s('flame',F*(2-f),F*f)},
 // ninety stone of mud: he slides, he does not step
 sludge(p,t,l){const c=p.clip,b=Math.sin(l*2.4);p.faces=['eyes','sly'];p.s('eyes',1,blink(l));p.k=12;let W=1+b*.022,H=1-b*.03;p.r('mid',-.22,0,Math.sin(l*1.9)*.05);p.r('boot',0,0,Math.sin(l*2.6)*.10);p.r('worm',0,Math.sin(l*3)*.4,Math.sin(l*4.1)*.25);p.r('armL',b*.08,0,.06);p.r('armR',-b*.08,0,-.06);
  if(c=='walk'){const s=Math.sin(l*5);W=1+s*.07;H=1-s*.08;p.r('mid',.10*s,0,Math.cos(l*2.5)*.10);p.r('armL',-.25+s*.2);p.r('armR',-.25-s*.2)}
  else if(c=='rise'){const q=kf(t,[[0,.04],[.45,1.18],[.65,.94],[.85,1]]);H=q;W=2-Math.min(1.4,q)*.95;p.k=22;p.r('armL',-.4,0,.9*(1-clamp(t-.5,0,1)));p.r('armR',-.4,0,-.9*(1-clamp(t-.5,0,1)));p.faces=['eyes','laugh']}
  else if(c=='windup'){const q=ease(clamp(t/.45,0,1)),z=Math.sin(l*42)*.03*q;p.k=16;p.r('armR',-2.0*q,0,-.35*q);p.m('armR',0,.25*q);p.r('mid',-.22*q,-.35*q+z);p.r('armL',-.6*q);H=1+.08*q;p.faces=['eyes','laugh']}
  else if(c=='toss'){const q=kf(t,[[0,1],[.18,1],[.5,0]]);p.k=36;p.r('armR',.35*q,.5*q);p.r('mid',.42*q,.4*q);H=1-.12*q;W=1+.08*q;p.faces=['eyes','laugh']}
  else if(c=='hurt'){const q=kf(t,[[0,0],[.06,1],[.36,0]]);p.k=36;W=1+.2*q*Math.cos(t*30);H=1-.24*q*Math.cos(t*30);p.m('boot',0,.3*q);p.faces=['dizzy','laugh']}
  else if(c=='melt'||c=='down'){const q=ease(clamp(t/.6,0,1));p.k=14;H=1-.88*q;W=1+.35*q;p.s('boot',1,1+1.6*q);p.r('boot',0,0,.3*q);p.faces=['dizzy','sly']}
  p.s('low',W,H)},
 // a big belly with a king around it
 nom(p,t,l){const c=p.clip,b=Math.sin(l*2.1);p.faces=p.rage?['eyes','laugh']:['eyes','sly'];p.s('eyes',1,blink(l));p.k=11;p.r('root',-.14);p.r('head',-.26);p.s('body',1+b*.012,1-b*.014);p.r('earL',0,Math.sin(l*2.7)*.1,Math.sin(l*2.7)*.08);p.r('earR',0,-Math.sin(l*2.7)*.1,-Math.sin(l*2.7)*.08);p.r('cape',.06+Math.sin(l*2)*.05);p.r('armL',b*.05);p.r('armR',-b*.05);
  if(c=='walk'){const s=Math.sin(l*6),q=Math.cos(l*6);p.k=16;p.r('legL',-s*.6);p.r('legR',s*.6);p.m('legL',0,Math.max(0,q)*.16);p.m('legR',0,Math.max(0,-q)*.16);p.m('root',0,Math.abs(s)*.07);p.r('root',0,0,q*.07);p.r('head',0,0,-q*.05);p.r('armL',s*.35);p.r('armR',-s*.25);p.r('cape',.2)}
  else if(c=='roar'){const q=kf(t,[[0,0],[.3,1],[1.3,1],[1.6,0]]),z=Math.sin(l*44)*.03*q;p.k=16;p.faces=['eyes','laugh'];p.r('body',-.16*q,z);p.r('head',-.22*q,z);p.r('armL',-.6*q,0,1.3*q);p.r('armR',-.6*q,0,-1.3*q);p.m('crown',0,.10*q+z)}
  else if(c=='windup'){const q=ease(clamp(t/.55,0,1)),z=Math.sin(l*44)*.02*q;p.k=15;p.r('armR',-2.7*q,0,-.10*q);p.m('armR',.1*q,.5*q,.1*q);p.r('club',-.5*q);p.r('body',-.22*q,-.25*q+z);p.r('armL',-.7*q);p.m('root',0,-.05*q);p.faces=['eyes','laugh']}
  else if(c=='smash'){const q=kf(t,[[0,0],[.10,1],[.55,1],[.9,0]]);p.k=40;p.r('armR',-.35*q,.35*q);p.r('club',1.75*q);p.r('body',.38*q,.25*q);p.r('head',-.1*q);p.m('root',0,-.10*q,.2*q);p.r('legR',-.3*q);p.faces=['eyes','laugh']}
  else if(c=='brace'){const q=ease(clamp(t/.4,0,1)),z=Math.sin(l*50)*.03*q;p.k=16;p.r('body',-.30*q,z);p.m('root',0,-.08*q,-.25*q);p.s('body',1+.10*q,1-.03*q);p.r('armL',.6*q,0,.6*q);p.r('armR',.6*q,0,-.6*q);p.r('head',.12*q);p.faces=['eyes','laugh']}
  else if(c=='bump'){const s=Math.sin(l*15);p.k=24;p.r('body',.30);p.s('body',1.10,1);p.r('armL',.9,0,.9);p.r('armR',.9,0,-.9);p.r('legL',-s*.8);p.r('legR',s*.8);p.m('root',0,Math.abs(s)*.15);p.r('cape',.9);p.faces=['happy','laugh']}
  else if(c=='stuck'){const q=kf(t,[[0,0],[.25,1],[.36,.9],[.46,1]]),s=Math.sin(l*13);p.k=26;p.r('root',-1.05*q);p.m('root',0,.55*q,.5*q);p.r('legL',-.5*q+s*.55*q);p.r('legR',-.5*q-s*.55*q);p.r('armL',-.6*q+s*.4,0,.9*q);p.r('armR',-.6*q-s*.4,0,-.9*q);p.r('head',.35*q,s*.15);p.m('crown',0,.22*q);p.r('crown',0,0,.2*q);p.faces=['dizzy','laugh']}
  else if(c=='feast'){const s=Math.sin(l*15);p.k=22;p.r('armL',-2.2+s*.7,0,.3);p.r('armR',-2.2-s*.7,0,-.3);p.s('club',.02,.02);p.r('body',0,s*.14);p.m('root',0,Math.abs(s)*.07);p.faces=['happy','laugh']}
  else if(c=='hurt'){const q=kf(t,[[0,0],[.06,1],[.4,0]]);p.k=30;p.faces=['dizzy','laugh'];p.r('head',-.2*q,Math.sin(t*30)*.2*q);p.r('body',-.2*q)}
  else if(c=='down'){const q=kf(t,[[0,0],[.35,1]]),s=Math.sin(l*7);p.k=14;p.r('legL',-1.45*q,.3*q);p.r('legR',-1.45*q,-.3*q);p.m('root',0,-.38*q);p.r('head',.16*q,s*.14*q,s*.05);p.r('armL',-1.7*q,.55*q);p.r('armR',-1.7*q,-.55*q);p.s('club',.02,.02);p.r('crown',0,0,.35*q);p.m('crown',.12*q,0);p.faces=['happy','laugh']}
 }};
