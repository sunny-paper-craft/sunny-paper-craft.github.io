// 써니의 종이공방 3D 미리보기 공용. 단위는 mm. x 오른쪽, y 위, z 앞
const S3=(()=>{
const $=s=>document.querySelector(s);
if(!window.THREE||!THREE.OrbitControls){const m=$('#msg'); m.innerHTML='<p>3D 화면을 불러오지 못했어요. 인터넷을 확인해 주세요. <button>다시 불러오기</button></p>'; m.querySelector('button').onclick=()=>location.reload(); throw new Error('three 없음')}
const D=Math.PI/180,V=(x,y,z)=>new THREE.Vector3(x,y,z),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=$('#c'),rd=new THREE.WebGLRenderer({canvas:cv,antialias:true}); rd.outputEncoding=THREE.sRGBEncoding; rd.shadowMap.enabled=true; rd.shadowMap.type=THREE.PCFSoftShadowMap; rd.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene(); sc.background=new THREE.Color('#FFD54A');
const cam=new THREE.PerspectiveCamera(30,1,10,5000),ct=new THREE.OrbitControls(cam,cv); ct.enableDamping=true; ct.enablePan=false; ct.maxPolarAngle=1.54; ct.autoRotateSpeed=.9;
sc.add(new THREE.HemisphereLight('#ffffff','#FFF1CC',.68));
for(const [x,y,z,i] of[[60,40,200,.2],[-40,40,-200,.2]]){const l=new THREE.DirectionalLight('#fff',i); l.position.set(x,y,z); sc.add(l)}
const sun=new THREE.DirectionalLight('#fff',.3); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-.0008; sun.shadow.normalBias=.5; sun.shadow.radius=5; sc.add(sun,sun.target);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000),new THREE.ShadowMaterial({color:'#8A5A00',opacity:.2})); fl.rotation.x=-90*D; fl.position.y=-.4; fl.receiveShadow=true; sc.add(fl);
const root=new THREE.Group(); sc.add(root);
// ---- 종이 조각
const ld=new THREE.TextureLoader(),TC={}; let wait=0;
const tx=n=>TC[n]||(wait++,TC[n]=Object.assign(ld.load(TEX[n][0],()=>wait--),{encoding:THREE.sRGBEncoding,anisotropy:8}));
const mt=(c,o={})=>new THREE.MeshLambertMaterial({color:new THREE.Color(c).convertSRGBToLinear(),...o}),art=(n,o={})=>n[0]==='#'?mt(n,o):new THREE.MeshLambertMaterial({map:tx(n),...o}),PAPER=mt('#FFFDF6');
const add=(p,m,x=0,y=0,z=0)=>{m.position.set(x,y,z); m.castShadow=m.receiveShadow=true; p.add(m); return m};
const box=(p,w,h,d,x=0,y=0,z=0,m=PAPER)=>add(p,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z);
const sheet=(p,f,b,w,h,x=0,y=0,z=0,t=.35)=>box(p,w,h,t,x,y,z,[PAPER,PAPER,PAPER,PAPER,f?art(f):PAPER,b?art(b):PAPER]);   // 네모 종이. 앞(+z)과 뒤 그림
const cream=c=>{const k=new THREE.Color(c).convertSRGBToLinear(); return m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>\n diffuseColor.rgb=vec3(${k.r.toFixed(3)},${k.g.toFixed(3)},${k.b.toFixed(3)});`)}; m.customProgramCacheKey=()=>c; return m}};
const cut=(p,f,b,x=0,y=0,z=0,t=.6,edge='#F3E9CF')=>{   // 오린 조각. 도안의 (0,0)이 묶음의 원점
  const g=new THREE.Group(),[,w,h,cx,cy]=TEX[f],geo=new THREE.PlaneGeometry(w,h),q=(m,z,r)=>{const o=add(g,new THREE.Mesh(geo,m),cx,cy,z); if(r) o.rotation.y=Math.PI; return o};
  q(art(f,{alphaTest:.5}),t/2); const B=b&&b[0]!=='#'?b:null;
  if(B){const o=q(art(B,{alphaTest:.5}),-t/2,1); o.position.x=-TEX[B][3]} else q(cream(b||'#FFFDF6')(art(f,{alphaTest:.5,side:THREE.BackSide})),-t/2);
  for(let i=1;i<4;i++) q(cream(edge)(art(f,{alphaTest:.5,side:THREE.DoubleSide})),-t/2+t*i/4).castShadow=false;
  g.position.set(x,y,z); p.add(g); return g};
const crop=(m,u0,u1,v0,v1)=>{for(const [i,f] of[[16,1],[20,0]]){const a=m.geometry.attributes.uv; for(let k=i;k<i+4;k++){const u=a.getX(k),v=a.getY(k); a.setXY(k,f?u0+u*(u1-u0):u,v0+v*(v1-v0))}} return m};   // 네모 종이의 그림을 일부만 쓴다
const grp=(p,x=0,y=0,z=0)=>{const g=new THREE.Group(); g.position.set(x,y,z); p.add(g); return g};
// ---- 움직임: 이름표가 붙은 숫자(P)를 정해진 시간 동안 부드럽게 바꾼다
const P={},A={}; let cfg,mode,fly=null,follow=null,last=null,playing=null;
const ease=u=>u*u*(3-2*u);
const to=set=>{for(const k in set){const [v,delay=0,dur=.9,next]=[].concat(set[k]); A[k]={a:null,b:v,t:-delay,d:dur,n:next}}};   // next: 거쳐 간 다음 이어서 갈 곳 [값,기다림,시간]
const goal=k=>A[k]?(A[k].n?A[k].n[0]:A[k].b):P[k],tgl=(k,delay=0)=>to({[k]:[goal(k)>.5?0:1,delay,.8]});   // 누를 때마다 목표를 뒤집는다(빠르게 두 번 눌러도 제자리)
const step=dt=>{for(const k in A){const a=A[k]; a.t+=dt; if(a.t<0) continue; if(a.a===null) a.a=P[k]; const u=Math.min(1,still?1:a.t/a.d); P[k]=a.a+(a.b-a.a)*ease(u); if(u>=1){delete A[k]; if(a.n) to({[k]:a.n})}}
  if(cfg.tick) cfg.tick(dt); cfg.pose(P); if(playing){playing.t-=dt; if(playing.t<=0){const [m,s]=playing.q.shift()||[]; if(m){playing.t=typeof s==='function'?s():s; use(m,true)} else playing=null}}};
// ---- 보기
// 위쪽 글과 아래쪽 단추 사이의 빈 곳에 모형을 맞춘다
let off=0; const room=()=>{const a=$('#cap').getBoundingClientRect().bottom,b=$('footer').getBoundingClientRect().top; return {h:Math.max(.25,(b-a-14)/innerHeight),o:innerHeight/2-(a+b)/2}};
const shift=now=>{const o=room().o; off=now?o:off+(o-off)*.12; if(now||Math.abs(o-off)>.2) cam.setViewOffset(innerWidth,innerHeight,0,off,innerWidth,innerHeight)};
const place=v=>{const f=Math.tan(cam.fov*D/2),d=Math.max(v.w/2/(f*cam.aspect)*1.06,v.h/2/(f*room().h)); return {p:V(...v.dir).normalize().multiplyScalar(d).add(V(...v.at)),t:V(...v.at),d}};
const view=(v,now)=>{const q=place(v); if(follow){const w=follow.getWorldPosition(V(0,0,0)); q.p.add(w); q.t.add(w)} if(now||still){cam.position.copy(q.p); ct.target.copy(q.t); fly=null} else fly=q; ct.minDistance=q.d*.3; ct.maxDistance=q.d*1.6};
function use(n,auto){const m=cfg.modes[n]; if(!m) return; if(!auto) playing=null; mode=n; to((typeof m.set==='function'?m.set():m.set)||{}); if(m.on) m.on(); if(acts){acts.textContent=''; for(const [t,f] of m.acts||[]){const b=document.createElement('button'); b.textContent=t; b.onclick=()=>f(b); acts.append(b)}} $('#cap').textContent=window.FILM&&m.fcap||m.cap; ct.autoRotate=false; if(m.view&&!window.FILM){const h=m.hold&&m.hold(); hold=h?{...h,to:m.view}:null; view(h?h.v:m.view)}
  document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===n))}
const play=()=>{const q=cfg.play.map(x=>[...x]); playing={q,t:0}; };
// ---- 이름표
let tags=[],acts=null,hold=null;   // hold: 종이가 다 움직일 때까지 넓게 보고, 끝나면 to 로 다가간다
const turn=(q,v)=>{const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(ct.target)),e=new THREE.Spherical().setFromVector3(v.p.clone().sub(v.t)); let a=e.theta-s.theta; a=Math.atan2(Math.sin(a),Math.cos(a)); s.theta+=a*q; s.phi+=(e.phi-s.phi)*q; s.radius+=(e.radius-s.radius)*q; ct.target.lerp(v.t,q); cam.position.setFromSpherical(s).add(ct.target)};   // 모형을 가로지르지 않고 둘레로 돌아간다
const pv=V(0,0,0);
const label=()=>{const L=tags.filter(t=>{const on=t.m.includes(mode)&&!Object.keys(A).length&&!(t.wide&&innerWidth<600); t.s.style.opacity=on?1:0; return on}); let y0=-99;
  L.map(t=>{pv.set(...t.p); t.o.localToWorld(pv).project(cam); return {t,x:(pv.x+1)/2*innerWidth,y:(1-pv.y)/2*innerHeight}}).sort((a,b)=>a.y-b.y).forEach(q=>{q.y=Math.max(q.y,y0+28); y0=q.y; const w=q.t.s.offsetWidth; q.t.s.style.transform=`translate(${Math.max(6,Math.min(innerWidth-w-6,q.x-w/2))}px,${q.y-14}px)`})};
const rc=new THREE.Raycaster(),mp=new THREE.Vector2(),pick=e=>{mp.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2); rc.setFromCamera(mp,cam); let o=rc.intersectObject(root,true).find(h=>{for(let q=h.object;q;q=q.parent) if(!q.visible) return false; return true})?.object; while(o&&!o.userData.act) o=o.parent; return o&&(!o.userData.when||o.userData.when())?o.userData.act:null};
const film=(n,fps)=>{const F=cfg.film; if(n===0){window.FILM=1; ct.enabled=false; $('footer nav').style.display='none'; $('#acts').style.display='none'; $('footer a').style.display='none'; $('#tags').style.display='none'; cam.clearViewOffset(); if(cfg.sound) cfg.sound(false); for(const k in A) delete A[k]; Object.assign(P,cfg.P,F.P||{}); use(F.first,true); for(const k in A){P[k]=A[k].b; delete A[k]}}
  const t=n/fps; for(const [s,m] of F.seq) if(Math.round(s*fps)===n) typeof m==='function'?m():use(m,true);
  if(n) for(let j=0;j<4;j++) step(1/fps/4); else step(0);
  const c=F.cam(t),f=Math.tan(cam.fov*D/2),R=Math.max(c.w,c.h)/2/f,b=V(...c.at); if(follow) b.add(follow.getWorldPosition(V(0,0,0))); cam.position.set(Math.sin(c.az*D)*Math.cos(c.el*D)*R,Math.sin(c.el*D)*R,Math.cos(c.az*D)*Math.cos(c.el*D)*R).add(b); cam.lookAt(b); rd.render(sc,cam); return mode};
function start(c){cfg=c; Object.assign(P,c.P); follow=c.follow||null; const S=c.span||260; sun.position.set(-S*.4,S,S*.65); Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:10,far:S*3});
  tags=(c.tags||[]).map(([n,o,p,m,wide])=>{const s=document.createElement('span'); s.textContent=n; $('#tags').append(s); return {s,o,p,m,wide}});
  const nav=$('nav'); acts=document.createElement('div'); acts.id='acts'; acts.setAttribute('role','group'); acts.setAttribute('aria-label','움직여 보기'); nav.before(acts); for(const [k,t,hot] of c.buttons){const b=document.createElement('button'); b.textContent=t; if(hot) b.className='hot'; if(typeof k==='string'){b.dataset.m=k; b.setAttribute('aria-pressed',false); b.onclick=()=>use(k)} else b.onclick=()=>k(b); nav.append(b)}
  let dn=null; const calm=()=>{ct.autoRotate=false; fly=null};
  cv.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY]; ct.autoRotate=false; cv.classList.add('drag')});
  addEventListener('pointerup',e=>{cv.classList.remove('drag'); if(dn&&e.target===cv&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<8){const f=pick(e); if(f) f()} dn=null});
  addEventListener('pointercancel',()=>{dn=null; cv.classList.remove('drag')});
  cv.addEventListener('pointermove',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>=8) calm();   // 톡 누르기는 카메라를 멈추지 않고, 끌었을 때만 멈춘다
    if(!dn&&e.pointerType==='mouse') cv.classList.toggle('on',!!pick(e))}); cv.addEventListener('wheel',calm,{passive:true});
  addEventListener('keydown',e=>{if(!e.key.startsWith('Arrow')) return; e.preventDefault(); calm(); const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(ct.target)); s.theta+=e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0; s.phi=Math.max(.05,Math.min(1.53,s.phi+(e.key==='ArrowUp'?-.12:e.key==='ArrowDown'?.12:0))); cam.position.setFromSpherical(s).add(ct.target)});
  const size=()=>{cam.aspect=innerWidth/innerHeight; cam.updateProjectionMatrix(); rd.setSize(innerWidth,innerHeight,false); if(mode&&cfg.modes[mode].view) view(hold?hold.v:cfg.modes[mode].view,true); shift(true)}; addEventListener('resize',size); size();
  use(c.first); for(const k in A){P[k]=A[k].b; delete A[k]} step(0); root.updateMatrixWorld(true); view(c.modes[c.first].view,true); shift(true); document.fonts&&document.fonts.ready.then(()=>window.FILM||fly||size()); ct.autoRotate=!still;
  if(follow) last=follow.getWorldPosition(V(0,0,0)); let t0=performance.now();
  const frame=dt=>{for(let j=0;j<2;j++) step(dt/2);
    if(follow){root.updateMatrixWorld(true); const w=follow.getWorldPosition(V(0,0,0)),d=w.clone().sub(last); last=w; cam.position.add(d); ct.target.add(d); if(fly){fly.p.add(d); fly.t.add(d)} sun.target.position.copy(w); sun.position.set(w.x-S*.4,w.y+S,w.z+S*.65)}
    if(hold&&!dn&&!hold.k.some(k=>A[k])){const v=hold.to; hold=null; view(v)}
    if(fly){turn(1-Math.exp(-dt*6),fly); if(cam.position.distanceTo(fly.p)<.6) fly=null}
    ct.update(); shift()};
  const loop=t=>{if(window.FILM||window.STOP) return; const dt=Math.min(.04,(t-t0)/1000); t0=t; frame(dt); rd.render(sc,cam); label(); requestAnimationFrame(loop)}; requestAnimationFrame(loop); S3.frame=frame; S3.cam=cam; $('#msg').remove()}
window.film=film; window.ready=()=>wait===0;
return {THREE,D,V,root,mt,art,add,box,sheet,cut,grp,P,to,goal,tgl,crop,use,play,start,PAPER,cream,busy:()=>Object.keys(A).length>0,mode:()=>mode,step}})();
