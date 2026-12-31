{const {D,root,mt,art,add,box,sheet,cut,grp,P,to,goal,use,start,busy,mode}=S3;
// 도안 치수: 기계 안쪽 100x40, 벽 높이 100, 앞뒤 구멍 25, 바닥 99x132(뒤 48), 상자 46x36x20, 막대 40x18x44, 멈춤판 46x32. x 0~100, z 0~40
const T=grp(root,-50,0,0),face=(p,f,b,w,h,x,y,z,ry,t)=>{const o=sheet(p,f,b,w,h,x,y,z,t||.5); o.rotation.y=(ry||0)*D; return o},flat=(p,f,w,h,x,y,z,s)=>{const o=sheet(p,f,null,w,h,x,y,z,.3); o.rotation.x=(s||-90)*D; return o};
flat(T,'base',99,132,50,.3,18);
face(T,'s0',null,40,100,-.3,50.4,20,-90); face(T,'s1',null,40,100,100.3,50.4,20,90); face(T,'rear',null,100,75,50,62.9,-.3,180); const dv=face(T,'div','div',40,88,50,44.4,20,90);
const lid=grp(T,50,100.6,-.3),lp=sheet(lid,'lid',null,100,40,0,0,20.2,.5); lp.rotation.x=-90*D;
const F=grp(T),fr=cut(F,'front',null,0,100.4,40.4,.6,'#FBE6E9'),fm=fr.children.map(m=>m.material);
const RD=[0,1].map(q=>{const g=grp(T,q*50+25,0,0),c=['#F9B7C0','#A9CBEE'][q]; const b=box(g,40,18,44,0,9.6,-22,[art('rs'+q),art('rs'+q),art('rt'+q),mt(c),art('rf'+q),mt(c)]); face(g,'pl'+q,null,46,32,0,16.6,-44.5,180,.8); g.userData.act=()=>pop(q); return g});
// 상자 j: 칸 q=j>>1&1.. 분홍 칸은 딸기 식빵 만두 달걀, 파란 칸은 구름 도넛 푸딩 비밀 별 (앞면 그림과 같다). 아래부터 k=0
const COL=[[1,0,4,3],[2,6,5,7]],IT=[]; COL.forEach((c,q)=>c.forEach((i,k)=>{const g=grp(T),m=n=>art(n+i); box(g,46,20,36,0,10,0,[m('e'),m('e'),m('t'),m('u'),m('f'),m('b')]); IT.push({g,q,k,i,at:'in',lv:k,n:0}); g.userData.act=()=>pop(q)}));
const CO=[...Array(8)].map((_,n)=>{const g=grp(T); cut(g,'coin','coin',0,0,0,.6,'#E0B54A').rotation.x=-90*D; return g});
const cl=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,t)=>a+(b-a)*t,wv=u=>Math.sin(cl(u)*Math.PI);
// S: 칸마다 쌓인 높이와 밀려 나온 상자
const S=[0,1].map(q=>({y:0,v:0,ride:null,rode:false,n:0})); let coin=0,seen=0;
const list=q=>IT.filter(t=>t.q===q&&t.at==='in').sort((a,b)=>a.lv-b.lv);
const pop=q=>{const s=S[q]; if(P.ud||goal('up')>.01||P.up>.01||s.ride||P['r'+q]>.01||goal('r'+q)>.01) return; const a=list(q); if(!a.length) return use('fill'); s.ride=a[0]; s.ride.z=20; s.rode=false; const c=coin++; to({['r'+q]:[1,.55,1.2,[0,.35,.9]],['k'+c]:[1,0,.7]})};
const tick=dt=>{S.forEach((s,q)=>{const f=44.3*P['r'+q]; let sup=f>2.2?18.2:0; if(s.ride){s.ride.z=Math.max(s.ride.z,f+18.2); if(P['r'+q]>.5) s.rode=true; if(s.ride.z-18<38) sup=20; if(s.rode&&f<1){const t=s.ride; t.at='pile'; t.n=s.n++; t.p=0; to({['o'+IT.indexOf(t)]:[1,0,.9]}); s.ride=null; list(q).forEach((u,i)=>u.lv=i); s.y=s.y-20}}
   const low=s.ride?20:0; if(s.y>sup-low+.001){s.v+=900*dt; s.y=Math.max(sup-low,s.y-s.v*dt)} else{s.y=sup-low; s.v=0}})};
const reset=()=>{IT.forEach((t,j)=>{t.at='in'; t.lv=t.k; P['o'+j]=0}); S.forEach(s=>{s.ride=null; s.y=s.v=s.n=0; s.rode=false}); coin=0; for(let i=0;i<8;i++) P['k'+i]=0};
const pose=p=>{lid.rotation.x=-p.ld*112*D; const a=1-.89*p.see; for(const m of fm){m.opacity=a; if(m.transparent!==p.see>.01){m.transparent=p.see>.01; m.needsUpdate=true} m.alphaTest=.5*a; m.depthWrite=p.see<.5} fr.children.forEach((m,i)=>{m.visible=p.see<.01||i<1; m.castShadow=p.see<.5&&i<2});
  RD.forEach((g,q)=>g.position.z=44.3*p['r'+q]);
  IT.forEach((t,j)=>{const s=S[t.q],x=t.q*50+25; let y=.5,z=20; if(t.at==='in'){if(s.ride===t) z=t.z; else y=.5+t.lv*20+s.y+(s.ride?0:0)} else{const o=p['o'+j]; y=.5+t.n*20*cl(o*1.6)+wv(o)*(t.n?16:3); z=lerp(62.5,107,cl(o*1.7-.7)*1)}
   const u=p['h'+j]; if(u>.001){const hy=132+t.k*25,a=t.at==='pile'?cl(u*1.8):u,b=cl(u*1.8-.8); y=lerp(y,hy,a); z=lerp(z,20,b)} t.g.position.set(x,y,z)});
  CO.forEach((g,n)=>{const k=p['k'+n]; g.position.set(121,.5+lerp((7-n)*.8,n*.8,k)+wv(k)*46,lerp(62,-24,k))})};
const z={ld:0,see:0,up:0,r0:0,r1:0}; for(let i=0;i<8;i++) z['o'+i]=z['h'+i]=z['k'+i]=0;
// 채우기: 모두 위로 들어 올린 다음 아래 상자부터 한 개씩 넣는다
let job=null; const settle=()=>IT.every((t,j)=>P['h'+j]<.01);
const fill=()=>{const F=window.FILM?.6:1,fs=o=>{for(const k in o){const a=o[k]; a[1]*=F; a[2]*=F; if(a[3]){a[3][1]*=F; a[3][2]*=F}} return o},o={ld:[1,0,.8],see:[0,0,.4],up:[1,0,.01,[0,5.4,.01]]}; IT.forEach((t,j)=>{o['h'+j]=[1,.7+(3-t.k)*.12,.9,[0,.35+t.k*.5+t.q*.25+t.k*.12,.75]]}); for(let i=0;i<8;i++) o['k'+i]=[0,.3+i*.05,.6]; S.forEach((s,q)=>{if(s.ride){s.ride.at='pile'; s.ride.n=s.n++; P['o'+IT.indexOf(s.ride)]=0; s.ride=null; s.y=0; list(q).forEach((u,i)=>u.lv=i)} o['r'+q]=[0,0,.4]}); job=1; return fs(o)};
const tick2=dt=>{if(job===1&&IT.every((t,j)=>P['h'+j]>.995)){const k=IT.map((_,i)=>P['k'+i]); reset(); k.forEach((v,i)=>P['k'+i]=v); job=null} tick(dt)};
const base=v=>()=>{const lo=goal('up')>.01||P.up>.01,o={}; for(const k in v) o[k]=[v[k],lo&&k==='ld'?4.6:0,.8]; return o};
const V0={dir:[-.42,.42,1],at:[6,62,36],w:178,h:206},Vb={dir:[.5,.62,-1],at:[8,58,0],w:202,h:226},wide={dir:[-.42,.42,1],at:[6,104,30],w:200,h:262},hold=()=>P.up>.01||goal('up')>.01||IT.some((t,j)=>P['h'+j]>.01)?{v:wide,k:[...IT.map((_,j)=>'h'+j),'ld','up']}:null;
start({P:{...z},pose,tick:tick2,span:260,first:'home',modes:{
  home:{cap:'뒤에서 버튼 막대를 밀면 말랑이 상자가 쏙! 막대를 눌러 봐요.',fcap:'뒤에서 밀면 말랑이 상자가 쏙!',hold,set:base({ld:0,see:0}),view:V0},
  see:{cap:'앞면을 투명하게 했어요. 밀면 위 상자가 차례로 내려와요.',fcap:'앞면을 투명하게 하면 이런 모습!',hold,set:base({ld:0,see:1}),view:{...V0,dir:[-.25,.3,1]}},
  back:{cap:'주인은 뒤에서 동전을 받고 버튼 막대를 밀어요.',hold,set:base({ld:0,see:0}),view:Vb},
  fill:{cap:'뚜껑을 열고 한 칸에 네 개씩 쌓아요.',hold:()=>({v:wide,k:[...IT.map((_,j)=>'h'+j),'ld','up']}),set:fill,view:{...V0,at:[6,74,24],h:200}}},
 buttons:[['home','완성 모습'],[()=>pop(0),'분홍 밀기',true],[()=>pop(1),'파란 밀기',true],['see','속 보기'],['back','뒤에서 보기'],['fill','상자 채우기']],
 tags:[['동전',CO[0],[0,6,0],['back']]],
 film:{first:'home',seq:[[.4,'see'],[1,()=>pop(0)],[1.7,()=>pop(1)],[5.7,()=>{use('fill',true); to({see:[1,0,.01]})}],[8.8,()=>to({ld:[0,0,.7],see:[0,.1,.6]})]],cam:t=>{const e=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x)},k=e((t-5.4)/.8)*(1-e((t-8.6)/1)),u=e((t-6.1)/.5)*(1-e((t-8.6)/1)),j=e((t-3.6)/.8)*(1-k)*(1-e((t-8.6)/1)); return {az:-20+Math.sin(t/9.8*Math.PI*2)*8,el:20,at:[6,63+u*56-j*8,40],w:230+k*122+j*22,h:0}}}});
}
