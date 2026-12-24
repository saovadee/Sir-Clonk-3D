// Sound for Sir Clonk. SND.sfx.<name>() plays an effect, made on the spot in code.
// The music: an overture for the title, a fanfare for the start, then the march with a battle layer that fades in during fights.
{const AC=window.AudioContext||window.webkitAudioContext;
let ac=null,master,fxBus,musBus,musTone,noiseBuf=null;
const on={sound:true,music:true},rnd=(a,b)=>a+Math.random()*(b-a);
let soft; // last step: rounds off peaks, so a very loud moment never crackles
const noise=c=>{const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};

// ---- effects ----
let vol=1;const env=(p,t,v,a,d)=>{p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(v*vol,t+a);p.exponentialRampToValueAtTime(.0001,t+a+d)};
const ready=()=>ac&&on.sound&&ac.state=='running';
function tone(f,to,d,{type='sine',v=.2,at=0,a=.004,lp}={}){const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(25,to),t+d);env(g.gain,t,v,a,d);
 let n=o;if(lp){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=lp;o.connect(q);n=q}n.connect(g).connect(fxBus);o.start(t);o.stop(t+a+d+.02)}
function hiss(f,to,d,{type='bandpass',q=1,v=.2,at=0,a=.004}={}){const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(to,t+d);env(g.gain,t,v,a,d);s.connect(b).connect(g).connect(fxBus);s.start(t,Math.random());s.stop(t+a+d+.02)}
// a struck piece of metal: tones that do not line up
const metal=(f,d,v=.12,at=0)=>[1,1.52,2.31,2.94,4.17].forEach((k,i)=>tone(f*k,f*k*.995,d/(1+i*.45),{v:v/(1+i*.5),type:i?'sine':'triangle',at,a:.001}));
const tune=(ns,step,o={})=>ns.forEach((f,i)=>f&&tone(f,f,o.d||.16,{type:'triangle',v:.16,...o,at:(o.at||0)+i*step}));
const brass=(f,at,d,v=.13)=>{for(const k of[.996,1.004])tone(f*k,f*k,d,{type:'sawtooth',v,at,a:.03,lp:1700})};
const FX={
 swing(){hiss(700*rnd(.9,1.1),2300,.13,{q:1.6,v:.3,a:.03})},
 smash(){hiss(350,2600,.3,{q:1.2,v:.38,a:.12});tone(120,260,.25,{v:.12,a:.1})},
 spin(){for(let i=0;i<3;i++)hiss(700+i*200,2200,.12,{q:1.6,v:.26,a:.03,at:i*.09})},
 pot(){const k=rnd(.92,1.1);metal(430*k,.42,.2);tone(170,60,.12,{v:.4});hiss(3000,900,.05,{v:.25})},
 squish(){const k=rnd(.9,1.15);tone(260*k,90,.16,{v:.32});hiss(900,250,.18,{q:3,v:.45});tone(140*k,420*k,.14,{v:.16,at:.08})},
 xylo(i=0){const f=[587,698,784,880,1047][i%5];tone(f,f*.995,.32,{type:'triangle',v:.30});tone(f*3.95,f*3.9,.07,{v:.12});hiss(3200,2000,.015,{v:.2})},
 xylo2(i=0){const f=[587,698,784,880,1047][i%5];tone(f,f*.995,.32,{type:'triangle',v:.22});tone(f*3.95,f*3.9,.06,{v:.08})},
 chord(){for(const f of[147,220,294,349,440,587])tone(f,f*.99,.9,{type:'sawtooth',v:.09,lp:2200});for(const f of[587,698,880,1175])tone(f,f*.99,.5,{type:'triangle',v:.14});hiss(6000,2500,.6,{v:.22})},
 snap(){hiss(4500,1200,.06,{q:3,v:.6,a:.001});tone(1400,180,.45,{type:'triangle',v:.34});tone(1900,240,.38,{type:'square',v:.05,at:.03,lp:3000});for(let i=0;i<5;i++)tone(1175-i*150,1100-i*150,.08,{type:'triangle',v:.2,at:.16+i*.07})},
 sneeze(){hiss(5200,900,.32,{q:.7,v:.6,a:.004});tone(720,240,.16,{type:'square',v:.09,lp:2600});for(let i=0;i<3;i++)tone(rnd(800,1300),900,.06,{type:'triangle',v:.16,at:.08+i*.05})},
 wood(){tone(210,80,.1,{type:'triangle',v:.4});hiss(1200,400,.08,{q:2,v:.35})},
 heavy(){tone(110,34,.38,{v:.7});hiss(500,110,.28,{type:'lowpass',v:.6});metal(250,.8,.2)},
 hurt(){metal(310*rnd(.94,1.06),.35,.2);tone(520,190,.24,{type:'square',v:.09,lp:1800});tone(130,50,.16,{v:.4})},
 dodge(){hiss(1200,4200,.16,{q:2,v:.2,a:.05});tune([988,1319],.06,{d:.1,v:.1})},
 roll(){for(let i=0;i<4;i++){metal(rnd(480,760),.09,.06,i*.085);tone(130,75,.07,{v:.2,at:i*.085})}hiss(300,900,.35,{v:.16,a:.1})},
 step(){metal(rnd(900,1200),.04,.014);tone(105,60,.05,{v:.09})},
 clop(){tone(rnd(500,560),330,.045,{type:'triangle',v:.13});hiss(1500,900,.03,{v:.08})},
 charge(){hiss(250,1800,.5,{q:.8,v:.4,a:.1});tune([392,523,659],.07,{type:'square',v:.06,d:.12,lp:2500})},
 neigh(){for(let i=0;i<9;i++)tone(980-i*48+(i%2?90:0),900-i*48,.07,{type:'sawtooth',v:.09,at:i*.055,lp:2400})},
 // Bonyparte is a walking xylophone
 bones(){for(let i=0;i<3;i++){const f=[880,1175,988,1319][Math.random()*4|0];tone(f,f*.98,.09,{type:'triangle',v:.26,at:i*.045});hiss(2600,1500,.02,{v:.2,at:i*.045})}},
 collapse(){[1568,1319,1175,988,880,784,659,587,494].forEach((f,i)=>{tone(f,f*.98,.13,{type:'triangle',v:.22,at:i*.055});hiss(2400,1200,.025,{v:.14,at:i*.055})});tone(160,60,.16,{type:'triangle',v:.4,at:.5})},
 rebuild(){[494,587,659,784,880,988,1175,1568].forEach((f,i)=>tone(f,f,.12,{type:'triangle',v:.2,at:i*.05}));hiss(1800,900,.05,{v:.3,at:.42})},
 dirt(){hiss(420,190,.12,{q:1.2,v:.22});tone(95,60,.08,{v:.14})},
 rumbling(){for(let i=0;i<7;i++){tone(62+i*4,46,.09,{type:'triangle',v:.34,at:i*.1});hiss(300,160,.08,{q:1,v:.2,at:i*.1})}},
 burst(){tone(130,480,.2,{type:'triangle',v:.4});hiss(900,240,.3,{q:.9,v:.5});for(let i=0;i<5;i++)tone(rnd(180,320),110,.05,{v:.12,at:.12+i*.05})},
 honk(){for(const [f,a] of [[330,0],[415,.02],[300,.15]]){tone(f,f*.82,.2,{type:'sawtooth',v:.2,at:a});tone(f*2.02,f*1.7,.14,{type:'square',v:.07,at:a})}hiss(1300,700,.16,{q:3,v:.18})},
 quack(){tone(430,300,.09,{type:'sawtooth',v:.2});tone(560,380,.08,{type:'square',v:.07,at:.02})},
 hiss(){hiss(4200,5200,.42,{q:1.4,v:.2})},
 skid(){hiss(900,350,.22,{q:1.5,v:.26})},
 lay(){tone(240,620,.12,{type:'triangle',v:.3})},
 egg(){hiss(900,120,.34,{q:.7,v:.6});tone(150,45,.3,{type:'triangle',v:.5})},
 kettle(){tone(1500,2300,.42,{v:.09});tone(1520,2340,.42,{type:'triangle',v:.05,at:.02});hiss(4600,6000,.4,{q:2,v:.07})},
 pour(){hiss(900,2200,.5,{q:1.2,v:.24});for(let i=0;i<5;i++)tone(rnd(380,620),rnd(700,1000),.06,{v:.09,at:.06+i*.08})},
 clink(){tone(1900,1700,.07,{type:'triangle',v:.12});tone(2900,2700,.04,{v:.06})},
 creak(){tone(95,62,.5,{type:'sawtooth',v:.16,lp:700});tone(140,88,.34,{type:'sawtooth',v:.1,at:.12,lp:900})},
 root(){hiss(500,1600,.14,{q:1,v:.36});tone(110,300,.13,{type:'triangle',v:.34})},
 rustle(){hiss(2600,3600,.12,{q:1,v:.12})},
 acorn(){tone(820,520,.06,{type:'triangle',v:.26});tone(1500,900,.03,{v:.1})},
 bloom(){for(const [i,f] of [784,988,1319].entries())tone(f,f,.16,{v:.13,at:i*.07})},
 lost(){tone(420,330,.16,{type:'triangle',v:.2});tone(330,440,.2,{type:'triangle',v:.2,at:.2})},
 granny(){for(let i=0;i<4;i++){tone(620-i*45,430-i*30,.09,{type:'sawtooth',v:.09,at:i*.11,lp:1900});tone(1240-i*90,900,.05,{type:'triangle',v:.04,at:i*.11})}},
 ribbit(){for(const [at,f] of[[0,170],[.13,230]])for(let i=0;i<4;i++)tone(f+i*14,f*1.25,.022,{type:'square',v:.14,at:at+i*.022,lp:1200})},
 poof(){hiss(500,2600,.28,{q:.8,v:.4});for(let i=0;i<4;i++)tone(500+i*170,900+i*230,.09,{type:'triangle',v:.12,at:i*.05})},
 bloop(){tone(150,420,.14,{v:.3});tone(110,300,.12,{v:.18,at:.09})},
 cackle(){for(let i=0;i<5;i++){tone(330+i%2*70,250,.06,{type:'square',v:.07,at:i*.08,lp:1300});hiss(2200,1600,.025,{v:.16,at:i*.08})}},
 throw(){hiss(500,2600,.35,{q:1.8,v:.36,a:.06});for(let i=0;i<4;i++)tone(760,560,.07,{v:.09,at:.05+i*.12})},
 bonk(){tone(620,300,.12,{type:'triangle',v:.42});tone(1240,900,.06,{v:.12});hiss(1500,600,.04,{v:.25})},
 // magic
 cast(){metal(392,1.1,.2);tone(92,40,.5,{v:.5});hiss(5200,2600,.25,{q:2,v:.1})},
 burp(){tone(120,70,.42,{type:'sawtooth',v:.4,a:.03,lp:520});tone(64,46,.4,{type:'square',v:.18,a:.03,lp:300})},
 nope(){tone(200,150,.12,{type:'square',v:.1,lp:900});tone(150,110,.16,{type:'square',v:.1,at:.12,lp:900})},
 thunder(){hiss(5200,700,.12,{type:'highpass',v:.55});hiss(420,60,1.1,{type:'lowpass',v:.8,at:.03});tone(85,28,.8,{v:.6,at:.02})},
 wind(){for(let i=0;i<7;i++)hiss(i%2?420:900,i%2?1000:380,.95,{q:2.2,v:.3,a:.25,at:i*.72})},
 ghosts(){for(const [f,a] of[[330,0],[392,.35],[494,.7],[392,1.4]])for(const k of[1,1.5]){tone(f*k*.94,f*k*1.06,.75,{v:.09,a:.3,at:a});tone(f*k*1.06,f*k*.8,.8,{v:.07,a:.25,at:a+.75})}[0,.8,1.6].forEach(a=>hiss(500,1800,.7,{q:1.4,v:.22,a:.25,at:a+.3}))},
 roar(){tone(150,62,1.1,{type:'sawtooth',v:.4,a:.15,lp:900});tone(97,48,1.2,{type:'sawtooth',v:.4,a:.12,lp:700});hiss(700,180,1.1,{q:.8,v:.4,a:.15})},
 fire(){hiss(900,480,2.4,{type:'lowpass',v:.6,a:.15});hiss(2400,1300,2.3,{q:.7,v:.22,a:.2});tone(70,45,2.2,{v:.4,a:.1});for(let i=0;i<22;i++)hiss(rnd(1800,4200),900,.03,{v:.22,at:.1+i*.1})},
 hop(){tone(190,520,.16,{v:.15});tone(195,500,.12,{type:'triangle',v:.05,at:.02})},
 jump(){tone(240,900,.24,{v:.2});},
 splat(){tone(150,42,.22,{v:.5});hiss(1100,180,.26,{q:1.4,v:.55});for(let i=0;i<3;i++)tone(rnd(400,800),rnd(900,1300),.05,{v:.08,at:.1+i*.05})},
 split(){tone(180,720,.28,{v:.2});tone(720,1500,.06,{v:.25,at:.3});tone(620,1300,.06,{v:.22,at:.39})},
 thunder(){hiss(6000,300,.16,{q:.5,v:.6,a:.002});tone(150,30,.6,{type:'sawtooth',v:.4,lp:500});hiss(320,60,.8,{type:'lowpass',v:.6,at:.05})},
 wind(){hiss(300,1100,.9,{q:3,v:.45,a:.4});hiss(900,320,1,{q:4,v:.35,a:.3,at:.7})},
 ghosts(){for(let i=0;i<4;i++){tone(330+i*70,560+i*90,.4,{v:.13,a:.15,at:i*.13});tone(560+i*90,280+i*40,.5,{v:.12,a:.08,at:.4+i*.13})}},
 fire(){hiss(420,900,.32,{type:'lowpass',v:.7,a:.05});hiss(1500,600,.26,{q:.7,v:.22,a:.04})},
 burp(){tone(130,75,.38,{type:'sawtooth',v:.35,lp:600,a:.03});tone(82,60,.38,{type:'square',v:.16,lp:500,a:.03})},
 crack(){hiss(5200,2400,.05,{q:2,v:.6,a:.001});tone(2300,1500,.07,{type:'triangle',v:.22});hiss(6800,3800,.07,{q:3,v:.4,at:.05,a:.001});metal(1250,.16,.09,.03)},
 shatter(){hiss(7000,1800,.35,{q:.6,v:.65,a:.001});tone(190,60,.16,{v:.4});for(let i=0;i<9;i++)tone(rnd(1800,4600),rnd(1500,3800),rnd(.08,.22),{type:'triangle',v:.13,at:.03+i*rnd(.03,.055)})},
 stomp(){tone(92,34,.32,{v:.7});tone(58,30,.4,{type:'triangle',v:.4});hiss(380,110,.2,{v:.3})},
 belly(){tone(150,300,.12,{v:.34});tone(300,140,.2,{v:.26,at:.1});tone(140,210,.12,{v:.14,at:.28})},
 munch(){hiss(1500,700,.07,{q:2,v:.34});tone(130,90,.09,{type:'square',v:.1,lp:600})},
 squeal(){tone(520,1150,.3,{type:'sawtooth',v:.17,lp:2200});tone(1150,380,.5,{type:'sawtooth',v:.17,at:.3,lp:2000})},
 inhale(){hiss(260,1900,2.5,{q:2.2,v:.42,a:.5});hiss(600,3200,2.4,{q:5,v:.2,a:.8})},
 charge2(){tone(98,180,.7,{type:'sawtooth',v:.24,lp:800,a:.05});tone(147,260,.7,{type:'sawtooth',v:.14,lp:900,a:.05})},
 sob(){tone(330,230,.3,{type:'sawtooth',v:.11,lp:900,a:.05});tone(300,200,.4,{type:'sawtooth',v:.11,at:.36,lp:900,a:.05})},
 bawl(){for(let i=0;i<4;i++){tone(430+i%2*60,640-i*30,.17,{type:'sawtooth',v:.13,lp:1500,a:.03,at:i*.3});tone(640-i*30,360,.2,{type:'sawtooth',v:.13,lp:1300,at:.15+i*.3})}},
 bigcrack(){hiss(7000,900,.16,{q:.6,v:.7,a:.001});tone(160,38,.5,{type:'triangle',v:.6});hiss(500,70,.7,{type:'lowpass',v:.6,at:.03});for(let i=0;i<6;i++){hiss(rnd(3000,6500),1500,.04,{q:2,v:.4,at:.06+i*rnd(.04,.09),a:.001});tone(rnd(900,2200),rnd(500,900),.06,{type:'triangle',v:.12,at:.06+i*.07})}},
 splash(){hiss(700,2600,.18,{q:.8,v:.3});hiss(2400,500,.4,{q:.9,v:.28,at:.12});for(let i=0;i<4;i++)tone(rnd(300,600),rnd(800,1300),.06,{v:.08,at:.2+i*.07})},
 drip(){tone(1500,620,.07,{v:.22});tone(900,1700,.10,{v:.13,at:.07});tone(900,1700,.10,{v:.05,at:.33})},
 peep(){tone(2300,3100,.07,{type:'triangle',v:.16});tone(3000,2400,.09,{type:'triangle',v:.15,at:.09})},
 falling(){tone(1500,140,2.1,{v:.22,a:.05});tone(1520,150,2.1,{type:'triangle',v:.08,a:.05})},
 plop(){tone(240,70,.2,{v:.4});tone(180,620,.16,{v:.28,at:.12});hiss(900,2600,.3,{q:.8,v:.4,at:.02});for(let i=0;i<4;i++)tone(rnd(380,700),rnd(900,1500),.06,{v:.1,at:.18+i*.07})},
 squeak(){tone(1750,900,.13,{type:'triangle',v:.3});tone(2300,1300,.1,{v:.1,at:.03})},
 slurp(){tone(190,640,.2,{type:'sawtooth',v:.16,a:.03,lp:900});hiss(500,1500,.2,{q:3,v:.16,a:.04})},
 dive(){tone(1250,260,.55,{v:.16});hiss(2600,700,.5,{q:1.6,v:.2,a:.08})},
 // stage 3: he snores, the fire cracks, the bats shout
 pop(){tone(300,1150,.09,{v:.34});tone(620,190,.12,{type:'triangle',v:.26,at:.07});hiss(900,2600,.07,{q:1.5,v:.2})},
 // bats against the rock: the first is the big one, every next one has its own pitch, so eight hits are eight sounds
 crash(i=0){const f=[1,1.12,.92,1.25,1.02,1.4,.85,1.55][i%8];
  if(!i){tone(150,30,.6,{v:.9});tone(74,28,.8,{v:.5});hiss(2600,180,.5,{type:'lowpass',v:.8});hiss(4200,1400,.09,{q:.7,v:.6});metal(190,.7,.16)}
  else{tone(210*f,52,.2,{v:.6});hiss(1900*f,240,.17,{type:'lowpass',v:.6});hiss(3600*f,1500,.05,{q:.8,v:.4})}
  tone(1500*f,560*f,.15,{type:'triangle',v:.2,at:.03});tone(1750*f,640*f,.13,{type:'triangle',v:.09,at:.05})},
 // small stones that come down after it
 rubble(){for(let i=0;i<9;i++){const at=.05+i*.075+rnd(0,.05),v=.30*(1-i/11);hiss(rnd(900,2300),420,.05,{q:2.5,v,at});tone(rnd(240,520),130,.06,{type:'triangle',v:v*.6,at})}},
 // a bat slides off the wall and lands flat
 flop(){tone(170*rnd(.85,1.2),58,.13,{v:.42});hiss(700,170,.12,{type:'lowpass',v:.4});tone(520,300,.10,{type:'triangle',v:.12,at:.04})},
 // little birds around dizzy heads
 birds(){for(let i=0;i<8;i++){const f=[2100,2500,2250,2800][i%4],at=i*.17;tone(f,f*1.28,.06,{v:.07,at});tone(f*1.28,f*.95,.05,{v:.055,at:at+.065})}},
 // the North Pole: rubber soles on ice, a big spoon, a cold head
 icy(){for(let i=0;i<3;i++)tone(rnd(1250,1500),rnd(1750,2100),.07,{type:'triangle',v:.18,at:i*.08});hiss(2600,1400,.28,{q:3,v:.2})},
 whoops(){tone(420,1250,.26,{type:'triangle',v:.26});tone(1250,240,.34,{type:'triangle',v:.2,at:.24});hiss(1800,4200,.3,{q:2,v:.12})},
 spoon(){hiss(500,2600,.18,{q:4,v:.28});tone(260,620,.14,{v:.12})},
 freeze(){[1760,2093,2637,3136].forEach((f,i)=>metal(f,.8,.08,i*.05));tone(900,180,.5,{type:'triangle',v:.2})},
 // the Cavern: water drops, a light from above, a new blade, a small fire, a cross mole, a big belly
 drip(){const f=rnd(900,1300);tone(f,f*1.7,.07,{v:.16});tone(f*.9,f*1.5,.06,{v:.05,at:.22});tone(f*.9,f*1.5,.06,{v:.02,at:.42})},
 choir(){[392,494,587,784].forEach((f,i)=>{tone(f,f*1.003,2.2,{type:'triangle',v:.09,a:.35,at:i*.09});tone(f*2,f*2.004,1.8,{v:.03,a:.5,at:i*.09})})},
 metalring(){metal(880,1.4,.12);metal(1320,1.0,.06,.05)},
 fuse(){hiss(3000,6500,.42,{q:1.2,v:.10,a:.2})},
 candle(){hiss(700,2400,.20,{q:.8,v:.36});tone(320,110,.18,{type:'triangle',v:.26})},
 grumble(){for(let i=0;i<5;i++)tone(rnd(200,260),rnd(150,190),.09,{type:'square',v:.10,lp:900,at:i*.13})},
 boing(){tone(120,420,.16,{type:'triangle',v:.4});tone(420,150,.34,{type:'triangle',v:.3,at:.15});tone(150,300,.2,{type:'triangle',v:.14,at:.5})},
 hungry(){for(let i=0;i<3;i++)tone(520-i*40,300,.26,{type:'triangle',v:.2,at:i*.34})},
 snore(){hiss(170,420,.75,{q:4,v:.3,a:.3});tone(82,70,.55,{type:'sawtooth',v:.09,lp:420,a:.15,at:.1});tone(620,900,.45,{v:.05,at:1.0,a:.15})},
 crackle(){hiss(2600,1200,.03,{q:3,v:.16});if(Math.random()<.4)hiss(1400,700,.05,{q:2,v:.18,at:.06})},
 bat(v=.6){const f=rnd(.88,1.15);tone(2500*f,1500*f,.09,{type:'triangle',v:.16*v});tone(2900*f,1800*f,.08,{type:'triangle',v:.14*v,at:.08})},
 swarm(v=1){for(let i=0;i<9;i++){const f=rnd(.8,1.3);tone(2400*f,1400*f,.1,{type:'triangle',v:.09*v,at:i*.06});hiss(700*f,280,.09,{q:.8,v:.14*v,at:i*.055,a:.02})}},
 alert(){brass(440,0,.1);brass(622,.1,.35)},
 yelp(){tone(420,980,.16,{type:'triangle',v:.3});tone(980,500,.22,{type:'triangle',v:.24,at:.16})},
 flap(){hiss(620,260,.09,{q:.8,v:.13,a:.02})},
 giggle(){for(let i=0;i<4;i++)tone(620-i*35,480-i*30,.06,{type:'sawtooth',v:.1,at:i*.085,lp:1500})},
 stab(){hiss(1500,3800,.1,{q:2.5,v:.26,a:.02});metal(1500,.16,.05,.05)},
 beaten(){tone(900,140,.55,{v:.17});for(let i=0;i<3;i++)metal(420-i*60,.16,.1,.5+i*.12)},
 popped(){tone(640,110,.45,{v:.2});tune([784,1047,1319],.09,{at:.45,d:.3,v:.07,type:'sine'})},
 rattle(){for(let i=0;i<5;i++){tone(rnd(170,240),110,.05,{type:'triangle',v:.24,at:i*.06});hiss(1500,700,.04,{v:.12,at:i*.06})}},
 chest(){tone(130,260,.22,{type:'sawtooth',v:.06,lp:800});tune([523,659,784,1047,1319],.075,{at:.12,d:.3});},
 mimic(){tone(90,240,.3,{type:'sawtooth',v:.22,lp:900});tone(300,90,.07,{type:'triangle',v:.4,at:.32});hiss(2200,600,.06,{v:.4,at:.32})},
 bite(){tone(320,80,.08,{type:'triangle',v:.4});hiss(2400,500,.07,{v:.4})},
 coin(){tune([988,1319],.07,{type:'square',v:.06,d:.2,lp:4000})},
 bark(){for(const at of[0,.16]){tone(420,190,.10,{type:'sawtooth',v:.22,at});hiss(1300,500,.08,{v:.3,at})}},
 rolling(){for(let i=0;i<9;i++){hiss(170,90,.13,{type:'lowpass',v:.5,at:i*.12});tone(64,48,.11,{v:.34,at:i*.12})}},
 strike(){for(let i=0;i<6;i++){const f=rnd(300,900);tone(f,f*.8,.12,{type:'triangle',v:.24,at:i*.035})}hiss(2400,500,.25,{v:.4});tone(120,50,.25,{v:.4})},
 fire(){hiss(400,2600,.5,{q:.8,v:.5,a:.1});hiss(900,200,.6,{type:'lowpass',v:.4,at:.15});tone(90,190,.4,{v:.2,a:.1})},
 horn(){for(const[f,at]of[[392,0],[523,.13],[659,.26],[784,.39]])brass(f,at,at>.3?.5:.12,.12)},
 clink(){metal(620*rnd(.94,1.06),.5,.2);metal(930,.3,.1,.03);hiss(5200,2600,.06,{v:.22})},
 toast(){hiss(2600,1200,.07,{v:.3});hiss(3800,2000,.05,{v:.22,at:.04});tone(210,120,.07,{v:.22})},
 dishes(){for(let i=0;i<8;i++){const f=rnd(1700,3600);tone(f,f*.98,.14,{type:'triangle',v:.13,at:i*.055+rnd(0,.03)});hiss(6500,3200,.05,{v:.14,at:i*.055})}tone(420,300,.2,{v:.12,at:.5})},
 flip(){hiss(500,2200,.22,{q:2,v:.26,a:.05});tone(320,760,.2,{type:'triangle',v:.13})},
 chop(){hiss(3200,300,.12,{v:.5});tone(170,42,.32,{v:.45});metal(760,.35,.12);hiss(300,90,.4,{type:'lowpass',v:.5,at:.03})},
 // two heavy door leaves: the crack, both leaves hitting the wall, and the room ringing after it. Most of it sits where small speakers can play it
 doorbang(){hiss(5200,700,.10,{type:'lowpass',v:.8,a:.002});hiss(2600,300,.6,{type:'lowpass',v:2.6,a:.004});tone(210,52,.32,{type:'square',v:.9,lp:1300,a:.003});tone(120,40,.7,{v:1.2,a:.006});
  for(const[at,k]of[[.13,1],[.19,.8],[.42,.35],[.58,.2]]){tone(330*k+90,80,.16,{type:'square',v:.5*k,lp:1100,at,a:.001});hiss(2400,260,.2,{type:'lowpass',v:1.1*k,at,a:.001})}
  hiss(900,140,1.9,{type:'lowpass',v:.55,at:.08,a:.02});tone(98,60,1.5,{type:'triangle',v:.4,at:.06,a:.02})},
 boom(){tone(130,28,.6,{v:.55});hiss(1100,70,.55,{type:'lowpass',v:.7});hiss(4200,500,.14,{v:.3})},
 slurp(){hiss(600,2600,.5,{q:5,v:.34,a:.12});tone(220,560,.46,{v:.10,a:.1});tone(560,300,.12,{type:'triangle',v:.14,at:.56})},
 splash(){hiss(1700,260,.5,{v:.45});tone(190,55,.3,{v:.32});[0,1,2,3].forEach(i=>{const f=rnd(300,620);tone(f,f*1.7,.09,{v:.12,at:.12+i*.07})})},
 sizzle(){hiss(6200,4800,.9,{q:.8,v:.22,a:.08})},
 leaf(){tune([784,988,1175],.07,{type:'triangle',v:.2,d:.2})},
 life(){tune([784,988,1175,1568],.13,{type:'triangle',v:.22,d:.3});tune([1568,1976,2349,3136],.07,{type:'sine',v:.12,d:.5,at:.52});hiss(5000,9000,.6,{v:.08,a:.2})},
 gem(){tune([1319,1568,2093,2637],.05,{type:'sine',v:.11,d:.25})},
 eat(){for(let i=0;i<3;i++)hiss(rnd(900,1500),420,.07,{q:2,v:.4,at:i*.12});tune([523,784],.09,{at:.38,d:.18})},
 wheel(){for(let i=0;i<4;i++)tone(260+i*40,200,.04,{type:'triangle',v:.25,at:i*.05});tune([523,659,784,1047],.09,{at:.2,d:.3})},
 tick(){tone(1100,1050,.07,{type:'square',v:.09})},
 broken(){for(let i=0;i<4;i++){tone(340-i*50,140,.09,{type:'triangle',v:.35,at:i*.13});hiss(1200,400,.06,{v:.25,at:i*.13})}tone(700,120,.6,{v:.14,at:.5})},
 alarm(){brass(293.7,0,.16);brass(293.7,.2,.12);brass(440,.36,.5);tone(80,38,.5,{v:.5,at:.36})},
 clear(){[[392,0,.14],[523,.15,.14],[659,.3,.14],[784,.45,.6],[523,.45,.6]].forEach(([f,a,d])=>brass(f,a,d,.09))},
 horse(){FX.neigh();[[587,.6,.14],[740,.76,.14],[880,.92,.6],[587,.92,.6]].forEach(([f,a,d])=>brass(f,a,d,.1))},
 lose(){[[392,.35],[370,.35],[349,.35],[330,1.1]].forEach(([f,d],i)=>brass(f/2,.5+i*.42,d,.2))},
 win(){[[587,0,.16],[587,.2,.16],[587,.4,.16],[784,.6,.5],[698,1.15,.25],[784,1.45,.25],[880,1.75,.3],[1175,2.1,1.5],[880,2.1,1.5],[740,2.1,1.5],[294,2.1,1.5]].forEach(([f,a,d])=>brass(f,a,d,.1));for(const a of[0,.6,1.75,2.1])tone(100,40,.4,{v:.45,at:a});hiss(7000,5000,1.6,{type:'highpass',v:.12,at:2.1})}};
// louder or softer than written, to balance the effects with each other
const VOL={swing:2.2,spin:1.8,coin:2,gem:1.4,giggle:2,neigh:2,horse:2,eat:2,stab:1.8,tick:1.8,charge:2,clear:1.8,dodge:1.6,chest:1.5,beaten:1.5,lose:1.4};
const last={},sfx={};for(const k in FX)sfx[k]=(...o)=>{if(!ready()||ac.currentTime-(last[k]??-1)<.035)return;last[k]=ac.currentTime;vol=VOL[k]||1;FX[k](...o)};

// ---- music ----
// overture: the title screen; fanfare: the raised sword; boss: the captain (all three made by music/make.sh)
// march and battle: two layers that fit on top of each other, 32 bars at 132 beats a minute; battle joins in during fights
// the ones that go round have half a second extra before and after, so there is no gap
const LEN={overture:32*4*60/100,boss:32*4*60/150,march:32*4*60/132,battle:32*4*60/132,night:32*4*60/132,bark:32*4*60/126,chase:60,cavern:32*4*60/132,king:32*4*60/152,polar:32*4*60/132,hugo:32*4*60/132,camp:8*4*60/84,skate:32*4*60/152,ludwig:32*4*60/144,chef:32*4*60/178,feast:32*4*60/168,banquet:32*4*60/172,queen:32*4*60/184,disco:32*4*60/120},FAN=7*60/132,bufs={},busy={};
// each stage has its own road music and boss music, with the boss's loudness
const SETS=[{road:'march',boss:'boss',v:1.5},{road:'night',boss:'bark',v:1.75},{road:'chase',solo:true,camp:true},{road:'cavern',boss:'king',v:1.5,film:true},{road:'polar',boss:'hugo',v:1.5},{road:'skate',solo:true,film:true},{road:'cavern',boss:'ludwig',v:1.5,film:true},{road:'feast',solo:true,boss:'chef',v:1.5},{road:'banquet',solo:true,boss:'queen',v:1.5}];let set=SETS[0];
// unpacking needs no permission to make sound, so everything is ready before the first touch
const OFF=window.OfflineAudioContext||window.webkitOfflineAudioContext,unpack=d=>new Promise((y,n)=>{const p=new OFF(2,1,44100).decodeAudioData(d,y,n);p?.catch?.(n)});
function load(){for(const n of['overture','fanfare','march','battle','boss','night','bark','camp','chase','cavern','king','polar','hugo','skate','ludwig','chef','feast','banquet','queen','disco'])if(AC&&!bufs[n]&&!busy[n]){busy[n]=true;
 fetch('music/'+n+'.mp3').then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(unpack).then(b=>{bufs[n]=b}).catch(e=>console.warn('No music:',n,e&&e.message)).then(()=>{busy[n]=false;if(!bufs[n]&&(tries[n]=(tries[n]||0)+1)<6)setTimeout(load,1500*tries[n])})}}
const tries={};
// the game itself comes first, then the music
if(document.readyState=='complete')load();else addEventListener('load',load);
// what is playing now: {scene, gains, stop}
let now=null;
function voice(n,t,v){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=bufs[n];g.gain.value=v;s.connect(g).connect(musTone);if(LEN[n]){s.loop=true;s.loopStart=.25;s.loopEnd=.25+LEN[n];s.start(t,.5)}else s.start(t);return{s,g:g.gain}}
function hush(d=.25){if(!now)return;const t=ac.currentTime;for(const v of now.v){v.g.setTargetAtTime(0,t,d/3);try{v.s.stop(t+d*2)}catch{}}now=null}
function road(t){if(set.solo&&bufs[set.road]){now={scene:'road',v:[voice(set.road,t,1)]};return}now={scene:'road',v:[voice(bufs[set.road]?set.road:'march',t,1),voice('battle',t,0)]};now.fight=now.v[1].g}
// Start was pressed: the overture makes way for the fanfare, and the march comes in on its last chord
function open(stage=0,later){set=SETS[stage]||SETS[0];if(!ac)return;if(set.film&&!later){hush();return}hush(.15);was='';const t=ac.currentTime+.03;musBus.gain.cancelScheduledValues(t);musBus.gain.setTargetAtTime(on.music?.5:0,t,.01);if(set.camp){if(bufs.camp)now={scene:'camp',v:[voice('camp',t,.6)]};return}if(!bufs.march||!bufs.battle)return;
 const f=bufs.fanfare&&voice('fanfare',t,1.15);road(t+(f?FAN:0));if(f)now.v.push(f)}

// browsers only allow sound after a click or a key press
// An iPhone with its side switch on silent mutes web games but not videos or music. 'playback' asks to be treated like music;
// older iPhones have no such setting, but a silent sound file that keeps playing does the same.
let quiet=null,was='';
function unmute(){try{if(navigator.audioSession){navigator.audioSession.type='playback';return}}catch{}
 if(!/iP(hone|ad|od)/.test(navigator.userAgent)&&!(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1))return;
 if(!quiet){quiet=new Audio('music/quiet.wav');quiet.loop=true;quiet.setAttribute('playsinline','')}if(quiet.paused)quiet.play().catch(()=>{})}
function wake(){if(!AC)return;if(LITE)unmute();if(!ac){ac=new AC();noiseBuf=noise(ac);master=ac.createDynamicsCompressor();master.threshold.value=-10;master.ratio.value=5;soft=ac.createWaveShaper();{const N=2049,c=new Float32Array(N),K=.7;for(let i=0;i<N;i++){const x=(i/(N-1)*2-1)*3,m=Math.abs(x);c[i]=(m<K?m:K+(.97-K)*Math.tanh((m-K)/(.97-K)))*Math.sign(x)}soft.curve=c}const third=ac.createGain();third.gain.value=1/3;master.connect(third);third.connect(soft);soft.connect(ac.destination);
  fxBus=ac.createGain();fxBus.gain.value=.8;fxBus.connect(master);musBus=ac.createGain();musBus.gain.value=0;musTone=ac.createBiquadFilter();musTone.type='lowpass';musTone.frequency.value=18000;musTone.connect(musBus).connect(master)}
 if(ac.state!='running'&&!document.hidden)ac.resume()?.catch?.(()=>{});if(document.readyState=='complete')load()}
// after a phone call or a locked screen, some phones say that sound is running while its clock stands still. Then start afresh at the next touch
let clock=-1;setInterval(()=>{if(!ac||document.hidden||ac.state!='running'){clock=-1;return}if(ac.currentTime===clock){try{ac.close()}catch{}ac=null;now=null;was='';for(const k in last)delete last[k];clock=-1}else clock=ac.currentTime},1500);
for(const e of['pointerdown','pointerup','touchend','keydown'])addEventListener(e,wake,true); // phones only count the finger coming up
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?(ac.suspend(),quiet?.pause()):(ac.resume(),quiet?.play().catch(()=>{}))});
// follow the game: battle layer in fights and on the horse, muffled when paused, silent after the last note
function mood(mode,fight,boss){if(!ac)return;const scene=mode=='cut'?'camp':mode=='disco'?'disco':mode=='flight'?'flight':mode=='title'?'title':mode=='play'||mode=='pause'?boss&&bufs[set.boss]?'boss':'road':'';
 if(scene&&now?.scene!=scene&&(scene=='disco'?bufs.disco:scene=='camp'?bufs.camp:scene=='flight'?bufs.chase:scene=='title'?bufs.overture:scene=='boss'||bufs.march&&bufs.battle)){hush();was='';if(scene=='disco')now={scene,t0:ac.currentTime+.05,v:[voice('disco',ac.currentTime+.05,1.3)]};else if(scene=='camp')now={scene,v:[voice('camp',ac.currentTime+.05,.6)]};else if(scene=='flight')now={scene,v:[voice('chase',ac.currentTime+.05,1)]};else if(scene=='title')now={scene,v:[voice('overture',ac.currentTime+.05,1.1)]};else if(scene=='boss')now={scene,v:[voice(set.boss,ac.currentTime+.05,set.v)]};else road(ac.currentTime+.05)}
 const m=mode+fight+on.music;if(!now||m==was)return;was=m;const t=ac.currentTime,v=!on.music?0:mode=='hush'||mode=='won'||mode=='over'?0:mode=='pause'?.2:.5;
 musBus.gain.setTargetAtTime(v,t,mode=='hush'?.04:mode=='won'||mode=='over'?.15:mode=='title'?.02:.35);musTone.frequency.setTargetAtTime(mode=='pause'?500:18000,t,.2);now.fight?.setTargetAtTime(fight?.85:0,t,fight?.25:.9)}
// faster when it gets wild
function tempo(k){if(ac&&now)for(const v of now.v)v.s.playbackRate.setTargetAtTime(k,ac.currentTime,.25)}
window.SND={get out(){return soft},get clock(){return now?.t0!=null&&ac.state=='running'?ac.currentTime-now.t0:null},sfx,tempo,on,wake,mood,open,begin:()=>open(SETS.indexOf(set),true),bufs,get now(){return now?.scene},get ac(){return ac}}}
