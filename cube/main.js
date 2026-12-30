{const {THREE,D,V,root,mt,art,add,grp,P,to,goal,use,start}=S3;
// 도안 치수: 작은 상자 한 변 28(화면 단위 2 = 28mm). 움직임은 cube_motion.py의 순서 그대로 tex.js의 MOVE에 들어 있다
const U=14,A=grp(root),CB=[...Array(8)].map((_,i)=>add(A,new THREE.Mesh(new THREE.BoxGeometry(27.7,27.7,27.7),[0,1,2,3,4,5].map(f=>art(`c${i}${f}`)))));
const M4=(c,R)=>new THREE.Matrix4().set(R[0][0],R[0][1],R[0][2],c[0],R[1][0],R[1][1],R[1][2],c[1],R[2][0],R[2][1],R[2][2],c[2],0,0,0,1),ST=MOVE.st.map(s=>s.map(([c,R])=>M4(c,R))),AX=[V(1,0,0),V(0,1,0),V(0,0,1)];
const BQ=MOVE.vw.map(([n,u])=>{const N=V(...n),Y=V(...u),X=Y.clone().cross(N),m=new THREE.Matrix4().makeBasis(X,Y,N); return new THREE.Quaternion().setFromRotationMatrix(m).invert()});
const cl=x=>Math.max(0,Math.min(1,x)),es=u=>u*u*(3-2*u),tmp=new THREE.Matrix4(),q=new THREE.Quaternion(),qx=new THREE.Quaternion(),v=V(0,0,0);
// 길: [무엇, 값, 초, 도착한 그림]. th는 앞으로 굴린 각도, s는 돌린 횟수
const FULL=[['th',180,1.1,2],['th',360,1],['s',1,1.2],['th',450,.7,3],['th',630,1.1,4],['th',720,.7],['s',2,1],['s',3,1],['s',4,1.7],['s',5,1.2],['th',810,.7,5],['th',990,1.1,6],['th',1080,.7],['s',6,1],['s',7,1],['s',8,1.7,1]],
 SHORT=[['s',1,.8],['th',90,.4,3],['th',0,.4],['s',2,.65],['s',3,.65],['s',4,1.05],['s',5,.8],['th',90,.4,5],['th',0,.4],['s',6,.65],['s',7,.65],['s',8,1.05,1]];
let TR=FULL,i0=0,u0=0,run=0,wait=0,s=0,th=0,from=null,now=1,ttl=['','아침','밥','산책','놀이','목욕','잠']; const cap=t=>{const c=document.querySelector('#cap'); if(c&&!window.FILM) c.textContent=t};
const tell=()=>cap(`${now}번 그림 "${ttl[now]}"이에요. `+(run===2?'계속 돌아가요!':'다음 그림을 눌러 보세요.')); 
const tick=dt=>{if(P.ex>.01||!run) return; if(run===3) dt*=3; if(wait>0){wait-=dt; return} const [k,b,d,g]=TR[i0]; if(!u0){from=k==='s'?s:th; if(run===2) cap('접고 펼치는 중이에요.')} u0=Math.min(1,u0+dt/d); const x=from+(b-from)*es(u0); if(k==='s') s=x; else th=x; if(u0>=1){u0=0; i0++; if(i0===TR.length){i0=0; s=0; th=0} if(g){now=g; wait=run===2?(TR===SHORT?.55:1):0; if(run===1||run===3&&g===1) run=0; if(run<3) tell()}}};
const pose=p=>{const t=Math.min(7,Math.floor(s+1e-6)),f=cl(s-t),m=MOVE.mv[t],sp=t===3||t===7?.38:0,r=sp?es(cl(f/sp)):1,a=sp?es(cl((f-sp)/(1-sp))):f;
  q.copy(BQ[t]).slerp(BQ[t+1],sp?r:f); if(!sp&&!f) q.copy(BQ[t]); qx.setFromAxisAngle(AX[0],th*D); q.premultiply(qx); tmp.makeRotationAxis(AX[m.k],m.d*D*a);
  let lo=1e9; const mid=V(0,0,0),R=[]; CB.forEach((c,i)=>{const w=ST[t][i].clone(); if(m.s.includes(i)&&a>0){const o=V(...m.o); w.premultiply(new THREE.Matrix4().makeTranslation(-o.x,-o.y,-o.z)).premultiply(tmp).premultiply(new THREE.Matrix4().makeTranslation(o.x,o.y,o.z))} const c0=V(0,0,0),qq=new THREE.Quaternion(),sc=V(1,1,1); w.decompose(c0,qq,sc); c0.applyQuaternion(q); qq.premultiply(q); c.quaternion.copy(qq); R.push(c0); mid.add(c0)}); mid.multiplyScalar(1/8);
  R.forEach((c0,i)=>{c0.sub(mid); if(p.ex>0){c0.x*=1+p.ex*.5; c0.y*=1+p.ex*.42; c0.z*=1+p.ex*.5}; CB[i].position.copy(c0).multiplyScalar(U); const b=[V(13.85,0,0),V(0,13.85,0),V(0,0,13.85)].reduce((n,e)=>n+Math.abs(e.applyQuaternion(CB[i].quaternion).y),0); lo=Math.min(lo,CB[i].position.y-b)});
  A.position.y=-lo+Math.abs(Math.sin(th*D))*2*0};
const first=()=>{TR=FULL; run=0; i0=u0=wait=s=th=0; now=1};
let skip=0; const next=()=>{skip=1; if(S3.mode()!=='home') use('home',true); skip=0; if(P.ex>.01||goal('ex')>.01) return; run=1; wait=0; cap('접고 펼치는 중이에요.')};
CB.forEach(c=>c.userData.act=next);
const V0={dir:[-.32,.5,1],at:[0,32,0],w:138,h:122};
start({P:{ex:0},pose,tick,span:200,first:'home',modes:{
  home:{cap:'큐브를 톡 누르면 다음 그림으로 넘어가요.',fcap:'접고 펼치면 후추의 하루가 이어져요!',set:()=>({ex:[0,0,.7]}),on:()=>{if(!skip&&(now!==1||i0||u0)) run=3},view:V0},
  auto:{cap:'아침, 밥, 산책, 놀이, 목욕, 잠. 계속 이어져요!',fcap:'접고 펼치면 후추의 하루가 이어져요!',set:()=>({ex:[0,0,.7]}),on:()=>{run=2; wait=.3},view:V0},
  parts:{cap:'작은 상자 여덟 개를 테이프로 이어 만들어요.',set:()=>({ex:[1,.2,.9]}),on:()=>{first()},view:{dir:[-.42,.5,1],at:[0,40,0],w:178,h:124}}},
 buttons:[['home','처음 그림'],[next,'다음 그림',true],['auto','계속 돌리기'],['parts','상자 여덟 개']],
 tags:MOVE.nm.map((n,i)=>[n,CB[i],[0,0,15],['parts']]),
 film:{first:'home',seq:[[0,()=>{TR=SHORT; run=2; wait=.45}]],cam:t=>({az:-19+Math.sin(t/SEC*Math.PI*2)*5,el:27,at:[0,29,0],w:134,h:0})}});
const SEC=SHORT.reduce((a,x)=>a+x[2],0)+.55*2+.45+.05;
S3.first=first;
}
