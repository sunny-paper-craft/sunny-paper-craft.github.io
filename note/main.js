{const {D,root,mt,art,add,box,sheet,cut,grp,P,to,goal,tgl,use,start,PAPER}=S3;
// 도안 치수: 표지 61x85, 책등 5, 속지 58x80 여섯 장, 띠 한 바퀴 138(63+6+63+6) 높이 20. 책을 세우면 앞표지가 +z
const CW=61,CH=85,SP=5,PW=58,PH=80,PO=2.5;
const book=grp(root,-CW/2,0,0),B=grp(book,0,0,0);
// 뒤표지와 12쪽
sheet(B,'#FFFDF6','back',CW,CH,CW/2,CH/2,0); 
const p12=sheet(B,'p12',null,PW,PH,PW/2+.5,PO+PH/2,.31,.25);
const spine=grp(B,0,0,0),sp=sheet(spine,'spine',null,SP,CH,0,CH/2,0); sp.rotation.y=-90*D; sp.position.set(0,CH/2,SP/2);
const cov=grp(spine,0,0,SP),fc=sheet(cov,'front','#FFFDF6',CW,CH,CW/2,CH/2,0);
// 넘기는 장: 0은 표지 안쪽의 1쪽, 1~5는 등끼리 붙인 두 쪽(앞 2n쪽, 뒤 2n+1쪽)
const lv=[...Array(6)].map((_,i)=>{const g=grp(i?B:cov); sheet(g,i?'p'+2*i:null,'p'+(2*i+1),PW,PH,PW/2+.5,PO+PH/2,0,i?.5:.25); return g});
// 책갈피, 띠
const bm=grp(B),bmi=cut(bm,'bmf','bmb',0,0,0,.3);
const band=grp(B,CW/2,21,0),bt=art('band'),bp=(w,u,x,z,ry)=>{const g=new THREE.PlaneGeometry(w,20),a=g.attributes.uv; for(let i=0;i<4;i++) a.setX(i,(u+a.getX(i)*w)/138); const o=add(band,new THREE.Mesh(g,bt),x,0,z); o.rotation.y=ry; const q=o.clone(); q.material=mt('#FFFDF6',{side:THREE.BackSide}); band.add(q)};
bp(63,0,0,5.65,0); bp(6,63,31.5,2.65,90*D); bp(63,69,0,-.35,180*D); bp(6,132,-31.5,2.65,-90*D);
// 주머니(12쪽)와 편지. 편지는 세로로 반, 가로로 반 접혀 있다
const pk=grp(B,.5+5,PO+PH-32,.55),pocket=cut(pk,'pocket',null,0,0,1.6,.3);
const LT=grp(B),bot=grp(LT),q=(p,y,x)=>{const g=grp(p); sheet(g,`l${y}${x}`,null,31,42,x?15.5:-15.5,y?-21:21,0,.15); return g};
const UL=q(LT,0,0),LL=q(bot,1,0),UR=q(LT,0,1),LR=q(bot,1,1);
band.userData.act=()=>use('band'); let turn=0; const flip=()=>{if(P.bm>.99&&goal('bm')>.99) tgl('tn'); else turn=1-turn};   // 책갈피가 다 나온 다음에만 뒤집는다
const tick=()=>{if(!['mark','code'].includes(S3.mode())) turn=0; else if(turn&&P.bm>.99&&goal('bm')>.99){turn=0; tgl('tn')}}; bm.userData.act=()=>['mark','code'].includes(S3.mode())?flip():use('mark'); LT.userData.act=()=>use(P.un>.5?'letter':'open'); pk.userData.act=()=>use('letter'); fc.userData.act=()=>use(P.pg<.5?(P.bm<.5&&P.bd<.5?'band':'code'):'letter');
const lerp=(a,b,t)=>a+(b-a)*t,cl=x=>Math.max(0,Math.min(1,x));
const pose=p=>{const o=p.pg;   // pg: 0 덮음, 1~6 펼친 곳
  B.rotation.x=-90*D*p.lay; B.position.set(p.x,1.1*p.lay,0);
  const c=cl(o); spine.rotation.y=-90*D*c; cov.rotation.y=-90*D*c; spine.position.z=.1; 
  lv.forEach((g,i)=>{if(!i){g.position.set(0,0,-.31); return} const u=cl(o-i); g.rotation.y=-180*D*u; g.position.set(-SP*u,0,lerp(4.6-i*.75,.45+i*.75,u))});   // 1쪽은 앞표지 안쪽에 붙어 함께 움직인다
  spine.position.x=0;
  const b=p.bm,b2=cl((b-.45)/.35);   // 속지 사이에서 위로 다 뺀 다음 옆으로 옮기고 내려놓는다
  bm.position.set(lerp(CW/2+2,CW+44,b2),lerp(CH+1,CH+82,cl(b/.45))-72*cl((b-.75)/.25),4.37+b2*3); bm.rotation.y=p.tn*180*D; bm.position.z+=Math.sin(p.tn*Math.PI)*28;
  band.position.y=21-p.bd*50; for(const [g,k] of[[band,p.sb],[bm,p.sm]]){g.visible=k>.02; g.scale.setScalar(Math.max(k,.01))}
  const nk=cl((o-5)*3),l=p.lt,   // 주머니와 편지는 마지막 장이 들릴 때부터 도톰해진다
   u1=cl(p.un*2),u2=cl(p.un*2-1); LT.position.set(.5+PW/2+15.5+cl(l*2-1)*58,9.5+cl(l*2)*62-cl(l*2-1)*16,.5+.25*nk+cl(l*2-1)*5+u2*.4); LT.scale.z=pk.scale.z=Math.max(.02,nk); LT.visible=pk.visible=o>4.9;
  // 접힌 순서의 반대로: 가로 접기를 먼저 펴고, 세로 접기를 편다
  UL.position.z=LL.position.z=0; bot.rotation.x=-179.8*D*(1-u1); bot.position.z=.62*(1-u1); const v=179.8*D*(1-u2); UR.rotation.y=LR.rotation.y=-v; UR.position.z=LR.position.z=.2*(1-u2)};
// 차례대로: 편지 접기, 주머니에 넣기, 책장 넘기기, 책갈피와 띠. 꺼낼 때는 반대로
const seq=t=>{const o={}; let d=0; const go=(k,dur)=>{if(t[k]===undefined) return; const near=Math.abs(t[k]-P[k])<.01&&goal(k)===t[k]; o[k]=[t[k],near?0:d,near?.01:dur]; if(!near) d+=dur*.95};
  if(t.un<P.un-.01||t.un<goal('un')) go('un',1.3); if(t.lt<P.lt-.01||t.lt<goal('lt')) go('lt',1.2); const open=t.pg>P.pg+.01||(Math.abs(t.pg-P.pg)<=.01&&(t.bd>P.bd+.01||t.bm>P.bm+.01)); let hb=0,hm=0;
  if(open){go('bd',.8); hb=d; go('bm',1.4); hm=d} go('pg',.5+Math.abs(t.pg-P.pg)*.22); if(!open){go('bm',1.4); go('bd',.8)} for(const [k,u] of[['lt',1.3],['un',1.7]]) if(!o[k]) go(k,u);
  for(const k in t) if(!o[k]) o[k]=[].concat(t[k]).length>1?t[k]:[t[k],k==='sb'||k==='sm'?(t[k]>P[k]?(open?0:Math.max(0,d-2.2)):k==='sb'?hb:hm):0,k==='lay'?1:.6]; o.lay&&t.lay<P.lay-.01&&(o.lay=[t.lay,Math.max(0,d-.6),1]); return o};
const z={sb:1,sm:1,lay:0,pg:0,bm:0,tn:0,bd:0,lt:0,un:0,x:0},flat={...z,lay:1,bd:1,sb:0},top=(x,w,h,y=43)=>({dir:[-.1,1,.62],at:[x,2,-y],w,h});
const WD=top(18,280,270,84),K=['bd','bm','pg','lt','un','x'],hold=v=>()=>Math.abs(goal('bm')-P.bm)>.01||P.pg>.01&&goal('pg')<P.pg-.01?{v:WD,k:K}:P.pg>.01||P.un>.01||P.lt>.01?{v:top(20,265,165),k:K}:Math.abs(goal('bd')-P.bd)>.01?{v:top(0,165,220,34),k:['bd','lay']}:null;   // 책갈피를 뺄 때와 책장을 덮을 때는 넓게
start({P:{...z},pose,tick,span:190,first:'home',modes:{
  home:{cap:'끌어서 돌려 보세요. 책갈피를 꽂으면 후추 귀가 생겨요.',fcap:'귀 책갈피를 꽂은 비밀 노트예요.',hold:hold(),set:()=>seq({...z}),view:{dir:[-.45,.3,1],at:[0,50,0],w:120,h:118}},
  band:{cap:'자물쇠 띠를 아래로 쏙 빼요.',hold:hold(),set:()=>seq({...z,lay:1,bd:1}),view:top(0,130,170,30)},
  mark:{cap:'그림 암호표예요. 책갈피를 톡 누르면 뒤집혀요.',acts:[['책갈피 뒤집기',flip]],hold:hold(),set:()=>seq({...flat,bm:1}),view:top(32,190,150)},
  code:{cap:'5쪽 암호를 책갈피 암호표로 풀어 봐요!',acts:[['책갈피 뒤집기',flip]],hold:hold(),set:()=>seq({...flat,bm:1,pg:3,x:20}),view:top(20,250,140)},
  letter:{cap:'맨 뒤 비밀 주머니에서 편지를 꺼내요.',hold:hold(),set:()=>seq({...flat,bm:1,sm:0,pg:6,lt:1,x:10}),view:top(18,240,150)},
  open:{cap:'두 번 접은 편지를 펼치면 비밀 이야기!',hold:hold(),set:()=>seq({...flat,bm:1,sm:0,pg:6,lt:1,un:1,x:10}),view:top(26,250,160)}},
 buttons:[['home','완성 모습'],['band','띠 빼기'],['mark','책갈피 빼기'],['code','펼치기'],['letter','비밀 주머니'],['open','편지 펼치기']],
 tags:[['자물쇠 띠',band,[0,-15,6],['band']],['그림 암호표',bm,[0,-80,2],['mark','code']],['비밀 주머니',pk,[24,-50,3],['letter']]],
 film:{first:'home',seq:[[1.6,'band'],[3.1,'mark'],[4.8,'code'],[7,'letter'],[9.8,'open'],[12.9,'home']],cam:t=>{const e=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x)},a=e((t-1.6)/1),b=e((t-3)/1.2),c=e((t-18)/1.3),k=a*(1-c),g=e((t-3)/.5)*(1-e((t-4.4)/.6))+e((t-15.6)/.7)*(1-e((t-18)/1)); return {az:-34+t*9*(1-a)+k*24,el:16+k*40,at:[k*(b*24),54*(1-k)+2,-k*46-g*34],w:182+k*(b*66)+g*52+30*e((t-1.7)/.7)*(1-e((t-3)/.6)),h:0}}}});
}
