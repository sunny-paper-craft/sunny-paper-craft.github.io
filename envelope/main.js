{const {D,root,mt,art,add,box,sheet,cut,grp,P,use,start,play,PAPER}=S3;
// 도안 치수: 앞판과 뒤판 84x170, 뚜껑 66, 풀칠 칸 8, 돈 68x154, 카드 68x70. 앞판 그림이 +z
const W=84,HT=170; let who=0;
const trap=(w,h,a,b)=>{const s=new THREE.Shape(); s.moveTo(0,0); s.lineTo(a,h); s.lineTo(w-b,h); s.lineTo(w,0); return new THREE.ShapeGeometry(s)};
const TAB=(p,w,a,b)=>{const g=grp(p); add(g,new THREE.Mesh(trap(w,8,a,b),mt('#DCDCDC'))); add(g,new THREE.Mesh(trap(w,8,a,b),mt('#FFFDF6',{side:THREE.BackSide}))); return g};   // 풀칠 칸: 그림 쪽이 회색, 뒤가 하얗다
const E=[0,1].map(i=>{const g=grp(root); g.visible=!i;
  sheet(g,'f'+i,null,W,HT,0,HT/2,.5);
  const gl=cut(g,'glu'+i,null,0,HT-51,.72,.04);   // 복주머니를 붙일 회색 줄
  const bh=grp(g,W/2,0,.3); sheet(bh,'b'+i,null,W,HT,W/2,HT/2,0);   // 뒤판은 앞판 오른쪽에서 접힌다
  const t1=grp(bh,W,0,-.2),m1=TAB(t1,HT,11,6); m1.rotation.z=-90*D; m1.position.set(0,HT,0);
  const t2=grp(g,0,0,.3),m2=TAB(t2,W,10,10); m2.rotation.z=180*D; m2.position.set(W/2,0,0);
  const fh=grp(bh,W/2,HT,0),fr=grp(fh); fr.rotation.z=180*D; const fl=cut(fr,'flap'+i,null,0,0,0,.35,'#FFFDF6');
  // 뚜껑은 휘어야 하니 잘게 나눈 종이로 바꾸고 원래 자리를 기억한다
  const soft=fl.children.map(m=>{const [,w,h,cx,cy]=TEX['flap'+i]; m.geometry=new THREE.PlaneGeometry(w,h,1,24); const a=m.geometry.attributes.position; const o={m,z:m.position.z,y:[...Array(a.count)].map((_,k)=>a.getY(k)+cy)}; m.position.set(cx,0,0); return o});
  const fg=grp(fr),face=cut(fg,'hf'+i,'hb'+i,0,0,.8,.6);
  const fp=grp(g,0,HT-22,72),h1=cut(fp,'hf'+i,null,0,0,.3,.3),h2=grp(fp); cut(h2,'hb'+i,null,0,0,.3,.3);   // 붙이기 전의 얼굴 앞뒤 두 장
  const po=grp(g,0,HT-51-40,1.75); cut(po,'po'+i,null,0,40,0,.36);
  const cd=sheet(g,'cd'+i,null,68,70,0,0,0,.22),bl=sheet(g,'bill','bill',68,154,0,0,0,.22);
  g.userData.act=()=>use({close:'open',m8:'open',open:'out'}[S3.mode()]||'close'); return {g,gl,bh,t1,t2,fh,soft,fg,face,fp,h1,h2,po,cd,bl}});
const cl=x=>Math.max(0,Math.min(1,x)),es=u=>u*u*(3-2*u),FL=66;
// 휜 뚜껑 위의 자리: 접힌 선에서 t 만큼 내려온 곳. f 는 휘는 정도, o 는 종이 바깥쪽으로 뜬 높이
const arc=(t,f,o)=>{if(f<.01) return [-t,o,0]; const r=FL/2/f,a=f*(1-2*t/FL); return [-r*(Math.sin(f)-Math.sin(a))+o*Math.sin(a),r*(Math.cos(a)-Math.cos(f))+o*Math.cos(a),a]};
const pose=p=>E.forEach(e=>{const f=p.fold,th=180*D*p.fl*(1-f); e.g.rotation.set(-7*D*f,th,0);   // 접힌 선을 그 자리에 두고 앞판이 뒤판 위로 넘어온다
  e.g.position.set(f*W/2-W/2*Math.cos(th),.5+(1-f)*8,W/2*Math.sin(th));
  e.bh.rotation.y=180*D*f; e.bh.position.z=.3-.9*f; e.t1.rotation.y=178*D*p.tab; e.t2.rotation.x=178*D*p.tab; e.t2.visible=e.t1.visible=p.tab<.99||f<.99;
  // 뚜껑: 0 위로 선 모습, .7 끝이 주머니 입구에 닿음(휜 모습), 1 끝까지 들어감. ov 1 이면 주머니에 넣지 않고 위에 얹는다
  const q=p.flap,b=q<.7?es(cl(q/.7))*1.3:1.3*(1-es(cl((q-.7)/.3))); e.fh.rotation.x=-180*D*Math.min(1,q/.7); e.fh.position.z=-(1.65+1.5*p.ov)*cl(q/.7)*f;
  for(const s of e.soft){const a=s.m.geometry.attributes.position; s.y.forEach((y,k)=>{const [yy,zz]=arc(-y,b,s.z); a.setY(k,yy); a.setZ(k,zz)}); a.needsUpdate=true; s.m.geometry.computeVertexNormals()}
  {const [y,z,a]=arc(22,b,0); e.fg.position.set(0,y,z); e.fg.rotation.x=-a}
  e.face.visible=p.fa>.01; e.face.position.z=.8+(1-p.fa)*68; e.fp.visible=p.fs>.02&&p.fa<.01; e.fp.scale.setScalar(Math.max(.01,p.fs)); e.fp.position.set(88*(1-cl(q)),HT-22-40*(1-cl(q)),30+42*cl(q)); e.h1.position.y=33*(1-p.fc); e.h2.position.y=-33*(1-p.fc); e.h2.rotation.y=180*D*p.fc; e.h2.position.z=Math.sin(Math.PI*p.fc)*-34;
  const m=(1-p.ov)*cl((1-q)/.3),w=p.po; e.gl.visible=w<.98; e.po.visible=w>.01; e.po.position.z=1.75+(1-w)*70; e.po.rotation.x=(Math.sin(Math.PI*m)*15+m*3)*D*(w>.99?1:0);
  const hs=p.has; e.cd.visible=e.bl.visible=hs>.02; e.cd.scale.setScalar(Math.max(.01,hs)); e.bl.scale.setScalar(Math.max(.01,hs)); e.bl.position.set(-p.out*4,HT-6-77+p.out*100,-.13); e.cd.position.set(p.out*4,HT-45-30+p.out*96,.15)});
const s={fold:1,tab:1,fl:1,flap:1,ov:0,po:1,fa:1,fs:0,fc:1,out:0,has:1};
const V1={dir:[-.35,.22,1],at:[0,94,0],w:150,h:205},V2={dir:[-.3,.24,1],at:[0,128,0],w:170,h:290},VN={dir:[-.12,.2,1],at:[0,122,0],w:210,h:290};
// 펼친 종이, 들린 뚜껑, 나온 돈이 다 들어갈 때까지 넓게 본다
const hold=d=>()=>{const k=['fold','fl','flap','ov','out']; return P.fold<.99?{v:{...VN,w:260},k}:P.flap<.99||P.out>.01||P.ov>.01?{v:{dir:d,at:[0,P.out>.01?140:128,0],w:170,h:P.out>.01?320:290},k}:null};
const NET={fold:0,tab:0,fl:0,flap:0,ov:0,po:0,fa:0,fs:0,fc:0,out:0,has:0},N2={...NET,fl:1,tab:1},N3={...N2,fold:1},N4={...N3,fs:1,fc:1},N5={...N4,po:1},N6={...N5,fa:1,ov:1};
// 얼굴을 붙이느라 뚜껑이 복주머니 위에 얹혀 있으면 먼저 위로 든다
const lying=()=>P.ov>.02,up=()=>lying()?{ov:[0,1.25,.05]}:{};
const M={close:{cap:'끌어서 돌려 보세요. 톡 누르면 뚜껑이 열려요.',fcap:'톡 누르면 열리는 후추 봉투예요.',set:()=>({...s,out:[0,0,.7],flap:lying()?[0,0,1.2,[1,.15,1.5]]:[1,.6,1.3],...up()}),hold:hold(V1.dir),view:V1},
  open:{cap:'복주머니에서 뚜껑을 빼고 얼굴을 들어요.',set:()=>({...s,flap:[0,0,1.2],...up()}),hold:()=>P.out>.01?{v:{...V2,at:[0,140,0],h:320},k:['out']}:null,view:V2},
  out:{cap:'돈은 접지 않고 그대로, 덕담 카드도 함께!',set:()=>({...s,flap:[0,0,1.2],out:[1,S3.P.flap>.1?1.1:.1,1],...up()}),view:{...V2,at:[0,140,0],h:310}},
  m1:{cap:'1. 봉투를 한 장으로 크게 오려요.',set:Object.fromEntries(Object.entries(NET).map(([k,v])=>[k,[v,0,k==='has'?.01:.6]])),view:VN},
  m2:{cap:'2. 하얀 면이 위로 오게 뒤집고, 회색 칸을 접어 풀칠해요.',set:{...NET,fl:[1,0,1.1],tab:[1,1.2,1]},view:VN},
  m3:{cap:'3. 앞판을 뒤판 위로 접어 옆과 아래만 붙여요. 위쪽은 열어 둬요.',set:{...N2,fold:[1,0,1.5]},view:VN},
  m4:{cap:'4. 얼굴 앞뒤를 하얀 면끼리 붙여 두 겹으로 만들어요.',set:{...N3,fs:[1,0,.5],fc:[1,1,1.1]},view:{...VN,dir:[-.3,.2,1],at:[30,122,0],w:230}},
  m5:{cap:'5. 회색 줄에만 풀칠해 복주머니를 붙여요. 위쪽은 열어 둬요.',set:{...N4,fs:[0,0,.4],po:[1,.5,1]},view:{...VN,dir:[-.4,.24,1]}},
  m6:{cap:'6. 뚜껑의 회색 네모에만 풀칠하고, 얼굴 아래 끝을 하얀 점선에 맞춰요.',set:{...N5,fs:[1,0,.01],ov:[1,0,.3],flap:[1,0,1.2],fa:[1,1.2,1.1]},hold:()=>({v:{...V2,dir:[-.6,.24,1]},k:['flap']}),view:{...V1,dir:[-.6,.24,1]}},
  m7:{cap:'7. 뚜껑을 열고 돈과 카드를 쏙 넣어요.',set:{...N6,flap:[0,0,1],ov:[0,1,.1],has:[1,.9,.5],out:[0,1.6,1.3]},on(){Object.assign(S3.P,{out:1})},view:V2},
  m8:{cap:'8. 뚜껑 끝을 복주머니에 쏙 끼우면 완성!',set:{...s,flap:[1,0,1.5]},hold:hold(V1.dir),view:V1}};
const name=()=>document.querySelector('h1').textContent=who?'양 친구 세뱃돈 봉투':'양털 후추 세뱃돈 봉투';
start({P:{...s},pose,span:260,first:'close',modes:M,play:[['m1',1.8],['m2',3],['m3',2.4],['m4',3],['m5',2.4],['m6',3.4],['m7',3.6],['m8',1]],
 buttons:[['close','닫힌 모습'],['open','뚜껑 열기'],['out','돈과 카드'],[()=>play(),'접는 순서 보기',1],[b=>{who=1-who; E.forEach((e,i)=>e.g.visible=i===who); name(); b.textContent=who?'후추 봉투 보기':'양 친구 봉투 보기'},'양 친구 봉투 보기']],
 film:{first:'m1',P:{...NET},seq:[[.8,'m2'],[3.1,'m3'],[4.9,'m4'],[7.2,'m5'],[8.9,'m6'],[11.4,'m7'],[14.5,'m8'],[16.4,'open'],[17.8,'out'],[19.6,'close']],cam:t=>{const e=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x)},a=e((t-3)/1.5),b=e((t-15.4)/.9),c=e((t-16.4)/1)*(1-e((t-20.7)/.8)); return {az:-10-a*22+b*e((t-14.5)/7)*44,el:13,at:[0,136-b*34+c*44,0],w:326-b*74+c*84,h:0}}}});
}
