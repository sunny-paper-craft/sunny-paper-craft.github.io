{const {D,root,mt,art,sheet,cut,grp,P,to,goal,use,start}=S3;
// 도안 치수: 상자 120x80x20, 초콜릿 36x36x15, 칸막이 높이 14, 뚜껑 124x84x16, 쿠폰 30x30, 맛 지도 112x72
const T=grp(root),wall=(p,f,b,w,h,x,y,z,ry)=>{const o=sheet(p,f,b,w,h,x,y,z,.4); o.rotation.y=ry*D; return o},flat=(p,f,b,w,h,x,y,z,t)=>{const o=sheet(p,f,b,w,h,x,y,z,t||.4); o.rotation.x=-90*D; return o};
flat(T,'floor',null,120,80,0,.7,0); const tl=sheet(T,'tail',null,76,46,0,.3,0,.3); tl.rotation.x=90*D;
wall(T,'tw',null,120,20,0,10.5,-40,0); wall(T,'tw',null,120,20,0,10.5,40,180); wall(T,'td',null,80,20,-60,10.5,0,90); wall(T,'td',null,80,20,60,10.5,0,-90);
const dl=grp(T),ds=grp(T); cut(dl,'dl','dl',0,15,0,.7,'#EAD3B8'); for(const x of[-20,20]) cut(ds,'ds','ds',x,15,0,.7,'#EAD3B8').rotation.y=90*D;
const L=grp(T); flat(L,'lid',null,124,84,0,16,0); wall(L,'lw',null,124,16,0,8,42,0); wall(L,'lw',null,124,16,0,8,-42,180); wall(L,'ld',null,84,16,62,8,0,90); wall(L,'ld',null,84,16,-62,8,0,-90);
cut(L,'ear','ear',0,10,-42.7,.8); const bow=cut(L,'bow',null,41,17.6,-27,2.2,'#1F528C'); bow.rotation.x=-90*D;
const M=grp(T); flat(M,'map','mapb',112,72,0,0,0,.6).geometry.attributes.uv; 
const C=[...Array(6)].map((_,i)=>{const g=grp(T); flat(g,'t'+i,null,36,36,0,14.8,0); wall(g,'f'+i,null,36,15,0,7.4,18,0); wall(g,'s'+i,null,36,15,0,7.4,-18,180); wall(g,'s'+i,null,36,15,18,7.4,0,90); wall(g,'s'+i,null,36,15,-18,7.4,0,-90); return g});
const K=4,cp=grp(C[K]),cq=grp(cp); const cs=sheet(cq,'cp',null,30,30,0,0,0,.3);
// 뚜껑과 맛 지도는 크기를 바꾸지 않고 제자리에서 옅어지며 사라진다
const own=g=>{const A=[]; g.traverse(o=>{if(!o.isMesh) return; const f=m=>{const c=m.clone(); c.onBeforeCompile=m.onBeforeCompile; c.customProgramCacheKey=m.customProgramCacheKey; A.push([c,m.alphaTest]); return c}; o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)}); return A},FL=own(L),FM=own(M);
const fade=(g,A,a)=>{g.visible=a>.02; for(const [m,t] of A){const q=a<.99; if(m.transparent!==q){m.transparent=q; m.needsUpdate=true} m.opacity=a; m.alphaTest=t*a} g.traverse(o=>{if(o.isMesh){if(o.userData.cs===undefined) o.userData.cs=o.castShadow; o.castShadow=o.userData.cs&&a>.5}})};
const lerp=(a,b,t)=>a+(b-a)*t,cl=x=>Math.max(0,Math.min(1,x));
const pose=p=>{const u=p.tl; T.rotation.x=-90*D*u; T.position.set(0,42.4*Math.sin(u*90*D)+Math.sin(u*Math.PI)*8,0);
  const a=cl(p.ld/.45),b=cl((p.ld-.3)/.7); L.position.set(0,5.1+a*66-cl((p.ld-.55)/.45)*71,-103*b); L.rotation.x=-Math.sin(p.ld*Math.PI)*12*D; fade(L,FL,p.sl);
  const m=p.mp; fade(M,FM,p.sm); M.position.set(0,17.4+Math.sin(cl(m)*Math.PI)*34-m*17,84*m);
  C.forEach((g,i)=>{const x=i%3*40-40,z=(i/3|0)*40-20,c=p['c'+i],o=p.o,f=i===K?p.cp:0; const h=c*56; g.rotation.x=180*D*f;
    g.position.set(lerp(x,x*1.02,o),1+h+Math.sin(o*Math.PI)*50+(f?Math.sin(f*Math.PI)*26-f*(56-15.4):0),lerp(z,z+100,o)+f*70)});
  const q=p.cq; cq.position.set(0,14.3-q*46,0); cq.rotation.x=(90+q*46)*D;
  dl.position.y=p.dv*22; ds.position.y=p.dv*52};
const z={ld:0,mp:0,sm:1,sl:1,c0:0,c1:0,c2:0,c3:0,c4:0,c5:0,cp:0,cq:0,o:0,dv:0,tl:0};
// 넣을 때는 뺀 순서의 반대로 하나씩
const G=[[['ld'],1.2],[['mp','sm','sl'],.3],[['c0','c1','c2','c3','c4','c5'],.8],[['cp'],1],[['cq'],.8],[['o'],1.1],[['dv'],.9],[['tl'],1.2]];
const seq=t=>{const o={}; let d=0; const df=k=>Math.abs(P[k]-t[k])>.01,bk=k=>Math.abs(t[k]-z[k])<Math.abs(P[k]-z[k]),run=(g,w)=>{const k=g[0].filter(k=>df(k)&&bk(k)===w); k.forEach(k=>o[k]=[t[k],d,g[1]]); if(k.length) d+=g[1]*.92};
  [...G].reverse().forEach(g=>run(g,true)); G.forEach(g=>run(g,false)); for(const k in t) if(!o[k]) o[k]=[t[k],0,.01]; return o};
let n=0; const say=()=>{const s={...z,ld:1,sm:0,sl:0}; s['c'+n]=1; return s},next=()=>{n=(n+1)%6; to(seq(say()))};
C.forEach((g,i)=>g.userData.act=()=>{if(P.ld<.5) return use('open'); n=i; if(S3.mode()==='say') to(seq(say())); else use('say')}); L.userData.act=()=>use(P.ld<.5?'open':'home');
const KS=Object.keys(z),wide={dir:[-.22,.9,1],at:[0,18,-6],w:226,h:268},hold=()=>KS.some(k=>Math.abs(goal(k)-P[k])>.01)?{v:wide,k:KS}:null;
start({P:{...z},pose,span:210,first:'home',modes:{
  home:{cap:'끌어서 돌려 보세요. 상자를 톡 누르면 열려요.',fcap:'여섯 표정이 숨은 종이 초콜릿 상자예요.',hold,set:()=>seq({...z}),view:{dir:[-.45,.62,1],at:[0,14,0],w:150,h:116}},
  open:{cap:'뚜껑을 열면 맛 지도와 여섯 표정이 나와요.',hold,set:()=>seq({...z,ld:1,mp:1}),view:{dir:[-.12,1,.72],at:[0,0,-8],w:142,h:288}},
  say:{cap:'초콜릿을 들면 바닥에 칭찬이 쏙!',fcap:'초콜릿을 들면 바닥에 칭찬이 쏙!',acts:[['다음 칭찬',next]],hold,on:()=>{},set:()=>seq(say()),view:{dir:[-.08,1,.7],at:[0,24,-12],w:134,h:142}},
  coupon:{cap:'초콜릿 안쪽 천장에는 쿠폰이 숨어 있어요.',hold,set:()=>seq({...z,ld:1,sm:0,sl:0,c4:1,cp:1,cq:1}),view:{dir:[-.2,.8,1],at:[0,24,30],w:130,h:166}},
  empty:{cap:'긴 칸막이 하나에 짧은 칸막이 두 개를 끼워요.',hold,set:()=>seq({...z,ld:1,sm:0,sl:0,o:1,dv:1}),view:{dir:[-.4,.72,1],at:[0,24,48],w:182,h:226}},
  tail:{cap:'상자 바닥에는 후추 꼬리가 있어요.',hold,set:()=>seq({...z,tl:1}),view:{dir:[-.25,.2,1],at:[0,42,0],w:140,h:104}}},
 buttons:[['home','완성 모습'],['open','뚜껑 열기'],['say','칭찬 보기'],['coupon','쿠폰 찾기'],['empty','칸막이 보기'],['tail','바닥 보기']],
 tags:[['맛 지도',M,[0,0,30],['open']],['쿠폰',cq,[0,-20,0],['coupon']],['긴 칸막이',dl,[-46,16,0],['empty']],['짧은 칸막이',ds,[20,18,-30],['empty']]],
 film:{first:'home',seq:[[.6,()=>{n=1; use('say',true)}],[3.2,()=>{n=5; to(seq(say()))}],[5.2,'home']],cam:t=>{const e=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x)},k=e((t-.6)/1.2)*(1-e((t-6)/1.3)),b=e((t-.5)/.5)*(1-e((t-1.9)/.7))+e((t-5.5)/.6)*(1-e((t-6.9)/.7)); return {az:-24+Math.sin(t/8*Math.PI*2)*9*(1-k)+k*18,el:30+k*20,at:[0,16+k*4+b*18,k*-14-b*16],w:162+k*16+b*96,h:0}}}});
}
