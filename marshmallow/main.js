{const {D,V,root,mt,art,add,box,sheet,cut,crop,grp,P,to,goal,use,start,play,PAPER}=S3,{puff,mesh,cl,lerp,ez}=PF;
// 도안 치수: 마시멜로 약 9.5cm, 모닥불 앞 60 바닥 40 뒤 60(너비 112), 꼬치 8x165(세 겹), 크래커 90, 초콜릿 78, 굽기 카드 50x40
const NM=['하얀','노릇노릇','바삭바삭','홀랑 탄'],FT=46.5,TH=26;   // FT: 가운데에서 바닥까지
const mk=i=>{const g=grp(root),q=grp(g); puff(q,`m${i}f`,`m${i}b`,TH); g.q=q; return g};
const mm=NM.map((_,i)=>{const g=mk(i); g.userData.act=()=>S3.mode()==='home'||S3.mode()==='back'?use(goal('tn')>.5?'home':'back'):use('home'); return g});
// 모닥불: 세모로 접어 세운다
const fire=grp(root),AH=Math.sqrt(60*60-20*20),an=Math.atan2(20,AH); {const f=grp(fire,0,0,20); f.rotation.x=-an; sheet(f,'fire',null,112,60,0,30,0,.5); const b=grp(fire,0,0,-20); b.rotation.y=Math.PI; b.rotation.order='YXZ'; b.rotation.x=-an; sheet(b,'fireb',null,112,60,0,30,0,.5); box(fire,112,.5,40,0,.4,0,mt('#7FB07A'))}
fire.userData.act=()=>use('roast');
// 굽는 마시멜로: 꼬치를 뒷면에 돌돌 만 테이프로 붙였다. 하얀 것으로 굽는 척하다가 카드에 맞는 마시멜로로 바꾼다
let stk; const rs=grp(root),spin=grp(rs),bake=NM.map((_,i)=>puff(spin,`m${i}f`,`m${i}b`,TH)); {const s=stk=grp(spin,0,-12,-TH/2-4.2); s.rotation.x=0; crop(sheet(s,'stick','stick',8,165,0,-82.5,-.8,1.4),.34,.65,0,1); const t=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,16,20,1,true),mt('#BFE0F2',{transparent:true,opacity:.8,side:THREE.DoubleSide})); t.rotation.z=90*D; t.position.set(0,-9,2.2); s.add(t)}
rs.userData.act=()=>more();
const cards=NM.map((_,i)=>{const g=grp(root); sheet(g,'k'+i,null,50,40,0,0,0,.4); g.rotation.x=-62*D; g.position.set(-88,18.5,62); return g});
// 스모어
const sm=grp(root),lay=(n,w,b)=>{const g=grp(sm),q=grp(g); q.rotation.x=-90*D; cut(q,n,b,-w/2,w/2,0,1); return g},c0=lay('crb',90,'#E8BD7A'),ch=lay('choco',78,'#8A5A3B'),c1=lay('crf',90,'#E8BD7A'),mw=grp(sm); {const q=grp(mw); q.rotation.x=-90*D; const g=puff(q,'m1f','m1b',TH); g.position.y=-4} sm.userData.act=()=>to({st:[goal('st')>.5?0:1,0,1.6]});
const hold=PF.far({dir:[-.05,.7,1],at:[2,66,14],w:285,h:290},['hm','ro','sm','tn']);
const HOME=[[-46,-72],[46,-72],[-46,72],[46,72]];
// 굽기 놀이 차례: [마시멜로, 카드]. 주문마다 하얀 것부터 시작하고, 마지막은 굽지 않고 그대로 준다
let tm=[]; const stop=()=>{tm.forEach(clearTimeout); tm=[]};   // 저절로 넘어가던 예약을 지운다
const ST=[[0,1],[1,1],[0,2],[2,2],[0,3],[3,3],[0,0]],LAST=ST.length-1,again=()=>{stop(); P.bk=0; to({bk:[0,0,.01]})},more=()=>{stop(); goal('bk')>LAST-.5?again():to({bk:[Math.round(goal('bk'))+1,0,1.2]})};
const CAP=['굽기 카드를 뽑고, 하얀 마시멜로로 굽는 척해요.','노릇노릇 마시멜로로 바꿨어요!','다음 카드! 다시 하얀 마시멜로로 굽는 척해요.','바삭바삭 마시멜로로 바꿨어요!','또 다음 카드! 하얀 마시멜로로 굽는 척해요.','앗, 홀랑 탄 마시멜로로 바꿨어요!','굽지 말라는 카드예요. 하얀 마시멜로를 그대로 줘요.']; let shown=-1;
const pose=p=>{
  const h=p.hm,r=p.ro,s=p.sm;
  mm.forEach((g,i)=>{const [x,z]=HOME[i]; g.visible=h>.02; g.scale.setScalar(Math.max(h,.01)); g.position.set(x,FT*Math.max(h,.01)+Math.sin(p.tn*Math.PI)*12,z); g.q.rotation.y=180*D*p.tn});
  fire.visible=rs.visible=r>.02; fire.scale.setScalar(Math.max(r,.01)); fire.position.set(-6,0,-6);
  const b=cl(p.bk,0,LAST),k=Math.floor(b+1e-6),u=b-k,i=u>.5&&k<LAST?k+1:k,raw=i===LAST; bake.forEach((g,j)=>g.visible=j===ST[i][0]); stk.visible=!raw; spin.rotation.y=0;
  rs.scale.setScalar(Math.max(r*(k<LAST?Math.abs(1-2*ez(u)):1),.01)); rs.position.set(raw?58:-22+p.wob,raw?FT:121,raw?84:34); rs.rotation.z=raw?0:52*D+p.wob*.5*D;
  cards.forEach((g,j)=>{const on=j===ST[i][1]?ez(r*2-1)*p.cd:0; g.visible=on>.02; g.scale.setScalar(Math.max(on,.01))});
  if(S3.mode()==='roast'&&!window.FILM){if(i!==shown){shown=i; PF.cap(CAP[i])}} else shown=-1;
  const o=1-p.st; sm.visible=s>.02; sm.scale.setScalar(Math.max(s,.01)); sm.rotation.y=p.sr*D; c0.position.y=.6; ch.position.y=1.8+o*26; mw.position.y=2.6+TH/2+o*50; c1.position.set(0,3.4+TH+o*96,0)};
let tt=0; const tick=dt=>{tt+=dt; P.wob=Math.sin(tt*2.2)*3*P.ro};
const A={hm:0,ro:0,sm:0,tn:0,st:0,sr:0,cd:1},go=(k,o)=>{stop(); const t={...A,[k]:1,...o},r={}; for(const q in t) r[q]=[].concat(t[q]).length>1?t[q]:[t[q],t[q]>P[q]&&['hm','ro','sm'].includes(q)?.35:0,.6]; return r};
start({P:{...A,hm:1,bk:0,wob:0},pose,tick,span:260,first:'home',modes:{
 home:{cap:'끌어서 돌려 보세요. 톡 누르면 뒤로 돌아요.',fcap:'네 가지 마시멜로예요.',hold,set:()=>go('hm',{tn:[0,0,1]}),view:{dir:[-.12,.8,1],at:[0,44,0],w:216,h:225}},
 back:{cap:'뒤에는 동그란 꼬리가 있어요!',hold,set:()=>go('hm',{tn:[1,0,1]}),view:{dir:[.12,.8,1],at:[0,44,0],w:216,h:225}},
 roast:{get cap(){shown=-1; return CAP[Math.round(cl(goal('bk')||0,0,LAST))]},fcap:'굽는 척하고 맞는 것으로 바꿔요!',acts:[['다음 마시멜로로 바꾸기',more],['처음부터',()=>again()]],hold,set:()=>({...go('ro',{}),bk:[P.ro>.5?goal('bk'):0,0,.1]}),view:{dir:[-.1,.38,1],at:[6,86,20],w:275,h:222}},
 smore:{cap:'크래커, 초콜릿, 마시멜로를 차례로 쌓아요. 톡 눌러 보세요.',fcap:'차곡차곡 쌓으면 스모어 완성!',acts:[['벌리기 / 쌓기',()=>to({st:[goal('st')>.5?0:1,0,1.6]})]],hold,set:()=>go('sm',{st:[1,1.8,1.6],sr:[-24,0,.6]}),view:{dir:[.1,.62,1],at:[0,58,0],w:195,h:215}}},
 play:[['home',1]],
 buttons:[['home','네 가지 모습'],['back','뒤로 돌리기'],['roast','모닥불에 굽기'],['smore','스모어 쌓기'],[()=>window.SHOW(),'굽고 쌓기',1]],
 film:{first:'home',P:{...A,hm:1,bk:0},seq:[[.7,'back'],[1.9,'roast'],...[1,2,3,4,5,6].map(n=>[2.5+n*.8,()=>{to({bk:[n,0,.5]});}]),[7.55,()=>PF.cap('굽지 않고 하얀 마시멜로를 그대로 줘요!')],[9.1,'smore'],[12.7,'home']],cam:t=>{const a=ez((t-1.9)/.7)*(1-ez((t-9.1)/.7)),b=ez((t-9.1)/.7)*(1-ez((t-12.7)/.7)),h=1-a-b; return {az:Math.sin(t/13.7*Math.PI*2)*12-b*6,el:h*38+a*21+b*31,at:[a*6,h*46+a*82+b*70,a*20],w:h*262+a*285+b*230,h:0}}}});
const show=()=>{again(); use('roast'); [1300,3000,4700,6400,8100,9800].forEach((t,i)=>tm.push(setTimeout(()=>{if(S3.mode()==='roast') to({bk:[i+1,0,1.2]})},t))); tm.push(setTimeout(()=>{if(S3.mode()==='roast') use('smore')},12200))}; window.SHOW=show;
}
