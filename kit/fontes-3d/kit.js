import * as T from 'three';import TL from './tl.json';
const W=1080,H=1350,cv=document.getElementById('c');cv.width=W;cv.height=H;const g=cv.getContext('2d');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const S=new T.Scene();S.background=new T.Color('#1b1140');S.fog=new T.Fog('#1b1140',9,20);
const cam=new T.PerspectiveCamera(35,W/H,.1,60);
const gm=new T.DataTexture(new Uint8Array([120,120,120,255,195,195,195,255,255,255,255,255]),3,1);gm.minFilter=gm.magFilter=T.NearestFilter;gm.needsUpdate=true;
const mat=(c,e=0)=>new T.MeshToonMaterial({color:c,gradientMap:gm,emissive:e?c:0,emissiveIntensity:e});
const glow=c=>new T.MeshBasicMaterial({color:c});
const INK=new T.MeshBasicMaterial({color:'#120a26',side:T.BackSide});
INK.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normalize(normal)*0.0;').replace('#include <project_vertex>',`#include <project_vertex>
 vec3 nn=normalize(normalMatrix*normal);mvPosition.xyz+=nn*0.017;gl_Position=projectionMatrix*mvPosition;`)};
function M(p,geo,m,x=0,y=0,z=0,o=1,sc){const a=new T.Mesh(geo,typeof m==='string'?mat(m):m);a.position.set(x,y,z);if(sc)a.scale.set(...sc);a.castShadow=!a.material.isMeshBasicMaterial;a.receiveShadow=true;p.add(a);if(o){const k=new T.Mesh(geo,INK);a.add(k)}return a}
const sph=(r,s=32)=>new T.SphereGeometry(r,s,s*.75|0),caps=(r,l)=>new T.CapsuleGeometry(r,l,8,20),bx=(a,b,c)=>new T.BoxGeometry(a,b,c),cyl=(a,b,h)=>new T.CylinderGeometry(a,b,h,24),tor=(r,t,a=Math.PI*2)=>new T.TorusGeometry(r,t,10,40,a);
function rr(w,h,r){const s=new T.Path(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
const tube=(pts,r,cl)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts,cl,'catmullrom',.1),90,r,8,cl);
const rnd=(i=>()=>{i=(i*16807)%2147483647;return i/2147483647})(77);
// ---------- personagem
function person(o){
 const c=new T.Group(),b=new T.Group();c.add(b);S.add(c);const up=new T.Group();b.add(up);
 c.legs=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*.17,.58,0);b.add(l);M(l,caps(.13,.3),'#2b3358',0,-.25,0);M(l,sph(.17),o.shoe,0,-.5,.06,1,[.9,.6,1.35]);return l});
 M(up,caps(.36,.4),o.shirt,0,.95,0,1,[1.05,1,.85]);
 if(o.denim){M(up,caps(.25,.36),'#17171f',0,.94,.115,0,[.8,1.03,.85]);for(const s of[-1,1]){const k=M(up,bx(.17,.12,.05),'#5b8fd6',s*.17,1.27,.24);k.rotation.set(-.5,s*.3,s*-.7)}
  const ch=M(up,tor(.17,.013,Math.PI),'#dfe6f5',0,1.24,.29,0);ch.rotation.set(-.25,0,Math.PI)}
 else M(up,tor(.21,.03),'#16224c',0,1.31,.03,0).rotation.x=Math.PI/2-.15;
 const h=new T.Group();h.position.set(0,1.38,0);up.add(h);c.head=h;c.up=up;c.body=b;
 M(h,cyl(.15,.17,.2),o.skin,0,-.02,0);M(h,sph(.55),o.skin,0,.5,0,1,[.95,1.02,.92]);
 for(const s of[-1,1])M(h,sph(.13),o.skin,s*.53,.46,-.02,1,[.6,1,.8]);
 M(h,sph(.085),o.nose,0,.42,.52,0,[1,.9,1]);
 c.eyes=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.19,.56,.43);e.rotation.y=s*.2;h.add(e);M(e,sph(.125),glow('#fff'),0,0,0,1,[.92,1.1,.5]);
  const p=new T.Group();e.add(p);M(p,sph(.07),glow(o.eye),0,0,.045,0,[1,1.1,.4]);M(p,sph(.042),glow('#130c18'),0,0,.068,0,[1,1.1,.4]);M(p,sph(.018),glow('#fff'),.025,.035,.085,0);
  const l=M(e,new T.SphereGeometry(.137,24,12,0,7,0,Math.PI/2),o.skin,0,0,0,0,[1.03,1.2,.8]);const br=M(h,caps(.03+o.thick,.15),o.brow,s*.2,.78,.44,0);br.rotation.z=Math.PI/2;return{e,p,l,br,s}});
 // boca
 const m=new T.Group();m.position.set(0,o.my,o.mz);m.rotation.x=.12;h.add(m);c.op=M(m,sph(.16),glow('#4a1020'),0,0,0,1,[1,.6,.25]);M(c.op,bx(.2,.045,.06),glow('#fff'),0,.105,.12,0);M(c.op,sph(.09),glow('#ef6b7b'),0,-.09,.09,0,[1,.6,.6]);
 c.cl=M(m,tor(.13,.017,Math.PI*.8),'#5a2418',0,.09,.015,0);c.cl.rotation.z=Math.PI*1.1;
 if(o.flat){c.cl.scale.set(.7,.25,1)}
 if(o.hair){const hh=M(h,new T.SphereGeometry(.575,36,18,0,7,0,1.12),'#221a1c',0,.515,-.02,1,[.95,1.02,.94]);hh.rotation.x=-.33;
  c.gl=new T.Group();h.add(c.gl);for(const s of[-1,1]){const pts=rr(.31,.26,.07).getPoints(8).slice(0,-1).map(q=>new T.Vector3(q.x,q.y,0));const f=M(c.gl,tube(pts,.017,true),'#15151c',s*.195,.55,.55,0);f.rotation.y=s*.16;const a=M(c.gl,cyl(.014,.014,.5),'#15151c',s*.47,.58,.27,0);a.rotation.x=Math.PI/2;a.rotation.z=s*-.33}
  M(c.gl,bx(.08,.022,.022),'#15151c',0,.57,.575,0)}
 if(o.beard){c.beard=new T.Group();h.add(c.beard);const g1='#1d181d',g2='#2b242c';
  for(let i=0;i<150;i++){const u=rnd(),a=(rnd()*2-1)*1.75,y=.36-u*.98,taper=u<.45?1:1-(u-.45)*.95;const r=(.5*taper)*(.9+rnd()*.12);if(y>.2&&Math.abs(a)<.62)continue;
   const q=M(c.beard,sph(.085+rnd()*.045,12),rnd()<.3?g2:g1,Math.sin(a)*r,y,Math.cos(a)*r*(.95)+(u>.4?.05:0),1);q.userData.u=u}
  M(c.beard,sph(.42),g1,0,-.08,.06,0,[1,.95,.85]);
  for(const s of[-1,1]){const k=M(c.beard,caps(.052,.2),g1,s*.13,.315,.53,1);k.rotation.z=s*(Math.PI/2-.45)}
  const hp=M(up,tor(.33,.05,Math.PI*1.25),'#3a3b52',0,1.32,.02);hp.rotation.set(Math.PI/2-.1,0,-Math.PI*1.125+Math.PI);for(const s of[-1,1])M(up,cyl(.14,.14,.1),'#4c4e6e',s*.42,1.27,.2).rotation.set(0,s*.5,Math.PI/2)}
 c.arms=[-1,1].map(s=>{const u=M(b,caps(.105,.2),o.shirt),f=M(b,caps(.085,.2),o.denim?o.shirt:o.skin),d=M(b,sph(.125),o.skin);return{s,u,f,d}});
 return c}
const Y=new T.Vector3(0,1,0),v=(x,y,z)=>new T.Vector3(x,y,z);
function limb(m,a,b,l){const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(Y,d.clone().normalize());m.scale.y=Math.max(.6,(d.length()+.08)/(l))}
function arm(c,i,x,y,z){const A=c.arms[i],sh=v(A.s*.36,1.2,0),t=v(x,y,z),d=t.clone().sub(sh);let L=d.length();if(L>.86){d.multiplyScalar(.86/L);t.copy(sh).add(d);L=.86}const h=Math.sqrt(Math.max(0,.19-L*L/4)),e=sh.clone().addScaledVector(d,.5).add(v(A.s*.6,-.75,-.25).normalize().multiplyScalar(h));limb(A.u,sh,e,.41);limb(A.f,e,t,.37);A.d.position.copy(t)}
function face(c,{open=0,lid=0,look=[0,0],brow=0,tilt=0}){c.op.visible=open>.08;c.cl.visible=!c.op.visible;c.op.scale.set(1-.12*open,.15+.72*open,.25);
 for(const e of c.eyes){e.p.position.set(look[0]*.045,look[1]*.045,0);e.l.rotation.x=-1.45+lid*2.5;e.l.visible=lid>.02;e.br.position.y=.78+brow*.07;e.br.rotation.z=Math.PI/2+e.s*tilt}}
const G=person({skin:'#e0a070',nose:'#cf8a59',shirt:'#3f74c4',denim:1,eye:'#5a3216',brow:'#221a1c',thick:.008,hair:1,shoe:'#f2f2f7',my:.23,mz:.5});
const L=person({skin:'#f0b592',nose:'#e39b78',shirt:'#22356f',eye:'#6b3f1d',brow:'#1d181d',thick:.024,beard:1,flat:1,shoe:'#23232e',my:.2,mz:.57});
// oculos IA
const vis=new T.Group();S.add(vis);const vm=new T.MeshBasicMaterial({color:'#35e4ff',transparent:true,opacity:.92});
{const s=new T.Shape(rr(.86,.34,.12).getPoints(8)),e=new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3});const p=e.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-p.getX(i)**2*.75);e.computeVertexNormals();
 M(vis,e,'#20203a',0,0,0);const s2=new T.ShapeGeometry(new T.Shape(rr(.74,.23,.09).getPoints(12)),12);const pg=new T.PlaneGeometry(.74,.22,20,1),q=pg.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,-(q.getX(i)**2)*.75);M(vis,pg,vm,0,0,.122,0);for(const k of[-1,1]){const a=M(vis,bx(.04,.07,.5),'#20203a',k*.45,0,-.4,0)}M(vis,sph(.022),glow('#ff4d6d'),.36,.13,.03,0)}
// robozinho
let ba;function mkbot(){const bot=new T.Group();S.add(bot);M(bot,bx(.24,.19,.18),'#eef1fb',0,.27,0);M(bot,bx(.19,.11,.02),'#1b1b2c',0,.27,.095,0);for(const s of[-1,1]){M(bot,sph(.022),glow('#ffc21f'),s*.045,.275,.108,0);M(bot,sph(.035),'#ff8a2b',s*.14,.27,0,0)}M(bot,bx(.2,.17,.15),'#dfe3f2',0,.07,0);M(bot,cyl(.008,.008,.1),'#8890b0',0,.41,0,0);M(bot,sph(.03),glow('#ff4d6d'),0,.47,0,0);bot.ba=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.12,.12,0);bot.add(a);M(a,caps(.022,.11),'#ff8a2b',0,-.07,0,1);return a});return bot}const bot=mkbot();ba=bot.ba;
// ---------- cenario
const fl=M(S,new T.PlaneGeometry(30,16),'#6a3b34',0,0,4,0);fl.rotation.x=-Math.PI/2;for(let i=-14;i<15;i++){const l=M(S,new T.PlaneGeometry(.025,16),glow('#4a2730'),i*.6,.003,4,0);l.rotation.x=-Math.PI/2;l.castShadow=false}
globalThis.WALL=M(S,new T.PlaneGeometry(30,10),'#3b2680',0,5,-2.4,0);M(S,bx(30,.22,.08),'#23164f',0,.11,-2.36,0);
const rug=M(S,new T.CircleGeometry(1.9,48),'#7a4bd8',0,.008,.4,0);rug.rotation.x=-Math.PI/2;const rg=M(S,new T.RingGeometry(1.55,1.68,48),'#ffc21f',0,.012,.4,0);rg.rotation.x=-Math.PI/2;
const hexs=[[-2.1,3.1],[-1.55,3.42],[-2.1,3.74],[-1.55,4.06],[-2.65,3.42],[1.9,4.4],[2.45,4.08],[2.45,4.72]];for(const[x,y]of hexs){const m=M(S,cyl(.34,.34,.1),(x*7+y*3|0)%2?'#4c33a3':'#5a3dbd',x,y,-2.33);m.rotation.x=Math.PI/2}
const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const k=c.getContext('2d'),q=k.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(.4,'rgba(255,255,255,.25)');q.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=q;k.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const hal=(p,c,x,y,z,s,o=.5)=>{const a=new T.Sprite(new T.SpriteMaterial({map:halo,color:c,blending:T.AdditiveBlending,opacity:o,depthWrite:false,fog:false}));a.position.set(x,y,z);a.scale.set(s,s,1);p.add(a);return a};
const neon=new T.Group();neon.position.set(0,3.72,-2.2);S.add(neon);{const p=[[-.45,.38],[0,.33],[.45,.38],[.74,.12],[.84,-.42],[.6,-.55],[.34,-.18],[0,-.16],[-.34,-.18],[-.6,-.55],[-.84,-.42],[-.74,.12]].map(q=>v(q[0],q[1],0));const cr=new T.CatmullRomCurve3(p,true);M(neon,new T.TubeGeometry(cr,140,.035,8,true),glow('#ff7bf2'),0,0,0,0);M(neon,bx(.24,.05,.05),glow('#62e6ff'),-.4,.1,0,0);M(neon,bx(.05,.24,.05),glow('#62e6ff'),-.4,.1,0,0);for(const[x,y,c]of[[.4,.2,'#ffd23f'],[.5,.1,'#ff5f7e'],[.3,.1,'#62e6ff'],[.4,0,'#6dff9d']])M(neon,sph(.045),glow(c),x,y,0,0);neon.h=hal(neon,'#c44dff',0,0,-.05,3.4,.75)}
const shelf=new T.Group();shelf.position.set(2.05,2.75,-2.1);S.add(shelf);M(shelf,bx(1.7,.08,.5),'#a5673c');['#ff5f7e','#35c8ff','#ffc21f','#6dd66d','#ff8a2b'].forEach((c,i)=>M(shelf,bx(.11,.42+(i%3)*.06,.32),c,-.65+i*.13,.27+(i%3)*.03,0));M(shelf,cyl(.13,.1,.2),'#f4f0ff',.5,.14,0);for(let i=0;i<7;i++){const l=M(shelf,sph(.09,12),'#43b86a',.5+Math.cos(i*.9)*.1,.34+(i%3)*.06,Math.sin(i*.9)*.1,1,[.7,1.4,.7])}
const bulbs=[];for(let i=0;i<17;i++){const x=-4+i*.5,y=4.95-Math.abs(Math.sin(i*.785))*.28;bulbs.push(M(S,sph(.055,12),glow('#ffd98a'),x,y,-2.2,0),hal(S,'#ffb23f',x,y,-2.15,.5,.6))}
const desk=new T.Group();S.add(desk);M(desk,bx(3.4,.12,.95),'#a5673c',0,.98,0);for(const s of[-1,1])M(desk,bx(.14,.95,.7),'#7c4a2c',s*1.45,.48,0);M(desk,bx(2.8,.6,.06),'#8a5433',0,.62,.3);
const mics=[-1,1].map(s=>{const m=new T.Group();m.position.set(s*.72,1.04,.2);desk.add(m);M(m,cyl(.13,.15,.04),'#2a2b3f',0,.02,0);M(m,cyl(.02,.02,.26),'#2a2b3f',0,.15,0);const h=M(m,caps(.075,.12),'#3a3b52',0,.33,0);h.rotation.x=-.5;return m});
const mons=[-1,1].map(s=>{const m=new T.Group();m.position.set(s*1.02,1.72,-2.0);S.add(m);M(m,bx(1.7,1.0,.08),'#17172a');const c=document.createElement('canvas');c.width=256;c.height=150;const t=new T.CanvasTexture(c);M(m,new T.PlaneGeometry(1.58,.9),new T.MeshBasicMaterial({map:t}),0,0,.05,0);m.k=c.getContext('2d');m.t=t;return m});
function screens(t){for(const m of mons){const k=m.k;k.fillStyle='#0d1440';k.fillRect(0,0,256,150);for(let i=0;i<14;i++){const h=14+22*(1+Math.sin(i*1.7+t*2.4));k.fillStyle=i%2?'#35e4ff':'#ff5fd2';k.fillRect(14+i*17,140-h,10,h)}k.strokeStyle='#ffc21f';k.lineWidth=4;k.beginPath();for(let x=0;x<=228;x+=6)k.lineTo(14+x,48+18*Math.sin(x*.05+t*2)+8*Math.sin(x*.13+t));k.stroke();m.t.needsUpdate=true}}
const pil=M(S,cyl(.45,.45,6),'#ff5fa8',1.35,3,.2);M(pil,cyl(.47,.47,.3),'#ffc21f',0,-1.35,0,0);
const stars=[0,1,2,3,4].map(i=>{const s=new T.Shape();for(let k=0;k<10;k++){const r=k%2?.055:.13,a=k*Math.PI/5+Math.PI/2;s[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const m=M(S,new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),glow('#ffd23f'),0,0,0,1);m.castShadow=false;return m});
S.add(new T.HemisphereLight('#d8ccff','#7a4a70',1.75));const key=new T.DirectionalLight('#fff1dc',2.5);key.position.set(-3,6.5,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:20});key.shadow.bias=-.001;key.shadow.normalBias=.03;S.add(key);const rim=new T.DirectionalLight('#b04dff',1.6);rim.position.set(4,3,-3);S.add(rim);

S.add(key.target);const props=[];const pr=p=>{props.push(p);return p};const grp=(p=S)=>{const a=new T.Group();p.add(a);return a};
function tex(w,h,near){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);if(near)t.minFilter=t.magFilter=T.NearestFilter;t.k=c.getContext('2d');return t}
const pic=(p,w,h,t,x,y,z)=>M(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,fog:false}),x,y,z,0);
const rbox=(w,h,d,r)=>new T.ExtrudeGeometry(new T.Shape(rr(w,h,r).getPoints(8)),{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2});
// teste com telinha
const dev=pr(grp());M(dev,rbox(1.25,.36,.12,.16),'#f7f8ff',0,0,-.06);M(dev,rbox(.3,.28,.1,.12),'#5aa7ff',-.75,0,-.05);const dt=tex(80,40,1);M(dev,bx(.66,.35,.02),'#20203a',.12,0,.085,0);pic(dev,.6,.3,dt,.12,0,.1);
function game(t){const f=Math.floor(t*12)/12,k=dt.k;k.fillStyle='#ff9e6b';k.fillRect(0,0,80,40);k.fillStyle='#ffd86b';k.fillRect(52,5,8,8);k.fillStyle='#2f7f9f';k.fillRect(0,17,80,5);k.fillStyle='#3a3a4c';k.fillRect(0,24,80,16);k.fillStyle='#f2e6a0';for(let i=0;i<6;i++)k.fillRect(((i*18-f*60)%108+108)%108-14,31,8,1);for(let i=0;i<4;i++){const x=((i*28-f*30)%112+112)%112-16;k.fillStyle='#5b3a24';k.fillRect(x+3,12,2,12);k.fillStyle='#2fa35a';k.fillRect(x-1,10,10,2);k.fillRect(x+1,8,6,2)}const y=30+Math.round(Math.sin(f*3)*3);k.fillStyle='#ff3f7f';k.fillRect(28,y,18,5);k.fillRect(32,y-3,9,3);k.fillStyle='#9fe8ff';k.fillRect(34,y-2,5,2);k.fillStyle='#111';k.fillRect(30,y+4,4,3);k.fillRect(40,y+4,4,3);dt.needsUpdate=true}
// controle
const pad=pr(grp());M(pad,rbox(.5,.24,.1,.1),'#3b3d5c',0,0,-.05);for(const s of[-1,1]){const q=M(pad,caps(.075,.14),'#3b3d5c',s*.24,-.1,0);q.rotation.z=s*.35;M(pad,sph(.04),'#14141f',s*.1,-.05,.08,0)}M(pad,bx(.11,.035,.03),'#fff',-.15,.05,.08,0);M(pad,bx(.035,.11,.03),'#fff',-.15,.05,.08,0);['#ffd23f','#ff5f7e','#62e6ff','#6dff9d'].forEach((c,i)=>M(pad,sph(.021),glow(c),.15+Math.cos(i*1.571)*.045,.05+Math.sin(i*1.571)*.045,.08,0));
// celular
const ph=pr(grp());M(ph,rbox(.8,1.55,.08,.12),'#20203a',0,0,-.04);const pt=tex(360,720);pic(ph,.74,1.46,pt,0,0,.065);
function phone(m,t){const k=pt.k,c=(s,y,z,f)=>{k.font=z+'px L';k.textAlign='center';k.fillStyle=f;k.fillText(s,180,y)};
 if(m==0){k.fillStyle='#eafff2';k.fillRect(0,0,360,720);k.fillStyle='#1fae62';k.fillRect(0,0,360,110);c('APP DO BANCO',72,42,'#fff');k.beginPath();k.arc(180,300,105,0,7);k.fillStyle='#1fae62';k.fill();k.strokeStyle='#fff';k.lineWidth=26;k.lineCap=k.lineJoin='round';k.beginPath();k.moveTo(130,305);k.lineTo(168,342);k.lineTo(234,262);k.stroke();c('AVISO',500,72,'#17623b');c('OFICIAL',575,72,'#17623b')}
 else{k.fillStyle='#2b1236';k.fillRect(0,0,360,720);c('LIGAÇÃO DE',110,42,'#ffb3c6');c('"SEU BANCO"',175,54,'#fff');k.beginPath();k.arc(180,340,88+6*Math.sin(t*20),0,7);k.fillStyle='#ffc21f';k.fill();c('?',385,140,'#2b1236');k.beginPath();k.arc(95,600,52,0,7);k.fillStyle='#ff4d6d';k.fill();k.beginPath();k.arc(265,600,52,0,7);k.fillStyle='#35c46f';k.fill()}pt.needsUpdate=true}
// fichas
const card=(a,b,c)=>{const q=pr(grp()),t=tex(320,200),k=t.k;k.fillStyle='#fff';k.fillRect(0,0,320,200);k.fillStyle=c;k.fillRect(0,0,320,66);k.fillStyle='#fff';k.font='46px L';k.textAlign='center';k.fillText(a,160,49);k.fillStyle='#2a1040';k.font='44px L';k.fillText(b,160,146);M(q,rbox(.66,.42,.03,.05),'#fff',0,0,-.015);pic(q,.64,.4,t,0,0,.04);return q};
await document.fonts.load('80px L');const cards=[card('NOME','F***** S****','#ff4d6d'),card('CPF','***.***.***-**','#8b3dff'),card('CONTA','****-*','#ff8a2b'),card('CHAVE PIX','*****@***','#1fae9a'),card('CPF','***.***.***-**','#ff4d6d'),card('NOME','M**** L***','#8b3dff')];
const rec=card('RECURSO','da Meta','#3f74c4');
const ped=pr(grp());M(ped,cyl(.42,.5,1.15),'#f4f0ff',0,.57,0);M(ped,cyl(.5,.5,.1),'#ffc21f',0,1.17,0);
// casamento em x=-60
const wed=pr(grp());wed.position.x=-60;{const a=(g,m,x,y,z,o,s)=>M(wed,g,m,x,y,z,o,s);a(new T.PlaneGeometry(30,14),'#ff9ccb',0,5,-3,0);const f=a(new T.PlaneGeometry(30,18),'#ffd9ea',0,0,5,0);f.rotation.x=-Math.PI/2}
const altar=pr(grp(wed));{const c=M(altar,new T.PlaneGeometry(1,9),'#e0315c',0,.01,3.2,0);c.rotation.x=-Math.PI/2;const ar=M(altar,tor(1.35,.09,Math.PI),'#fff',0,1.75,-1.3);for(const s of[-1,1])M(altar,cyl(.09,.09,1.75),'#fff',s*1.35,.87,-1.3);for(let i=0;i<19;i++){const q=i/18*Math.PI;M(altar,sph(.16,14),['#ff5f9e','#fff2a8','#b57bff','#fff'][i%4],Math.cos(q)*1.35,1.75+Math.sin(q)*1.35,-1.2,1)}for(const s of[-1,1])for(let i=0;i<3;i++)M(altar,sph(.15,14),['#ff5f9e','#fff2a8','#b57bff'][i],s*1.35+(i-1)*.14,.15+(i%2)*.12,-1.1)}
const chip=pr(grp(wed));M(chip,bx(2.5,.16,1.9),'#1f9a63',0,.3,0);M(chip,bx(2.1,.22,1.5),'#17714a',0,.12,0);M(chip,bx(1.15,.22,.95),'#23233a',0,.48,0);const ct=tex(256,200);ct.k.fillStyle='#23233a';ct.k.fillRect(0,0,256,200);ct.k.fillStyle='#ffc21f';ct.k.font='92px L';ct.k.textAlign='center';ct.k.fillText('CHIP',128,134);const cp=pic(chip,1,.8,ct,0,.6,0);cp.rotation.x=-Math.PI/2;for(let i=0;i<7;i++)for(const s of[-1,1])M(chip,bx(.07,.06,.24),'#ffc21f',-.48+i*.16,.41,s*.58,0);
const bots=Array.from({length:17},(_,i)=>{const b=pr(mkbot());b.scale.setScalar(1.75);wed.add(b);if(i%2)b.hat=M(b,cyl(.085,.085,.14),'#20203a',0,.43,0),b.dec=[b.hat,M(b,cyl(.14,.14,.02),'#20203a',0,.37,0),M(b,bx(.09,.04,.03),'#ff4d6d',0,.15,.09,0)];else b.dec=[M(b,new T.SphereGeometry(.17,20,10,0,7,0,1.5),new T.MeshToonMaterial({color:'#fff',transparent:true,opacity:.8,gradientMap:gm}),0,.31,-.04,0,[1,1,1]),M(b,cyl(.17,.24,.3),new T.MeshToonMaterial({color:'#fff',transparent:true,opacity:.55,gradientMap:gm}),0,.16,-.09,0),M(b,sph(.035,10),'#ff5f9e',.05,.4,.1,0)];b.ham=grp(b.ba[1]);M(b.ham,cyl(.012,.012,.2),'#a5673c',0,-.18,.06,0).rotation.x=1.2;M(b.ham,bx(.06,.06,.13),'#8890b0',0,-.15,.15);return b});
const book=grp(L.body);M(book,bx(.44,.05,.32),'#7a2f8f',0,1.12,.66);M(book,bx(.4,.05,.28),'#fff8e0',0,1.155,.66,0);book.rotation.x=0;const stole=grp(L.up);
// foguete em x=60
const site=pr(grp());site.position.x=60;{const st=tex(8,256),k=st.k,q=k.createLinearGradient(0,0,0,256);q.addColorStop(0,'#2b2a78');q.addColorStop(.55,'#c65a9b');q.addColorStop(1,'#ffb070');k.fillStyle=q;k.fillRect(0,0,8,256);pic(site,40,18,st,0,6,-7);const f=M(site,new T.PlaneGeometry(40,24),'#c98b5a',0,0,5,0);f.rotation.x=-Math.PI/2;for(let i=0;i<9;i++)M(site,sph(.5+.3*(i%3)),'#a86f78',-6+i*1.5,-.1,-5.5,0,[1.7,.7,.6]);M(site,cyl(.75,.9,.35),'#7d7f9c',-.35,.17,0)}
const tow=grp(site);for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])M(tow,bx(.12,8.6,.12),'#4b4d73',1.25+a*.35,4.3,b*.35);for(let i=0;i<9;i++){M(tow,bx(.8,.1,.8),'#5d608c',1.25,.6+i*.95,0);const d=M(tow,bx(.07,1.05,.07),'#5d608c',1.25,1.05+i*.93,.36,0);d.rotation.z=i%2?.65:-.65}
const jaw=[-1,1].map(s=>{const a=grp(site);a.position.set(.95,4.1,s*.3);M(a,bx(1.9,.26,.16),'#ffc21f',-.95,0,0);for(let i=0;i<4;i++)M(a,bx(.12,.27,.17),'#20203a',-.3-i*.42,0,0,0);return a});
function flame(p){const f=grp(p);M(f,new T.ConeGeometry(.24,1.3,20),glow('#ff8a2b'),0,-.65,0,0).rotation.x=Math.PI;M(f,new T.ConeGeometry(.13,.8,20),glow('#fff2a8'),0,-.4,.02,0).rotation.x=Math.PI;hal(f,'#ff8a2b',0,-.4,.2,2,.8);return f}
const boo=grp(site);M(boo,cyl(.36,.36,2.7),'#cfd6e6',0,1.35,0);M(boo,cyl(.37,.37,.2),'#4b4d73',0,2.5,0,0);for(let i=0;i<4;i++)M(boo,bx(.26,.05,.26),'#4b4d73',Math.cos(i*1.57+.78)*.46,2.35,Math.sin(i*1.57+.78)*.46);boo.f=flame(boo);
const ship=pr(grp());M(ship,cyl(.36,.36,1.9),'#e6ebf6',0,.95,0);M(ship,sph(.36),'#e6ebf6',0,1.9,0,1,[1,2.1,1]);for(const s of[-1,1]){const a=M(ship,bx(.26,.6,.05),'#4b4d73',s*.44,.4,0);const b=M(ship,bx(.18,.36,.05),'#4b4d73',s*.4,1.95,0)}ship.f=flame(ship);
const puf=Array.from({length:12},(_,i)=>M(site,sph(.42,16),'#fff',0,0,0,1));
// ---------- tempo
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ea=x=>{x=cl(x);return x*x*(3-2*x)},bk=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2},mix=(a,b,k)=>a+(b-a)*k,sn=Math.sin,PI=Math.PI;
const talk=t=>cl(.22+.6*Math.abs(sn(t*13))*(.6+.4*sn(t*5.3+1)));const blink=(t,o=0)=>(t+o)%2.7<.13?1:0;
const P=o=>{const q=o.clone().project(cam);return[(q.x+1)/2*W,(1-q.y)/2*H]};
function txt(s,x,y,z,c,al='center',k=1,st='#120a26',rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`${z}px L`;g.textAlign=al;g.lineJoin='round';g.lineWidth=z*.22;g.strokeStyle=st;g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore()}
function pill(s,x,y,z,bg,fg,k=1,al){g.save();g.translate(x,y);g.scale(k,k);g.font=`${z}px L`;const w=g.measureText(s).width+z*1.2;if(al=='l')g.translate(w/2,0);g.beginPath();g.roundRect(-w/2,-z*.78,w,z*1.56,z*.78);g.fillStyle=bg;g.strokeStyle='#120a26';g.lineWidth=z*.2;g.stroke();g.fill();g.textAlign='center';g.fillStyle=fg;g.fillText(s,0,z*.35);g.restore()}
function heart(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,30);g.bezierCurveTo(-55,-10,-30,-50,0,-22);g.bezierCurveTo(30,-50,55,-10,0,30);g.fillStyle=c;g.strokeStyle='#120a26';g.lineWidth=9;g.stroke();g.fill();g.restore()}
function conf(u,n=70){for(let i=0;i<n;i++){const a=(i*.618)%1,b=(i*.377)%1,x=a*W+sn(u*3+i)*40,y=-80+((b*1.2+u*(.35+.3*a))%1.25)*H;g.save();g.translate(x,y);g.rotate(u*4*(a-.5)*3+i);g.scale(1,Math.abs(sn(u*5+i))*.8+.2);g.fillStyle=['#ffc21f','#ff5fa8','#35e4ff','#6dff9d','#fff'][i%5];g.fillRect(-13,-20,26,40);g.restore()}}
function bub(s,x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.font='64px L';const w=g.measureText(s).width+80;g.beginPath();g.roundRect(-w/2,-70,w,112,42);g.moveTo(-w/2+50,36);g.lineTo(-w/2+10,95);g.lineTo(-w/2+100,38);g.fillStyle='#fff';g.strokeStyle='#120a26';g.lineWidth=16;g.lineJoin='round';g.stroke();g.fill();g.textAlign='center';g.fillStyle='#2a1040';g.fillText(s,0,8);g.restore()}
function reset(ox=0){for(const c of[G,L]){c.visible=false;c.position.set(0,0,0);c.rotation.set(0,0,0);c.body.rotation.set(0,0,0);c.body.position.set(0,0,0);c.body.scale.set(1,1,1);c.up.rotation.set(0,0,0);c.head.rotation.set(0,0,0);c.legs.forEach(l=>l.rotation.set(0,0,0));arm(c,0,-.5,.72,.12);arm(c,1,.5,.72,.12)}
 for(const p of props){p.visible=false;p.rotation.set(0,0,0)}for(const p of[dev,pad,ph,ship,rec,ped,...cards]){p.scale.setScalar(1);p.position.set(0,0,0)}S.add(ship);G.gl.visible=true;book.visible=false;bot.visible=desk.visible=pil.visible=vis.visible=false;bot.scale.setScalar(1);bot.rotation.set(0,0,0);bot.dec&&bot.dec.forEach(d=>d.visible=false);stars.forEach(s=>s.visible=false);S.add(vis);vis.scale.setScalar(1);vis.rotation.set(0,0,0);vm.color.set('#35e4ff');mics.forEach(m=>m.visible=true);puf.forEach(p=>p.visible=false);L.beard.position.x=0;L.beard.rotation.z=0;
 key.position.set(ox-3,6.5,6);key.target.position.set(ox,0,0);const c=ox<0?'#ff9ccb':ox>0?'#c65a9b':'#1b1140';S.background.set(c);S.fog.color.set(c);S.fog.near=ox?20:9;S.fog.far=ox?50:20}
function wear(){G.head.add(vis);vis.position.set(0,.56,.535);vis.visible=true;G.gl.visible=false}
const look=(x,y,z,a,b,c)=>{cam.position.set(x,y,z);cam.lookAt(a,b,c)};
// quem fala / escuta
function act(c,t,on,o={}){c.visible=true;c.up.position.y=.012*sn(t*4.2);face(c,{open:on?talk(t):(o.open||0),lid:Math.max(c===L?(o.lid??.42):(o.lid||0),blink(t,c===L?0:.7)),look:o.look||[0,0],brow:o.brow??(on?.35*sn(t*3.1)+.2:0),tilt:o.tilt||(c===L?.05:0)});c.head.rotation.z=(o.rz||0)+(on?.05*sn(t*3.7):0);c.head.rotation.x=(o.rx||0)+(on?.04*sn(t*6.1):0);c.head.rotation.y=o.ry||0}
const gest=(c,t,a=1)=>{arm(c,0,-.42-.08*sn(t*3),1.0+.16*a*sn(t*4.1),.5);arm(c,1,.42+.08*sn(t*2.7),1.0+.16*a*sn(t*3.6+2),.5)};
function duo(t,who,z=7.4){desk.visible=true;desk.position.set(0,0,1);G.position.set(-.68,0,.2);L.position.set(.7,0,.2);G.rotation.y=.12;L.rotation.y=-.12;act(G,t,who=='G',{look:who=='H'?[.8,0]:[0,0],ry:who=='H'?.25:0});act(L,t,who=='H',{look:who=='G'?[-.9,0]:[0,0],ry:who=='G'?-.2:0});arm(G,0,-.35,1.13,.55);arm(G,1,.3,who=='G'?1.25+.1*sn(t*5):1.13,.6);arm(L,0,-.12,1.13,.5);arm(L,1,.14,1.16,.44);look(0,2.1,z,0,1.75,0)}

const C='#3fd8ff',Yl='#ffc21f',HD='@techreviewsbroficial';
const lock=pr(grp());M(lock,rbox(.95,.78,.3,.14),Yl,0,0,-.15);M(lock,tor(.3,.075,PI),'#cfd6e6',0,.62,0);for(const q of[-1,1])M(lock,cyl(.075,.075,.3),'#cfd6e6',q*.3,.48,0);M(lock,sph(.1),'#2a1040',0,.06,.17,0,[1,1,.3]);M(lock,bx(.08,.24,.04),'#2a1040',0,-.1,.17,0);
const vil=pr(mkbot());vil.traverse(m=>{if(m.isMesh&&m.material!==INK&&m.material.color){const h=m.material.color.getHexString();if(['eef1fb','dfe3f2'].includes(h))m.material=mat('#4b4d73');if(h=='ffc21f')m.material=glow('#ff2f4f');if(h=='ff8a2b')m.material=mat('#8890b0')}});M(vil,bx(.27,.075,.2),'#14141f',0,.33,0,0);M(vil,bx(.1,.06,.05),'#14141f',.16,.34,-.06,0);
const sack=grp(vil);M(sack,sph(.12),'#c9a06a',-.2,.1,-.03);M(sack,cyl(.03,.05,.06),'#8a6336',-.2,.23,-.03,0);
const coin=pr(grp());M(coin,cyl(.13,.13,.035),Yl,0,0,0).rotation.x=PI/2;M(coin,cyl(.09,.09,.04),'#ffe38a',0,0,0,0).rotation.x=PI/2;
function wrap(s,x,y,z,w,c,f,lh=1.25){g.font=`${z}px ${f}`;g.textAlign='left';g.fillStyle=c;let l='',n=0;for(const q of s.split(' ')){if(l&&g.measureText(l+' '+q).width>w){g.fillText(l,x,y+n*z*lh);l=q;n++}else l=l?l+' '+q:q}g.fillText(l,x,y+n*z*lh);return y+(n+1)*z*lh}

globalThis.SP=null;const HDL='@techreviewsbroficial';
const CATS={noticia:{c:'#ffc21f',bg:'#101c3d',w:'#1f3a86',n:'NOTÍCIA'},dica:{c:'#3fd8ff',bg:'#07293a',w:'#12607c',n:'DICA'},podcast:{c:'#b98aff',bg:'#26104d',w:'#5a2bb0',n:'PODCAST'},top5:{c:'#b98aff',bg:'#26104d',w:'#5a2bb0',n:'TOP 5'},jogo:{c:'#ff7ac6',bg:'#3a0f2e',w:'#8a2468',n:'GAMES'}};
const board=pr(grp());M(board,rbox(1.3,1.3,.1,.14),'#20203a',0,0,-.05);const btx=tex(512,512);pic(board,1.22,1.22,btx,0,0,.075);
const IC={
 check:(k,c)=>{k.beginPath();k.moveTo(-60,5);k.lineTo(-15,50);k.lineTo(65,-45);k.stroke()},
 x:(k)=>{k.beginPath();k.moveTo(-52,-52);k.lineTo(52,52);k.moveTo(52,-52);k.lineTo(-52,52);k.stroke()},
 alerta:(k,c)=>{k.lineWidth=18;k.beginPath();k.moveTo(0,-78);k.lineTo(85,68);k.lineTo(-85,68);k.closePath();k.fill();k.fillStyle=k.strokeStyle='#fff';k.fillRect(-9,-28,18,52);k.beginPath();k.arc(0,45,11,0,7);k.fill()},
 moeda:(k,c)=>{k.beginPath();k.arc(0,0,82,0,7);k.fill();k.fillStyle='#fff';k.font='84px L';k.textAlign='center';k.fillText('R$',0,30)},
 play:(k)=>{k.beginPath();k.moveTo(-50,-70);k.lineTo(75,0);k.lineTo(-50,70);k.closePath();k.fill()},
 coracao:(k)=>{k.beginPath();k.moveTo(0,75);k.bezierCurveTo(-140,-20,-75,-120,0,-50);k.bezierCurveTo(75,-120,140,-20,0,75);k.fill()},
 cadeado:(k)=>{k.beginPath();k.arc(0,-25,42,PI,0);k.stroke();k.beginPath();k.roundRect(-68,-25,136,105,18);k.fill()},
 nuvem:(k)=>{for(const[x,y,r]of[[-52,20,42],[0,-15,60],[55,18,45]]){k.beginPath();k.arc(x,y,r,0,7);k.fill()}k.fillRect(-52,15,108,47)},
 download:(k)=>{k.beginPath();k.moveTo(0,-75);k.lineTo(0,25);k.moveTo(-45,-15);k.lineTo(0,30);k.lineTo(45,-15);k.moveTo(-70,72);k.lineTo(70,72);k.stroke()},
 chat:(k)=>{k.beginPath();k.roundRect(-82,-65,164,105,30);k.fill();k.beginPath();k.moveTo(-45,35);k.lineTo(-60,82);k.lineTo(0,35);k.fill();k.fillStyle='#fff';for(const x of[-38,0,38]){k.beginPath();k.arc(x,-12,10,0,7);k.fill()}},
 subindo:(k)=>{k.beginPath();k.moveTo(-80,60);k.lineTo(-25,0);k.lineTo(12,30);k.lineTo(75,-55);k.moveTo(25,-60);k.lineTo(78,-60);k.lineTo(78,-8);k.stroke()},
 descendo:(k)=>{k.beginPath();k.moveTo(-80,-60);k.lineTo(-25,0);k.lineTo(12,-30);k.lineTo(75,55);k.moveTo(25,60);k.lineTo(78,60);k.lineTo(78,8);k.stroke()},
 estrela:(k)=>{k.beginPath();for(let j=0;j<10;j++){const r=j%2?38:88,a=j*PI/5-PI/2;k[j?'lineTo':'moveTo'](Math.cos(a)*r,sn(a)*r)}k.closePath();k.fill()},
 fone:(k)=>{k.beginPath();k.arc(0,10,68,PI,0);k.stroke();for(const x of[-68,68]){k.beginPath();k.roundRect(x-22,5,44,72,16);k.fill()}},
 teclado:(k)=>{k.beginPath();k.roundRect(-92,-50,184,100,16);k.fill();k.fillStyle='#fff';for(let y=0;y<2;y++)for(let x=0;x<6;x++)k.fillRect(-77+x*27,-34+y*26,18,16);k.fillRect(-45,20,90,14)},
 carro:(k)=>{k.beginPath();k.roundRect(-92,-10,184,55,18);k.fill();k.beginPath();k.moveTo(-58,-8);k.lineTo(-32,-55);k.lineTo(35,-55);k.lineTo(62,-8);k.fill();k.fillStyle='#14141f';for(const x of[-48,48]){k.beginPath();k.arc(x,46,23,0,7);k.fill()}},
 bateria:(k)=>{k.lineWidth=16;k.strokeRect(-82,-42,150,84);k.fillRect(74,-18,16,36);k.fillRect(-66,-26,52,52)},
 wifi:(k)=>{for(const r of[35,65,95]){k.beginPath();k.arc(0,55,r,-PI*.78,-PI*.22);k.stroke()}k.beginPath();k.arc(0,58,15,0,7);k.fill()},
 camera:(k)=>{k.fillRect(-35,-65,70,30);k.beginPath();k.roundRect(-90,-45,180,112,20);k.fill();k.fillStyle='#fff';k.beginPath();k.arc(0,10,37,0,7);k.fill();k.fillStyle='#14141f';k.beginPath();k.arc(0,10,20,0,7);k.fill()},
 chip:(k)=>{k.lineWidth=12;for(let j=-1;j<2;j++){k.beginPath();k.moveTo(j*34,-88);k.lineTo(j*34,88);k.moveTo(-88,j*34);k.lineTo(88,j*34);k.stroke()}k.beginPath();k.roundRect(-60,-60,120,120,14);k.fill();k.fillStyle='#fff';k.fillRect(-26,-26,52,52)},
 relogio:(k)=>{k.beginPath();k.arc(0,0,78,0,7);k.stroke();k.beginPath();k.moveTo(0,-45);k.lineTo(0,0);k.lineTo(32,20);k.stroke()},
 lupa:(k)=>{k.beginPath();k.arc(-15,-15,52,0,7);k.stroke();k.beginPath();k.moveTo(25,25);k.lineTo(72,72);k.stroke()},
 escudo:(k)=>{k.beginPath();k.moveTo(0,-85);k.lineTo(72,-55);k.quadraticCurveTo(75,45,0,88);k.quadraticCurveTo(-75,45,-72,-55);k.closePath();k.fill();k.strokeStyle='#fff';k.lineWidth=17;k.beginPath();k.moveTo(-30,0);k.lineTo(-5,25);k.lineTo(35,-22);k.stroke()},
 controle:(k)=>{k.beginPath();k.roundRect(-92,-45,184,90,44);k.fill();k.fillStyle='#fff';k.fillRect(-65,-8,44,15);k.fillRect(-51,-22,15,44);for(const[x,y]of[[36,-12],[60,10]]){k.beginPath();k.arc(x,y,11,0,7);k.fill()}},
 satelite:(k)=>{k.save();k.rotate(-.6);k.fillRect(-28,-28,56,56);k.fillRect(-100,-20,58,40);k.fillRect(42,-20,58,40);k.fillRect(-45,-5,90,10);k.restore()},
 pessoas:(k)=>{for(const x of[-42,42]){k.beginPath();k.arc(x,-38,28,0,7);k.fill();k.beginPath();k.roundRect(x-40,0,80,75,30);k.fill()}},
 tv:(k)=>{k.beginPath();k.roundRect(-92,-65,184,115,14);k.fill();k.fillRect(-45,62,90,14);k.fillStyle='#fff';k.beginPath();k.moveTo(-18,-38);k.lineTo(30,-8);k.lineTo(-18,22);k.fill()}};
window.ICONES=Object.keys(IC);
function paint(t,w,h,s,c){const k=t.k;k.save();k.fillStyle='#fffdf6';k.fillRect(0,0,w,h);const tx=(s.texto||'').toUpperCase(),two=(s.valor||''),cy=h*(two?.3:tx?.38:.5);
 if(s._img){const q=s._img,m=Math.min(w*.92/q.width,h*(tx?.74:.94)/q.height);k.drawImage(q,w/2-q.width*m/2,(tx?h*.42:h/2)-q.height*m/2,q.width*m,q.height*m)}
 else if(IC[s.icone]){k.save();k.translate(w/2,cy);const z=Math.min(w,h)/(two?390:tx?300:240);k.scale(z,z);k.fillStyle=k.strokeStyle=s.cor||c;k.lineWidth=26;k.lineCap=k.lineJoin='round';IC[s.icone](k,c);k.restore()}
 const fit=(q,y,z,f)=>{k.font=z+'px L';while(k.measureText(q).width>w*.88)k.font=--z+'px L';k.textAlign='center';k.fillStyle=f;k.fillText(q,w/2,y)};
 if(two)fit(two,h*.75,w*.27,'#2a1040');if(tx)fit(tx,h*(two?.9:.84),w*.15,'#2a1040');k.restore();t.needsUpdate=true}
function pose(c,n,side){const a=(i,x,y,z)=>arm(c,i,x,y,z),o={};if(n=='feliz'){o.open=.65;o.brow=1;a(0,-.66,1.85,.2);a(1,.6,1.25,.6)}else if(n=='surpreso'){o.open=.85;o.brow=1;a(0,-.55,1.95,.28);a(1,.55,1.95,.28)}else if(n=='serio'){o.open=0;o.brow=-.5;o.tilt=.2;a(0,-.22,1.1,.5);a(1,.24,1.06,.55)}else if(n=='pensando'){o.open=0;o.brow=.5;o.look=[.5,.7];a(0,-.3,1.0,.5);a(1,.16,1.5,.66)}else if(n=='comemorando'){o.open=.8;o.brow=1;a(0,-.68,1.88,.2);a(1,.68,1.88,.2)}else{o.open=.45;o.brow=.6;a(0,-.5,1.05,.45);a(1,.6,1.4,.6)}return o}
const errs=[];
function lines(s,z,w,f){g.font=`${z}px ${f}`;const r=[];for(const p of s.split('\n')){let l='';for(const q of p.split(' ')){if(l&&g.measureText(l+' '+q).width>w){r.push(l);l=q}else l=l?l+' '+q:q}r.push(l)}return r}
function fitT(s,z,min,w,hmax,f,lh){for(;;z-=2){const r=lines(s,z,w,f);g.font=`${z}px ${f}`;if(r.length*z*lh<=hmax&&r.every(q=>g.measureText(q).width<=w))return[z,r];if(z<=min){errs.push('Texto longo demais: "'+s.slice(0,50)+'..."');return[z,r]}}}
function draw(s,x,y,zm,min,w,hmax,c,f,lh){if(!s)return y;const[z,r]=fitT(s,zm,min,w,hmax,f,lh);g.font=`${z}px ${f}`;g.textAlign='left';g.fillStyle=c;r.forEach((q,i)=>g.fillText(q,x,y+z*.82+i*z*lh));return y+r.length*z*lh}
window.load=async sp=>{SP=sp;for(const c of sp.cards){const t=c.tela;if(t&&t.svg_data){t._img=await new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=()=>no('imagem da tela não abriu');m.src=t.svg_data})}}return 1};
window.shot=i=>{errs.length=0;const sp=SP,K=CATS[sp.categoria],c=sp.cards[i],n=sp.cards.length,tp=c.tipo;reset();screens(1.3+i);neon.visible=shelf.visible=false;bulbs.forEach(b=>b.visible=false);WALL.material.color.set(K.w);S.background.set(K.bg);S.fog.color.set(K.bg);cam.aspect=W/H;cam.updateProjectionMatrix();R.setSize(W,H,false);
 const duo=sp.hollow===true&&(sp.categoria=='podcast'||sp.categoria=='top5');if(sp.hollow&&!duo)errs.push('Hollow só aparece em podcast e top5');
 const ob=c.objeto||'nenhum',o=pose(G,c.pose||'explicando');act(G,.9,0,{look:ob!='nenhum'?[.6,0]:[0,0],ry:ob!='nenhum'?.22:0,...o});
 const show=duo&&(tp=='capa'||tp=='final');G.position.x=show?-.8:ob=='nenhum'?0:-.64;if(show){act(L,.9,0,{lid:.42});L.position.x=.82;L.rotation.y=-.15}
 look(0,2.45,show?7.2:6.5,0,2.42,0);const tl=c.tela||{};
 if(!show||ob=='nenhum'){const at=(p,x,y,z,s=1,r=[0,-.16,-.05])=>{p.visible=true;p.position.set(x,y,z);p.scale.setScalar(s);p.rotation.set(...r)};
  if(ob=='celular'){paint(pt,360,720,tl,K.c=='#ffc21f'?'#e08a00':K.c);at(ph,.74,1.8,.75)}
  else if(ob=='placa'){paint(btx,512,512,tl,K.c=='#ffc21f'?'#e08a00':K.c);at(board,.72,1.68,.75,1,[0,-.18,.05])}
  else if(ob=='cadeado')at(lock,.72,1.2,.8,1.12,[0,-.2,-.07]);
  else if(ob=='controle')at(pad,.72,1.55,.9,2,[.1,-.3,.15]);
  else if(ob=='oculos'){vis.visible=true;vis.position.set(.74,1.6,.9);vis.scale.setScalar(1.15);vis.rotation.set(.1,-.35,.06)}
  else if(ob=='foguete'){ship.f.visible=true;at(ship,.72,.85,.3,.62,[0,0,-.18])}
  else if(ob=='robo'||ob=='golpista'){const b=ob=='robo'?bot:vil;if(ob=='golpista')sack.visible=true;at(b,.7,.75,.8,2.6,[0,-.3,0]);b.ba[1].rotation.z=2.3}
  else if(ob=='moeda'){at(coin,.72,1.6,.9,3.4,[0,-.4,0])}
  else if(ob!='nenhum')errs.push('Objeto desconhecido: '+ob)}
 R.render(S,cam);g.drawImage(R.domElement,0,0);const rgb=[1,3,5].map(j=>parseInt(K.bg.slice(j,j+2),16)).join(',');
 const q=g.createLinearGradient(0,0,0,770);q.addColorStop(0,`rgba(${rgb},.97)`);q.addColorStop(.78,`rgba(${rgb},.92)`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(0,0,W,770);
 g.fillStyle=K.bg;g.fillRect(0,1235,W,115);g.fillStyle=K.c;g.fillRect(0,1235,W,8);g.fillRect(0,0,W,18);g.textAlign='left';g.fillStyle='#fff';g.font='42px L';g.fillText(HDL,70,1308);g.textAlign='right';g.fillStyle=K.c;g.fillText(i==0?'Arrasta >':`${i+1} de ${n}`,W-70,1308);
 pill((sp.etiqueta||K.n).toUpperCase(),70,92,38,K.c,K.bg,1,'l');if(sp.data){g.font='38px L';g.textAlign='right';g.fillStyle='#fff';g.fillText(sp.data,W-70,105)}
 const bot2=c.fonte?585:625;let y=158;
 if(tp=='capa'){y=draw(c.titulo.toUpperCase(),70,y,112,68,940,300,K.c,'L',1.04);draw(c.texto,70,y+14,52,42,940,bot2-y-14,'#fff','B',1.2)}
 else if(tp=='dado'){y=draw(c.numero,70,y,190,90,940,200,K.c,'L',1);y=draw((c.titulo||'').toUpperCase(),70,y,62,46,940,130,'#fff','L',1.08);draw(c.texto,70,y+10,48,42,940,bot2-y-10,'#fff','B',1.2)}
 else if(tp=='texto'){let x=70;if(c.ordem){g.font='180px L';g.textAlign='left';g.fillStyle=K.c;g.fillText(c.ordem,70,y+148);x=70+g.measureText(c.ordem).width+38}y=Math.max(c.ordem?y+170:0,draw(c.titulo.toUpperCase(),x,y,80,54,W-70-x,185,K.c,'L',1.06));draw(c.texto,70,y+16,54,42,940,bot2-y-16,'#fff','B',1.22)}
 else if(tp=='final'){y=draw(c.titulo.toUpperCase(),70,y,96,62,940,310,K.c,'L',1.05);draw(c.texto||'Conta nos comentários.',70,y+10,52,42,940,bot2-y-10,'#fff','B',1.2);if(c.botao)pill(c.botao.toUpperCase(),W/2,1160,46,K.c,K.bg)}
 else errs.push('Tipo desconhecido: '+tp);
 if(c.fonte){g.font='32px B';g.textAlign='left';g.fillStyle='rgba(255,255,255,.8)';const s='Fonte: '+c.fonte;if(g.measureText(s).width>940)errs.push('Fonte longa demais');g.fillText(s,70,632)}
 return{png:cv.toDataURL('image/png'),erros:[...errs]}};
Promise.all([document.fonts.load('80px L'),document.fonts.load('80px B')]).then(()=>{window.ready=1});
