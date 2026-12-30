// 12, 13, 17, 19, 20호 공용: 솜 말랑이(PF.puff), 도톰한 면에 붙는 종이(PF.drape), 휘는 띠(PF.ribbon), 도톰한 책(PBOOK)
const PF=(()=>{const {D,art,mt,cream,cut,grp}=S3,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,ez=x=>{x=cl(x); return x*x*(3-2*x)};
const hm={},height=n=>hm[n]||(hm[n]=Uint8Array.from(atob(TEX[n][5][2]),c=>c.charCodeAt(0)));
const mesh=(p,g,m)=>{const o=new THREE.Mesh(g,m); o.castShadow=o.receiveShadow=true; p.add(o); return o};
// low: 아래쪽 이만큼(mm)은 솜을 적게 넣어 완만하게 한다(아래 글자가 말려 들어가지 않게)
// 솜 말랑이. thick: 가장 도톰한 곳의 앞뒤 두께(mm). 가장자리는 두 장이 맞붙는다
const puff=(p,f,b,thick=24,low=0)=>{const g=grp(p); [f,b].forEach((n,k)=>{const [,w,h,cx,cy,[nx,ny]]=TEX[n],geo=new THREE.PlaneGeometry(w,h,nx-1,ny-1),a=geo.attributes.position,H=height(n); for(let i=0;i<a.count;i++) a.setZ(i,.2+H[i]/255*thick/2*(low?ez((a.getY(i)+h/2)/low*.5+.06)*2>1?1:ez((a.getY(i)+h/2)/low*.5+.06)*2:1)); geo.computeVertexNormals(); const o=mesh(g,geo,art(n,{alphaTest:.5})); o.position.set(k?-cx:cx,cy,0); if(k) o.rotation.y=Math.PI;
   if(!k){const e=mesh(g,new THREE.PlaneGeometry(w,h),cream('#F3E9CF')(art(n,{alphaTest:.5,side:THREE.DoubleSide}))); e.position.set(cx,cy,0); e.castShadow=false}}); return g};
// 도안의 (x,y) 자리에 w x h 종이를 붙인다. fz(x,y,u,v)=면에서 뜬 높이. v는 아래가 0
const drape=(p,tex,x,y,w,h,fz,o={})=>{const nu=o.nu||24,nv=o.nv||16,geo=new THREE.PlaneGeometry(w,h,nu,nv),a=geo.attributes.position,uv=geo.attributes.uv,[u0,u1]=o.u||[0,1],g=grp(p),B=[]; for(let i=0;i<a.count;i++){const u=uv.getX(i),v=uv.getY(i); B.push([u,v]); a.setX(i,x+u*w); a.setY(i,-(y+(1-v)*h)); uv.setX(i,u0+u*(u1-u0))}
  mesh(g,geo,art(tex)); if(!o.one) mesh(g,geo,mt(o.back||'#FFFDF6',{side:THREE.BackSide})).castShadow=false;
  g.upd=f=>{for(let i=0;i<a.count;i++) a.setZ(i,f(x+B[i][0]*w,y+(1-B[i][1])*h,B[i][0],B[i][1])); a.needsUpdate=true; geo.computeVertexNormals(); geo.boundingBox=geo.boundingSphere=null}; g.upd(fz); return g};
// 종이 띠: pts를 따라가고 폭 방향은 wd(t). 그림의 왼쪽이 시작
const ribbon=(p,pts,wd,width,tex,o={})=>{const n=pts.length,q=[],uv=[],ix=[],L=[0]; for(let i=1;i<n;i++) L.push(L[i-1]+pts[i].distanceTo(pts[i-1])); for(let i=0;i<n;i++){const t=L[i]/L[n-1],d=wd(t).normalize().multiplyScalar(width/2); for(const s of[1,-1]){q.push(pts[i].x+d.x*s,pts[i].y+d.y*s,pts[i].z+d.z*s); uv.push(t,s>0?1:0)} if(i<n-1){const a=2*i; ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(q,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(ix); g.computeVertexNormals(); const r=grp(p),[a,b]=o.flip?[THREE.BackSide,THREE.FrontSide]:[THREE.FrontSide,THREE.BackSide]; mesh(r,g,art(tex,{side:a})); mesh(r,g,mt(o.back||'#FFFDF6',{side:b})); return r};
const cap=t=>{document.querySelector('#cap').textContent=t};
// 종이가 움직이는 동안은 넓게 본다
const far=(v,k)=>()=>k.some(q=>Math.abs(S3.goal(q)-S3.P[q])>.01)?{v,k}:null;
return {far,puff,drape,ribbon,mesh,cl,lerp,ez,cap}})();

// 도톰한 쪽 세 장(190x134, 두께 5mm쯤)으로 된 말랑북. 1장: 앞표지|1쪽, 2장: 2쪽|3쪽, 3장: 4쪽|뒤표지
const PBOOK=conf=>{const {D,root,grp,cut,P,to,goal,use,start,play}=S3,{puff,drape,cl,lerp,ez}=PF,BW=190,BH=134,ST=5.6,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const H=(x,y)=>.3+2.3*Math.sin(cl(Math.min(x,BW-x,y,BH-y)/14)*Math.PI/2);   // 도톰한 쪽의 높이. 네 변은 납작하게 붙어 있다
const mv=grp(root),bk=grp(mv,0,0,0),lay=grp(bk); lay.rotation.x=-90*D; const inn=grp(lay,0,BH/2,0);
const leaf=[0,1,2].map(i=>{const g=grp(inn),f=grp(g),b=grp(g,0,0,0); b.rotation.y=Math.PI; g.pg=[f,b]; const bb=grp(b,-BW,0,0); g.pg=[f,bb]; drape(f,'p'+2*i,0,0,BW,BH,H,{nu:38,nv:28,one:1}); drape(bb,'p'+(2*i+1),0,0,BW,BH,H,{nu:38,nv:28,one:1}); return g});
const pg=[0,1,2,3,4,5].map(i=>leaf[i>>1].pg[i&1]);
drape(pg[0],'spine',0,0,11.6,BH,(x,y)=>H(x,y)+.35,{u:[.71,1],nu:8,one:1}); drape(pg[5],'spine',BW-11.6,0,11.6,BH,(x,y)=>H(x,y)+.35,{u:[0,.29],nu:8,one:1});
const sg=new THREE.PlaneGeometry(1,BH,8,1),sp=grp(inn); for(let i=0;i<sg.attributes.uv.count;i++) sg.attributes.uv.setX(i,.29+sg.attributes.uv.getX(i)*.42); PF.mesh(sp,sg,S3.art('spine',{side:THREE.DoubleSide}));
const open=i=>i<3?ez((P.l1-P.l2-.45)/.45):ez((P.l2-.45)/.45);   // 그 쪽이 얼마나 펼쳐졌는지
const its=[];
const A={P,D,pg,H,open,puff,drape,cl,lerp,ez,mv,bk,
 // 붙였다 떼는 조각. at(x,y,뜬 높이,돌리기)
 item:(i,n,o={})=>{const g=A.grp2(i,o.back?(o.thick||10)/2+.4:.7); if(o.back) puff(g,n,o.back,o.thick||10); else cut(g,n,null,0,0,0,.6); g.userData.act=o.act; return g},
 // 책이 접히면 작아지지 않고 납작하게 눌린다
 grp2:(i,base=.7)=>{const g=grp(pg[i]); g.base=base; g.at=(x,y,z=0,r=0,k=1)=>{g.position.set(x,-y,H(cl(x,0,BW),cl(y,0,BH))+(g.base+z)*Math.max(open(i),.05)); g.rotation.z=r*D; const s=open(i); g.visible=k*s>.02; g.scale.set(Math.max(k,.01),Math.max(k,.01),Math.max(k*s,.01))}; return g},
 // 양옆과 아래만 붙인 주머니. bulge: 안에 든 것만큼 볼록해지는 정도
 pocket:(i,n,x,y,w,h,act)=>{const f=k=>(a,b,u,v)=>H(a,b)+.5+k*(1-Math.pow(Math.abs(u*2-1),4))*Math.sin(cl(v/.3)*Math.PI/2),g=drape(pg[i],n,x,y,w,h,f(1),{nu:22,nv:14}); let last=-1; g.fill=k=>{k=.6+k*open(i); if(Math.abs(k-last)>.01){last=k; g.upd(f(k))}}; g.userData.act=act; return g},
 // 세 곳을 차례로 지나는 길
 way:(t,L)=>{t=cl(t)*(L.length-1); const j=Math.min(L.length-2,Math.floor(t)),u=ez(t-j); return L[j].map((a,k)=>lerp(a,L[j+1][k],u))}};
const X=conf.make(A);
const pose=p=>{const l=[p.l1,p.l2,0]; leaf.forEach((g,i)=>{g.rotation.y=-180*D*l[i]; g.position.z=lerp((2-i)*ST+ST/2,i*ST+ST/2,l[i])+Math.sin(l[i]*Math.PI)*1.2});
  mv.position.x=-BW/2*(1-p.l1)+p.gx; const th=180*D*p.l1,b=[-Math.sin(th)*2.7,leaf[0].position.z+Math.cos(th)*2.7],a=[0,.1],c=Math.hypot(b[0]-a[0],b[1]-a[1]),sag=Math.min(3.2,Math.sqrt(Math.max(0,70-c*c/4))),q=sg.attributes.position; for(let i=0;i<q.count;i++){const u=(i%9)/8; q.setX(i,lerp(a[0],b[0],u)-sag*Math.sin(u*Math.PI)*cl(c/8)); q.setZ(i,lerp(a[1],b[1],u)); q.setY(i,i<9?0:-BH)} q.needsUpdate=true; sg.computeVertexNormals(); sp.visible=c>1.5;
  X.pose(p)};
// 책장 넘기기: s=0 덮음, 1 첫 펼침, 2 둘째 펼침. 필요한 것만 차례대로
const turn=s=>{const t=[s>0?1:0,s>1?1:0],need=[0,1].filter(i=>Math.abs(P['l'+(i+1)]-t[i])>.01||goal('l'+(i+1))!==t[i]),o={l1:t[0],l2:t[1]}; if(!s||t[1]<P.l2) need.reverse(); need.forEach((i,k)=>o['l'+(i+1)]=[t[i],k*.75,1.15]); turn.d=need.length?.4+need.length*.75:0; return o};
const top={dir:[0,1,.66],at:[0,4,2],w:408,h:172},wide={v:{dir:[0,1,.66],at:[0,45,-6],w:430,h:345},k:['l1','l2']},hold=()=>['l1','l2'].some(k=>goal(k)!==P[k])||P.gr>.01&&goal('gr')<.5?wide:null;
const late=(r,d)=>d?Object.fromEntries(Object.entries(r).map(([k,v])=>[k,Array.isArray(v)?v:[v,d,.1]])):r;   // 책장이 넘어가는 동안은 붙인 것이 그대로 있다
const M={cover:{cap:conf.cap,fcap:conf.fcap||conf.cap,hold,set:()=>{const t=turn(0); return {...t,...late(X.reset(),turn.d),gx:0}},view:{dir:[-.3,1,.8],at:[0,6,2],w:225,h:175}}};
for(const [k,s,o] of X.rooms) M[k]={...o,hold,view:top,set:()=>{const t=turn(s),d=turn.d; return {...t,gx:0,...late(X.reset(k),d),...o.set(d)}}};
Object.assign(M,X.more?X.more({turn,hold,wide,top}):{});
start({P:{l1:0,l2:0,gx:0,gr:0,...X.P},pose,tick:X.tick,span:260,first:'cover',modes:M,play:conf.play,buttons:[['cover','표지'],...X.rooms.map(r=>[r[0],r[3]]),...(conf.buttons||[]),...(conf.hot?[[()=>play(),conf.hot,1]]:[])],tags:[],film:conf.film}); return A};
