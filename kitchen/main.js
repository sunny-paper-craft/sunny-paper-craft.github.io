// 좌표는 6호 도안과 같다: FD=(14,26,62,86) OV=(18,79,70,50) BP=(112,82,68,42) TP=(116,86,68,42) CP=(112,91,66,42)
{const {to,goal,tgl}=S3;
// 열린 오븐 문 바로 아래에 프라이팬이 있다. 문을 닫은 다음에만 팬케이크가 돈다
let want=0,again=0; const P=S3.P,turning=()=>want||Math.abs(goal('t_pc0')-P.t_pc0)>.01;   // want: 문이 닫히면 뒤집기, again: 다 돌면 문 움직이기
const oven=()=>{if(turning()) again=1-again; else tgl('d_odoor')},flip=()=>{if(P.d_odoor>.02||goal('d_odoor')>.5){if(goal('d_odoor')>.5) to({d_odoor:[0,0,.8]}); want=1-want} else tgl('t_pc0')};
const tick=()=>{if(S3.mode()!=='r1'){want=again=0; return} if(want&&P.d_odoor<.01){want=0; tgl('t_pc0')} else if(again&&!turning()){again=0; tgl('d_odoor')}};
BOOK({tick,cap:'끌어서 돌려 보고, 방 이름을 눌러 넘겨 보세요. 대표 조각만 담았어요.',rooms:[
  ['냉장고 방','냉장고 문을 톡 눌러 열고 닫아 보세요.','냉장고 문이 열려요.',[['냉장고 문',()=>tgl('d_fdoor')]]],
  ['요리하는 방','오븐에는 피자! 문을 닫고 팬케이크도 뒤집어 보세요.','오븐에는 피자, 팬에는 팬케이크!',[['오븐 문',oven],['팬케이크 뒤집기',flip]]],
  ['식당','달걀과 식빵을 톡 눌러 앞뒤를 비교해 보세요.','달걀과 식빵이 휙! 다 익었어요.',[['달걀 뒤집기',()=>tgl('t_eg0')],['식빵 뒤집기',()=>tgl('t_br0')]]]],
 pieces:[[0,'w','cut','cheese',43,62,{stay:1}],[0,'w','door','fdoor',14,26],[0,'w','cut','chef',122,76,{back:'chefb'}],[0,'f','pocket','bpk',112,82,{cards:[['carrot',-14,18,10],['jam',14,16,-8]]}],
  [1,'w','cut','pizza',53,102,{stay:1,k:.92}],[1,'w','door','odoor',18,79,{side:'b',act:oven}],[1,'f','cut','pan',31,36,{}],[1,'f','cut','pc0',31,36,{back:'pc1',z:1.2,act:flip}],[1,'f','pocket','tpk',116,86,{cards:[['turner',-16,16,6],['ladle',15,16,-7]]}],
  [2,'w','pocket','cpk',112,91,{cards:[['card4',7,14,-4],['card0',-6,11,3]]}],[2,'f','cut','eg0',50,47,{back:'eg1'}],[2,'f','cut','br0',140,47,{back:'br1'}],[2,'w','cut','bun',44,76,{back:'bunb'}]],
 film:[[6.8,()=>to({d_fdoor:[1,0,.7]})],[8,'r1'],[9.3,()=>to({d_odoor:[1,0,.7]})],[10.6,()=>to({d_odoor:[0,0,.6],t_pc0:[1,.65,.7]})],[12.4,'r2'],[13.7,()=>to({t_eg0:[1,0,.7],t_br0:[1,.2,.7]})],[15,'cover']]});
}
