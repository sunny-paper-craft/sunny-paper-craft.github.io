{const {D,V,root,mt,art,add,box,sheet,cut,grp,P,to,goal,use,start,play,PAPER}=S3,{puff,ribbon,mesh,cl,lerp,ez}=PF;
// 도안 치수: 벽 네 장 147x44(안지름 187.2), 바닥 반지름 92, 뚜껑 반지름 95.5, 테두리 네 장 150.5x15, 손잡이 100x15(양 끝 14씩 풀칠)
const WR=4*147/Math.PI/2,LR=95.5,RR=4*150.5/Math.PI/2,DR=95;
const tube=(p,r,h,n,y,rep=4)=>{const t=art(n); t.map.wrapS=THREE.RepeatWrapping; const g=new THREE.CylinderGeometry(r,r,h,96,1,true),u=g.attributes.uv; for(let i=0;i<u.count;i++) u.setX(i,u.getX(i)*rep); const o=mesh(p,g,t); o.position.y=y; const q=mesh(p,new THREE.CylinderGeometry(r-.4,r-.4,h,96,1,true),mt('#FFFDF6',{side:THREE.BackSide})); q.position.y=y; return o};
const disc=(p,r,n,y,up=1)=>{const o=mesh(p,new THREE.CircleGeometry(r,96),art(n)); o.rotation.x=-90*D*up; o.position.y=y; return o};
const pot=grp(root); tube(pot,WR,44,'wall',22); disc(pot,92,'floor',.9); disc(pot,92.5,'#FFFDF6',.3);
// 뚜껑: 가운데가 원점, 그림이 위(+y), 후추 얼굴 위쪽이 뒤(-z)
const lid=grp(root); disc(lid,LR,'lid',0); disc(lid,LR,'#FFFDF6',-.5,-1); tube(lid,RR,15,'rim',-7.5);
{const e=grp(lid,0,-6,-RR-.7); cut(e,'ear','#E9A24E',0,6*1.1-6,0,.6);   // 귀는 뒤쪽 테두리 바깥에
 const pts=[]; for(let i=0;i<=6;i++) pts.push(V(-37+i*14/6,.7,0)); const h=25; for(let i=1;i<40;i++){const a=Math.PI*i/40; pts.push(V(-23*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.8),.7+h*Math.pow(Math.sin(a),.8),0))} for(let i=0;i<=6;i++) pts.push(V(23+i*14/6,.7,0));
 const r=ribbon(lid,pts,()=>V(0,0,-1),15,'handle',{back:'#F5E2B8'}); r.position.z=-37}
// 만두 여섯 개: 뒷모습은 모두 같다. 아래 세 개, 위 세 개. 꼬리가 위로, 귀는 가운데로
const NM=['고기','김치','새우','채소','고구마','황금'],du=NM.map((_,i)=>{const g=grp(root),q=grp(g); puff(q,'m'+i,'mb',18); g.q=q; g.userData.act=()=>tap(i); return g});
const cards=NM.map((_,i)=>{const g=grp(root); sheet(g,'o'+i,null,44,30,0,0,0,.4); g.rotation.x=-62*D; return g});
let deck=[3,0,5,1,4,2],pick=5,card=2,known=false,fixed=null;   // deck: 찜기 안의 자리
const shuffle=()=>{for(let i=5;i;i--){const j=Math.floor(Math.random()*(i+1)); [deck[i],deck[j]]=[deck[j],deck[i]]} pick=deck[3+Math.floor(Math.random()*3)]; card=Math.floor(Math.random()*6); known=false};
const say=()=>pick===5?'황금 만두다! 언제나 2점이에요!':pick===card?NM[pick]+' 만두! 주문이랑 똑같아서 1점!':NM[pick]+' 만두였어요. 주문 카드랑 달라요. 한 번 더!';
const tap=i=>{const m=S3.mode(); if(m==='open'){pick=i; use('pick')} else if(m==='pick'||m==='flip'){if(i===pick) use('flip')} else if(m==='all') to({fa:[goal('fa')>.5?0:1,0,1.7]}); else use('open')};
lid.userData.act=()=>use(P.ld>.5?'home':'open'); pot.userData.act=()=>use('open');
const Q=new THREE.Quaternion(),E=new THREE.Euler(),qa=new THREE.Quaternion(),qb=new THREE.Quaternion(),Z=V(0,0,1),Y=V(0,1,0);
const slot=k=>{const a=-(k%3*120+(k>2?60:0))*D,r=48.6; return {x:Math.sin(-a)*r,z:Math.cos(a)*r,y:k>2?31:11,a}};
const pose=p=>{
  // 뚜껑: 위로 들어 찜기 뒤 바닥에 내려놓는다. 세워 두면 제목 글자와 겹친다
  const o=p.ld; lid.position.set(0,lerp(lerp(44.6,66,ez(o/.35)),15.4,ez((o-.68)/.32)),-198*ez((o-.22)/.5));
  du.forEach((g,i)=>{const k=deck.indexOf(i),s=slot(k);
    // 찜기 안: 눕혀서 꼬리가 위로
    qa.setFromEuler(E.set(90*D,0,0)); qb.setFromAxisAngle(Y,-s.a-20*D+Math.PI); qb.multiply(qa); g.quaternion.copy(qb); let x=s.x,y=s.y,z=s.z,f=0;
    const al=p.al,out=al>0?ez(al*1.9-(5-k)*.17):0,h=i===pick?p.pk:0,t=Math.max(out,h);
    if(t>0){const u=ez(t*2.2),v=ez((t-.3)/.7),c=i%3-1,row=i<3?0:1; const X=out>=h?c*94:0,Zz=out>=h?(row?205:118):150,Yy=out>=h?(row?39:39):42; y=lerp(y,out>=h?120:135,u); y=lerp(y,Yy,ez((t-.55)/.45)); x=lerp(x,X,v); z=lerp(z,Zz,v); qa.setFromEuler(E.set(0,Math.PI,0)); g.quaternion.slerp(qa,v); f=out>=h?p.fa:p.fl}
    g.position.set(x,y,z); g.q.rotation.y=ez((f-.22)/.56)*180*D; g.position.y+=ez(f/.26)*(1-ez((f-.74)/.26))*(t>0?50:0)});
  cards.forEach((g,i)=>{const k=i===card?p.cd:0; g.visible=k>.02; g.scale.setScalar(Math.max(k,.01)); g.position.set(72,14+(1-k)*30,158)})};
// 뒤집을 때는 찜기 벽보다 높이 든 다음에 돌린다
const rest={al:[0,0,1.1],fa:0},home={ld:0,pk:0,fl:0,cd:0};
const hold=PF.far({dir:[-.15,.85,1],at:[0,6,-28],w:385,h:490},['ld','pk','al','fl','cd']);
const back=()=>P.pk>.01||P.al>.01?.9:0,shut=()=>({pk:[0,0,1],al:[0,0,1.2],fl:[0,0,.6],fa:0,cd:[0,0,.4]});
start({P:{ld:0,pk:0,fl:0,cd:0,al:0,fa:0},pose,span:300,first:'home',modes:{
 home:{cap:'끌어서 돌려 보세요. 뚜껑을 톡 누르면 열려요.',fcap:'후추네 만두 찜기예요.',hold,set:()=>({...shut(),ld:[0,back(),1.4]}),view:{dir:[-.4,.75,1],at:[0,18,0],w:255,h:222}},
 open:{cap:'어라, 모두 꼬리만 보여요! 만두를 하나 골라 톡 눌러요.',fcap:'어라, 모두 꼬리만 보여요!',hold,set:()=>{if(!window.FILM&&P.ld<.02) shuffle(); return {...shut(),ld:[1,0,1.5]}},view:{dir:[-.15,1.05,1],at:[0,0,-82],w:262,h:372}},
 pick:{cap:'하나 쏙! 누구 만두일까요? 만두를 톡 누르면 뒤집혀요.',fcap:'하나 쏙! 누구 만두일까요?',hold,acts:[['뒤집기',()=>use('flip')]],set:()=>{const d=P.ld<.5?1:0; if(P.pk>.5&&!window.FILM){const L=deck.filter(i=>i!==pick); pick=L[Math.floor(Math.random()*5)]; card=Math.floor(Math.random()*6); P.pk=0; P.fl=0; P.cd=0} return {ld:[1,0,1.5],al:[0,0,1.2],fa:0,fl:0,pk:[1,d,1.4],cd:[1,d+.6,.5]}},view:{dir:[-.12,.7,1],at:[8,0,-55],w:285,h:352}},
 flip:{get cap(){return say()},hold,acts:[['다른 만두 뽑기',()=>use('pick')]],set:()=>{const d=P.pk<.9?(P.ld<.5?1:0)+1.3:0; return {ld:[1,0,1.5],al:[0,0,1.2],fa:0,pk:[1,Math.max(0,d-1.3),1.4],cd:[1,Math.max(0,d-.8),.5],fl:[1,d,1.7]}},view:{dir:[-.1,.42,1],at:[16,34,0],w:285,h:305}},
 all:{cap:'만두 여섯 개가 모두 나왔어요. 톡 누르면 다 같이 뒤집혀요.',acts:[['다 같이 뒤집기',()=>to({fa:[goal('fa')>.5?0:1,0,1.7]})]],hold,set:()=>{const d=P.ld<.5?.9:0; return {ld:[1,0,1.5],pk:0,fl:0,cd:0,al:[1,d,2],fa:[1,d+2.1,1.7]}},view:{dir:[0,.8,1],at:[0,4,6],w:385,h:445}}},
 play:[['home',1.4],['open',2.6],['pick',2.8],['flip',4],['all',1]],
 buttons:[['home','뚜껑 닫기'],['open','뚜껑 열기'],['pick','하나 뽑기'],['flip','뒤집기'],['all','다 꺼내 보기'],[()=>play(),'만두 뽑기 놀이',1]],
 film:{first:'home',seq:[[.7,'open'],[2.3,'pick'],[4.1,'flip'],[6.6,'home']],cam:t=>{const a=ez((t-.6)/1.2)*(1-ez((t-8.1)/1)),b=ez((t-3.9)/1)*(1-ez((t-6.3)/.9)); return {az:-20+a*12,el:38+a*2-b*16,at:[b*16,30-a*28+b*18,-a*90+b*70],w:248+a*262-b*150,h:0}}}});
}
