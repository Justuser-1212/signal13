// 방 데이터. 단서(CLUES)는 만든 순서, 실제 방 번호는 ORDER를 따른다. 정답은 스포일러를 막으려고 해시로만 비교한다.
const ANSWER={"1":"16enejw3g8","2":"1kx9jw7uwhd","3":"ecp0xuvcqq","4":"1btqrkda9cb","5":"20j050ujfej","6":"1a7o4i2yn99","7":"1eaq1ecat1e","8":"2glrco97jw8","9":"llfdglc46k","10":"26iilnon0m3","12":"26ww0itl38a","13":"1c8pnxcvcym","14":"b6blymi9zx","15":"4y2axwpm0i","16":"1qp6369f2oc","17":"194o0572av2","18":"1f41skgfkm4","19":"egqqlmx2z8","20":"1x2c80ygobp","21":"zo7kcabx6q","22":"akm0ao7369","23":"n1idnfl98t","24":"1oh78cb3m4f","25":"1khvxi7y42a","26":"21x479fbysb","27":"2en8ntjnhqe","28":"xwxc87tvgh","29":"1ber1fio31y","30":"tr5wrq63fw","31":"1hk8ehzg0b2","32":"1kgt1rzfv6n","33":"1fowr0rhk06","34":"1gw34ddg68o","35":"2bw4uctgtmm","36":"29kbo16h6ct","37":"21z12d7wmxe","38":"2cjj4ay4sn0","39":"1zx9q14mwp4","40":"otjrir8pwk","41":"1wiyvtdul0n","42":"u3cducao41","43":"2e34bge41k6","44":"12nwntrtpor","45":"bzmy0o9h68","46":"12z2fhrs51w","47":"8tn2eyxdcg","48":"1gv8fvjevxw","49":"13mdgrnjgjb","50":"1qq7cs0e9h"};
const QR=["111111101010001111111", "100000101001101000001", "101110101001001011101", "101110101101101011101", "101110101010001011101", "100000100000001000001", "111111101010101111111", "000000001100000000000", "011010110111101011111", "100110000101010100001", "100101110111111100000", "101101001111010111000", "110111110011011100110", "000000001001101000111", "111111101101100010001", "100000100000001000100", "101110101011001010101", "101110100011010101010", "101110101111011101101", "100000101101110111000", "111111100101011101101"];
const hash=s=>{let a=0xdeadbeef^13,b=0x41c6ce57^13;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const X=s=>atob([...s].reverse().join('')+'='.repeat((4-s.length%4)%4)); // 뒤집은 base64
function check(n,v){
  const id=ROOMS[n].id;
  if(id===11){const t=Date.now();return[-1,0,1].some(m=>{const d=new Date(t+m*60000),p=x=>String(x).padStart(2,'0');return v===p(d.getHours())+p(d.getMinutes())||v===p(d.getHours()%12||12)+p(d.getMinutes())})}
  return hash(id+':'+v)===ANSWER[id];
}
const MORSE={0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.'};
function morse(d){const s=[];let t=1200;[...d].forEach(n=>{[...MORSE[n]].forEach(m=>{const l=m==='.'?200:600;s.push([t,t+l]);t+=l+220});t+=1000});return{s,len:t+1800}}
// R: 오른쪽 벽(입구 문이 끝에 있음), L: 왼쪽 벽. u,v 는 벽 텍스처 픽셀 위치
// prop: [종류, x, y], hot: 가구에 붙는 상호작용
const CLUES=[null,
 {N:8,M:8,th:'light',fl:'plank',ws:'panel',props:[['bed',.25,.25],['noteTable',4.4,3.4],['bin',7,6.6],['book',2.6,5.4]],hot:[{n:'쪽지',at:[4.4,3.4,1.6,1.1],a:'note'},{n:'책',at:[2.6,5.4,.8,.6],art:'book'}],extra:'home'},
 {N:9,M:8,th:'mid',fl:'big',ws:'',floor:{art:'sizes',x:1,y:1.2},props:[['pillar',.2,.2],['crates',.2,3.4]]},
 {N:11,M:8,th:'light',fl:'check',ws:'stripe',R:[{art:'animals',u:6,v:12,n:'칠판'}],props:[['stool',2.2,3.6],['stool',4.2,3.6],['stool',6.2,3.6],['stool',2.2,5.6],['stool',4.2,5.6],['stool',6.2,5.6],['shelf',.1,1,'L']]},
 {N:9,M:9,th:'light',fl:'big',ws:'brick',floor:{art:'triangle',x:.8,y:1.7},R:[{art:'key',u:20,v:22,n:'문양'}],props:[['plant',.3,2],['barrel',.2,.3]]},
 {N:9,M:9,th:'mid',fl:'tile',ws:'dot',floor:{art:'shapes',x:.6,y:1.2,col:1},props:[['lamp',.4,.4]]},
 {N:8,M:8,th:'dark',fl:'plank',ws:'panel',morse:'4726',bulb:[4,4],props:[['chair',5.6,5],['sofa',.3,1.6]]},
 {N:9,M:8,th:'mid',fl:'brick',ws:'brick',R:[{art:'symbols',u:0,v:18,n:'낙서'}],props:[['desk',1,4.4],['chair',2.9,4.6],['crate',7.8,6.8],['books',.3,.4]]},
 {N:11,M:8,th:'light',fl:'tile',ws:'',R:[{art:'elements',u:4,v:14,n:'그림'}],props:[['table',3.4,4],['barrel',.3,.3],['bin',5.5,4.3],['stool',2.4,4.2]]},
 {N:12,M:8,th:'light',fl:'check',ws:'',R:[{art:'vigenere',u:14,v:1,n:'초상화'}],props:[['bust',1.2,6.9],['plant',11,6.9],['sofa',.4,1.8]]},
 {N:12,M:9,th:'mid',fl:'big',ws:'',R:[{art:'doors',u:4,v:3,n:'문 그림'}],props:[['pillar',10.8,7.8],['broken',.3,2.6]]},
 {N:8,M:8,th:'light',fl:'check',ws:'stripe',R:[{art:'clock',u:14,v:1,n:'시계'}],props:[['sofa',.3,1.2],['table',2.4,3.2],['plant',7.1,7.1]]},
 {N:8,M:8,th:'mid',fl:'plank',ws:'',R:[{art:'dark',u:16,v:20,n:'벽'}],props:[['crates',.4,1.4],['ladder',.4,.2],['barrel',6.8,6.6]],dark:1},
 {N:11,M:8,th:'light',fl:'tile',ws:'',floor:{art:'bands',x:0,y:0,raw:1,n:'바닥 무늬'},R:[{art:'frames',u:4,v:16,n:'액자'}],props:[]},
 {N:14,M:8,th:'mid',fl:'plank',ws:'panel',R:[{art:'math',u:4,v:3,n:'칠판'}],props:[['desk',2.4,3.6],['desk',5.6,3.6],['desk',8.8,3.6],['stool',2.8,5.2],['stool',6,5.2],['stool',9.2,5.2],['shelf',.1,1.6,'L']]},
 {N:13,M:8,th:'light',fl:'brick',ws:'',R:[{art:'url',u:4,v:20,n:'글자'}],props:[['tv',.4,1.4],['tv',.4,2.7],['crate',11.9,6.9],['bin',5,4]]},
 {N:9,M:9,th:'mid',fl:'check',ws:'stripe',L:[{t:['세상이','너무 넓다'],u:52,v:28,n:'글자'}],split:'5162',props:[['pillar',7.8,7.8]]},
 {N:9,M:8,th:'light',fl:'plank',ws:'dot',R:[{t:['방 밖,','맨 위를 봐'],u:14,v:18,n:'글자'}],title:'Signal: 3908',props:[['ladder',.5,.8],['table',4,4],['plant',8.1,7]]},
 {N:9,M:8,th:'dark',fl:'tile',ws:'brick',props:[['radio',3.6,3.4],['sofa',.3,1.4],['crate',7.8,6.8]],hot:[{n:'라디오',at:[3.6,3.4,1.6,1.1],a:'radio'}]},
 {N:9,M:9,th:'light',fl:'tile',ws:'',floor:{art:'qr',x:0,y:0,raw:1,silent:1},R:[{art:'cctv',u:22,v:14,n:'모니터',a:'cctv'}],props:[]},
 {N:9,M:8,th:'mid',fl:'big',ws:'panel',R:[{t:['처음에','답이 있었다'],u:14,v:18,n:'글자'}],props:[['bust',.4,.5],['broken',5,5],['barrel',.4,3]]},
 {N:9,M:8,th:'light',fl:'check',ws:'',R:[{art:'graph',u:14,v:3,n:'좌표평면',a:'graph'}],props:[['table',4.2,4.4],['books',2,5],['shelf',.1,1.4,'L']]},
 {N:9,M:8,th:'dark',fl:'brick',ws:'',morse:'731904628',bulb:[3.2,5.4],props:[['crates',.4,1.6],['tv',7.6,6.6]]},
 {N:10,M:8,th:'mid',fl:'tile',ws:'stripe',floor:{t:'REVERSE',k:2,x:1.2,y:3},props:[['chair',.4,.5],['chair',8.9,6.9]]},
 {N:9,M:8,th:'light',fl:'big',ws:'',R:[{t:['F12','맨 아래'],u:20,v:16,n:'글자'}],props:[['desk',4,3.6],['chair',4.4,5.3],['bin',6.4,3.8],['plant',.4,.4]]},
 {N:11,M:8,th:'mid',fl:'check',ws:'',R:[{art:'bones',u:4,v:2,n:'뼈 그림',big:'bonesBig'}],L:[{t:['어른'],u:70,v:22,n:'글자'}],props:[['bust',9.6,6.8],['table',4,4]]},
 {N:9,M:8,th:'dark',fl:'tile',ws:'',R:[{art:'binary',u:8,v:22,n:'글자',light:1}],props:[['tv',.4,1.6],['tv',.4,2.8],['tv',.4,4],['desk',5,4.6]]},
 {N:8,M:8,th:'light',fl:'check',ws:'panel',R:[{art:'nono',u:14,v:8,n:'격자',a:'nono'}],props:[['stool',3.4,3.4],['crates',.3,.6]]},
 {N:11,M:8,th:'mid',fl:'plank',ws:'panel',R:[{art:'books',u:4,v:8,n:'책장',big:'booksBig'}],props:[['sofa',.3,1],['lamp',.4,4.2],['table',3.6,3.8],['plant',10.1,7]]},
 {N:9,M:8,th:'dark',fl:'big',ws:'',R:[{art:'console',u:24,v:24,n:'글자',light:1}],props:[['broken',.4,.5],['chair',5.6,4.4]]},
 {N:11,M:8,th:'light',fl:'check',ws:'stripe',R:[{art:'coords',u:14,v:12,n:'글자'}],props:[['phone',4.6,3.6],['shelf',.1,1,'L'],['plant',10,7]],hot:[{n:'전화기',at:[4.6,3.6,1.6,1.1],art:'phone'}]},
 {N:9,M:8,th:'mid',fl:'plank',ws:'panel',props:[['photo',3.8,3.4],['sofa',.3,1.4],['lamp',.4,4.4]],hot:[{n:'사진',at:[3.8,3.4,1.6,1.1],a:'photo'}]},
 {N:9,M:8,th:'light',fl:'tile',ws:'',R:[{art:'sign404',u:24,v:18,n:'문패'}],props:[['crate',7.8,6.8],['bin',.6,.6]]},
 {N:9,M:8,th:'mid',fl:'check',ws:'dot',R:[{art:'memory',u:10,v:14,n:'글자'}],props:[['bed',.25,.6],['stool',5,4.6]]},
 {N:9,M:8,th:'light',fl:'plank',ws:'panel',props:[['turntable',3.8,3.4],['sofa',.3,1.3],['plant',8.1,7]],hot:[{n:'레코드판',at:[3.8,3.4,1.6,1.1],a:'record'}]},
 {N:9,M:8,th:'mid',fl:'tile',ws:'',props:[['desk',3.8,3.2],['chair',4.4,4.9],['shelf',.1,1.2,'L'],['bin',6,3.4]],hot:[{n:'컴퓨터',at:[3.8,3.2,1.6,1.1],a:'exe'}]},
 {N:11,M:8,th:'light',fl:'big',ws:'',R:[{art:'esc',u:26,v:16,n:'화면'}],props:[['blue',1.8,4],['red',3.8,4],['cyan',5.8,4],['yellow',7.8,4]],hot:[{n:'블록',at:[1.8,4,6.9,.9],art:'blocks'}]},
 {N:9,M:8,th:'dark',fl:'tile',ws:'brick',props:[['desk',3.8,3.2],['chair',4.4,4.9],['tv',.4,1.2],['tv',.4,2.4],['crates',7.8,5.4]],hot:[{n:'컴퓨터',at:[3.8,3.2,1.6,1.1],a:'term'}]},
 {N:11,M:8,th:'mid',fl:'plank',ws:'',floor:{art:'files',x:1,y:1.2,n:'파일'},props:[['shelf',.1,.4,'L'],['bin',10.3,3.6]]},
 {N:11,M:8,th:'light',fl:'check',ws:'panel',R:[{art:'staff',u:6,v:5,n:'악보'}],props:[['piano',3.4,3.2],['stool',4.4,4.9]],hot:[{n:'피아노',at:[3.4,3.2,2.6,1.1],art:'piano'}]},
 {N:11,M:8,th:'light',fl:'brick',ws:'brick',R:[{art:'base64',u:10,v:24,n:'낙서'}],props:[['crates',.4,1.2],['barrel',9.8,6.8]]},
 {N:9,M:8,th:'mid',fl:'tile',ws:'',props:[['printer',4,3.4],['desk',.8,1.6],['bin',6.2,3.8]],hot:[{n:'프린터',at:[4,3.4,1.4,1.1],a:'printer'}]},
 {N:9,M:8,th:'dark',fl:'plank',ws:'stripe',props:[['tape',3.8,3.4],['chair',.5,1],['crate',7.8,6.8]],hot:[{n:'테이프',at:[3.8,3.4,1.6,1.1],a:'tape'}]},
 {N:9,M:8,th:'light',fl:'tile',ws:'',props:[['keys',3.8,3.4],['stool',4.3,5.1],['shelf',.1,1.2,'L']],hot:[{n:'키보드',at:[3.8,3.4,1.6,1.1],a:'keys'}]},
 {N:12,M:8,th:'mid',fl:'big',ws:'',R:[{art:'braille',u:10,v:18,n:'점'}],props:[['plant',11,7],['sofa',.3,1.6]]},
 {N:11,M:11,th:'light',fl:'plank',ws:'panel',floor:{art:'chess',x:1.45,y:1.45,big:'chessBig',n:'체스판'},props:[['queen',2.65,5.65],['pawn',4.65,5.65],['rook',6.65,5.65],['knight',8.65,5.65]]},
 {N:9,M:8,th:'light',fl:'big',ws:'dot',floor:{art:'calc',x:3.2,y:2.4,n:'계산기'},R:[{art:'hello',u:12,v:22,n:'글자'}],props:[['stool',7.8,6.6],['books',.4,.6]]},
 {N:9,M:8,th:'mid',fl:'check',ws:'',R:[{art:'offline',u:20,v:14,n:'화면'}],props:[['router',4,3.6],['crate',.4,.5]],hot:[{n:'공유기',at:[4,3.6,1.6,1.1],art:'router'}]},
 {N:9,M:8,th:'light',fl:'big',ws:'stripe',R:[{art:'pair',u:20,v:14,n:'액자'}],props:[['seatA',2.8,3.8],['seatB',5.4,3.8]]},
 {N:9,M:8,th:'light',fl:'tile',ws:'',wall:'#274916',L:[{art:'hash',u:56,v:16,n:'벽',bg:'#274916'}],props:[['stool',4.4,4]]},
 {N:14,M:9,th:'mid',fl:'big',ws:'panel',R:[{art:'fifty',u:10,v:1,n:'문 그림'}],props:[['pillar',.4,3],['pillar',12.8,7.8]]}
];
// 단서 번호를 난이도 순으로 놓은 것이 실제 방 번호다
const ORDER=[1,3,2,5,7,8,28,25,12,17,4,45,39,44,6,38,46,26,14,27,13,11,35,16,20,43,19,34,10,9,40,36,37,15,22,23,24,21,41,49,30,32,29,31,47,48,33,18,42,50];
const ROOMS=[null,...ORDER.map(id=>({...CLUES[id],id}))];
const roomOf=id=>ORDER.indexOf(id)+1;
ART.bonesBig=()=>rows([txt('어른',PAP),ART.bones()],INK,5);
ART.dark=()=>draw(62,20,c=>{const b=brightness();if(b>=92)put(c,txt('7305','#111114',2,1),0,0)});
ART.qr=()=>draw(144,144,c=>{R(c,'#f7f7f2',0,0,144,144);QR.forEach((r,y)=>[...r].forEach((b,x)=>{if(b==='1')R(c,'#1b1b1f',9+x*6,9+y*6,6,6)}))});
ART.cctv=()=>frame(draw(44,32,c=>{R(c,'#101013',0,0,44,32);QR.forEach((r,y)=>[...r].forEach((b,x)=>{if(b==='0')R(c,'#c9c9c3',11+x,5+y,1,1)}));R(c,PAP,2,2,2,2)}),{p:1,edge:'#5b5b5f'});
ART.bands=()=>draw(176,128,c=>{['stripe','wave','check','dot'].forEach((p,i)=>{for(let y=0;y<128;y++)for(let x=0;x<44;x++)R(c,pat(p,x,y,p==='wave'?3:4)?'#a3a39d':'#e3e3dd',i*44+x,y,1,1);if(i)R(c,INK,i*44,0,1,128)});});
