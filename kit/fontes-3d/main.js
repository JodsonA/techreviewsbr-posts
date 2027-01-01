import * as T from 'three';
const W=1080,H=1920,cv=document.getElementById('c');cv.width=W;cv.height=H;const g=cv.getContext('2d');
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
const bot=new T.Group();S.add(bot);M(bot,bx(.24,.19,.18),'#eef1fb',0,.27,0);M(bot,bx(.19,.11,.02),'#1b1b2c',0,.27,.095,0);for(const s of[-1,1]){M(bot,sph(.022),glow('#ffc21f'),s*.045,.275,.108,0);M(bot,sph(.035),'#ff8a2b',s*.14,.27,0,0)}M(bot,bx(.2,.17,.15),'#dfe3f2',0,.07,0);M(bot,cyl(.008,.008,.1),'#8890b0',0,.41,0,0);M(bot,sph(.03),glow('#ff4d6d'),0,.47,0,0);const ba=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.12,.12,0);bot.add(a);M(a,caps(.022,.11),'#ff8a2b',0,-.07,0,1);return a});
// ---------- cenario
const fl=M(S,new T.PlaneGeometry(30,16),'#6a3b34',0,0,4,0);fl.rotation.x=-Math.PI/2;for(let i=-14;i<15;i++){const l=M(S,new T.PlaneGeometry(.025,16),glow('#4a2730'),i*.6,.003,4,0);l.rotation.x=-Math.PI/2;l.castShadow=false}
M(S,new T.PlaneGeometry(30,10),'#3b2680',0,5,-2.4,0);M(S,bx(30,.22,.08),'#23164f',0,.11,-2.36,0);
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
// ---------- tempo
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ea=x=>{x=cl(x);return x*x*(3-2*x)},bk=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2},mix=(a,b,k)=>a+(b-a)*k;
const talk=(t,a,b)=>t>a&&t<b?cl(.25+.55*Math.abs(Math.sin(t*13))*(.6+.4*Math.sin(t*5.3+1))):0;const blink=(t,o=0)=>{const p=(t+o)%2.7;return p<.13?1:0};
const CUT=[0,3.4,7,10.4,14.2,17.6];window.DUR=17.6;
const CAP=[[.25,3.3,'O Gadw comprou um óculos','que sabe TUDO'],[3.6,6.9,'Primeiro teste:','analisar o Hollow'],[7.2,10.3,'E ele achou alguém','morando na barba'],[10.5,12.15,'O óculos era incrível...',''],[12.2,14.1,'até acabar a bateria','no meio do caminho'],[14.5,15.7,'"Eu avisei."','']];
const P=(o)=>{const q=o.clone().project(cam);return[(q.x+1)/2*W,(1-q.y)/2*H]};
function hudTxt(s,x,y,z,c,al='left'){g.font=`${z}px L`;g.textAlign=al;g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle='#0d0a2a';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function br(x,y,w,h,l,c){g.strokeStyle=c;g.lineWidth=9;g.lineCap='round';for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const X=x+a*w/2,Y=y+b*h/2;g.beginPath();g.moveTo(X-a*l,Y);g.lineTo(X,Y);g.lineTo(X,Y-b*l);g.stroke()}}
function reset(){for(const c of[G,L]){c.visible=true;c.position.set(0,0,0);c.rotation.set(0,0,0);c.body.rotation.set(0,0,0);c.body.position.set(0,0,0);c.up.rotation.set(0,0,0);c.up.position.set(0,0,0);c.head.rotation.set(0,0,0);c.legs.forEach(l=>l.rotation.set(0,0,0));arm(c,0,-.5,.72,.12);arm(c,1,.5,.72,.12)}G.gl.visible=true;bot.visible=desk.visible=pil.visible=vis.visible=false;stars.forEach(s=>s.visible=false);vm.color.set('#35e4ff');vis.removeFromParent();S.add(vis);vis.rotation.set(0,0,0);bot.rotation.set(0,0,0);mics.forEach(m=>m.visible=true)}
function wear(){G.head.add(vis);vis.position.set(0,.56,.535);vis.visible=true;G.gl.visible=false}
window.frame=t=>{reset();screens(t);const n=CUT.findIndex((c,i)=>t<CUT[i+1]),u=t-CUT[n];neon.h.material.opacity=.7+.12*Math.sin(t*5)+(Math.sin(t*37)>.96?-.3:0);let post=()=>{};
 const br1=c=>{c.up.position.y=.012*Math.sin(t*4.2)};br1(G);br1(L);
 if(n==0){L.visible=false;const d=cl((u-.75)/.45),hit=u>1.2;G.position.z=.4;
  if(hit)wear();else{vis.visible=u>.3;vis.position.set(0,mix(4.6,1.95,d*d),.94);vis.rotation.set(0,(1-d)*5,0)}
  const sq=hit?Math.exp(-(u-1.2)*7)*Math.sin((u-1.2)*28)*.09:0;G.body.scale.set(1+sq,1-sq,1+sq);G.head.rotation.x=hit?0:-.22*ea(u*2);
  const j=u>1.75?Math.abs(Math.sin((u-1.75)*6.2))*.2:0;G.body.position.y=j;const w=ea((u-1.5)*4);
  arm(G,0,mix(-.5,-.68,w),mix(.75,1.9,w)+.06*Math.sin(t*14),mix(.2,.2,w));arm(G,1,mix(.5,.68,w),mix(.75,1.9,w)-.06*Math.sin(t*14),.2);
  face(G,{open:hit?.9*ea((u-1.3)*5):.25,look:[0,1],brow:hit?1:.6});cam.position.set(mix(-.55,.35,ea(u/3.4)),1.75,mix(7.1,5.7,ea(u/3.4)));cam.lookAt(0,1.62,.3);
  post=()=>{if(hit&&u<1.75){const k=(u-1.2)/.55,[x,y]=P(v(0,1.97,.95));g.strokeStyle=`rgba(255,210,63,${1-k})`;g.lineWidth=16*(1-k)+3;g.lineCap='round';for(let i=0;i<14;i++){const a=i/14*6.283,r=230+260*k;g.beginPath();g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.lineTo(x+Math.cos(a)*(r+90*(1-k)),y+Math.sin(a)*(r+90*(1-k)));g.stroke()}}}
 }
 if(n==1){G.visible=false;desk.visible=true;desk.position.set(0,0,.85);mics.forEach(m=>m.visible=false);L.position.z=.05;arm(L,0,-.12,1.13,.5);arm(L,1,.14,1.16,.44);face(L,{lid:Math.max(.42,blink(t)),look:[.35*Math.sin(u*1.1),0],brow:-.3+.9*ea((u-2.2)*4),tilt:.08});L.head.rotation.z=.05*Math.sin(u*1.3);
  cam.position.set(.25*Math.sin(u*2.1),2.0+.05*Math.sin(u*3.4),mix(6.3,4.7,ea(u/3)));cam.lookAt(.05*Math.sin(u*1.7),1.78,0);
  post=()=>{g.fillStyle='rgba(30,220,255,.13)';g.fillRect(0,0,W,H);const q=g.createRadialGradient(W/2,H*.45,500,W/2,H*.45,1150);q.addColorStop(0,'rgba(5,20,70,0)');q.addColorStop(1,'rgba(5,20,70,.8)');g.fillStyle=q;g.fillRect(0,0,W,H);const sy=300+((u*620)%1000);g.fillStyle='rgba(120,245,255,.35)';g.fillRect(60,sy,W-120,6);
   const[x,y]=P(v(0,1.82,.4)),z=5.2/(cam.position.z),s=mix(1.6,1,bk(u*2.2));br(x,y,620*z*s,760*z*s,80,'#6df2ff');hudTxt('MODO ANÁLISE',90,250,50,'#6df2ff');
   if(u>.7)hudTxt('ALVO: HOLLOW',90,325,58,'#fff');if(u>1.25)hudTxt(`BARBA: ${Math.round(97*ea((u-1.25)*1.8))}%`,90,1270,72,'#ffc21f');if(u>2)hudTxt(`PACIÊNCIA: ${Math.round(mix(60,3,ea((u-2)*1.6)))}%`,W-90,1270,60,'#ff6f91','right');if(Math.sin(u*9)>0){g.fillStyle='#ff4d6d';g.beginPath();g.arc(W-110,233,20,0,7);g.fill()}}
 }
 if(n==2){G.visible=false;L.position.z=.2;const p=bk((u-.75)*2.6),sh=u<.85?Math.sin(u*48)*.02*ea(u*3):0;L.beard.position.x=sh;L.beard.rotation.z=sh;bot.visible=u>.72;bot.position.set(.03,.78+.42*p*(u>.72?1:0),mix(.62,.86,p));bot.rotation.z=.12*Math.sin(u*7);ba[0].rotation.z=-.4;ba[1].rotation.z=2.5+.5*Math.sin(u*17);
  arm(L,0,-.52,.75,.15);arm(L,1,.52,.75,.15);const s=ea((u-.95)*6);face(L,{lid:Math.max(mix(.42,.0,s),blink(t,1)),look:[.1,mix(0,-1,s)],brow:s*1.1});L.head.rotation.x=.1*s;L.head.rotation.z=u>2?.09*ea((u-2)*3):0;
  cam.position.set(mix(.5,.15,ea(u/3)),1.85,mix(5.7,4.9,ea(u/2.6)));cam.lookAt(.02,1.6,.2);
  post=()=>{if(u>1.3){const[x,y]=P(v(bot.position.x+.03,bot.position.y+.62,bot.position.z)),k=bk((u-1.3)*4);g.save();g.translate(x+255,y+60);g.scale(k,k);g.beginPath();g.roundRect(-105,-85,210,120,42);g.moveTo(-62,28);g.lineTo(-100,85);g.lineTo(-15,30);g.fillStyle='#fff';g.strokeStyle='#120a26';g.lineWidth=16;g.lineJoin='round';g.stroke();g.fill();g.font='78px L';g.textAlign='center';g.fillStyle='#2a1040';g.fillText('Oi!',0,4);g.restore()}}
 }
 if(n==3){L.visible=false;pil.visible=true;const dead=u>1.5,hit=2.15,sp=1.0;const x=mix(-1.75,.42,cl(u/hit));G.position.set(x,0,.45);G.rotation.y=Math.PI/2*.86;wear();
  if(dead)vm.color.set(Math.sin(u*60)>0&&u<1.75?'#35e4ff':'#181830');
  if(u<hit){const w=u*9.5;G.legs[0].rotation.x=Math.sin(w)*.75;G.legs[1].rotation.x=-Math.sin(w)*.75;G.body.position.y=Math.abs(Math.cos(w))*.06;if(dead){arm(G,0,-.25,1.25,.75);arm(G,1,.25,1.3+.1*Math.sin(w),.75)}else{arm(G,0,-.42,.85,.4*Math.sin(w));arm(G,1,.42,.85,-.4*Math.sin(w))}face(G,{open:dead?.35:.6,brow:1})}
  else{const k=cl((u-hit-.12)/.42),f=k*k;G.position.x=mix(.42,.3,ea(k));G.body.rotation.x=-1.45*f;G.body.position.set(0,.3*f+Math.max(0,Math.sin((k)*3.14))*.12,-.1*f);if(u>hit+.54)G.body.position.y=.3+.1*Math.exp(-(u-hit-.54)*8)*Math.abs(Math.sin((u-hit-.54)*20));G.legs[0].rotation.x=-.5*f;G.legs[1].rotation.x=-.25*f+.1*Math.sin(u*9);arm(G,0,-.8,1.35,.1);arm(G,1,.8,1.35,.1);face(G,{open:.7,brow:1});
   vis.rotation.z=.3*f;vis.position.y=.56+.12*f;if(u>hit+.5){const c=v();G.head.getWorldPosition(c);stars.forEach((s,i)=>{const a=u*4.5+i*1.2566;s.visible=true;s.position.set(c.x-.35+Math.cos(a)*.55,c.y+.75+.05*Math.sin(a*2),c.z+Math.sin(a)*.4);s.rotation.y=a})}}
  const q=u>hit&&u<hit+.35?(1-(u-hit)/.35)*.09*Math.sin(u*95):0;const cx=mix(mix(-.6,.05,ea(u/2.1)),-.92,ea((u-2.25)*2.2));cam.position.set(cx,mix(1.6,1.75,ea((u-2.2)*2))+q,mix(7.6,8.7,ea((u-2.2)*2)));cam.lookAt(cx+q,1.4,.3);
  post=()=>{const p=u<1.5?Math.max(0,Math.round(mix(12,0,u/1.45))):0;const X=W/2-150,Y=290,c=p>5?'#ffc21f':'#ff4d6d';const wob=p<4&&u<2.2?Math.sin(u*45)*6:0;g.save();g.translate(wob,0);g.beginPath();g.roundRect(X,Y,270,120,28);g.fillStyle='#120a26';g.fill();g.lineWidth=12;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.beginPath();g.roundRect(X+282,Y+35,20,50,8);g.fill();g.fillStyle=c;if(p>0){g.beginPath();g.roundRect(X+18,Y+18,Math.max(16,234*p/12),84,14);g.fill()}hudTxt(p+'%',X+135,Y+88,80,'#fff','center');g.restore();
   if(u>hit&&u<hit+.5){const[x,y]=P(v(.95,1.95,.5)),k=bk((u-hit)*9);g.save();g.translate(Math.min(x-20,W-285),y-140);g.rotate(-.12);g.scale(k,k);g.beginPath();for(let i=0;i<24;i++){const r=i%2?150:225,a=i/24*6.283;g[i?'lineTo':'moveTo'](Math.cos(a)*r*1.15,Math.sin(a)*r)}g.closePath();g.fillStyle='#ffc21f';g.strokeStyle='#120a26';g.lineWidth=16;g.stroke();g.fill();g.font='120px L';g.textAlign='center';g.fillStyle='#d4204a';g.fillText('PÁ!',0,42);g.restore()}}
 }
 if(n==4){desk.visible=true;desk.position.set(0,0,1.0);G.position.set(-.68,0,.2);L.position.set(.7,0,.2);G.rotation.y=.12;L.rotation.y=-.12;arm(G,0,-.35,1.13,.55);arm(G,1,.3,1.13,.6);arm(L,0,-.12,1.13,.5);arm(L,1,.14,1.16,.44);
  const tk=talk(u,.35,1.15);face(L,{open:tk,lid:Math.max(.42,blink(t)),look:[-.9*(u<1.7),0],brow:-.2});L.head.rotation.y=u<1.7?-.3:0;const la=u>1.5;face(G,{open:la?.55+.25*Math.sin(u*16):0,lid:blink(t,.7),look:[u<1.7?.8:0,0],brow:la?1:-.2,tilt:la?0:.25});G.head.rotation.z=la?.05*Math.sin(u*16):-.1;
  cam.position.set(0,2.15,mix(7.6,7.0,ea(u/3)));cam.lookAt(0,2.0+.25*ea((u-1.3)*2.5),0);
  post=()=>{if(u>1.45){const k=bk((u-1.45)*2.8),k2=bk((u-1.75)*2.8);const big=(s,y,z,k,c)=>{g.save();g.translate(W/2,y);g.scale(k,k);g.font=`${z}px L`;g.textAlign='center';g.lineJoin='round';g.lineWidth=34;g.strokeStyle='#2a1040';g.strokeText(s,0,8);g.fillStyle='#a33b00';g.fillText(s,0,10);g.fillStyle=c;g.fillText(s,0,0);g.restore()};big('TOP 5',395,210,k,'#ffc21f');if(u>1.6)big('DA SEMANA',545,140,bk((u-1.6)*2.8),'#ffc21f');if(u>1.9){const q=bk((u-1.9)*3);g.save();g.translate(W/2,1455);g.scale(q,q);g.beginPath();g.roundRect(-330,-62,660,124,62);g.fillStyle='#ffc21f';g.strokeStyle='#2a1040';g.lineWidth=14;g.stroke();g.fill();g.font='70px L';g.textAlign='center';g.fillStyle='#2a1040';g.fillText('TODO SÁBADO',0,24);g.restore();hudTxt('TechReviewsBR',W/2,1590,58,'#fff','center')}}}
 }
 R.render(S,cam);g.drawImage(R.domElement,0,0);post();
 for(const[a,b,x,y]of CAP)if(t>=a&&t<b){const k=bk((t-a)*5);g.save();g.translate(W/2,1420);g.scale(k,k);[x,y].forEach((s,i)=>{if(!s)return;let z=82;g.font=`${z}px L`;while(g.measureText(s).width>900)g.font=`${--z}px L`;g.textAlign='center';g.lineJoin='round';g.lineWidth=24;g.strokeStyle='#120a26';g.strokeText(s,0,i*96);g.fillStyle=i?'#ffc21f':'#fff';g.fillText(s,0,i*96)});g.restore()}
 const f=CUT.slice(1,-1).reduce((m,c)=>Math.max(m,1-Math.abs(t-c)/.07),0);if(f>0){g.fillStyle=`rgba(255,255,255,${f*.35})`;g.fillRect(0,0,W,H)}
};
window.shot=t=>{frame(t);return cv.toDataURL('image/jpeg',.93)};
document.fonts.load('80px L').then(()=>{window.ready=1});
