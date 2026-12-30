// 13호: 1장 앞표지|등굣길, 2장 교실|운동장, 3장 급식실|뒤표지. 좌표는 도안(make_pattern.py) 그대로
const BK=PBOOK({cap:'끌어서 돌려 보세요. 앞뒤가 도톰한 책이에요.',fcap:'도톰한 후추 학교 말랑북이에요.',hot:'학교 하루 보기',
 play:[['cover',1.4],['road',4.2],['class',3.6],['yard',5],['lunch',3.6]],
 make:A=>{const {item,pocket,way,lerp,cl,ez,P}=A,{to,goal,use}=S3,tg=(k,d=1.4)=>to({[k]:[goal(k)>.5?0:1,0,d]});
  // 등굣길: 후추가 건널목을 건너고, 학용품은 책가방에
  const h1=item(1,'huf',{back:'hub',thick:11,act:()=>tg('wk',2.4)}),bag=pocket(1,'bag',116,76,60,50,()=>tg('pk')),sc=[['book',-13,0],['bottle',14,.12],['pencase',2,.24]].map(([n,dx,d])=>({g:item(1,n,{act:()=>tg('pk')}),dx,d}));
  // 교실: 시간표 여섯 장과 사물함 문
  const cards=[0,1,2,3,4,5].map(i=>{const g=A.grp2(2),q=S3.sheet(g,'s'+i,null,26,10,13,-5,0,.4); g.userData.act=()=>tg('tb',1.6); return g}),door=A.grp2(2); {const w=46,g=5.5; S3.crop(S3.sheet(door,'lock',null,g,62,g/2,-31,0,.4),0,g/w,0,1); door.q=S3.grp(door,g,0,0); S3.crop(S3.sheet(door.q,'lock','#FFFDF6',w-g,62,(w-g)/2,-31,0,.4),g/w,1,0,1); door.userData.act=()=>tg('dr',1)}
  // 운동장: 미끄럼틀과 골대
  const h3=item(3,'huf',{back:'hub',thick:11,act:()=>tg('sl',1.5)}),ball=item(3,'ball',{act:()=>tg('gl')}),net=pocket(3,'net',16,62,62,42,()=>tg('gl'));
  // 급식실: 식판과 급식 통
  const FD=[['egg',31.7,49,-6,10],['kimchi',64,49,6,10],['berry',96,49.6,-3,12],['rc',39.5,86,2,13],['soup',88.5,87,0,14]].map(([n,x,y,dx,dy],i)=>({g:item(4,n,{act:()=>tg('fd',2)}),x,y,dx,dy,i})),rice=pocket(4,'rice',132,64,52,40,()=>tg('fd',2));
  const pose=p=>{const o1=A.open(1),o3=A.open(3);
   {const u=p.wk,s=Math.sin(u*Math.PI*6)*(u>.01&&u<.99?1:0); h1.at(lerp(34,82,ez(u)),64-Math.abs(s)*3,Math.abs(s)*3,s*5)}
   sc.forEach(({g,dx,d},i)=>{const [x,y,z,r]=way((p.pk*1.3-d)/1.0,[[146+dx*1.35,44-i%2*6,1+i*.8,dx],[146+dx,i===2?63:53,16,0],[146+dx,i===2?63:53,.6+i*.9,0],[146+dx*.9,98,.6+i*.9,0]]); g.at(x,y,z,r)}); bag.fill(o1*5.5);
   cards.forEach((g,i)=>{const [x,y,z]=way(p.tb*1.4-i*.08,[[66+(i%3)*2,104+i,8+i*.6],[24+i%3*30,34+(i/3|0)*12.6,26],[25+i%3*30,32.1+(i/3|0)*12.6,0]]); g.at(x,y,z+.2,0)}); door.at(126,60,.1,0); door.q.rotation.y=-122*A.D*p.dr*o1;
   {const u=ez(p.sl); h3.at(lerp(122,152,u),lerp(66,67,u)-Math.sin(u*Math.PI)*3,1,-lerp(0,30,Math.sin(Math.min(1,u*1.5)*Math.PI/2))+lerp(0,20,cl(u*3-2)))}
   {const [x,y,z]=way(p.gl,[[98,116,0],[62,42,30],[47,47,.8],[47,84,.8]]); ball.at(x,y,z,-p.gl*420)} net.fill(o3*2.6);
   FD.forEach(({g,x,y,dx,dy,i})=>{const [a,b,z]=way(p.fd*1.5-i*.12,[[158+dx,72+dy,-.1+i*.6],[158+dx,47,.4+i*.6],[(158+x)/2,(40+y)/2,16],[x,y,0]]); g.at(a,b,z)}); rice.fill(o3*4.6)};
  return {pose,P:{wk:0,pk:0,tb:0,dr:0,sl:0,gl:0,fd:0},reset:m=>({wk:m==='class'?1:0,pk:m==='class'?1:0,tb:0,dr:0,sl:0,gl:0,fd:0}),rooms:[
   ['road',1,{cap:'후추가 건널목을 건너요. 학용품은 책가방에 쏙!',fcap:'학용품은 책가방에 쏙!',acts:[['가방에 넣기 / 꺼내기',()=>tg('pk')],['다시 건너기',()=>tg('wk',2.4)]],set:d=>({wk:[1,d+.3,2.4],pk:[1,d+1.1,2]})},'등굣길'],
   ['class',1,{cap:'시간표를 칠판에 붙이고, 사물함도 열어 봐요.',fcap:'시간표를 붙이고 사물함을 열어요.',acts:[['사물함 문',()=>tg('dr',1)],['시간표 붙이기 / 떼기',()=>tg('tb',1.6)]],set:d=>({wk:[1,0,.6],pk:[1,0,.6],tb:[1,d+.2,1.7],dr:[1,d+1.7,1]})},'교실'],
   ['yard',2,{cap:'미끄럼틀을 타고, 공을 골대 그물에 쏙!',fcap:'미끄럼틀 타고, 급식도 냠냠!',acts:[['미끄럼 타기',()=>tg('sl',1.5)],['슛! / 공 꺼내기',()=>tg('gl')]],set:d=>({sl:[1,d+.4,1.5],gl:[1,d+1.8,1.5],...(window.FILM?{fd:[1,d+.2,2.4]}:{})})},'운동장'],
   ['lunch',2,{cap:'급식 통에서 꺼낸 음식을 식판에 담아요.',fcap:'식판에 골고루 담아요.',acts:[['담기 / 치우기',()=>tg('fd',2)]],set:d=>({fd:[1,d+.4,2.4]})},'급식실']]}},
 film:{first:'cover',seq:[[.5,'road'],[4.4,'yard'],[9,'cover']],cam:t=>{const {ez}=PF,a=ez((t-.4)/.75)*(1-ez((t-10.2)/.9)); return {az:Math.sin(t/11.2*Math.PI*2)*9*(1-a*.4)-14*(1-a),el:50+a*17,at:[0,6,4],w:255+a*173,h:0}}}});
