{const {D,V,root,mt,art,add,box,sheet,cut,grp,P,use,start,PAPER}=S3;
// 도안 치수: 몸통 98x34x34, 축은 앞에서 30과 84, 등에서 24 아래. 바퀴 반지름 22, 구멍은 2.5 비켜남. 앞은 -x 쪽
const LB=98,W=34,AX=[30-49,84-49],AH=10,R=22,EC=2.5,ROAD=488,SL=Math.asin(.25);
// 별 발바퀴 윤곽으로 축 높이를 계산한다(구름_계산.py 와 같은 식)
const pts=[]; for(let i=0;i<5;i++) for(let j=0;j<=40;j++){const t=(i*72-30+60*j/40)*D; pts.push([R*Math.sin(t),R*Math.cos(t)])}
const HT=[...Array(720)].map((_,i)=>{const a=i/2*D,s=Math.sin(a),c=Math.cos(a); return Math.max(...pts.map(([x,y])=>-(x*s+(y+EC)*c)))}),H=a=>HT[((Math.round(a/D*2)%720)+720)%720];
const world=grp(root),slope=grp(world,-300,0,0),board=grp(slope,300,0,0);
box(board,600,4,250,0,-2,-30,mt('#C99A5B'));
const rd=add(grp(board,0,.15,0),new THREE.Mesh(new THREE.PlaneGeometry(170,ROAD),art('road'))); rd.parent.rotation.y=90*D; rd.rotation.x=-90*D; rd.castShadow=false;
const bk=grp(world,268,0,0); [['#A9CBEE',0],['#FFE9A0',1],['#F9B7C0',2]].forEach(([c,i])=>box(bk,56,1/3,150,0,(i+.5)/3,0,mt(c)));
const tent=(n,x,z)=>{const g=grp(board,x,0,z); g.rotation.y=-90*D; const h=40*Math.cos(24*D); for(const s of[1,-1]){const a=grp(g,0,h,0); a.rotation.y=s<0?Math.PI:0; const b=grp(a); b.rotation.x=-24*D; sheet(b,n,null,58,40,0,-20,0)} return g};
const signs=[tent('start',222,-116),tent('goal',-222,-116),tent('tree',0,-116)];
const pup=grp(board),tilt=grp(pup),body=grp(tilt);   // pup: 길 위 자리. tilt: 좌우로 뒤뚱
// ---- 몸통 상자. 배를 바닥에 두고 옆면, 등, 앞뒤 벽이 접혀 올라온다
const fold=[],hinge=(p,x,y,z,ry)=>{const o=grp(p,x,y,z); o.rotation.y=ry; return grp(o)};
const pan=(g,n,w,h,back)=>sheet(g,n,null,w,h,0,h/2,-.18);
const belly=sheet(body,'belly',null,LB,W,0,0,0); belly.rotation.x=90*D; 
const GL=mt('#E3E3E3',{side:2}),tabG=(w,h)=>{const s=new THREE.Shape(); s.moveTo(.6,0); s.lineTo(h,h); s.lineTo(w-h,h); s.lineTo(w-.6,0); return new THREE.ShapeGeometry(s)};
const tabs=[],tabAt=(p,x,y,rz,w,h=8)=>{const o=grp(p,x-Math.sign(x)*.7,y,-.36); o.rotation.z=rz; const q=grp(o); add(q,new THREE.Mesh(tabG(w,h),GL)); tabs.push(q)};
const s1=hinge(body,0,0,W/2,0),s2=hinge(body,0,0,-W/2,Math.PI); pan(s1,'side',LB,W); pan(s2,'side',LB,W);
{const a=s2.children[0].geometry.attributes.uv; for(let i=16;i<20;i++) a.setX(i,1-a.getX(i))}   // 반대쪽 옆면은 그림을 좌우로 뒤집는다
const tp=grp(s1,0,W,0); pan(tp,'top',LB,W);
for(const g of[s1,s2,tp]){tabAt(g,LB/2,W,-90*D,W); tabAt(g,-LB/2,0,90*D,W)} tabAt(s2,-LB/2,W-.7,0,LB,10);   // 긴 풀칠 칸은 등 종이 아래로 들어간다
 const longTab=tabs.pop();
const fw=hinge(body,-LB/2,0,0,-90*D),bw=hinge(body,LB/2,0,0,90*D); sheet(fw,'#FFF8D9',null,W-1,W-.6,0,W/2,.3); sheet(bw,'#FFF8D9',null,W-1,W-.6,0,W/2,.3);
const HD=26.3,face=cut(fw,'headf','headb',0,HD,.9,.7),tail=cut(bw,'tailf','tailb',0,17,.9,.7);
// ---- 축과 바퀴
const STR=mt('#A9CBEE'),CARD=mt('#C99A5B'),axles=AX.map((x,i)=>{const g=grp(body,x,AH,0),st=add(g,new THREE.Mesh(new THREE.CylinderGeometry(3,3,46,24,1,true),mt('#A9CBEE',{side:2}))); st.rotation.x=90*D;
  const sd=[1,-1].map(s=>{const o=grp(g); o.rotation.y=s>0?0:Math.PI; const sp=box(o,15,15,3,0,0,0,CARD),wh=grp(o),w=cut(wh,'wheel','#EAF4FC',0,EC,0,.9),pt=grp(o),bd=cut(o,'bd'+(i*2+(s<0?1:0)),null,0,0,0,.4);
    for(let k=0;k<4;k++){const q=grp(pt); q.rotation.z=(45+k*90)*D; add(q,new THREE.Mesh(new THREE.BoxGeometry(4.6,7,.3),STR),0,6.4,0)} return {o,sp,wh,pt,bd,s}});
  return {g,st,sd}});
let th=0,s=60,go=false; const walk=()=>{s=-(ROAD/2-39.5); th=0; go=true};
for(const g of[pup]) g.userData.act=()=>use('walk');
const tick=dt=>{if(!go||P.sl<.98) return; const v=95*Math.min(1,(s+ROAD/2)/60+.25)*Math.min(1,Math.max(0,(ROAD/2-40-s)/30)+.06); s+=v*dt; th+=v*dt/R; if(s>=ROAD/2-44){go=false; if(!window.FILM) document.querySelector('#cap').textContent='도착! 버튼을 누르면 또 걸어가요.'}};
const pose=p=>{const f=p.fold,ex=p.ex,ac=Math.max(.001,p.acc);
  slope.rotation.z=SL*p.sl; bk.scale.y=Math.max(.01,Math.sin(SL*p.sl)*565-4); bk.visible=p.sl>.05; board.visible=true; rd.parent.visible=true;
  const a=H(th),b=H(th+Math.PI),mid=(a+b)/2; pup.position.x=-s; pup.position.y=.3+(mid-AH)*ac+p.up+ex*3.5; tilt.rotation.x=0; tilt.position.y=AH; body.position.y=-AH; tilt.rotation.x=Math.atan((b-a)/45)*ac*(1-ex);
  s1.rotation.x=s2.rotation.x=(1-f)*90*D; tp.rotation.x=-f*90*D; fw.rotation.x=bw.rotation.x=(1-p.wall)*90*D; tabs.forEach(t=>t.rotation.x=-p.tab*90*D); longTab.rotation.x=-f*90*D;
  face.position.z=.9+ex*34; tail.position.z=.9+ex*30; face.scale.setScalar(ac); tail.scale.setScalar(ac); face.visible=tail.visible=ac>.01;
  axles.forEach(x=>{x.g.scale.setScalar(ac); x.g.visible=ac>.01; x.st.rotation.y=th; x.sd.forEach(({sp,wh,pt,bd,s})=>{sp.position.z=18.6+ex*9; wh.position.z=21+ex*24; pt.position.z=22.3+ex*33; bd.position.z=23+ex*44; const r=s>0?th:Math.PI-th; wh.rotation.z=r; pt.rotation.z=bd.rotation.z=s>0?th:-th})})};
const home={fold:1,wall:1,tab:1,ex:0,acc:1,sl:0,up:0};
start({P:{...home},pose,tick,follow:pup,span:330,first:'home',modes:{
  home:{cap:'끌어서 돌려 보세요. 후추를 톡 누르면 걸어가요.',fcap:'종이로 만드는 걷는 후추예요.',set:home,on(){go=false},view:{dir:[-.75,.42,1],at:[0,22,0],w:150,h:130}},
  walk:{cap:'바퀴 구멍이 가운데가 아니라서 뒤뚱뒤뚱 걸어요.',set:{...home,sl:[1,0,.8]},on:walk,view:{dir:[-.62,.36,1],at:[-8,20,0],w:190,h:150}},
  wheel:{cap:'한쪽은 작은 별이 위, 반대쪽은 아래! 구멍은 어른과 함께 뚫어요.',set:{...home,ex:[1,.2,1.1]},on(){go=false; th=0},view:{dir:[-.8,.5,1],at:[0,22,0],w:235,h:170}},
  box:{cap:'한 장으로 오린 몸통이 접혀서 네모 상자가 돼요.',set:{acc:[0,0,.35],ex:0,sl:0,up:[4,0,.4],wall:[0,.35,.7],tab:[0,.8,.5],fold:[0,.9,1.1]},on(){go=false; th=0; clearTimeout(window.BX); if(!window.FILM) window.BX=setTimeout(()=>S3.mode()==='box'&&S3.to({up:[0,1.8,.8],fold:[1,0,1.4],tab:[1,1.2,.6],wall:[1,1.8,.8]}),3400)},view:{dir:[-.5,.95,1],at:[0,8,0],w:190,h:170}}},
 buttons:[['home','완성 모습'],['walk','산책 출발!',1],['wheel','바퀴 속 보기'],['box','상자 접기']],
 tags:[['얼굴',face,[0,22,0],['wheel']],['꼬리',tail,[0,42,0],['wheel']],['골판지',axles[1].sd[0].sp,[0,12,0],['wheel'],1],['두 겹 발바퀴',axles[1].sd[0].wh,[0,-26,0],['wheel']],['빨대 꽃잎',axles[0].sd[0].pt,[0,15,0],['wheel'],1],['단추',axles[0].sd[0].bd,[0,-15,0],['wheel']],['빨대 축',axles[1].sd[0].o,[0,-8,12],['wheel'],1]],
 film:{first:'walk',P:{sl:1},seq:[[4.7,'home'],[5.4,'wheel'],[7.7,'home']],cam:t=>{const e=x=>Math.max(0,Math.min(1,x)),q=e((t-4.6)/1.2),u=q*q*(3-2*q); return {az:-54+t*1.5-u*4,el:19+u*7,at:[-6*(1-u),26,0],w:175+u*62*e((8.6-t)/.8),h:0}}}});
window.WK={H,get s(){return s},get th(){return th}};
}
