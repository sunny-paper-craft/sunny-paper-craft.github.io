{const {THREE,D,root,mt,art,add,sheet,cut,grp,P,to,goal,use,start,mode}=S3;
// 도안 치수: 동그라미 반지름 47.5, 창 37, 필름 40, 벽 반지름 45.5 두께 10, 받침 상자 72x13x12, 받침판 112x48
const pl=cut(root,'plate',null,0,.4,0,.6,'#E5F0DF'); pl.rotation.x=-90*D; const ST=grp(root,0,.8,0),w4=(f,w,x,z,r)=>{const o=sheet(ST,f,null,w,12,x,6,z,.5); o.rotation.y=r*D};
w4('wf',72,0,6.5,0); w4('wb',72,0,-6.5,180); w4('ws',13,36,0,90); w4('ws',13,-36,0,-90); const bt=sheet(ST,null,null,72,13,0,.2,0,.3); bt.rotation.x=-90*D;
const Q=grp(root),B=grp(Q),R=grp(B),sc=grp(B),wl=grp(B); cut(R,'ring',null,0,0,0,.7,'#FFFDF6');
const film=add(R,new THREE.Mesh(new THREE.CircleGeometry(40,64),new THREE.MeshLambertMaterial({color:'#EAF6FF',transparent:true,opacity:.14,side:THREE.DoubleSide,depthWrite:false})),0,0,-.55); film.castShadow=false;
const gl=add(R,new THREE.Mesh(new THREE.RingGeometry(31.5,33.6,40,1,100*D,48*D),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.75,depthWrite:false})),0,0,-.3); gl.castShadow=gl.receiveShadow=false;
cut(sc,'scene','back',0,0,0,.9,'#FFFDF6');
{const t=new THREE.TextureLoader().load(TEX.band[0]); t.encoding=THREE.sRGBEncoding; t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1); t.anisotropy=8; const g=new THREE.CylinderGeometry(45.5,45.5,9.4,96,1,true); for(const m of[new THREE.MeshLambertMaterial({map:t}),mt('#FFFDF6',{side:THREE.BackSide})]) add(wl,new THREE.Mesh(g,m)).rotation.x=90*D}
// 꽃잎 열다섯 장과 종이별 하나: 흔들볼 안에서 중력과 흔들림을 받아 구른다
let sd=7; const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,N=16,PT=[...Array(N)].map((_,i)=>{const g=grp(B),st=i===N-1,c=cut(g,st?'star':'p'+i%3,st?'star':'p'+i%3,0,0,0,.14,'#F9B7C0'); return {g,r:st?6.2:4.1,x:(rn()-.5)*50,y:-10-rn()*22,vx:0,vy:0,a:rn()*6,w:0,z:-3.4+i*.43,k:rn()*6,s:.75+rn()*.5,d:rn()}});
const RM=44.6; let ta=0,tx=0,ty=0,ax=0,ay=0,va=0,tm=0; const gx=()=>Q.position.x,gy=()=>Q.position.y;
const sim=dt=>{if(dt<=0) return; tm+=dt; const a=Q.rotation.z,w=(a-ta)/dt,x=Q.position.x,y=Q.position.y,ux=(x-tx)/dt,uy=(y-ty)/dt; const jx=Math.max(-4000,Math.min(4000,(ux-ax)/dt)),jy=Math.max(-4000,Math.min(4000,(uy-ay)/dt)); ta=a; tx=x; ty=y; ax=ux; ay=uy; const c=Math.cos(a),s=Math.sin(a),GX=-jx*.55,GY=-420-jy*.55,lx=c*GX+s*GY,ly=-s*GX+c*GY;
  for(const p of PT){const E=Math.exp(-dt*(2.6+p.d*5)),f=Math.hypot(p.vx,p.vy)>14?1:0; p.vx=(p.vx+(lx+f*Math.cos(tm*5*p.s+p.k)*260)*dt)*E; p.vy=(p.vy+(ly*p.s+f*Math.sin(tm*4*p.s+p.k)*170)*dt)*E; p.w=(p.w+f*Math.sin(tm*3+p.k)*22*dt)*Math.exp(-dt*(f?1.4:9)); p.x+=p.vx*dt; p.y+=p.vy*dt; p.a+=p.w*dt}
  for(let q=0;q<3;q++){for(let i=0;i<N;i++) for(let j=0;j<i;j++){const A=PT[i],C=PT[j],m=(A.r+C.r)*.62; let dx=A.x-C.x,dy=A.y-C.y,d=Math.hypot(dx,dy)||.01; if(d<m){const k=(m-d)/d*.32; A.x+=dx*k; A.y+=dy*k; C.x-=dx*k; C.y-=dy*k}}
   for(const p of PT){const d=Math.hypot(p.x,p.y),m=RM-p.r; if(d>m){const nx=p.x/d,ny=p.y/d,v=p.vx*nx+p.vy*ny; p.x=nx*m; p.y=ny*m; if(v>0){p.vx-=nx*v*1.25; p.vy-=ny*v*1.25} p.vx-=(-w*p.y*0)*.1}}}};
let S0=null; const pose=p=>{const s=p.sh,e=Math.min(1,s/.12)*Math.min(1,(1-s)/.14),k=s>0&&s<1?e*e*(3-2*e):0,o=p.ex; const W=Math.sin(s*Math.PI*2*5);
  Q.position.set(k*W*13,48.4+p.up*34+k*Math.abs(W)*5,0); Q.rotation.z=-k*W*24*D; R.position.z=4.9+.5+o*46; wl.position.z=o*20; sc.position.z=-5.3-o*30; PT.forEach(q=>q.z1=q.z-o*6); Q.rotation.y=0};
const show=()=>PT.forEach(p=>{let {x,y,a}=p; if(S0&&P.bl>0){const u=P.bl,h=S0[PT.indexOf(p)]; x+=(h.x-x)*u; y+=(h.y-y)*u; const da=Math.atan2(Math.sin(h.a-a),Math.cos(h.a-a)); a+=da*u} p.g.position.set(x,y,p.z1); p.g.rotation.z=a});
const q=t=>{const e=x=>{x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x)}; return e((t-.4)/.8)*(1-e((t-3.9)/1.1))}; let calm=1; const tick=dt=>{sim(dt); if(calm){calm=0; for(let i=0;i<500;i++) sim(1/120)} show()};
const z={sh:0,up:0,ex:0,bl:0}; const shk=()=>{if(P.sh>0&&P.sh<1||goal('up')>.5&&goal('ex')<.5&&S3.busy()) return; P.sh=0; to({ex:[0,0,.5],up:[1,P.ex>.01?.4:0,.5,[0,P.ex>.01?2.9:2.9,.6]],sh:[1,P.ex>.01?.85:.45,2.6]})};
const pr=(a,b)=>()=>{const m=P.sh>0&&P.sh<1; return {sh:m?[1,0,.3]:[P.sh,0,.01],ex:[a,b&&P.up<.5?.5:0,.9],up:[b,!b&&P.ex>.01?.8:m?.3:0,.6]}};
Q.userData.act=()=>{if(S3.mode()==='shake') shk(); else use('shake')};
const V0={dir:[-.3,.24,1],at:[0,47,0],w:128,h:140},wide={dir:[-.3,.24,1],at:[0,62,0],w:146,h:186},KS=['up','ex','sh'],hold=()=>P.up>.01||goal('up')>.01||P.ex>.01?{v:P.ex>.01?{dir:[-.95,.4,1],at:[0,62,6],w:158,h:182}:wide,k:KS}:null;
start({P:{...z},pose,tick,span:200,first:'home',modes:{
  home:{cap:'흔들볼을 톡 누르면 꽃잎이 흩날려요.',fcap:'흔들면 꽃잎 속에서 후추가 나와요!',hold,set:pr(0,0),view:V0},
  shake:{cap:'흔들흔들! 꽃잎이 사르르 내려와요.',fcap:'흔들흔들!',acts:[['또 흔들기',shk]],on:shk,view:wide},
  layers:{cap:'창, 벽, 꽃잎, 봄 그림이 이렇게 겹쳐져 있어요.',hold,set:pr(1,1),view:{dir:[-.95,.36,1],at:[0,62,6],w:158,h:182}},
  back:{cap:'뒤에는 꽃구경하는 후추 뒷모습!',hold,set:pr(0,0),view:{dir:[.3,.24,-1],at:[0,47,0],w:128,h:140}}},
 buttons:[['home','완성 모습'],['shake','흔들흔들',true],['layers','속 보기'],['back','뒷모습']],
 tags:[['꽃잎과 종이별',PT[15].g,[0,14,0],['layers']],['앞 테두리와 창',R,[0,44,0],['layers']],['벽 띠',wl,[0,-46,0],['layers']],['봄 그림',sc,[0,36,0],['layers']]],
 film:{first:'home',seq:[[0,()=>{S0=PT.map(p=>({x:p.x,y:p.y,a:p.a}))}],[.5,'shake'],[5.6,()=>to({bl:[1,0,1.3]})]],cam:t=>({az:-14+Math.sin(t/7*Math.PI*2)*12,el:11,at:[0,51+q(t)*18,0],w:160+q(t)*50,h:0})}});
}
