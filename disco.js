// The end of the game: a disco. A mirror ball, a floor of light, everybody from all nine stages, and Sir Clonk in a white suit.
// Everything is counted in beats of music/disco.mp3 (120 a minute), so the steps, the floor and the camera stay with the song.
'use strict';
const Disco={make(c){const{scene,cam,sun,sky}=c,T3=THREE,BPS=2,BALL=new T3.Vector3(0,10.5,-1.5),V=(x,y,z)=>new T3.Vector3(x,y,z),lin=h=>new T3.Color(h).convertSRGBToLinear();
 let on=false,ended=false,off=0,bg=null,root=null,L=[],b=0,t=0,U,ball,stars=[],cones=[],speakers=[],keep=null,text=null,said='';
 // who, colour, how tall, x, z. From the front row to the bosses at the back: the order in which he met them
 const row=(z,x0,...a)=>a.map(([k,s,h],i)=>[k,s,h,x0+(i-2.5)*3.3,z]),CAST=()=>[
  ...row(1.6,.5,['blorp','green',1.9],['grubnik','blue',2.6],['bonyparte','',2.7],['baron','brown',2.5],['gristle','',2.8],['digby','',2.6]),
  ...row(-2.2,-.6,['sludge','',2.6],['waddle','',2.9],['norman','',3.3],['iggy','',3],['colin','',2.8],['shivers','',2.8]),
  ...row(-6,.6,['burns','black',3.2],['snoot','red',2.9],['pete','plain',3],['rocky','milk',2.9],['fizz','cherry',3],['frank','classic',2.4]),
  ['grubnik','red',4.1,-10.8,-10],['grumbark','',5.2,-7.2,-11.4],['nom','',4.4,-3.6,-10],['sponge','',5.6,0,-11.6],['hugo','',4.6,3.7,-10],['bleurgh','',5.2,7.4,-11.4],['ludwig','',4.6,11,-10]].filter(a=>Cast[a[0]]);
 const TALL={clonk:3.6,grubnik:3,blorp:1.8,bonyparte:2.2,baron:2.9,gristle:3,grumbark:4.4,digby:3.5,sludge:3,nom:3.2,waddle:3.4,norman:4.1,iggy:3.5,hugo:3.8,colin:2.6,shivers:2.8,ludwig:2.7,burns:3,snoot:2.6,pete:2.7,bleurgh:3.1,rocky:2.8,fizz:2.8,frank:2.3,sponge:4};
 // ---- shaders: the floor, the ball that mirrors it, and the wall ----
 const COMMON=`uniform float beat,on,time;uniform vec3 pal[6];uniform vec3 ball;
  float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  vec3 pick(float i){i=mod(i,6.);return i<1.?pal[0]:i<2.?pal[1]:i<3.?pal[2]:i<4.?pal[3]:i<5.?pal[4]:pal[5];}
  // the tiles change colour on the beat, in five patterns
  vec3 tiles(vec2 p){vec2 q=p/2.1,c=floor(q),f=fract(q)-.5;float b=floor(beat+.02),fr=fract(beat+.02),m=mod(floor(beat/8.),5.),i;
   if(m<1.)i=c.x+c.y+b;else if(m<2.)i=floor(max(abs(c.x+.5),abs(c.y+.5)))-b;else if(m<3.)i=floor(h1(c+mod(b,16.))*6.);else if(m<4.)i=mod(c.x+c.y+b,2.)*2.+floor(b/4.);else i=abs(c.x+.5)+floor(c.y*.5)-b;
   vec3 k=pick(i);float d=length(f);k=mix(k,vec3(1.),smoothstep(.55,.0,d)*.30);k*=mix(1.08,.62,smoothstep(.0,1.,fr))*(.80+.35*h1(c+7.));
   float e=max(abs(f.x),abs(f.y));k=mix(k,vec3(.02,.01,.05),smoothstep(.455,.468,e));return k*mix(.05,1.,on);}
  // the spots of light that fly around the room
  float dots(vec3 d){float a=atan(d.z,d.x)+time*.33,l=asin(clamp(d.y,-1.,1.)),R=.135,r=floor(l/R),n=max(3.,floor(cos((r+.5)*R)*6.2832/.19)),u=a/6.2832*n+r*.37;vec2 f=vec2((fract(u)-.5)*1.05,fract(l/R)-.5);return smoothstep(.25,.17,length(f))*step(.25,h1(vec2(mod(floor(u),n),r)));}`;
 const mat=(vs,fs,o={})=>new T3.ShaderMaterial(Object.assign({uniforms:U,vertexShader:vs,fragmentShader:COMMON+fs},o));
 const WV='varying vec3 vW;varying vec3 vN;varying vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',VR='varying vec3 vW;varying vec3 vN;varying vec2 vU;';
 function build(){root=new T3.Group;U={beat:{value:0},on:{value:0},time:{value:0},ball:{value:BALL},pal:{value:['#ff3b5c','#ffc531','#2f7bff','#ff5fc8','#22d3c5','#ff8a2a'].map(lin)}};
  const add=(g,m,x=0,y=0,z=0,p=root)=>{const o=new T3.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o},flat=(k,o={})=>new T3.MeshBasicMaterial(Object.assign({color:lin(k)},o)),INK=flat('#1a1033',{side:T3.BackSide});
  const fl=add(new T3.PlaneGeometry(110,110),mat(WV,VR+`void main(){vec2 p=vW.xz;float in1=step(abs(p.x),16.8)*step(-16.8,p.y)*step(p.y,14.7);vec3 k=in1>.5?tiles(p):vec3(.030,.014,.075)*(.6+.4*on);float rim=(1.-in1)*step(abs(p.x),17.4)*step(-17.4,p.y)*step(p.y,15.3);k=mix(k,vec3(1.,.55,.05)*mix(.2,1.,on),rim);
   k+=dots(normalize(vW-ball))*vec3(.85,.88,1.)*(in1>.5?.38:.5);gl_FragColor=vec4(k,1.);
   #include <encodings_fragment>
   }`));fl.rotation.x=-Math.PI/2;
  add(new T3.CylinderGeometry(34,34,120,72,1,true),mat(WV,VR+`void main(){float a=atan(vW.z,vW.x)/6.2832*84.,i=floor(a),fx=abs(fract(a)-.5),y=vW.y-.4,s=floor(y/.75),fy=abs(fract(y/.75)-.5);float lv=(2.5+7.5*abs(sin(i*2.13+floor(beat)*1.7)))*mix(1.,.45,fract(beat))*on;vec3 k=mix(vec3(.050,.018,.12),vec3(.012,.006,.04),clamp(vW.y/20.,0.,1.));
   if(y>0.&&s<11.&&fx<.36&&fy<.36)k=s<lv?pick(floor(s/2.)+floor(beat/8.)):k*1.9;k+=dots(normalize(vW-ball))*vec3(.8,.85,1.)*.55;gl_FragColor=vec4(k,1.);
   #include <encodings_fragment>
   }`,{side:T3.BackSide}),0,59,-1.5);
  // the ball: every little mirror looks its own way, and shows the floor or the lamps
  ball=add(new T3.SphereGeometry(2.3,64,40),mat('varying vec3 vO;varying vec3 vW;uniform mat4 none;varying mat3 vM;void main(){vO=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vM=mat3(modelMatrix);gl_Position=projectionMatrix*viewMatrix*w;}',`varying vec3 vO;varying vec3 vW;varying mat3 vM;
   void main(){float R=3.14159/30.,l=asin(clamp(vO.y,-1.,1.)),r=floor(l/R),lc=(r+.5)*R,n=max(4.,floor(cos(lc)*6.2832/R)),a=atan(vO.z,vO.x)/6.2832*n,i=floor(a),ac=(i+.5)/n*6.2832;vec2 f=vec2(fract(a),fract(l/R))-.5;vec2 id=vec2(mod(i,n),r);
    vec3 N=vec3(cos(ac)*cos(lc),sin(lc),sin(ac)*cos(lc));N=normalize(N+(vec3(h1(id),h1(id+3.),h1(id+9.))-.5)*.16);N=normalize(vM*N);vec3 I=normalize(vW-cameraPosition),D=reflect(I,N);vec3 k;
    if(D.y<-.02){vec2 p=vW.xz-D.xz*(vW.y/D.y);k=max(abs(p.x),abs(p.y))<17.?tiles(p)*1.05+.05:vec3(.10,.05,.22);}
    else{float q=floor(atan(D.z,D.x)*2.6+4.)+floor(D.y*4.)*3.;k=mix(vec3(.16,.20,.42),vec3(.62,.72,.95),smoothstep(.0,1.,D.y));k=mix(k,pick(q+floor(beat*.5)),.55*step(.45,h1(vec2(q,2.))));}
    float g=h1(id+floor(time*2.5+h1(id)*5.));k=mix(k,vec3(1.),step(.93,g));k*=1.06-.5*dot(f,f);k*=mix(.72,1.,smoothstep(-.2,.55,-dot(I,normalize(vM*vO))));
    float e=max(abs(f.x),abs(f.y));k=mix(k,vec3(.045,.03,.12),smoothstep(.43,.46,e));gl_FragColor=vec4(k,1.);
    #include <encodings_fragment>
    }`),BALL.x,BALL.y,BALL.z);
  add(new T3.SphereGeometry(2.37,40,26),INK,BALL.x,BALL.y,BALL.z);add(new T3.CylinderGeometry(.09,.09,80,10),flat('#c9d3e6'),BALL.x,BALL.y+42.4,BALL.z);add(new T3.CylinderGeometry(.5,.62,.5,20),flat('#ffc531'),BALL.x,BALL.y+2.45,BALL.z);
  // four-pointed sparkles on the ball
  const s=new T3.Shape;for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?.13:1;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const sg=new T3.ShapeGeometry(s);stars=[...Array(9)].map((_,i)=>{const m=add(sg,flat('#ffffff',{depthTest:false,transparent:true}));m.renderOrder=5;m.userData={a:i*2.4,l:Math.sin(i*1.9)*.8,k:i*.37};return m});
  // coloured lamps from the ceiling
  const cg=new T3.CylinderGeometry(.25,2.7,1,28,1,true).translate(0,-.5,0);cones=['#ff3b5c','#ffc531','#2f7bff','#ff5fc8','#22d3c5','#ffc531'].map((k,i)=>{const m=add(cg,new T3.ShaderMaterial({uniforms:{k:{value:lin(k)},on:U.on},transparent:true,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending,vertexShader:'varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 k;uniform float on;varying float h;void main(){gl_FragColor=vec4(k*(.02+.15*h*h)*on,1.);}'}),(i-2.5)*6,20,i%2?-12:-5);m.userData.i=i;return m});
  // loudspeakers as big as a house
  for(const x of[-15.4,15.4]){const g=new T3.Group;g.position.set(x,0,-14.6);g.rotation.y=-Math.sign(x)*.45;root.add(g);for(let i=0;i<2;i++){const y=2.3+i*4.6;add(new T3.BoxGeometry(4.6,4.5,3),flat(i?'#4a2f8f':'#5b3aa8'),0,y,0,g);add(new T3.BoxGeometry(4.85,4.75,3.25),INK,0,y,0,g);const w=new T3.Group;w.position.set(0,y,1.52);g.add(w);speakers.push(w);for(const[r,k,z]of[[1.85,'#1a1033',0],[1.65,'#ffc531',.02],[1.45,'#2a1a55',.04],[.62,'#ff5fc8',.06],[.30,'#ffffff',.08]])add(new T3.CircleGeometry(r,30),flat(k),0,0,z,w)}}
  scene.add(root)}
 // ---- the moves. f: how far into the beat, q: goes from side to side, with a snap ----
 const snap=b=>{const k=Math.floor(b),f=ease(clamp((b-k)*2.1,0,1));return k%2?1-2*f:2*f-1};
 const HAPPY={bonyparte:['happy'],clonk:['happy','ouch']};
 function steps(p){const d=p.d,b=d.b,m=d.m,q=snap(b),up=(q+1)/2,hop=Math.abs(Math.sin(b*Math.PI)),w=b*TAU,R=(n,...a)=>n in p.ix&&p.r(n,...a),M=(n,...a)=>n in p.ix&&p.m(n,...a);
  p.B[p.ix.root].to[0]=0;p.k=30;p.faces=HAPPY[p.name]||['happy','laugh'];const waist='body'in p.ix?'body':'mid'in p.ix?'mid':'root',arms=(x,z,y=0)=>{R('armL',x,y,z);R('armR',x,-y,-z)};
  if(!d.go){R(waist,0,0,q*.05*d.warm);return}
  // Saturday night: one arm to the stars, then down across, the other hand on the hip
  if(m==0){const L=d.left?-1:1,A=L>0?'armR':'armL',B=L>0?'armL':'armR';R(A,-.15-.75*(1-up),.5*L*(1-up),-L*(2.0*up-.75*(1-up)));R(B,.15,0,L*.85);R(waist,0,L*.22*q,L*.10*q);R('head',-.10*up,-L*.35*q,L*.10*up);R(L>0?'legL':'legR',-.2*up,0,L*.28*up)}
  else if(m==1)arms(-.2,2.15+.45*hop),R(waist,0,0,q*.10),R('head',-.1);
  else if(m==2){arms(.5*q,.55);R('armL',-.9*up);R('armR',-.9*(1-up));R(waist,0,q*.32,q*.08);R('legL',-q*.35);R('legR',q*.35)}
  // rolling hands, in front of the tummy
  else if(m==3){R('armL',-1.25+.42*Math.cos(w),-.35,.1);R('armR',-1.25-.42*Math.cos(w),.35,-.1);R(waist,.08,q*.18,q*.07)}
  // the twist
  else if(m==4){R(waist,0,q*.55);arms(-.5+.4*q,.95);R('legL',0,-q*.4);R('legR',0,-q*.4);R('head',0,-q*.4)}
  else if(m==5){arms(-.3,.5+2.0*hop);R('legL',0,0,.35*hop);R('legR',0,0,-.35*hop)}
  else if(m==6){R('armR',-.2,0,-2.4);R('armL',-.2,0,1.2+.3*hop);R('head',-.12)}
  else if(m==7){arms(-1.5,.2+.5*up);R('head',.12*hop);R(waist,.10*hop,0,0);R('legL',-.5*up);R('legR',-.5*(1-up))}
  // his arms are shorter than his helmet: for tonight they are longer
  if(p.name=='clonk'){p.s('head',.86,.86);p.m('head',0,-.02);for(const[A,H,o]of[['armR','handR',-1],['armL','handL',1]]){const v=p.B[p.ix[A]].to,k=clamp(Math.max(Math.abs(v[2])/2.2,Math.abs(v[0])/1.7),0,1),z=1+1.05*k;p.m(A,o*.20*k,.26*k,.12*Math.abs(v[0])*k);p.s(A,1.05,z);p.s(H,1.12,1.12/z)}}
  if('wingL'in p.ix){R('wingL',0,0,.5*q+.4);R('wingR',0,0,-.5*q-.4)}R('earL',0,0,.25*hop);R('earR',0,0,-.25*hop);R('jaw',.22*hop);R('hat',0,0,q*.08);R('crown',0,0,q*.05);M('crown',0,.06*hop);R('t2',0,0,q*.05);R('chick',0,q*.3);M('chick',0,.12*hop);R('plume',.15*hop);R('hair',0,0,q*.06);R('owl',0,q*.5);R('scarf',0,0,q*.12);R('tail',0,0,q*.35)}
 // everybody does the same steps in the chorus; before that, every row has its own
 const EACH=[[2,5,3,1],[4,1,2,7],[5,3,6,2],[1,2,1,5]],ALL=[0,1,3,6,0,4,5,0],HERO=[2,0,3,0,6,4,0,1,0,5];
 function pose(o,dt){const p=o.p,g=p.group,hero=o.hero,k=Math.floor(b/8),same=b>=88,go=b>=15.9,B=b-(same||hero?0:o.i%2*1);p.d=p.d||{};const m=hero?HERO[k%HERO.length]:same?ALL[(k-11)%ALL.length]:EACH[o.row][(k+(o.row?0:1))%4];Object.assign(p.d,{b:B,m,go,left:hero?(b/8%1)>.5:o.x>0,warm:b>8?1:0});
  const hop=go?Math.abs(Math.sin(B*Math.PI)):0,q=go?snap(B):0,j=m==5?.75:m==1?.35:.16,sq=go?(1-hop)*.07:0,big=o.row==3?.7:1;let yaw=o.yaw+q*.12;if(go&&m==6)yaw+=ease(clamp((B%4)/2.6,0,1))*TAU;if(p.name=='frank'||p.name=='grumbark')yaw+=q*.25;
  g.position.set(o.x+q*(m==2||m==4?.34:.18),hop*j*big+(p.name=='baron'?.8+hop*.25:0),o.z);g.rotation.set(0,yaw,-q*(m==0?.05:.09));g.scale.set(o.s*(1+sq),o.s*(1-sq*1.2),o.s*(1+sq));o.sh.position.set(g.position.x,.03,o.z+.1);const r=o.r*(1-hop*j*.35);o.sh.scale.set(r,r,r);
  g.visible=o.sh.visible=seen(o);if(g.visible||hero)p.update(dt)}
 // whoever is not in the picture, or stands in front of the lens, costs nothing
 const fr=new T3.Frustum,PM=new T3.Matrix4,sp=new T3.Sphere(V(0,0,0),1);let shot=null;
 function seen(o){if(!o.hero&&shot&&shot.min!==undefined&&o.z>shot.min)return false;const e=cam.position;if(!o.hero&&e.y<o.h+1.2&&Math.hypot(e.x-o.x,e.z-o.z)<2.4)return false;sp.center.set(o.x,o.h/2,o.z);sp.radius=o.h*.9+.8;return fr.intersectsSphere(sp)}
 // ---- the camera: [from this beat, where the eye is, what it looks at, how wide]. W pulls back on a tall screen ----
 const HX=0,HZ=6.2,mix=(a,b,q)=>a+(b-a)*q;let W=1;
 const SHOTS=[
  [0,(q,e,l)=>{const a=.5-q*.9;e.set(Math.sin(a)*mix(4.6,6.2,q)*W**.4,BALL.y-.9,BALL.z+Math.cos(a)*mix(4.6,6.2,q)*W**.4);l.copy(BALL)},42],
  [8,(q,e,l)=>{q=ease(q);const a=-.4+q*.4;e.set(Math.sin(a)*mix(6.2,24*W,q),mix(BALL.y-.9,9.5,q),BALL.z+Math.cos(a)*mix(6.2*W**.4,25*W,q));l.set(0,mix(BALL.y,3.2,q),mix(BALL.z,-2.5,q))},42],
  [18,(q,e,l)=>{q=ease(q);e.set(mix(5,-2.6,q),mix(3.4,1.2,q),HZ+mix(13,6.4,q)*W**.6);l.set(0,mix(1.5,1.15,q),HZ)},42],
  [26,(q,e,l)=>{const a=-.4+q*2.5;e.set(Math.sin(a)*7*W**.6,1.5+q*2.2,HZ+Math.cos(a)*7*W**.6);l.set(0,1.05,HZ)},44],
  [36,(q,e,l)=>{const x=mix(-9,10,q);e.set(x+1.5,2.2+Math.sin(q*TAU)*.5,1.6+5.2);l.set(x-.6,1.4,1.6)},50],
  [46,(q,e,l)=>{const x=mix(9,-9.5,q);e.set(x-1.5,2.7-Math.sin(q*TAU)*.6,-2.2+5.4);l.set(x+.6,1.6,-2.2)},50,-1],
  [56,(q,e,l)=>{const x=mix(-9,9.5,q);e.set(x+1.6,1.8+q*1.4,-6+5.4);l.set(x-.6,1.6,-6)},50,-5],
  [66,(q,e,l)=>{const x=mix(12,-12,q);e.set(x*.8,1.5+Math.sin(q*Math.PI)*2.4,-10.6+8.6);l.set(x,2.9,-10.6)},52,-9],
  [78,(q,e,l)=>{const a=q*3.4;e.set(Math.sin(a)*12*W**.5,mix(21,13,ease(q))*W**.5,-1+Math.cos(a)*13*W**.5);l.set(0,0,-1)},50],
  [88,(q,e,l)=>{const a=.75-q*1.5;e.set(Math.sin(a)*8.4*W**.7,mix(.8,2.4,q),HZ+Math.cos(a)*8.4*W**.7);l.set(0,2.3,HZ)},46],
  [96,(q,e,l)=>{const a=-1.0+ease(q)*2.0;e.set(Math.sin(a)*21*W,mix(4,11,Math.sin(q*Math.PI)),Math.cos(a)*21*W);l.set(0,1.2,-1)},44],
  [112,(q,e,l)=>{q=ease(q);e.set(mix(-15,4,q)*W**.4,mix(1.6,5,q),HZ+mix(8,12,q)*W**.8);l.set(0,1.4,mix(0,HZ-2.5,q))},44],
  [124,(q,e,l)=>{const a=-.5+q*1.0;e.set(Math.sin(a)*24*W,8.5-q*3,Math.cos(a)*24*W);l.set(0,.6,-1)},42],
  [140,(q,e,l)=>{const a=.35*Math.cos(q*3);e.set(Math.sin(a)*22*W,6.2,Math.cos(a)*22*W);l.set(0,.8,-1)},42]];
 // the thank you, then two seconds (four beats) of dancing only, then the credits
 const LINES=[[17.5,26.5,'A big thank you','to everyone who played the game!'],[27,35,'See you soon','for more fun!'],[39,47.5,'Created by','Adisorn Saovadee','small'],[48,57,'100% coded by','Claude Opus 5.6','small']],END=128;
 function write(){const n=ended?null:LINES.find(a=>b>=a[0]&&b<a[1]),k=n?n[2]:'';if(k==said)return;said=k;if(!n){text.className=text.className.replace(' on','');return}text.className='';text.innerHTML='';const x=document.createElement('b'),y=document.createElement('span');x.textContent=n[2];y.textContent=n[3];text.append(x,y);void text.offsetWidth;text.className=(n[4]||'big')+' on'}
 const E0=V(0,0,0),L0=V(0,0,0);
 function camera(eye,look){W=clamp(1.62/cam.aspect,1,2.3);let i=SHOTS.length-1;while(i&&b<SHOTS[i][0])i--;const s=SHOTS[i],z=i<SHOTS.length-1?SHOTS[i+1][0]:s[0]+18,q=i<SHOTS.length-1?(b-s[0])/(z-s[0]):(b-s[0])/18;shot={min:s[3]};s[1](q,E0,L0);eye.copy(E0);look.copy(L0);if(cam.fov!=s[2]){cam.fov=s[2];cam.updateProjectionMatrix()}return 0}
 function step(dt){if(!on||!dt)return;t+=dt;scene.background=bg;const k=SND.clock;b=t*BPS+off;if(k!=null&&!GAME.hold){const e=k-t;t+=Math.abs(e)>.25?e:e*Math.min(1,dt*4);b=Math.max(0,t*BPS+off)}
  U.beat.value=b;U.time.value=t;U.on.value=b<8?.22:b<15.8?.14:Math.min(1,(b-15.8)*5);const lit=U.on.value;const beat=1-(b%1);sky.intensity=.10+.36*lit;sun.intensity=.12+.66*lit;sun.color.copy(U.pal.value[Math.floor(b/2)%6]).lerp(new T3.Color(1,1,1),.80);
  ball.rotation.y=t*.42;for(const s of stars){const u=s.userData,a=u.a+t*.42,f=Math.sin(t*2.6+u.k*17),d=V(Math.cos(a)*Math.cos(u.l),Math.sin(u.l),Math.sin(a)*Math.cos(u.l));s.position.copy(BALL).addScaledVector(d,2.42);const see=d.dot(cam.position.clone().sub(BALL).normalize())>.25;s.visible=see&&f>.2;s.scale.setScalar(Math.max(.01,(f-.2)*1.05));s.quaternion.copy(cam.quaternion)}
  for(const m of cones){const i=m.userData.i,x=Math.sin(b*.39+i*1.7)*13,z=Math.cos(b*.31+i*2.3)*9-2,d=V(x,0,z).sub(m.position);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(V(0,-1,0),d.normalize())}
  for(const w of speakers)w.scale.setScalar(1+(lit>.9?.13*beat*beat:0));
  cam.updateMatrixWorld();PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse.copy(cam.matrixWorld).invert());fr.setFromProjectionMatrix(PM);for(const o of L)pose(o,dt);
  if(lit>.9&&Math.random()<dt*30)c.fx.add({x:rnd(-14,14),y:rnd(8,11),z:rnd(-10,8),vx:rnd(-1,1),vy:-1.6,g:.8,r:rnd(.07,.14),life:3,c:['#ff9ec4','#ffe05c','#8fe6ff','#ffffff'][Math.random()*4|0]});
  if(!ended)write();if(b>=END&&!ended)finish()}
 function finish(){if(ended||!on)return;ended=true;if(b<124)off+=Math.ceil((140-b)/8)*8;said='';text.className='';document.body.classList.remove('cut');c.done()}
 // Skip goes to the last picture, where the dance goes on
 function skip(){if(!on||ended)return;finish()}
 function open(){clear();build();on=true;ended=false;t=b=off=0;said='';c.empty();document.body.classList.remove('playing');document.body.classList.add('cut');keep={sh:sun.castShadow};sun.castShadow=false;sun.color.set(0xffffff);sky.color.set(0xf3e9ff);sky.groundColor.set(0xd9a0e8);bg=scene.background=lin('#0d0620');
  text=document.getElementById('credits');const B=new T3.CircleGeometry(1,24).rotateX(-Math.PI/2),BM=new T3.MeshBasicMaterial({color:0x0d0620,transparent:true,opacity:.42,depthWrite:false}),A=CAST();
  const put=(k,skin,h,x,z,row,i,hero)=>{const s=h/TALL[k],p=new Puppet(k,skin||undefined,s);p.extra=steps;p.play('idle');if(k=='grubnik'&&row==3)p.show(['lid','mouse'],true);if(k=='grumbark')p.show(['bloom'],false);if(k=='digby')p.hide.hole=true;if(k=='sponge')p.form=3;if(hero)p.show(['shield','sword'],false);p.d={b:0,m:0,go:false,warm:0};scene.add(p.group);const sh=new T3.Mesh(B,BM);root.add(sh);L.push({p,sh,x,z,s,h,row,i,hero,yaw:-x*.018,r:h*({grubnik:.34,sponge:.36,clonk:.30,baron:.24}[k]||.36)})};
  put('clonk','disco',3.3,HX,HZ,0,0,true);A.forEach(([k,s,h,x,z],i)=>put(k,s,h,x,z,Math.min(3,i/6|0),i,false))}
 function clear(){if(!on)return;on=ended=false;for(const o of L)scene.remove(o.p.group);L=[];scene.remove(root);root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});root=null;stars=[];cones=[];speakers=[];sun.castShadow=keep.sh;document.body.classList.remove('cut');if(text)text.className='';c.fit()}
 return{open,step,skip,camera,clear,mood:()=>'disco',get on(){return on},get beat(){return b},set beat(v){t=v/BPS;off=0},get late(){return ended}}}};
