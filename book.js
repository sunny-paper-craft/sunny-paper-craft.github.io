// 놀이북(5호, 6호) 공용. 방 한 장 190x270 을 가운데에서 접는다. 옆방끼리 바닥 뒤와 벽 뒤를 붙이면 부채처럼 펼쳐지는 책이 된다
const BOOK=conf=>{for(const [k,v] of Object.entries(conf.same||{})) TEX[k]=TEX[v]; const {D,root,mt,art,add,box,sheet,cut,grp,P,to,goal,tgl,crop,use,start,play}=S3,BW=190,BH=135;
const fan=[325,288,252,215],hinge=grp(root),pcs=[],doors={},flips={},lifts={},GF=5.5;   // GF: 문을 붙이는 풀칠 칸 폭
// half: 접힌 선에서 뻗는 반쪽. 벽(1)은 위로, 바닥(-1)은 아래로 그림이 이어진다
const half=(f,b,k,rot)=>{const g=grp(hinge),o=sheet(g,f,b,BW,BH,0,k*BH/2,0,.3); if(rot) o.rotation.z=Math.PI; return {g,k,f:o}};
const R=[0,1,2].map(r=>({w:half('w'+r,'#FFFDF6',1),f:half('f'+r,r<2?'#F9A8B4':'#FFFDF6',-1)}));
const cf=half('cf','#FFFDF6',-1),cb=half('cb','#FFFDF6',1,1);
// 조각: [방, 'w'|'f', 종류, 그림, x, y, ...] 좌표는 도안 반쪽의 왼쪽 위 기준
for(const [r,s,kind,n,x,y,o={}] of conf.pieces){const h=R[r][s],Y=v=>s==='w'?BH-v:-v; let g;
  if(kind==='pocket'){const [,w,hh]=TEX[n]; g=grp(h.g,x+w/2-95,Y(y+hh/2),0); sheet(g,n,null,w,hh,0,0,2.6,.35); (o.cards||[]).forEach(([c,dx,dy,rz,lift],i)=>{const q=TEX[c]; const m=q[3]||q[4]?cut(g,c,null,dx,dy,1+i*.6,.3):sheet(g,c,null,q[1],q[2],dx,dy,1+i*.6,.3); m.rotation.z=(rz||0)*D; if(lift){lifts[c]={m,y:dy,z:1+i*.6}; P['c_'+c]=0; g.userData.act=()=>tgl('c_'+c)}}); g.userData.p=0}
  else if(kind==='door'){const [,w,hh]=TEX[n],L=o.side!=='b'; g=grp(h.g,x-95+(L?0:w/2),L?Y(y+hh/2):Y(y+hh),0); const q=grp(g,L?GF:0,L?0:GF,1); if(L){crop(sheet(g,n,null,GF,hh,GF/2,0,.6,.35),0,GF/w,0,1); crop(sheet(q,n,'#F4F6F8',w-GF,hh,(w-GF)/2,0,0,.35),GF/w,1,0,1)} else{crop(sheet(g,n,null,w,GF,0,GF/2,.6,.35),0,1,0,GF/hh); crop(sheet(q,n,'#F4F6F8',w,hh-GF,0,(hh-GF)/2,0,.35),0,1,GF/hh,1)} doors[n]={q,L}; P['d_'+n]=0; g.userData.act=o.act||(()=>tgl('d_'+n)); g.userData.p=0}
  else{g=grp(h.g,x-95,Y(y),o.stay?.32:(o.z||0)+1); const q=grp(g); cut(q,n,o.back||o.bk||null,0,0,0,o.stay?.12:.6); if(o.rz) q.rotation.z=o.rz*D; if(o.k) q.scale.setScalar(o.k); if(o.back){flips[n]=q; P['t_'+n]=0; g.userData.act=o.act||(()=>tgl('t_'+n))} g.userData.p=1; g.userData.on=o.on}
  g.userData.r=r; pcs.push(g)}
const pose=p=>{const a=[p.a0,p.a1,p.a2,p.a3],tn=p.tn,ang=(o,th,idx,sep,off)=>{const t=th*D,n=off+(3-idx)*.8; o.g.rotation.x=o.k>0?90*D-t:-(90*D+t); const s=o.k>0?-1:1; o.g.position.set(0,0,0); o.g.position.y=Math.cos(t)*n*1; o.g.position.z=-Math.sin(t)*n+sep; void s};
  const W=[],F=[]; for(let r=0;r<3;r++){W[r]=a[r]+(270+15*p.op-a[r])*tn; F[r]=a[r+1]+(270-15*p.op-a[r+1])*tn}
  let m=0; for(const t of[...W,...F]) m=Math.min(m,Math.sin(t*D)); hinge.position.y=-m*BH+1.2;
  for(let r=0;r<3;r++){const z=(1-r)*p.sep; ang(R[r].w,W[r],r,z,-.2); ang(R[r].f,F[r],r+1,z,.2)}
  ang(cf,W[0],0,p.sep+p.cv*52,.55); ang(cb,F[2],3,-p.sep-p.cv*52,-.55); cf.g.visible=cb.g.visible=true;
  for(const g of pcs){const r=g.userData.r,o=(W[r]-F[r])/90; const u=g.userData.on,k=(g.userData.p?Math.max(0,Math.min(1,(o-.45)*3)):1)*(u?p[u]:1); g.visible=k>.02; if(g.userData.p) g.scale.setScalar(Math.max(k,.01)); else g.scale.z=Math.max(.05,Math.min(1,o))}
  for(const n in doors){const {q,L}=doors[n],r=q.parent.userData.r,o=Math.max(0,Math.min(1,((W[r]-F[r])/90-.5)*2)),v=p['d_'+n]*o; if(L) q.rotation.y=-118*D*v; else q.rotation.x=82*D*v}
  for(const n in flips){const v=p['t_'+n]; flips[n].rotation.y=180*D*v; flips[n].position.z=Math.sin(v*Math.PI)*34}
  for(const n in lifts){const {m,y,z}=lifts[n],v=p['c_'+n]; m.position.y=y+Math.min(1,v/.8)*42; m.position.z=z+Math.max(0,v-.8)*12}};
const st=(a,o={})=>({a0:a[0],a1:a[1],a2:a[2],a3:a[3],tn:0,op:0,sep:0,cv:0,...conf.P,...o}),shut=()=>{const w=Object.keys(doors).some(k=>P['d_'+k]>.02)?.75:0; return Object.fromEntries([...Object.keys(doors).map(k=>['d_'+k,[0,0,.75]]),...Object.keys(flips).map(k=>['t_'+k,[0,w,.8]]),...Object.keys(lifts).map(k=>['c_'+k,[0,0,.8]])])};   // 문을 먼저 닫고 조각을 되돌린다
// 종이가 서로 뚫지 않는 길: 펼친 책 <-> 부채 <-> 표지 떼기 <-> 납작하게 접기 <-> 방 벌리기 <-> 텐트. 지금 자리에서 필요한 것만 차례대로
const route=(T,out)=>{const o={}; let d=0; const L=[[['a0','a1','a2','a3'],1.3],[['cv'],.8],[['tn'],1],[['sep'],.9],[['op'],.5]]; if(!out) L.reverse(); for(const [ks,dur] of L){const m=ks.some(k=>Math.abs(P[k]-T[k])>.01); for(const k of ks) o[k]=[T[k],d,dur]; if(m) d+=dur*.95} route.d=d; return {...T,...o}};
const op=k=>[0,1,2,3].map(i=>i<=k?453:360);
const VR={dir:[-.32,.5,1],at:[0,50,48],w:232,h:205},VF={dir:[1,.34,.62],at:[0,62,0],w:330,h:230},VT={dir:[1,.4,.75],at:[0,62,0],w:470,h:260},VP={dir:[1,.42,-.62],at:[0,62,0],w:560,h:300};
// 방이 벌어져 있거나 부채 모양이면 다 모일 때까지 전체를 보여 준다
const K=['a0','a1','a2','a3','cv','tn','sep','op'],hold=()=>P.sep>.5||P.tn>.01||P.cv>.01?{v:{dir:[1,.42,.5],at:[0,62,0],w:600,h:320},k:K}:Math.abs(P.a0-P.a3)>1&&Math.max(P.a0,P.a1,P.a2)<440?{v:VF,k:K}:null;
const M={cover:{cap:conf.cap,fcap:'세 방이 들어 있는 놀이북이에요.',set:()=>({...route(st([360,360,360,360])),...shut()}),hold:()=>hold()||([P.a0,P.a1,P.a2,P.a3].some(a=>Math.abs(a-360)>1)?{v:{...VR,w:250,h:240},k:K}:null),view:{dir:[-.15,1,.75],at:[0,2,68],w:215,h:165}}};
conf.rooms.forEach(([t,c,f,acts,o={}],i)=>M['r'+i]={cap:c,fcap:f,acts,set:()=>({...route(st(op(o.at??i))),...shut(),...o.set}),hold,view:VR});
Object.assign(M,{fan:{cap:'다 붙이면 부채 모양! 한 장씩 넘기면 다음 방이 나와요.',set:()=>({...route(st(fan)),...shut()}),hold:()=>hold()||{v:{...VF,h:275},k:K},view:VF},
 j1:{cap:'1. 방 세 장을 그림이 안쪽으로 오게 접어 텐트처럼 세워요.',set:()=>({...route(st(fan,{tn:1,op:1,sep:112,cv:1}),1),...shut()}),view:VP},
 j2:{cap:'2. 분홍 면(바닥 뒤)에 풀을 바르고 옆방 벽 뒤와 붙여요.',set:{...st(fan,{tn:1,cv:1}),op:[0,0,.8],sep:[0,.75,1.2]},view:VP},
 j3:{cap:'3. 세 방이 한 권으로 이어졌어요.',set:{...st(fan,{cv:1}),tn:[0,0,1.2]},view:VT},
 j4:{cap:'4. 표지를 앞뒤에 붙여요. 글자 위쪽이 접힌 곳에!',set:{...st(fan),cv:[0,0,1.3]},view:VF}});
const e=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x)};
start({P:{...st([360,360,360,360]),...Object.fromEntries(Object.keys(shut()).map(k=>[k,0]))},pose,tick:conf.tick,span:330,first:conf.first||'r0',modes:M,play:[['j1',()=>{route(st(fan,{tn:1,op:1,sep:112,cv:1}),1); return Math.max(2.8,route.d+1.3)}],['j2',3.3],['j3',2.5],['j4',2.6],['cover',1]],
 buttons:[['cover','표지'],...conf.rooms.map(([t],i)=>['r'+i,t]),['fan','부채 모양'],[()=>play(),'방 잇는 순서',1]],
 tags:conf.rooms.slice(0,3).flatMap(([t],i)=>[[t,R[i].f.g,[-30,-100,0],['j1']]]).concat([['앞표지',cf.g,[70,-128,2],['j1','j2','j3']],['뒤표지',cb.g,[70,128,-2],['j1','j2','j3']]]),
 film:{first:'j1',P:st(fan,{tn:1,op:1,sep:112,cv:1}),seq:[[.5,'j2'],[2.8,'j3'],[4.1,'j4'],[5.5,'r0'],...conf.film],cam:t=>{const a=e((t-5.4)/1.3); const b=e((t-2.7)/1.6); return {az:122-b*66-a*(74-e((t-7)/7)*34),el:20+a*9,at:[0,62-a*6,a*40],w:470-e((t-1)/2)*110-a*62,h:0}}}});
window.BK={doors,flips,to}; return {doors,flips}};
