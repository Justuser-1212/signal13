// 단서 그림. 벽 도트 크기로 그리고, 조사할 때 그대로 확대해서 보여 준다.
const INK='#1b1b1f',PAP='#f7f7f2',GR='#8b8b86';
function frame(im,o={}){const p=o.p??4,m=cv(im.width+p*2+4,im.height+p*2+4),c=cx(m);R(c,INK,0,0,m.width,m.height);R(c,o.edge||GR,1,1,m.width-2,m.height-2);R(c,INK,2,2,m.width-4,m.height-4);R(c,o.bg||PAP,2,2,m.width-4,m.height-4);put(c,im,p+2,p+2);return m}
function rows(list,col=INK,gap=3,al='mid',bold){const t=list.map(s=>typeof s==='string'?txt(s,col,1,bold):s),w=Math.max(...t.map(a=>a.width)),h=t.reduce((a,b)=>a+b.height+gap,-gap),m=cv(w,h),c=cx(m);let y=0;t.forEach(a=>{al==='mid'?mid(c,a,w/2,y):put(c,a,0,y);y+=a.height+gap});return m}
const sign=(list,o={})=>frame(rows([].concat(list),o.col||INK,4,o.al,o.b),{p:5,...o});
const board=(im)=>frame(im,{bg:'#2b2b2f',edge:'#c9c9c3',p:5});
function draw(w,h,f){const m=cv(w,h);f(cx(m),w,h);return m}

const ART={
 book:()=>draw(110,62,c=>{R(c,'#434347',0,2,110,60);R(c,PAP,3,0,51,58);R(c,'#ebebe5',56,0,51,58);R(c,'#c9c9c3',54,0,2,58);[['2x3= ?',8,14],['1x2= ?',8,34],['0x3= ?',62,14],['4x2= ?',62,34]].forEach(a=>put(c,txt(a[0]),a[1],a[2]))}),
 sizes:()=>draw(126,96,c=>[['3',1,53,82],['6',2,18,66],['8',3,99,58],['9',4,8,8],['0',6,46,8]].forEach(([n,k,x,y])=>put(c,txt(n,INK,k,1),x,y))),
 animals:()=>board(draw(108,30,c=>{const w=PAP,k='#2b2b2f';
   // 곰
   oval(c,w,13,13,10,7);oval(c,w,4,9,5,5);oval(c,w,1,4,1,1);oval(c,w,7,4,1,1);R(c,w,0,10,2,3);[5,9,16,20].forEach(x=>R(c,w,x,17,3,10));R(c,k,3,8,1,1);R(c,k,0,11,1,1);
   // 개미
   oval(c,w,33,14,2,2);oval(c,w,39,14,2,2);oval(c,w,47,14,5,4);[[37,33],[39,39],[41,45]].forEach(([a,b])=>{line(c,w,a,13,b-1,6);line(c,w,b-1,6,b-2,3);line(c,w,a,15,b-1,22);line(c,w,b-1,22,b-2,25)});line(c,w,32,12,29,9);line(c,w,32,16,29,19);
   // 인간
   oval(c,w,66,4,3,3);R(c,w,63,9,7,10);line(c,w,62,10,58,18,2);line(c,w,70,10,73,18,2);R(c,w,63,18,3,10);R(c,w,67,18,3,10);
   // 사슴
   oval(c,w,96,15,8,4);line(c,w,88,13,84,6,3);R(c,w,80,5,6,3);line(c,w,85,4,82,0);line(c,w,86,4,89,0);line(c,w,83,2,80,1);line(c,w,88,2,91,2);[89,92,99,102].forEach(x=>R(c,w,x,18,1,10));R(c,w,104,11,2,2);R(c,k,83,5,1,1)})),
 triangle:()=>draw(124,96,c=>{const a=[14,8],b=[14,76],d=[112,76];[[a,b],[b,d],[d,a]].forEach(([p,q])=>line(c,INK,...p,...q,2));R(c,INK,16,66,9,1);R(c,INK,25,66,1,10);const n=txt('1007',INK,1,1),d2=cx(n).getImageData(0,0,n.width,n.height).data,v=draw(n.height,n.width,q=>{for(let y=0;y<n.height;y++)for(let x=0;x<n.width;x++)if(d2[(y*n.width+x)*4+3])R(q,INK,y,n.width-1-x,1,1)});put(c,v,1,30);put(c,txt('1224',INK,1,1),48,83);put(c,txt('?',INK,2,1),70,18)}),
 key:()=>sign([draw(52,14,c=>{ring(c,INK,6,7,5,2);R(c,INK,12,6,16,3);R(c,INK,22,9,2,4);R(c,INK,26,9,2,3);R(c,INK,33,5,7,2);R(c,INK,33,9,7,2);put(c,txt('?',INK,1,1),45,3)})]),
 shapes:()=>draw(124,112,c=>{const P=(n,x,y,r,o=0)=>{let l;for(let i=0;i<=n;i++){const a=o-Math.PI/2+i*2*Math.PI/n,p=[x+Math.cos(a)*r,y+Math.sin(a)*r];if(l)line(c,INK,...l,...p,2);if(i<n)R(c,INK,p[0]-1,p[1]-1,4,4);l=p}};P(6,28,28,22);P(12,90,34,30);P(3,34,88,22);P(5,94,90,20)}),
 bulb:on=>draw(40,46,c=>{R(c,INK,19,0,2,12);R(c,'#5b5b5f',15,11,10,7);oval(c,INK,20,28,12,12);oval(c,on?'#ffffff':'#6d6d70',20,28,10,10);if(on)for(let i=0;i<8;i++){const a=i*Math.PI/4;line(c,PAP,20+Math.cos(a)*14,28+Math.sin(a)*14,20+Math.cos(a)*17,28+Math.sin(a)*17)}else{line(c,'#a9a9a5',17,25,20,30);line(c,'#a9a9a5',20,30,23,25)}}),
 symbols:()=>draw(100,30,c=>{let x=2;[...'%#(!'].forEach((s,i)=>{const t=txt(s,'#141417',2,1);put(c,t,x,4+(i%2)*3);x+=t.width+8})}),
 elements:()=>{const P=[['금',c=>{poly(c,'#e9e9e3',[[6,8],[17,8],[21,16],[2,16]]);R(c,'#a9a9a5',2,16,20,5);R(c,INK,8,18,8,1)}],['은',c=>{ring(c,'#a9a9a5',11,14,7,2);poly(c,'#ffffff',[[7,2],[16,2],[18,5],[11,10],[5,5]]);line(c,INK,5,5,18,5);line(c,INK,7,2,11,9);line(c,INK,16,2,11,9)}],['철',c=>{R(c,'#5b5b5f',2,5,16,5);poly(c,'#5b5b5f',[[18,5],[23,7],[18,10]]);R(c,'#434347',8,10,7,6);R(c,'#5b5b5f',4,16,15,5)}],['산소',c=>{[[7,14,5],[16,9,4],[15,18,3],[6,4,2]].forEach(([x,y,r])=>{ring(c,INK,x,y,r);R(c,INK,x-1,y-2,1,1)})}]];
   return draw(116,40,c=>P.forEach(([n,f],i)=>{put(c,frame(draw(23,22,f),{p:0}),i*29+1,0);const l=txt(n);R(c,PAP,i*29+14-l.width/2-2,28,l.width+4,12);mid(c,l,i*29+14,29)}))},
 vigenere:()=>rows([frame(draw(34,34,c=>{R(c,'#8b8b88',0,0,34,34);R(c,'#77777a',0,0,34,8);
   poly(c,'#28282c',[[2,34],[6,27],[28,27],[32,34]]);for(let i=0;i<7;i++){oval(c,'#ffffff',6+i*3.7,26+Math.abs(i-3)*-.4,2,2)}R(c,'#c9c9c3',7,28,20,1);
   oval(c,'#efefea',17,14,8,10);R(c,'#d0d0ca',21,9,4,12);R(c,'#28282c',8,3,18,3);oval(c,'#28282c',17,4,9,3);R(c,'#28282c',8,5,2,6);R(c,'#28282c',24,5,2,6);R(c,'#434347',11,2,7,1);
   R(c,INK,12,11,4,1);R(c,INK,19,11,4,1);R(c,INK,13,13,2,2);R(c,INK,20,13,2,2);R(c,'#a3a39d',17,13,2,5);
   R(c,'#5b5b5f',12,19,11,2);poly(c,'#5b5b5f',[[10,18],[25,18],[22,26],[17,31],[13,26]]);R(c,'#8b8b88',16,22,1,7);R(c,'#c9c9c3',15,20,5,1)}),{p:1}),txt('VIGENERE','#141417',1,1),txt('JVKWRZVRAWAVAMEI','#141417')],INK,3),
 clock:()=>rows([draw(47,47,c=>{oval(c,INK,23,23,23,23);oval(c,PAP,23,23,20,20);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(c,INK,23+Math.cos(a)*(i%3?17:14),23+Math.sin(a)*(i%3?17:14),23+Math.cos(a)*18,23+Math.sin(a)*18,i%3?1:2)}R(c,INK,22,22,3,3)}),sign('지금',{p:2})],INK,2),
 frames:()=>draw(116,30,c=>{const pics=[['wave',['......','.#..#.','......','......','......','......']],['check',['#...#','.#.#.','..#..','.#.#.','#...#']],['stripe',['......','.#..#.','......','#...#.','.###..','......']],['dot',['..#..','.#.#.','..#..','.....','.....']]];
   pics.forEach(([p,g],i)=>{const x=i*29;R(c,INK,x,0,28,28);for(let v=0;v<26;v++)for(let u=0;u<26;u++)R(c,pat(p,u,v,p==='wave'?1:2)?'#6d6d70':'#e3e3dd',x+1+u,1+v,1,1);R(c,'#a9a9a5',x+5,5,18,18);R(c,'#ffffff',x+6,6,16,16);const o=Math.floor((8-g[0].length)/2),q=Math.floor((8-g.length)/2);g.forEach((r,y)=>[...r].forEach((k,z)=>{if(k==='#')R(c,'#000000',x+6+(z+o)*2,6+(y+q)*2,2,2)}))})}),
 math:()=>board(rows(['lim(x→0) sin(5x)/x = ?','정육면체의 꼭짓점 = ?','x²-6x+9=0,  x = ?','f(x)=x²-2,  f(3) = ?'],PAP,4,'left')),
 url:()=>rows(['justuser-1212.github.io','/signal13/204815163'],'#141417',5,'left',1),
 graph:()=>rows([frame(draw(66,44,c=>{plot(c,66,44,7,7,'#141417')}),{p:1}),txt('x - y + 1 = 0','#141417',1,1)],INK,3),
 bones:()=>rows([draw(116,50,c=>{const w=PAP;[0,1,2].forEach(i=>{R(c,INK,i*39,0,37,50);R(c,'#2b2b2f',i*39+1,1,35,48)});
   const skull=(x,y,k)=>{oval(c,w,x,y,3*k,3*k);R(c,w,x-2*k,y+2*k,4*k,2*k);R(c,'#2b2b2f',x-2*k,y,k,k);R(c,'#2b2b2f',x+k,y,k,k)};
   skull(18,6,1);R(c,w,18,11,1,14);[13,15,17,19].forEach((y,j)=>{R(c,w,14+(j>2),y,4-(j>2),1);R(c,w,19,y,4-(j>2),1)});line(c,w,13,12,9,20);line(c,w,9,20,8,28);line(c,w,23,12,27,20);line(c,w,27,20,28,28);R(c,w,14,25,9,2);line(c,w,15,27,14,36);line(c,w,14,36,14,45);line(c,w,21,27,22,36);line(c,w,22,36,22,45);R(c,w,12,45,3,1);R(c,w,22,45,3,1);
   const X=57;R(c,w,X,6,2,38);for(let j=0;j<12;j++){const y=8+j*3,l=j<2?7+j*2:j>9?7:12;for(const s of[-1,1])for(let q=1;q<l;q++)R(c,w,X+(s>0?1:0)+s*q,y+Math.round(Math.pow(q/12,2)*3),1,1)}
   skull(96,10,2);for(let j=0;j<7;j++){R(c,w,93,21+j*4,8,2);R(c,w,91,22+j*4,2,1);R(c,w,101,22+j*4,2,1)}}),draw(116,12,c=>{['전신','갈비뼈','목뼈'].forEach((s,i)=>mid(c,txt(s,'#141417'),i*39+18,0))})],INK,2),
 binary:()=>rows(['~(0110 1000','  1100 1001)'],'#141417',4,'left',1),
 nono:()=>frame(draw(44,44,c=>{R(c,PAP,0,0,44,44);for(let i=0;i<6;i++){R(c,INK,13+i*6,3,1,41);R(c,INK,3,13+i*6,41,1)}tiny(c,'?',4,4,INK)}),{p:1}),
 books:()=>draw(116,64,c=>{R(c,'#434347',0,42,116,4);R(c,'#28282c',0,46,116,2);
   const B=(x,bg,f)=>{R(c,INK,x,4,30,38);R(c,bg,x+1,5,28,36);R(c,'#00000033',x+1,5,3,36);c.save();c.translate(x+4,6);f();c.restore()};
   B(4,'#5b5b5f',()=>{R(c,PAP,7,2,3,12);R(c,PAP,13,2,3,12);oval(c,PAP,11,17,6,5);R(c,INK,8,16,1,2);R(c,INK,13,16,1,2);R(c,INK,10,19,2,1);poly(c,PAP,[[4,34],[7,23],[16,23],[19,34]]);ring(c,INK,16,28,3);R(c,INK,16,26,1,3)});
   B(43,'#d9d9d3',()=>{for(let i=0;i<20;i++){const w=1+i*.55;R(c,i%3?'#5b5b5f':'#28282c',15-w/2+Math.sin(i/2)*2,20-i,w+1,1)}poly(c,INK,[[1,22],[6,17],[11,22]]);R(c,INK,2,22,8,7);R(c,PAP,5,24,2,3);for(let i=0;i<5;i++)R(c,'#8b8b86',10-i,29+i,6+i*2,1)});
   B(82,'#28282c',()=>{oval(c,'#c9c9c3',11,31,10,7);R(c,'#28282c',0,34,24,5);oval(c,PAP,11,11,3,3);R(c,'#a9a9a5',8,7,7,2);poly(c,PAP,[[8,24],[10,14],[13,14],[15,24]]);line(c,'#8b8b86',12,14,20,17,2);[[2,4],[19,6],[4,17],[18,24],[20,1]].forEach(p=>R(c,PAP,p[0],p[1],1,1))});
  }),
 booksBig:()=>{const b=ART.books();return draw(198,68,c=>{R(c,'#434347',0,38,198,4);R(c,'#28282c',0,42,198,2);[['이상한 나라의','앨리스'],['오즈의','마법사'],['어린 왕자']].forEach((t,i)=>{const x=38+i*61;c.drawImage(b,4+i*39,4,30,38,x-15,0,30,38);t.forEach((s,j)=>mid(c,txt(s,'#141417'),x,46+j*12))})})}
};
function pat(p,u,v,s=1){u=u/s|0;v=v/s|0;return p==='stripe'?u%4<2:p==='check'?((u>>1)+(v>>1))%2===0:p==='dot'?u%2===0&&v%2===0:(v+Math.abs(u%6-3))%4===0}
const curve=x=>x+1+.1*(x-1)*(x-3)*(x-6)*(x-8);
function plot(c,w,h,sx,sy,col,t=1){const ox=sx>>1,oy=h-(sy>>1);R(c,PAP,0,0,w,h);for(let i=0;i<=9;i++)R(c,'#dcdcd6',ox+i*(w/9.6),0,1,h);for(let i=0;i<=10;i++)R(c,'#dcdcd6',0,oy-i*(h/11),w,1);R(c,'#6d6d70',ox,0,1,h);R(c,'#6d6d70',0,oy,w,1);let p;for(let x=0;x<=9.2;x+=.03){const q=[ox+x*(w/9.6),oy-curve(x)*(h/11)];if(p&&q[1]>-9)line(c,col,...p,...q,t);p=q}}
// ---------- 두 번째 묶음 (단서 29~50) ----------
const COL={blue:'#2f6bff',red:'#e0352b',cyan:'#20bfc6',yellow:'#f2c81f'};
function chess(c,kind,x,y,w='#f4f4ef',s='#a3a39d'){ // (x,y)=받침 가운데 아래
  R(c,s,x-8,y-2,17,2);R(c,w,x-8,y-5,17,3);R(c,w,x-6,y-7,13,2);
  if(kind==='pawn'){poly(c,w,[[x-5,y-7],[x+6,y-7],[x+3,y-16],[x-2,y-16]]);R(c,w,x-4,y-17,9,2);oval(c,w,x,y-21,4,4);R(c,s,x+2,y-24,2,6);R(c,s,x+2,y-14,2,7)}
  if(kind==='rook'){R(c,w,x-5,y-20,11,13);R(c,s,x+3,y-20,3,13);R(c,w,x-7,y-24,15,4);for(const k of[-7,-2,4])R(c,w,x+k,y-28,4,4);R(c,s,x+5,y-28,3,8)}
  if(kind==='queen'){poly(c,w,[[x-6,y-7],[x+7,y-7],[x+3,y-24],[x-2,y-24]]);R(c,s,x+2,y-23,2,16);R(c,w,x-5,y-26,11,2);poly(c,w,[[x-5,y-26],[x+6,y-26],[x+9,y-36],[x+5,y-31],[x+3,y-37],[x+.5,y-31],[x-2,y-37],[x-4,y-31],[x-8,y-36]]);R(c,s,x+4,y-30,2,6);for(const k of[-9,-3,3,8])R(c,w,x+k,y-39+(k===-9||k===8?1:0),2,2)}
  if(kind==='knight'){poly(c,w,[[x-6,y-7],[x+7,y-7],[x+7,y-18],[x+4,y-26],[x+1,y-29],[x-1,y-32],[x-2,y-28],[x-6,y-24],[x-10,y-19],[x-10,y-15],[x-6,y-14],[x-1,y-17],[x-5,y-11]]);line(c,s,x+3,y-26,x+6,y-17,2);line(c,s,x+6,y-17,x+5,y-8,2);R(c,INK,x-4,y-24,2,2);R(c,INK,x-9,y-18,1,1)}
}
const BRAILLE=['3456','14','1','24','15'];
const SEG7={h:'cefg',E:'adefg',L:'def',O:'abcdef'};
function seg(c,ch,x,y,col,k=1){const P={a:[1,0,4,1],b:[5,1,1,4],c:[5,6,1,4],d:[1,10,4,1],e:[0,6,1,4],f:[0,1,1,4],g:[1,5,4,1]};[...SEG7[ch]].forEach(s=>{const[a,b,w,h]=P[s];R(c,col,x+a*k,y+b*k,w*k,h*k)})}
Object.assign(ART,{
 doors:()=>draw(136,64,c=>{const n=[4,4,5,5,4,7,12,6,4],cell=(i,x,y,w)=>{const k=n[i],q=k*3-1,s=x+(w-q>>1),d=x+(w>>1)-6;tiny(c,i+1,d+5,y,'#141417');R(c,INK,d,y+7,13,15);R(c,'#8b8b88',d+1,y+8,11,14);R(c,PAP,d+9,y+14,2,2);R(c,INK,s-1,y+24,q+2,5);for(let j=0;j<k;j++)R(c,j?'#5b5b5f':'#ffffff',s+j*3,y+25,2,3)};
   for(let i=0;i<5;i++)cell(i,i*27+1,0,26);let x=4;[28,43,26,26].forEach((w,j)=>{cell(5+j,x,34,w);x+=w+2})}),
 console:()=>txt('>_','#141417',3,1),
 coords:()=>rows([' 48.86,   2.35',' 30.04,  31.24','-15.79, -47.88'],'#141417',5,'left',1),
 phone:()=>draw(64,78,c=>{R(c,'#28282c',0,0,64,78);R(c,'#5b5b5f',2,2,60,74);R(c,'#28282c',4,4,12,70);R(c,'#434347',5,6,10,16);R(c,'#434347',5,56,10,16);R(c,'#c9d0c0',20,6,38,18);put(c,txt('+',INK,1,1),24,11);['1','2','3','4','5','6','7','8','9','*','0','#'].forEach((k,i)=>{const x=20+i%3*13,y=28+(i/3|0)*12;R(c,PAP,x,y,12,11);if(k==='*'){R(c,INK,x+4,y+5,5,1);R(c,INK,x+6,y+3,1,5)}else if(k==='#'){R(c,INK,x+3,y+4,7,1);R(c,INK,x+3,y+6,7,1);R(c,INK,x+5,y+2,1,7);R(c,INK,x+7,y+2,1,7)}else tiny(c,k,x+5,y+3,INK)})}),
 sign404:()=>frame(txt('404',PAP,2,1),{bg:'#28282c',edge:'#c9c9c3',p:6}),
 memory:()=>{const on=remembers();return frame(rows(on?['기억: 열림',txt(X('gNwgjM'),'#141417',2,1)]:['기억: 닫힘'],'#141417',6,'mid',1),{p:8})},
 record:()=>draw(94,94,c=>{oval(c,'#0b0b0d',46,46,46,46);for(let r=44;r>28;r-=3)ring(c,'#28282c',46,46,r,1,720);line(c,'#5b5b5f',14,18,24,27);line(c,'#5b5b5f',68,65,78,74);oval(c,PAP,46,46,27,27);tinyDate(c,'#141417',23,54);R(c,INK,45,41,3,3);oval(c,INK,46,46,1,1)}),
 blocks:()=>draw(70,16,c=>['blue','red','cyan','yellow'].forEach((k,i)=>{R(c,INK,i*18,0,16,16);R(c,COL[k],i*18+1,1,14,14)})),
 esc:()=>frame(txt('\\e[?m',PAP,2,1),{bg:'#0b0b0d',edge:'#8b8b86',p:7}),
 files:()=>draw(150,96,c=>[['c.7',6,4],['a.2',104,14],['d.0',44,54],['b.6',112,60]].forEach(([s,x,y])=>{poly(c,INK,[[x-1,y-1],[x+17,y-1],[x+25,y+7],[x+25,y+31],[x-1,y+31]]);poly(c,PAP,[[x,y],[x+16,y],[x+24,y+8],[x+24,y+30],[x,y+30]]);poly(c,'#a9a9a5',[[x+16,y],[x+24,y+8],[x+16,y+8]]);mid(c,txt(s,INK,1,1),x+12.5,y+15)})),
 staff:()=>frame(draw(112,50,c=>{for(let i=0;i<5;i++)R(c,INK,2,10+i*6,108,1);R(c,INK,109,10,1,25);
   const g=[[13,28],[11,26],[13,23],[17,24],[19,28],[16,33],[11,34],[6,30],[7,24],[13,17],[17,10],[16,4],[13,5],[12,12],[14,24],[16,38],[14,43],[10,41]];for(let i=1;i<g.length;i++)line(c,INK,...g[i-1],...g[i],i>7&&i<12?2:1);
   [28,34,25,40].forEach((y,i)=>{const x=38+i*19;R(c,INK,x-3,y-2,7,5);R(c,INK,x-4,y-1,9,3);R(c,INK,x+4,y-19,1,19);if(y===40)R(c,INK,x-7,40,15,1)})}),{p:4}),
 piano:()=>draw(100,52,c=>{R(c,INK,0,0,100,52);R(c,'#434347',1,1,98,7);for(let i=0;i<7;i++){R(c,PAP,2+i*14,9,13,41);R(c,'#c9c9c3',2+i*14,47,13,3)}[0,1,3,4,5].forEach(i=>R(c,INK,11+i*14,9,9,25));put(c,txt('1',INK,1,1),6,37)}),
 base64:()=>txt('NzQxOQ==','#141417',2,1),
 printer:()=>draw(96,74,c=>{poly(c,PAP,[[24,2],[70,0],[74,26],[26,26]]);R(c,INK,4,24,88,34);R(c,'#a9a9a5',5,25,86,32);R(c,'#828280',5,25,86,7);R(c,INK,16,42,64,5);R(c,'#e0352b',78,27,6,3);poly(c,PAP,[[20,45],[76,45],[70,54],[78,60],[66,66],[72,72],[28,72],[22,64],[30,58]]);line(c,'#c9c9c3',26,56,70,53);line(c,'#c9c9c3',28,64,66,61);line(c,INK,40,32,52,40);line(c,INK,52,40,48,42)}),
 keyboard:()=>draw(158,58,c=>{R(c,INK,0,0,158,58);R(c,'#5b5b5f',1,1,156,56);[[0,'QWERTYUIOP'],[4,'ASDFGHJKL'],[10,'ZXCVBNM']].forEach(([o,s],y)=>[...s].forEach((k,i)=>{const x=6+o+i*15,q=6+y*16,on=k==='C'||k==='V';if(on){R(c,INK,x-1,q-1,15,15);R(c,PAP,x,q,13,13);R(c,'#c9c9c3',x,q+11,13,2);const t=txt(k,INK,1,1);put(c,t,x+6.5-t.width/2,q+1)}else{R(c,'#28282c',x,q,13,13);R(c,'#434347',x+4,q+4,5,5)}}))}),
 braille:()=>draw(127,34,c=>BRAILLE.forEach((s,i)=>{for(let d=1;d<=6;d++){const x=4+i*27+(d>3?10:0),y=5+(d-1)%3*11;if(s.includes(d)){R(c,'#141417',x-2,y-3,5,7);R(c,'#141417',x-3,y-2,7,5)}}})),
 chess:()=>draw(130,130,c=>{R(c,INK,0,0,130,130);for(let y=0;y<8;y++)for(let x=0;x<8;x++)R(c,(x+y)%2?'#5b5b5f':'#e3e3dd',1+x*16,1+y*16,16,16)}),
 chessBig:()=>draw(136,58,c=>{for(let i=0;i<4;i++){R(c,INK,i*34,0,34,58);R(c,i%2?'#77777a':'#b5b5b2',i*34+1,1,32,56)}['queen','pawn','rook','knight'].forEach((k,i)=>{const m=outline(draw(34,56,q=>chess(q,k,17,50)));put(c,m,i*34,0)})}),
 calc:()=>{const a=draw(48,66,c=>{R(c,INK,0,0,48,66);R(c,'#a9a9a5',1,1,46,64);R(c,INK,4,4,40,16);R(c,'#c9d0c0',5,5,38,14);['7','8','9','4','5','6','1','2','3','0','.','='].forEach((k,i)=>{const x=5+i%3*13,y=23+(i/3|0)*10;R(c,INK,x,y,12,9);R(c,PAP,x+1,y+1,10,7);if(T35[k])tiny(c,k,x+5,y+2,INK);else if(k==='.')R(c,INK,x+6,y+6,1,1);else{R(c,INK,x+4,y+3,4,1);R(c,INK,x+4,y+5,4,1)}})});return draw(48,66,c=>{c.translate(48,66);c.rotate(Math.PI);c.drawImage(a,0,0)})},
 hello:()=>draw(78,24,c=>[...'hELLO'].forEach((k,i)=>seg(c,k,i*16,0,'#141417',2))),
 router:()=>draw(110,60,c=>{line(c,INK,20,30,20,4,3);line(c,INK,74,30,74,4,3);R(c,INK,6,28,84,20);R(c,'#434347',7,29,82,18);[14,22,30].forEach(x=>R(c,'#1c1c20',x,34,4,3));R(c,'#e0352b',38,34,4,3);R(c,INK,72,38,10,7);line(c,'#141417',90,41,96,41,2);line(c,'#141417',96,41,97,46,2);line(c,'#b87a30',97,47,95,49);line(c,'#b87a30',98,47,99,50);line(c,'#141417',109,58,106,55,2);line(c,'#b87a30',105,54,103,52)}),
 offline:()=>frame(draw(66,28,c=>{const off=!navigator.onLine;R(c,off?'#0b0b0d':'#101013',0,0,66,28);if(off){const t=txt(X('gMxgjN'),PAP,2,1);mid(c,t,33,14-t.height/2)}else R(c,PAP,3,3,3,1)}),{p:2,edge:'#5b5b5f'}),
 pair:()=>frame(draw(66,28,c=>{R(c,'#e3e3dd',0,0,66,28);if(peer()){const t=txt(X('gN3ADN'),'#141417',2,1);mid(c,t,33,14-t.height/2)}}),{p:3}),
 hash:()=>draw(30,34,c=>{R(c,PAP,7,0,5,34);R(c,PAP,18,0,5,34);R(c,PAP,0,8,30,5);R(c,PAP,0,21,30,5)}),
 fifty:()=>draw(158,64,c=>{for(let i=0;i<50;i++){const x=i%10*16,y=(i/10|0)*13,on=[12,25,38].includes(i),s=String(i+1);R(c,INK,x,y,13,12);R(c,on?'#ffffff':'#434347',x+1,y+1,11,11);tiny(c,s,x+(s.length>1?3:5),y+4,on?INK:'#a9a9a5')}})
});
function tinyDate(c,col,x,y){c.fillStyle=col;let q=x;for(const k of'____-__-__'){if(k==='_')c.fillRect(q,y+4,3,1);else c.fillRect(q,y+1,3,1);q+=5}}
