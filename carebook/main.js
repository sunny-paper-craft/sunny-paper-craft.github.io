// 19호: 1장 앞표지|우리 집, 2장 부엌|목욕탕, 3장 산책길|뒤표지. 좌표는 도안(make_pattern.py) 그대로
const BK=PBOOK({cap:'끌어서 돌려 보세요. 아기 후추를 키우는 책이에요.',fcap:'아기 후추를 키우는 말랑북이에요.',buttons:[['grow','큰 후추 되기',1]],
 make:A=>{const {item,pocket,way,lerp,cl,ez,P,D}=A,{to,goal,use}=S3,tg=(k,d=1.4)=>to({[k]:[goal(k)>.5?0:1,0,d]});
  const walk=()=>{const n=goal('wk')>.5?0:1; to(goal('wb')<.5?{wb:[1,0,1.5],wk:[n,1.6,2.2]}:{wk:[n,0,2.2]})};   // 목줄이 가방에 있으면 먼저 꺼내 맨다
  const HS=[[1,114,100],[2,62,59],[3,118,102],[4,28,84]].map(([pg,x,y],i)=>[0,1,2].map(j=>({g:item(pg,'h'+i,{act:()=>tg('h'+i,1)}),x:x+11+j*20,y:y+9,j,i})));
  const by=[1,3,4].map(i=>item(i,'babyf',{back:'babyb',thick:10,act:()=>i===4?walk():tg(i===1?'bd':'bt',1.8)}));
  const bl=pocket(1,'blanket',12,76,84,50,()=>tg('bd',1.8)),toy=item(1,'toy',{});
  const carrot=item(2,'carrot',{act:()=>tg('fr',1.8)}),mk=item(2,'milkb',{act:()=>tg('fr',1.8)}),fr=pocket(2,'fridge',137,38,48,74,()=>tg('fr',1.8)),bowl=item(2,'bowl'),water=item(2,'water');
  const sponge=item(3,'sponge'),foam=item(3,'foam'),duck=item(3,'duck'),tub=pocket(3,'tub',18,78,90,46,()=>tg('bt',1.8));
  S3.walk=walk; const leash=item(4,'leash',{act:()=>tg('wb',1.6)}),wb=pocket(4,'wbag',131,82,54,42,()=>tg('wb',1.6)),ball=item(4,'ball');
  // 큰 후추: 하트 열두 개를 다 모으면 아기가 큰 후추로 자란다
  const st=S3.grp(S3.root),sb=A.puff(st,'babyf','babyb',24),bb=A.puff(st,'bigf','bigb',26),gh=[...Array(12)].map((_,i)=>{const g=S3.grp(S3.root); g.rotation.x=-90*D; S3.cut(g,'h'+(i/3|0),null,0,0,0,.6); return g}); st.userData.act=()=>tg('gw',1.7);
  let tt=0;
  const pose=p=>{const o1=A.open(1),o3=A.open(3);
   HS.flat().forEach(({g,x,y,j,i})=>{const u=ez(cl(p['h'+i]*1.6-j*.3)); g.at(x,y-(1-u)*8,(1-u)*26,0,.92*Math.max(u,.001))});
   {const [x,y,z,r]=way(p.bd,[[106,56,0,0],[62,56,8,5],[38,31,8,0],[38,31,-.6,0],[54,64,-.6,0]]); by[0].at(x,y,z,r)} toy.at(150,72,0,-6); bl.fill(lerp(1.5,11.4,cl(p.bd*2-.9))*o1);
   {const [x,y,z,r]=way(p.fr*1.25,[[162,45,.4,90],[162,15,.4,90],[100,30,14,45],[36,72,0,0]]); carrot.at(x,y,z,r)} {const [x,y,z]=way(p.fr*1.25-.25,[[150,51,.4],[150,19,.4],[136,18,12],[121,40,0]]); mk.at(x,y,z)} fr.fill(3*o1); bowl.at(44,111); water.at(96,113);
   {const [x,y,z,r]=way(p.bt,[[146,52,0,0],[90,52,8,-5],[44,33,8,0],[44,33,-.6,0],[63,66,-.6,0]]); by[1].at(x,y,z,r)} tub.fill(lerp(1.5,11.4,cl(p.bt*2-.9))*o3); duck.at(98,70,1+Math.sin(tt*2)*.6,Math.sin(tt*2)*5);
   {const b=cl((p.bt-.85)/.15); foam.at(63,34,9,Math.sin(tt*3)*4,Math.max(b,.001)); sponge.at(88+Math.sin(tt*5)*5,48+Math.cos(tt*5)*3,8,-20,Math.max(b,.001))}
   let nk; {const u=p.wk,s=Math.sin(u*Math.PI*6)*(u>.01&&u<.99?1:0); const bx=lerp(30,150,ez(u)),by_=39-Math.abs(s)*3; by[2].at(bx,by_,Math.abs(s)*3,s*6); nk=[bx-12,by_+23,12+Math.abs(s)*3,0]} {const [x,y,z,r]=way(p.wb,[[158,93,.4,0],[158,70,.4,0],[136,60,13,0],nk]); leash.at(x,y,z,r)} wb.fill(2.4*o3); ball.at(112,118-Math.abs(Math.sin(tt*2.6))*9,Math.abs(Math.sin(tt*2.6))*9,tt*40);
   const g=p.gr,u=ez(p.gw),k=u<.5?0:1; st.visible=g>=.5; st.scale.setScalar(1); sb.visible=!k; bb.visible=!!k; sb.scale.setScalar(1+u*.5); bb.scale.setScalar(.72+.28*ez(u*2-1)); st.rotation.y=u*360*D; st.position.set(100,.5+(k?66.7*bb.scale.x:42.4*sb.scale.x)+Math.sin(u*Math.PI)*18,12);
   gh.forEach((h,i)=>{const v=ez(cl(p.gh*2.6-i*.14)); h.visible=v>.02&&g>=.5; h.scale.setScalar(Math.max(v,.01)); h.position.set(-82.5+(i%6)*33,.8+(1-v)*30,92+(i/6|0)*24)})};
  const Z={bd:0,fr:0,bt:0,wk:0,wb:0,h0:0,h1:0,h2:0,h3:0},off=m=>({...Z,...(m==='food'?{bd:1,h0:1}:m==='walk'?{bt:1,h2:1}:{}),gr:[0,0,.3],gh:[0,.5,.1],gw:[0,.5,.1]}),room=(k,s,o,n)=>[k,s,o,n];
  return {pose,tick:dt=>{tt+=dt},P:{...Z,gh:0,gw:0},reset:off,rooms:[
   room('home',1,{cap:'이불 속에 쏙! 재워 주면 하트를 하나씩 붙여요.',fcap:'재우고, 밥 주고! 하트를 모아요.',acts:[['재우기 / 깨우기',()=>tg('bd',1.8)]],set:d=>({bd:[1,d+.4,1.8],h0:[1,d+1.9,1.4],...(window.FILM?{fr:[1,d+.8,1.8],h1:[1,d+2.1,1.4]}:{})})},'우리 집'),
   room('food',1,{cap:'냉장고에서 당근과 우유를 꺼내 밥을 차려요.',fcap:'냠냠 밥을 차려요.',acts:[['음식 꺼내기 / 넣기',()=>tg('fr',1.8)]],set:d=>({bd:[1,0,.6],h0:[1,0,.6],fr:[1,d+.2,1.8],h1:[1,d+1.5,1.4]})},'부엌'),
   room('bath',2,{cap:'욕조에 퐁당! 스펀지로 보글보글 씻겨요.',fcap:'보글보글 목욕해요.',acts:[['목욕하기 / 나오기',()=>tg('bt',1.8)]],set:d=>({bt:[1,d+.4,1.8],h2:[1,d+2,1.4]})},'목욕탕'),
   room('walk',2,{cap:'가방에서 목줄을 꺼내 매고 산책을 가요.',fcap:'신나게 산책해요.',acts:[['다시 걷기',()=>S3.walk()],['목줄 꺼내기 / 넣기',()=>tg('wb',1.6)]],set:d=>({bt:[1,0,.6],h2:[1,0,.6],wb:[1,d+.2,1.5],wk:[1,d+1.8,2.4],h3:[1,d+2.6,1.4]})},'산책길')],
   more:({turn,hold,wide})=>({grow:{cap:'하트 열두 개를 다 모았어요! 아기 후추가 큰 후추로 자라요.',fcap:'하트를 다 모으면 큰 후추!',acts:[['다시 키우기',()=>{P.gh=0; to({gw:[0,0,.1,[1,1.9,1.7]],gh:[1,.2,1.6]})}]],hold,set:()=>{const t=turn(0),d=turn.d; return {...t,...Object.fromEntries(Object.keys(Z).map(k=>[k,d?[0,d,.1]:0])),gx:[-34,Math.max(0,d-.5),.8],gr:[1,d,.6],gh:[1,d+.5,1.6],gw:[1,d+(window.FILM?1.2:2.1),1.7]}},view:{dir:[-.1,.72,1],at:[1,34,22],w:305,h:262}}})}},
 film:{first:'cover',seq:[[.5,'home'],[5.2,'grow'],[9.8,'cover']],cam:t=>{const {ez}=PF,a=ez((t-.4)/.75)*(1-ez((t-5.8)/1)),g=ez((t-5.8)/1)*(1-ez((t-9.9)/.9)); return {az:Math.sin(t/11*Math.PI*2)*9*(1-a*.4)-14*(1-a),el:50+a*17-g*14,at:[0,6+g*24,4+g*36],w:255+a*173+g*75,h:0}}}});
