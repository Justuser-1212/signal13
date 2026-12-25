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
 grow:()=>sign([draw(46,16,c=>{oval(c,INK,2,8,1,1);oval(c,INK,11,8,2,2);oval(c,INK,23,8,4,4);oval(c,INK,38,8,7,7)})],{p:3}),
 feet:()=>sign([draw(28,16,c=>{[[7,5],[20,8]].forEach(([x,y])=>{R(c,INK,x-2,y-4,5,8);R(c,INK,x-3,y-3,7,5);R(c,INK,x-2,y+5,5,3)});})],{p:3}),
 table:()=>sign([draw(53,20,c=>{const g=['1................1','11..........111111','11..........111111','111111111111111111','111111111111111111','111111111111111111','111111111111111111'];g.forEach((r,y)=>[...r].forEach((k,x)=>{if(k==='1')R(c,'#6d6d70',x*3,y*3,2,2)}))})],{p:3}),
 key:()=>sign([draw(52,14,c=>{ring(c,INK,6,7,5,2);R(c,INK,12,6,16,3);R(c,INK,22,9,2,4);R(c,INK,26,9,2,3);R(c,INK,33,5,7,2);R(c,INK,33,9,7,2);put(c,txt('?',INK,1,1),45,3)})]),
 shapes:()=>draw(124,112,c=>{const P=(n,x,y,r,o=0)=>{let l;for(let i=0;i<=n;i++){const a=o-Math.PI/2+i*2*Math.PI/n,p=[x+Math.cos(a)*r,y+Math.sin(a)*r];if(l)line(c,INK,...l,...p,2);if(i<n)R(c,INK,p[0]-1,p[1]-1,4,4);l=p}};P(6,30,28,23);P(12,88,34,31);P(3,30,86,14);P(5,88,90,18)}),
 bulb:on=>draw(40,46,c=>{R(c,INK,19,0,2,12);R(c,'#5b5b5f',15,11,10,7);oval(c,INK,20,28,12,12);oval(c,on?'#ffffff':'#6d6d70',20,28,10,10);if(on)for(let i=0;i<8;i++){const a=i*Math.PI/4;line(c,PAP,20+Math.cos(a)*14,28+Math.sin(a)*14,20+Math.cos(a)*17,28+Math.sin(a)*17)}else{line(c,'#a9a9a5',17,25,20,30);line(c,'#a9a9a5',20,30,23,25)}}),
 symbols:()=>draw(100,30,c=>{let x=2;[...'%#(!'].forEach((s,i)=>{const t=txt(s,'#141417',2,1);put(c,t,x,4+(i%2)*3);x+=t.width+8})}),
 elements:()=>{const P=[['금',c=>{poly(c,'#e9e9e3',[[6,8],[17,8],[21,16],[2,16]]);R(c,'#a9a9a5',2,16,20,5);R(c,INK,8,18,8,1)}],['은',c=>{ring(c,'#a9a9a5',11,14,7,2);poly(c,'#ffffff',[[7,2],[16,2],[18,5],[11,10],[5,5]]);line(c,INK,5,5,18,5);line(c,INK,7,2,11,9);line(c,INK,16,2,11,9)}],['철',c=>{R(c,'#5b5b5f',2,5,16,5);poly(c,'#5b5b5f',[[18,5],[23,7],[18,10]]);R(c,'#434347',8,10,7,6);R(c,'#5b5b5f',4,16,15,5)}],['산소',c=>{[[7,14,5],[16,9,4],[15,18,3],[6,4,2]].forEach(([x,y,r])=>{ring(c,INK,x,y,r);R(c,INK,x-1,y-2,1,1)})}]];
   return draw(116,40,c=>P.forEach(([n,f],i)=>{put(c,frame(draw(23,22,f),{p:0}),i*29+1,0);const l=txt(n);R(c,PAP,i*29+14-l.width/2-2,28,l.width+4,12);mid(c,l,i*29+14,29)}))},
 vigenere:()=>rows([frame(draw(34,34,c=>{R(c,'#8b8b88',0,0,34,34);R(c,'#77777a',0,0,34,8);
   poly(c,'#28282c',[[2,34],[6,27],[28,27],[32,34]]);for(let i=0;i<7;i++){oval(c,'#ffffff',6+i*3.7,26+Math.abs(i-3)*-.4,2,2)}R(c,'#c9c9c3',7,28,20,1);
   oval(c,'#efefea',17,14,8,10);R(c,'#d0d0ca',21,9,4,12);R(c,'#28282c',8,3,18,3);oval(c,'#28282c',17,4,9,3);R(c,'#28282c',8,5,2,6);R(c,'#28282c',24,5,2,6);R(c,'#434347',11,2,7,1);
   R(c,INK,12,11,4,1);R(c,INK,19,11,4,1);R(c,INK,13,13,2,2);R(c,INK,20,13,2,2);R(c,'#a3a39d',17,13,2,5);
   R(c,'#5b5b5f',12,19,11,2);poly(c,'#5b5b5f',[[10,18],[25,18],[22,26],[17,31],[13,26]]);R(c,'#8b8b88',16,22,1,7);R(c,'#c9c9c3',15,20,5,1)}),{p:1}),txt('VIGENERE','#141417',1,1),txt('JVKWRZVRAWAVAMEI','#141417')],INK,3),
 doors:()=>draw(118,62,c=>{const n=[4,5,4,4,5,4,4,7,4];n.forEach((k,i)=>{const x=(i%5)*24+(i>4?12:0),y=i>4?32:0;tiny(c,i+1,x+9,y,'#141417');R(c,INK,x+4,y+7,13,15);R(c,'#8b8b88',x+5,y+8,11,14);R(c,PAP,x+13,y+14,2,2);const w=k*3-1,s=x+11-(w>>1);R(c,INK,s-1,y+24,w+2,5);for(let j=0;j<k;j++)R(c,j?'#5b5b5f':'#ffffff',s+j*3,y+25,2,3)})}),
 clock:()=>rows([draw(47,47,c=>{oval(c,INK,23,23,23,23);oval(c,PAP,23,23,20,20);for(let i=0;i<12;i++){const a=i*Math.PI/6;line(c,INK,23+Math.cos(a)*(i%3?17:14),23+Math.sin(a)*(i%3?17:14),23+Math.cos(a)*18,23+Math.sin(a)*18,i%3?1:2)}R(c,INK,22,22,3,3)}),sign('지금',{p:2})],INK,2),
 frames:()=>draw(116,30,c=>{const pics=[['wave',['......','.#..#.','......','......','......','......']],['check',['#...#','.#.#.','..#..','.#.#.','#...#']],['stripe',['......','.#..#.','......','#...#.','.###..','......']],['dot',['..#..','.#.#.','..#..','.....','.....']]];
   pics.forEach(([p,g],i)=>{const x=i*29;R(c,INK,x,0,28,28);for(let v=0;v<26;v++)for(let u=0;u<26;u++)R(c,pat(p,u,v,p==='wave'?1:2)?'#6d6d70':'#e3e3dd',x+1+u,1+v,1,1);R(c,'#a9a9a5',x+5,5,18,18);R(c,'#ffffff',x+6,6,16,16);const o=Math.floor((8-g[0].length)/2),q=Math.floor((8-g.length)/2);g.forEach((r,y)=>[...r].forEach((k,z)=>{if(k==='#')R(c,'#000000',x+6+(z+o)*2,6+(y+q)*2,2,2)}))})}),
 math:()=>board(rows(['lim(x→0) sin(5x)/x = ?','정육면체의 꼭짓점 = ?','x²-6x+9=0,  x = ?','f(x)=x²-2,  f(3) = ?'],PAP,4,'left')),
 url:()=>rows(['justuser-1212.github.io','/signal13/204815163'],'#141417',5,'left',1),
 graph:()=>rows([frame(draw(66,44,c=>{plot(c,66,44,7,7,'#141417')}),{p:1}),txt('x - y + 1 = 0','#141417',1,1)],INK,3),
 slash:()=>sign([draw(74,13,c=>{line(c,INK,1,11,6,0,2);for(let i=0;i<9;i++)R(c,INK,12+i*7,11,5,1)})]),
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
