{const {THREE,D,root,mt,art,add,box,sheet,grp,P,to,goal,use,start,busy}=S3;
// 도안 치수: 메모지 94x61 스물네 장, 책등 4. 책등이 왼쪽(x=0), 1번이 맨 아래, 24번이 맨 위
const W=94,H=61,SP=4,N=24,GAP=.15,SEG=16; const Bk=grp(root),B=grp(Bk,-W/2,0,0);
const back=sheet(B,'ck',null,W,H,W/2,.2,0,.3); back.rotation.set(90*D,0,180*D); box(B,.35,SP+.3,H,-.2,SP/2+.05,0,mt('#2F6DB5'));
const leaf=(f,p)=>{const g=new THREE.PlaneGeometry(W,H,SEG,1),G=grp(p); add(G,new THREE.Mesh(g,art(f))); const q=add(G,new THREE.Mesh(g,mt('#FFFDF6',{side:THREE.BackSide}))); q.castShadow=false; return {G,g}};
// 책등에서 휘어 올라가는 종이. o: 0 납작, 1 엄지로 모두 들어 올린 모습
const bend=(l,o,i)=>{const p=l.g.attributes.position,n=l.g.attributes.normal; let x=0,y=0; for(let k=0;k<=SEG;k++){const a=o*(78+i*.3+44*k/SEG)*D; if(k){const m=o*(78+i*.3+44*(k-.5)/SEG)*D; x+=Math.cos(m)*W/SEG; y+=Math.sin(m)*W/SEG} for(const r of[0,1]){const j=r*(SEG+1)+k; p.setXYZ(j,x,y,r?H/2:-H/2); n.setXYZ(j,-Math.sin(a),Math.cos(a),0)}} p.needsUpdate=n.needsUpdate=true};
const Lf=[...Array(N)].map((_,i)=>{const l=leaf('m'+i,B); l.G.position.y=.45+i*GAP; return l}),cv=leaf('cf',B); cv.G.position.y=.45+N*GAP+.1;
const cl=x=>Math.max(0,Math.min(1,x)),es=u=>u*u*(3-2*u);
const pose=p=>{Lf.forEach((l,i)=>bend(l,i?p.lf*(1-es(cl((p.f-i+.42)/.42))):0,i)); bend(cv,p.cv,N+2);
  const t=Lf[N-1].G; t.position.set(Math.sin(p.tr*Math.PI)*10,.45+(N-1)*GAP+Math.sin(p.tr*Math.PI)*34-p.tr*(.2+(N-1)*GAP),p.tr*70); t.rotation.x=-Math.sin(p.tr*Math.PI)*14*D;
  Bk.rotation.z=180*D*p.bk; Bk.position.y=p.bk*(SP+.8)+Math.sin(p.bk*Math.PI)*50};
// run: 종이를 놓는 빠르기(1초에 몇 장). 끝까지 가면 다시 모두 들어 올린다
let run=0,rest=0; const lift=()=>{P.f=0; to({f:[0,0,.01],lf:[1,0,.7],cv:[1,0,.7]})};
const tick=dt=>{if(!run||busy()) return; if(P.f<N-1){P.f=Math.min(N-1,P.f+run*dt); rest=0} else if((rest+=dt)>1.1&&!window.ONCE){P.lf=0; lift(); rest=0}};
const z={lf:0,f:N-1,cv:0,tr:0,bk:0},go=(r,once)=>{run=r};
const set=(t,r)=>()=>{run=0; const o={},d={}; let w=0; for(const k of['tr','bk']) if(t[k]<P[k]-.01){o[k]=[t[k],0,.9]; w=.85}
  if(r){if(P.f>N-1.01||P.lf<.01||P.f<.01){if(P.lf>.01&&P.f>N-1.01) P.lf=0; if(P.lf<.99) P.f=0} o.f=[P.f,0,.01]; o.lf=[1,w,.7]; o.cv=[1,w,.7]} else{const u=P.lf>.01&&P.f<N-1.01?.8:0; o.f=[N-1,w,u||.01]; o.lf=[P.lf,0,.01]; o.cv=[t.cv,w+u,.7]; for(const k of['tr','bk']) if(!o[k]) o[k]=[t[k],w+u+(Math.abs(t.cv-P.cv)>.01?.7:0),.9]}
  for(const k of['tr','bk']) if(!o[k]) o[k]=[t[k],0,.01]; run=r; return o};
const step=d=>{run=0; let q=Math.round(goal('f'))+d; if(q<0||q>N-1) q=(q+N)%N; to({f:[q,0,Math.abs(q-P.f)>2?.6:.35]})};
const seen=v=>({dir:[.06,1,.62],at:[-12,24,-10],w:150,h:142,...v}),KS=['lf','f','cv','tr','bk'],hold=()=>Math.abs(goal('cv')-P.cv)>.01||Math.abs(goal('tr')-P.tr)>.01||Math.abs(goal('bk')-P.bk)>.01?{v:{dir:[.05,1,.75],at:[-8,20,14],w:156,h:206},k:['cv','tr','bk']}:null;
B.userData.act=()=>use(S3.mode()==='fast'?'slow':'fast');
start({P:{...z},pose,tick,span:170,first:'home',modes:{
  home:{cap:'스물네 장을 붙인 떡메모지예요. 톡 누르면 휘리릭!',fcap:'넘기면 후추가 움직이는 떡메모지예요.',hold,set:set({cv:0,tr:0,bk:0}),view:{dir:[-.3,.85,1],at:[0,3,0],w:124,h:84}},
  fast:{cap:'아래 장부터 휘리릭 놓으면 후추가 별을 잡아요!',fcap:'아래 장부터 휘리릭!',hold,set:set({tr:0,bk:0},11),view:seen()},
  slow:{cap:'천천히 놓으면 그림이 조금씩 달라지는 게 보여요.',hold,set:set({tr:0,bk:0},2.6),view:seen()},
  one:{cap:'한 장씩 넘기며 그림을 살펴봐요.',acts:[['앞 장',()=>step(-1)],['다음 장',()=>step(1)]],hold,set:()=>{const o=set({tr:0,bk:0},11)(); run=0; return o},view:seen()},
  tear:{cap:'한 장씩 살살 떼어 메모지로 써요.',hold,set:set({cv:1,tr:1,bk:0}),view:{dir:[.05,1,.6],at:[-12,14,20],w:142,h:196}},
  back:{cap:'뒤표지에는 움직이게 하는 법이 적혀 있어요.',hold,set:set({cv:0,tr:0,bk:1}),view:{dir:[-.12,1,.6],at:[0,3,0],w:120,h:84}}},
 buttons:[['home','완성 모습'],['fast','휘리릭 넘기기',true],['slow','천천히 넘기기'],['one','한 장씩'],['tear','메모지 떼기'],['back','뒤표지']],
 film:{first:'home',seq:[[.7,()=>{window.ONCE=1; use('fast',true); run=7.5}],[5.6,'home']],cam:t=>{const e=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x)},k=e((t-.6)/1)*(1-e((t-5.5)/1.2)),b=e((t-.5)/.4)*(1-e((t-1.2)/.8))+e((t-5.5)/.3)*(1-e((t-5.9)/.6)); return {az:-16*(1-k)+3*k,el:42+k*16,at:[k*-14,3+k*19+b*6,k*-8],w:130+k*24+b*26,h:0}}}});
}
