{const {D,V,root,mt,art,add,box,sheet,cut,grp,P,to,goal,use,start,play}=S3,{puff,drape,ribbon,mesh,cl,lerp,ez}=PF;
// 도안 치수: 우유팩 약 10cm, 빨대 42x9(15는 뒤에 붙임), 가방 124x116(바닥을 접은 앞뒤 한 장), 손잡이 186x16(양 끝 14 풀칠), 배달 카드 60x38
const NM=['흰 우유','딸기 우유','초코 우유','바나나 우유'],FT=45.3,TH=24,K=1.66;
const ORD=[0,1,2,3,1,0];   // 배달 카드마다 찾는 우유
const mm=NM.map((_,i)=>{const g=grp(root),q=grp(g); puff(q,`m${i}f`,`m${i}b`,TH);
  // 빨대: 뒷면 두 귀 사이에 붙어 위로 27mm 나온다
  const w=grp(q,0,19*K-18.5,-12.6); w.rotation.x=8*D; const s=sheet(w,'st'+i,'#FFFDF6',42,9,0,21,0,.5); s.rotation.z=90*D; const t=box(w,23,10,.2,0,7,-.6,mt('#BFE0F2',{transparent:true,opacity:.8})); t.castShadow=false; g.q=q; g.userData.act=()=>{const m=S3.mode(); m==='bag'?to({in:[goal('in')>.5?0:1,0,1.5]}):use(goal('tn')>.5?'home':'back')}; return g});
// 배달 가방: 양옆과 바닥이 막히고 위가 열려 있다
const bag=grp(root),bi=grp(bag),PW=124,PH=116,G=21,z0=(u,v)=>.3+G*(1-Math.pow(Math.abs(2*u-1),2.6))*Math.sin(cl(v/.42)*Math.PI/2)*(1-.12*v); {const f=grp(bi,-PW/2,PH,0); drape(f,'bagf',0,0,PW,PH,(x,y,u,v)=>z0(u,v),{nu:30,nv:20,back:'#FFFDF6'}); const b=grp(bi,PW/2,PH,0); b.rotation.y=Math.PI; drape(b,'bagb',0,0,PW,PH,(x,y,u,v)=>z0(u,v),{nu:30,nv:20})
 // 손잡이: 하얀 세모 바로 뒤 안쪽에 붙인다. 끝은 앞을 보고, 위로 가며 살짝 틀어진다
 for(const s of[1,-1]){const pts=[],z=z0(35/124,.95)-1.4; for(let i=0;i<=6;i++) pts.push(V(-27,PH-14+i*14/6,z)); for(let i=1;i<48;i++){const a=Math.PI*i/48,h=66; pts.push(V(-27*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.75),PH+h*Math.pow(Math.sin(a),.9),z))} for(let i=0;i<=6;i++) pts.push(V(27,PH-i*14/6,z));
  const X=V(1,0,0),Z=V(0,0,1); const g=grp(bi); if(s<0) g.rotation.y=Math.PI; ribbon(g,pts,t=>{const e=t<.5?t:1-t,k=ez((e-.09)/.2),d=X.clone().lerp(Z,k); if(t>.5) d.set(-X.x*(1-k),0,Z.z*k); d.z+=.21*(1-k); return d},16,'handle',{flip:1,back:'#FFFDF6'})}}
bag.userData.act=()=>use(goal('bt')>.5?'bag':'check');
const cards=ORD.map((_,i)=>{const g=grp(root); sheet(g,'k'+i,null,60,38,0,0,0,.4); g.rotation.x=-66*D; g.userData.act=()=>next(); return g});
let card=1,cur=ORD[1];
const next=()=>{const go=()=>{card=(card+1)%6; cur=ORD[card]}; if(P.in>.02&&!window.FILM){to({in:[0,0,1]}); wait=()=>{go(); to({in:[1,.7,1.5]})}} else {go(); to({in:[1,.7,1.5]})}}; let wait=null;
const HOME=[[-42,-78],[42,-78],[-42,78],[42,78]];
const pose=p=>{const h=p.hm,b=p.bg;
  mm.forEach((g,i)=>{const [x,z]=HOME[i],me=i===cur,k=me?Math.max(h,b):h; g.visible=k>.02; g.scale.setScalar(Math.max(k,.01));
    let a=[x,FT*Math.max(k,.01)+Math.sin(p.tn*Math.PI)*12,z]; if(me&&b>.001){const u=p.in,q=ez((u-.32)/.24),w=ez((u-.54)/.46),A=[-86,FT,44],B=[0,PH+FT+14,0],C=[0,FT+6,0],e=[lerp(lerp(A[0],B[0],q),C[0],w),lerp(lerp(A[1],B[1],ez(u/.24)),C[1],w),lerp(lerp(A[2],B[2],ez((u-.2)/.16)),C[2],w)]; a=a.map((v,j)=>lerp(v,e[j],ez(b)))} g.position.set(...a); g.q.rotation.y=180*D*p.tn*(me&&b>.5?1-b:1)});
  bag.visible=b>.02; bag.scale.setScalar(Math.max(b,.01)); bag.rotation.y=180*D*p.bt;
  cards.forEach((g,i)=>{const k=i===card?p.cd:0; g.visible=k>.02; g.scale.setScalar(Math.max(k,.01)); g.position.set(-24+0*k,18,98)})};
const tick=()=>{if(wait&&P.in<.02){const f=wait; wait=null; f()}};
const hold=PF.far({dir:[-.05,.6,1],at:[-8,118,18],w:270,h:400},['hm','bg','in','bt','tn','cd']);
const O={hm:[0,0,.6],bg:[1,.2,.6]},bagv={dir:[-.12,.5,1],at:[-14,100,20],w:215,h:345};
start({P:{hm:1,bg:0,tn:0,in:0,bt:0,cd:0},pose,tick,span:280,first:'home',modes:{
 home:{cap:'맛마다 귀 색이 달라요. 톡 누르면 뒤로 돌아요.',fcap:'맛마다 귀 색이 다른 우유팩이에요.',hold,set:()=>({hm:[1,.3,.6],bg:[0,0,.6],tn:[0,0,1],in:[0,.3,.1],bt:[0,.4,.1],cd:[0,0,.4]}),view:{dir:[-.12,.8,1],at:[0,55,0],w:202,h:262}},
 back:{cap:'뒤에는 동그란 꼬리와 빨대 붙인 자리가 있어요.',hold,set:()=>({hm:[1,.3,.6],bg:[0,0,.6],tn:[1,0,1],in:[0,.3,.1],bt:[0,.4,.1],cd:[0,0,.4]}),view:{dir:[.12,.8,1],at:[0,55,0],w:202,h:262}},
 bag:{cap:'배달 카드를 보고 맞는 우유를 가방에 쏙 담아요.',fcap:'배달 카드를 보고 가방에 쏙!',acts:[['다음 배달',()=>next()],['넣기 / 꺼내기',()=>to({in:[goal('in')>.5?0:1,0,1.5]})]],hold,set:()=>({...O,tn:[0,0,.6],bt:[0,0,1],cd:[1,.5,.5],in:[1,P.bg>.5?0:1.3,1.7]}),view:bagv},
 check:{cap:'가방 뒷면은 배달 확인표예요.',hold,set:()=>({...O,tn:[0,0,.6],bt:[1,P.bg>.5?0:.5,1],cd:[0,0,.4],in:[1,0,1.7]}),view:{dir:[.12,.3,1],at:[0,88,0],w:185,h:235}}},
 play:[['home',1.3],['back',1.8],['home',1.4],['bag',4.4],['check',1]],
 buttons:[['home','네 가지 맛'],['back','뒤로 돌리기'],['bag','가방에 담기'],['check','가방 뒷면'],[()=>play(),'배달 놀이',1]],
 film:{first:'home',seq:[[.8,'back'],[2.1,'home'],[3.3,'bag'],[6.9,'home']],cam:t=>{const a=ez((t-3.2)/.9)*(1-ez((t-6.9)/.9)),h=1-a; return {az:Math.sin(t/8.2*Math.PI*2)*12-a*4,el:h*38+a*28,at:[-a*18,h*58+a*104,a*18],w:h*276+a*352,h:0}}}});
}
