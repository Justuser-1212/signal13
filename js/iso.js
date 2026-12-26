// 쿼터뷰 도트 엔진. 타일 한 칸은 화면에서 32x16, 바닥과 벽 텍스처는 한 칸에 16px.
const WALLH=72,U=16;
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const cx=(c)=>c.getContext('2d',{willReadFrequently:true});
const R=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x|0,y|0,w|0,h|0)};
const iso=(x,y,z=0)=>[(x-y)*16,(x+y)*8-z];
function line(c,col,x0,y0,x1,y1,t=1){const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1));c.fillStyle=col;for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),t,t)}
function poly(c,col,p){ // 계단 없는 도트용 다각형 채우기
  c.fillStyle=col;const ys=p.map(q=>q[1]),a=Math.floor(Math.min(...ys)),b=Math.ceil(Math.max(...ys));
  for(let y=a;y<b;y++){const m=y+.5,xs=[];p.forEach((q,i)=>{const r=p[(i+1)%p.length];if((q[1]<=m)!==(r[1]<=m))xs.push(q[0]+(m-q[1])*(r[0]-q[0])/(r[1]-q[1]))});xs.sort((s,t)=>s-t);for(let i=0;i+1<xs.length;i+=2){const s=Math.round(xs[i]),e=Math.round(xs[i+1]);if(e>s)c.fillRect(s,y,e-s,1)}}
}
function oval(c,col,x,y,rx,ry=rx){c.fillStyle=col;for(let j=Math.floor(-ry);j<=ry;j++){const q=1-(j*j)/(ry*ry+.01);if(q>=0){const s=Math.round(rx*Math.sqrt(q));c.fillRect(Math.round(x-s),Math.round(y+j),s*2+1,1)}}}
function ring(c,col,x,y,r,t=1,n=360){c.fillStyle=col;for(let i=0;i<n;i++){const a=i*Math.PI*2/n;c.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r),t,t)}}
// 글자를 또렷한 도트로 뽑아 여백 없는 캔버스로 만든다
function txt(s,col='#1b1b1f',k=1,bold=false){
  const m=cv(400,24),c=cx(m);c.font=(bold?'700 ':'')+'12px G';c.textBaseline='top';c.fillStyle='#000';c.fillText(s,4,5);
  const d=c.getImageData(0,0,400,24).data;let x0=400,x1=0,y0=24,y1=0;const on=[];
  for(let y=0;y<24;y++)for(let x=0;x<400;x++)if(d[(y*400+x)*4+3]>110){on.push([x,y]);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const o=cv((x1-x0+1)*k,(y1-y0+1)*k),q=cx(o);q.fillStyle=col;on.forEach(p=>q.fillRect((p[0]-x0)*k,(p[1]-y0)*k,k,k));return o;
}
const put=(c,im,x,y)=>c.drawImage(im,Math.round(x),Math.round(y));
const mid=(c,im,x,y)=>put(c,im,x-im.width/2,y); // 가로 가운데
const TINY={0:'757',1:'262',2:'',3:''};
const T35={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001001001001','8':'111101111101111','9':'111101111001111','?':'111001011000010','x':'000101010101000','y':'101101111001111'};
function tiny(c,s,x,y,col,k=1){c.fillStyle=col;[...String(s)].forEach((ch,i)=>{[...(T35[ch]||'')].forEach((b,j)=>{if(b==='1')c.fillRect(x+(i*4+j%3)*k,y+(j/3|0)*k,k,k)})})}
function box(c,X,Y,w,d,h,[t,l,r],z=0){ // (X,Y)=뒤쪽 모서리의 화면 위치
  const p=(x,y,q)=>{const v=iso(x,y,q+z);return[X+v[0],Y+v[1]]};
  poly(c,l,[p(0,d,h),p(w,d,h),p(w,d,0),p(0,d,0)]);poly(c,r,[p(w,0,h),p(w,d,h),p(w,d,0),p(w,0,0)]);poly(c,t,[p(0,0,h),p(w,0,h),p(w,d,h),p(0,d,h)]);
}
function outline(m,col='#141417'){const w=m.width,h=m.height,c=cx(m),d=c.getImageData(0,0,w,h),a=d.data,on=i=>a[i*4+3]>0,o=[];for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!on(i)&&(on(i-1)||on(i+1)||on(i-w)||on(i+w)))o.push([x,y])}c.fillStyle=col;o.forEach(p=>c.fillRect(p[0],p[1],1,1));return m}

const THEME={
 light:{wl:'#efefea',wr:'#d9d9d3',trim:'#8b8b86',f:['#cdcdc7','#c0c0ba'],ln:'#a6a6a0',ink:'#1b1b1f',side:['#7f7f7a','#62625e'],pat:'#e3e3dd'},
 mid:{wl:'#b5b5b2',wr:'#9c9c99',trim:'#4c4c4c',f:['#82827f','#777774'],ln:'#5f5f5d',ink:'#111114',side:['#4c4c4c','#38383a'],pat:'#aaaaa7'},
 dark:{wl:'#535358',wr:'#424247',trim:'#1d1d21',f:['#36363b','#2e2e33'],ln:'#222226',ink:'#f1f1ec',side:['#212125','#17171a'],pat:'#4b4b50'}
};
function floorTex(kind,th,N,M){
  const m=cv(N*U,M*U),c=cx(m),W=m.width,H=m.height,[a,b]=th.f,l=th.ln;R(c,a,0,0,W,H);
  if(kind==='check')for(let y=0;y<M;y++)for(let x=0;x<N;x++){if((x+y)%2)R(c,b,x*U,y*U,U,U)}
  if(kind==='tile')for(let y=0;y<M;y++)for(let x=0;x<N;x++){if((x*7+y*5)%6===0)R(c,b,x*U,y*U,U,U);R(c,l,x*U,y*U,U,1);R(c,l,x*U,y*U,1,U)}
  if(kind==='plank')for(let y=0;y<M*2;y++){R(c,y%2?a:b,0,y*8,W,8);R(c,l,0,y*8,W,1);for(let x=(y*37)%50;x<W;x+=56)R(c,l,x,y*8,1,8)}
  if(kind==='brick')for(let y=0;y<M*2;y++){R(c,l,0,y*8,W,1);for(let x=(y%2)*8;x<W;x+=16){R(c,l,x,y*8,1,8);if((x*3+y*11)%5===0)R(c,b,x+1,y*8+1,15,7)}}
  if(kind==='big')for(let y=0;y<M;y+=2)for(let x=0;x<N;x+=2){if((x+y)%4)R(c,b,x*U,y*U,32,32);R(c,l,x*U,y*U,32,1);R(c,l,x*U,y*U,1,32)}
  return m;
}
function wallTex(th,len,left,style,paint){
  const m=cv(len*U,WALLH),c=cx(m),W=m.width,b=paint||(left?th.wl:th.wr);R(c,b,0,0,W,WALLH);
  if(style==='stripe')for(let x=4;x<W;x+=12)R(c,left?th.pat:th.trim+'22',x,4,4,WALLH-10);
  if(style==='brick')for(let y=6,k=0;y<WALLH-8;y+=8,k++){R(c,th.trim+'33',0,y,W,1);for(let x=(k%2)*8;x<W;x+=16)R(c,th.trim+'33',x,y,1,8)}
  if(style==='panel'){R(c,th.trim+'30',0,48,W,20);R(c,th.trim+'66',0,47,W,1);for(let x=0;x<W;x+=12)R(c,th.trim+'44',x,48,1,18)}
  if(style==='dot')for(let y=8,k=0;y<WALLH-10;y+=8,k++)for(let x=4+(k%2)*6;x<W;x+=12)R(c,th.trim+'44',x,y,2,2);
  R(c,th.trim,0,WALLH-5,W,5);return m;
}
function doorTex(c,x,n,open,th,lampOn){ // 벽 텍스처 위의 문. x=왼쪽
  R(c,'#141417',x-2,27,28,45);R(c,'#8f8f8b',x,29,24,43);R(c,open?'#f7f7f2':'#5e5e61',x+2,31,20,41);
  if(open){R(c,'#141417',x+2,31,20,41);R(c,'#5e5e61',x+2,31,5,41);R(c,'#3c3c40',x+6,31,1,41)}
  else{R(c,'#77777a',x+4,33,16,15);R(c,'#4a4a4d',x+5,34,14,13);R(c,'#77777a',x+4,51,16,17);R(c,'#4a4a4d',x+5,52,14,15);R(c,'#f1f1ec',x+17,49,3,3)}
  const s=String(n),w=Math.max(16,s.length*8+6);R(c,'#141417',x+12-w/2-1,8,w+2,16);R(c,'#f7f7f2',x+12-w/2,9,w,14);tiny(c,s,Math.round(x+12-(s.length*8-2)/2),11,'#141417',2);
  if(lampOn!==undefined){R(c,'#141417',x+27,40,9,15);R(c,'#d9d9d3',x+28,41,7,13);for(let i=0;i<9;i++)R(c,'#3c3c40',x+29+i%3*2,46+(i/3|0)*2,1,1);R(c,lampOn?'#f7f7f2':'#e0352b',x+29,42,5,2)}
}
function bake(N,M,ft,wl,wr,th){
  const pad=6,W=(N+M)*16+pad*2,H=WALLH+(N+M)*8+pad*2+14,m=cv(W,H),c=cx(m),ox=M*16+pad,oy=WALLH+pad;
  const P=(x,y,z=0)=>{const v=iso(x,y,z);return[ox+v[0],oy+v[1]]};
  // 바닥 두께
  poly(c,th.side[0],[P(0,M),P(N,M),P(N,M,-12),P(0,M,-12)]);poly(c,th.side[1],[P(N,0),P(N,M),P(N,M,-12),P(N,0,-12)]);
  for(let i=0;i<M*16;i+=16)R(c,'#00000030',ox+N*16-i,oy+N*8+i/2+2,1,10);for(let i=0;i<N*16;i+=16)R(c,'#00000028',ox-M*16+i,oy+M*8+i/2+2,1,10);
  for(let i=0;i<N*U;i++)c.drawImage(wr,i,0,1,WALLH,ox+i,oy+(i>>1)-WALLH,1,WALLH);
  for(let i=0;i<M*U;i++)c.drawImage(wl,i,0,1,WALLH,ox-M*U+i,oy+((M*U-i)>>1)-WALLH,1,WALLH);
  R(c,'#00000022',ox,oy-WALLH,1,WALLH);
  for(let i=0;i<N*U;i++)R(c,th.trim,ox+i,oy+(i>>1),1,2);for(let i=0;i<M*U;i++)R(c,th.trim,ox-M*U+i,oy+((M*U-i)>>1),1,2);
  const src=cx(ft).getImageData(0,0,ft.width,ft.height).data,h=(N+M)*8,im=c.getImageData(0,oy,W,h),d=im.data;
  for(let y=0;y<h;y++)for(let x=0;x<W;x++){const a=(x-ox+.5)/16,b=(y+.5)/8,g=(a+b)/2,k=(b-a)/2;if(g>=0&&k>=0&&g<N&&k<M){const i=(y*W+x)*4,j=((k*U|0)*ft.width+(g*U|0))*4;d[i]=src[j];d[i+1]=src[j+1];d[i+2]=src[j+2];d[i+3]=255}}
  c.putImageData(im,0,oy);
  // 벽 윗면
  for(let i=-1;i<N*U+3;i++)R(c,'#fbfbf7',ox+i,oy+(i>>1)-WALLH-3,1,3);for(let i=-3;i<M*U+1;i++)R(c,'#fbfbf7',ox-M*U+i,oy+((M*U-i)>>1)-WALLH-3,1,3);
  // 벽 그림자
  for(let i=4;i<N*U-4;i++)R(c,'#00000024',ox+i-4,oy+(i>>1)+2,8,2);
  outline(m,'#0b0b0d');return{m,ox,oy,W,H};
}

// ---------- 가구 ----------
const G={w:['#f4f4ef','#c9c9c3','#a3a39d'],g:['#a9a9a5','#828280','#666664'],d:['#5b5b5f','#434347','#323236'],k:['#3a3a3e','#28282c','#1c1c20']};
const PROP={
 table:{w:1.6,d:1.1,f(c,X,Y){const L=(x,y)=>{const p=iso(x,y);box(c,X+p[0],Y+p[1],.14,.14,13,G.d)};L(.08,.08);L(1.38,.08);L(.08,.86);L(1.38,.86);box(c,X,Y,1.6,1.1,3,G.g,13)}},
 noteTable:{w:1.6,d:1.1,f(c,X,Y){PROP.table.f(c,X,Y);const q=(x,y)=>{const p=iso(x,y,16);return[X+p[0],Y+p[1]]};poly(c,'#ffffff',[q(.5,.3),q(1.1,.3),q(1.1,.8),q(.5,.8)]);const a=q(.65,.5),b=q(.95,.5);line(c,'#5b5b5f',a[0],a[1],b[0],b[1])}},
 stool:{w:.6,d:.6,f(c,X,Y){box(c,X,Y+1,.5,.5,8,G.d);box(c,X,Y,.6,.6,2,G.w,8)}},
 chair:{w:.7,d:.7,f(c,X,Y){box(c,X,Y,.7,.7,8,G.d);box(c,X,Y,.7,.7,2,G.g,8);box(c,X,Y,.12,.7,13,G.g,10)}},
 bed:{w:1.5,d:2.6,f(c,X,Y){box(c,X,Y,1.5,2.6,5,G.d);box(c,X,Y,1.5,.14,15,G.g);box(c,X,Y,1.5,2.6,4,G.w,5);let p=iso(.2,.25);box(c,X+p[0],Y+p[1],1.1,.5,3,['#ffffff','#deded8','#c0c0ba'],9);p=iso(0,1);box(c,X+p[0],Y+p[1],1.52,1.6,1.5,G.g,9)}},
 crate:{w:.9,d:.9,f(c,X,Y){box(c,X,Y,.9,.9,15,G.g);const p=iso(0,.9),q=iso(.9,.9),r=iso(.9,0);line(c,'#5a5a58',X+p[0]+1,Y+p[1]-14,X+q[0]-1,Y+q[1]-1);line(c,'#5a5a58',X+q[0]+1,Y+q[1]-1,X+r[0]-1,Y+r[1]-14);line(c,'#c9c9c5',X+p[0],Y+p[1]-15,X+q[0],Y+q[1]-15)}},
 crates:{w:1,d:1.9,f(c,X,Y){PROP.crate.f(c,X,Y);const p=iso(.05,1);PROP.crate.f(c,X+p[0],Y+p[1]);box(c,X-1,Y+3,.7,.7,11,G.w,15)}},
 plant:{w:.6,d:.6,f(c,X,Y){box(c,X,Y,.6,.6,9,G.w);for(const[a,b,s]of[[-7,-17,4],[7,-18,4],[0,-26,5],[-5,-23,3],[6,-25,3],[0,-19,6],[0,-14,4]]){line(c,'#3a3a3e',X,Y-6,X+a,Y+b);oval(c,'#4b4b4f',X+a,Y+b,s,s);oval(c,'#77777a',X+a-1,Y+b-1,s-2,s-2)}}},
 lamp:{w:.5,d:.5,f(c,X,Y){oval(c,'#434347',X,Y+4,6,3);R(c,'#5b5b5f',X-1,Y-28,2,32);poly(c,'#f4f4ef',[[X-5,Y-38],[X+5,Y-38],[X+9,Y-26],[X-9,Y-26]]);poly(c,'#c9c9c3',[[X+1,Y-38],[X+5,Y-38],[X+9,Y-26],[X+3,Y-26]])}},
 shelf:{w:2,d:.6,f(c,X,Y){box(c,X,Y,2,.6,40,G.d);const p=iso(0,.6);for(let s=0;s<3;s++){const y0=Y+p[1]-37+s*13;for(let i=2;i<30;i++)R(c,'#1c1c20',X+p[0]+i,y0+(i>>1),1,10);for(let i=3,k=0;i<28;k++){const w=2+(k*5+s*3)%3,h=6+(k*7+s)%4,col=['#f4f4ef','#a9a9a5','#77777a','#d9d9d3'][(k+s)%4];for(let j=0;j<w&&i<29;j++,i++)R(c,col,X+p[0]+i,y0+(i>>1)+10-h,1,h);if(k%4===3)i+=2}}}},
 barrel:{w:.8,d:.8,f(c,X,Y){const y=Y+6;for(let i=0;i<18;i++){const r=9+Math.round(Math.sin(i/17*Math.PI)*2);R(c,'#828280',X-r,y-i,r*2,1);R(c,'#a9a9a5',X-r+2,y-i,4,1);R(c,'#5b5b5f',X+r-5,y-i,5,1)}oval(c,'#c9c9c3',X,y-18,9,4);oval(c,'#8b8b88',X,y-18,7,3);[4,13].forEach(k=>R(c,'#323236',X-10,y-k,20,2))}},
 pillar:{w:.8,d:.8,f(c,X,Y){box(c,X,Y,.8,.8,5,G.g);const p=iso(.1,.1);box(c,X+p[0],Y+p[1],.6,.6,46,G.w,5);box(c,X,Y,.8,.8,5,G.g,50)}},
 broken:{w:.8,d:.8,f(c,X,Y){box(c,X,Y,.8,.8,5,G.g);const p=iso(.1,.1);box(c,X+p[0],Y+p[1],.6,.6,16,G.w,5);box(c,X+p[0]-2,Y+p[1]+1,.35,.35,7,G.w,21)}},
 radio:{w:1.6,d:1.1,f(c,X,Y){PROP.table.f(c,X,Y);const p=iso(.35,.3);box(c,X+p[0],Y+p[1],1,.45,13,G.d,16);const q=iso(.35,.75);for(let i=2;i<15;i++){R(c,'#f4f4ef',X+p[0]-7+i,Y+p[1]-23+(i>>1),1,3);if(i%2)R(c,'#1c1c20',X+p[0]-7+i,Y+p[1]-18+(i>>1),1,5)}line(c,'#a9a9a5',X+p[0]+12,Y+p[1]-22,X+p[0]+22,Y+p[1]-44)}},
 desk:{w:1.6,d:1.1,f(c,X,Y){PROP.table.f(c,X,Y);const p=iso(.3,.2);box(c,X+p[0],Y+p[1],.9,.6,14,G.w,16);const q=iso(.3,.8);for(let i=2;i<13;i++)R(c,'#28282c',X+q[0]+i,Y+q[1]-28+(i>>1),1,9)}},
 sofa:{w:1,d:2.4,f(c,X,Y){box(c,X,Y,1,2.4,8,G.d);box(c,X,Y,.35,2.4,18,G.g);box(c,X,Y,1,.3,12,G.g);const p=iso(0,2.1);box(c,X+p[0],Y+p[1],1,.3,12,G.g)}},
 bin:{w:.5,d:.5,f(c,X,Y){for(let i=0;i<12;i++){const r=5+(i>>2);R(c,'#828280',X-r,Y+5-i,r*2,1);R(c,'#5b5b5f',X+r-3,Y+5-i,3,1)}oval(c,'#28282c',X,Y-7,7,3);oval(c,'#f4f4ef',X-1,Y-8,3,2)}},
 bust:{w:.8,d:.8,f(c,X,Y){box(c,X,Y,.8,.8,22,G.g);oval(c,'#c9c9c3',X,Y-20,8,5);R(c,'#c9c9c3',X-3,Y-28,6,7);oval(c,'#f4f4ef',X,Y-32,6,7);R(c,'#a3a39d',X+2,Y-33,2,2);R(c,'#a3a39d',X-3,Y-33,2,2)}},
 tv:{w:.9,d:.9,f(c,X,Y){box(c,X,Y,.9,.9,8,G.k);const p=iso(.05,.05);box(c,X+p[0],Y+p[1],.8,.8,16,G.g,8);const q=iso(.05,.85);for(let i=2;i<12;i++)for(let j=0;j<10;j++)R(c,(i*7+j*5)%3?'#d9d9d3':'#28282c',X+q[0]+i,Y+q[1]-21+(i>>1)+j,1,1);line(c,'#5b5b5f',X,Y-24,X-7,Y-35);line(c,'#5b5b5f',X,Y-24,X+7,Y-35)}},
 ladder:{w:.5,d:1.2,f(c,X,Y){const a=iso(.1,0),b=iso(.1,1.2);line(c,'#a9a9a5',X+a[0],Y+a[1],X+a[0]-4,Y+a[1]-46,2);line(c,'#a9a9a5',X+b[0],Y+b[1],X+b[0]-4,Y+b[1]-46,2);for(let i=1;i<8;i++)line(c,'#828280',X+a[0]-i*.5,Y+a[1]-i*6,X+b[0]-i*.5,Y+b[1]-i*6,1)}},
 books:{w:.7,d:.7,f(c,X,Y){box(c,X,Y,.7,.6,4,G.d);box(c,X+1,Y,.65,.6,4,G.w,4);box(c,X-1,Y+1,.6,.55,3,G.g,8)}},
 book:{w:.8,d:.6,flat:1,f(c,X,Y){box(c,X,Y,.8,.6,2,G.d);box(c,X,Y+1,.4,.5,2,['#ffffff','#c9c9c3','#a3a39d'],1);const p=iso(.42,0);box(c,X+p[0],Y+p[1],.36,.5,2,['#f1f1ec','#c9c9c3','#a3a39d'],1);for(let i=0;i<4;i++){line(c,'#8b8b88',X-3+i*1,Y+2+i*1,X+1+i,Y+4+i)}}}
};
// 두 번째 묶음의 가구
const onTable=(c,X,Y,f)=>{PROP.table.f(c,X,Y);f((x,y,z=16)=>{const p=iso(x,y,z);return[X+p[0],Y+p[1]]})};
const sit=(c,X,Y,face,flip)=>{const b=heroFrame(face,0);c.save();c.translate(X,Y-28);if(flip)c.scale(-1,1);c.drawImage(b,0,0,24,25,-12,0,24,25);c.restore()};
const cube=(k)=>({w:.9,d:.9,f(c,X,Y){const m={blue:['#6f9aff','#2f6bff','#1d49b8'],red:['#ff766b','#e0352b','#9c1f18'],cyan:['#6fe3e8','#20bfc6','#13858a'],yellow:['#ffe27a','#f2c81f','#b08f0d']}[k];box(c,X,Y,.9,.9,15,m)}});
const man=(k)=>({w:.7,d:.7,f(c,X,Y){chess(c,k,X,Y+11)}});
Object.assign(PROP,{
 blue:cube('blue'),red:cube('red'),cyan:cube('cyan'),yellow:cube('yellow'),queen:man('queen'),pawn:man('pawn'),rook:man('rook'),knight:man('knight'),
 phone:{w:1.6,d:1.1,f(c,X,Y){onTable(c,X,Y,q=>{const p=q(.4,.25,0);box(c,p[0],p[1],.8,.6,5,G.d,16);const a=q(.4,.55,24),b=q(1.2,.35,24);poly(c,'#28282c',[[a[0]-3,a[1]-3],[b[0]+1,b[1]-5],[b[0]+3,b[1]-1],[a[0]-1,a[1]+2]]);const k=q(.8,.6,21);for(let i=0;i<6;i++)R(c,PAP,k[0]-3+i%3*3+(i/3|0)*-2,k[1]-1+i%3+(i/3|0)*2,2,1)})}},
 photo:{w:1.6,d:1.1,f(c,X,Y){onTable(c,X,Y,q=>{poly(c,'#f4f4ef',[q(.45,.2),q(1.2,.3),q(1.1,.9),q(.35,.8)]);poly(c,'#5b5b5f',[q(.53,.29),q(1.12,.36),q(1.05,.74),q(.46,.67)])})}},
 turntable:{w:1.6,d:1.1,f(c,X,Y){onTable(c,X,Y,q=>{const p=iso(.2,.1);box(c,X+p[0],Y+p[1],1.2,.95,5,G.g,16);const o=q(.72,.58,21);oval(c,'#0b0b0d',o[0],o[1],12,6);oval(c,'#434347',o[0],o[1],8,4);oval(c,'#0b0b0d',o[0],o[1],7,3);oval(c,PAP,o[0],o[1],3,1);const a=q(1.25,.25,22),b=q(.95,.6,22);line(c,'#f4f4ef',a[0],a[1],b[0],b[1])})}},
 tape:{w:1.6,d:1.1,f(c,X,Y){onTable(c,X,Y,q=>{const p=iso(.2,.15);box(c,X+p[0],Y+p[1],1.2,.8,7,G.d,16);for(const[x,y]of[[.5,.55],[1.1,.55]]){const o=q(x,y,24);oval(c,PAP,o[0],o[1],6,3);oval(c,'#77777a',o[0],o[1],2,1)}})}},
 keys:{w:1.6,d:1.1,f(c,X,Y){onTable(c,X,Y,q=>{const p=iso(.15,.25);box(c,X+p[0],Y+p[1],1.3,.6,3,G.d,16);for(let j=0;j<3;j++)for(let i=0;i<8;i++){const o=q(.25+i*.14,.34+j*.16,19),on=j===2&&(i===2||i===3);R(c,on?PAP:'#28282c',o[0]-1,o[1],2,1)}})}},
 router:{w:1.6,d:1.1,f(c,X,Y){onTable(c,X,Y,q=>{const p=iso(.3,.25);box(c,X+p[0],Y+p[1],1,.55,5,G.k,16);const a=q(.4,.3,21),b=q(1.2,.3,21);line(c,'#28282c',...a,a[0],a[1]-14,2);line(c,'#28282c',...b,b[0],b[1]-14,2);const l=q(.5,.8,18);for(let i=0;i<4;i++)R(c,i===3?'#e0352b':'#77777a',l[0]+i*3,l[1]+(i*3>>1),2,1);const e=q(1.4,.7,17);line(c,'#141417',e[0]-3,e[1],e[0]+4,e[1]+2);line(c,'#141417',e[0]+4,e[1]+2,e[0]+5,e[1]+9)})}},
 printer:{w:1.4,d:1.1,f(c,X,Y){box(c,X,Y,1.4,1.1,12,G.d);box(c,X,Y,1.4,1.1,10,G.g,12);const q=(x,y,z)=>{const p=iso(x,y,z);return[X+p[0],Y+p[1]]};poly(c,PAP,[q(.2,.15,34),q(1.2,.15,34),q(1.2,.3,22),q(.2,.3,22)]);poly(c,INK,[q(.15,1.1,18),q(1.2,1.1,18),q(1.2,1.1,15),q(.15,1.1,15)]);poly(c,PAP,[q(.25,1.1,16),q(1.1,1.1,16),q(1.05,1.4,10),q(.8,1.35,12),q(.6,1.5,8),q(.3,1.35,10)]);const l=q(1.2,.9,22);R(c,'#e0352b',l[0]-1,l[1]-1,3,1)}},
 piano:{w:2.6,d:1.1,f(c,X,Y){box(c,X,Y,2.6,.6,30,G.k);const p=iso(0,.6);box(c,X+p[0],Y+p[1],2.6,.5,14,G.k);const q=(x,y,z)=>{const v=iso(x,y,z);return[X+v[0],Y+v[1]]};poly(c,PAP,[q(.1,.65,15),q(2.5,.65,15),q(2.5,1.05,15),q(.1,1.05,15)]);for(let i=1;i<14;i++){const a=q(.1+i*2.4/14,.66,15),b=q(.1+i*2.4/14,1.04,15);line(c,'#8b8b88',...a,...b)}for(let i=0;i<14;i++)if(![2,6].includes(i%7)){const a=q(.23+i*2.4/14,.66,15);line(c,INK,a[0],a[1],a[0]-3,a[1]+2,2)}}},
 seatA:{w:.7,d:.7,f(c,X,Y){PROP.chair.f(c,X,Y);sit(c,X+1,Y,0,0)}},
 seatB:{w:.7,d:.7,f(c,X,Y){box(c,X,Y,.7,.7,8,G.d);box(c,X,Y,.7,.7,2,G.g,8);const p=iso(.58,0);box(c,X+p[0],Y+p[1],.12,.7,13,G.g,10)}},
 seatC:{w:.7,d:.7,f(c,X,Y){box(c,X,Y,.7,.7,8,G.d);box(c,X,Y,.7,.7,2,G.g,8);sit(c,X-1,Y,1,1);const p=iso(.58,0);box(c,X+p[0],Y+p[1],.12,.7,13,G.g,10)}}
});
function propCanvas(type){const P=PROP[type],m=cv(140,130),c=cx(m);P.f(c,70,80);return outline(m)}

// ---------- 주인공 ----------
function heroFrame(face,f){ // face: 0 앞, 1 뒤. f: 0 정지, 1~4 걷기
  const m=cv(24,32),c=cx(m),b=f===2||f===4?1:0,L=[0,2,0,-2,0][f],w='#f7f7f2',s='#c9c9c3',k='#28282c';
  R(c,'#5b5b5f',8+(L>0?1:0),24,3,L>0?3:5);R(c,'#5b5b5f',13-(L<0?1:0),24,3,L<0?3:5);R(c,k,8+(L>0?1:0),L>0?26:28,4,2);R(c,k,13-(L<0?1:0),L<0?26:28,4,2);
  R(c,'#77777a',7,16-b,10,9);R(c,'#a9a9a5',7,16-b,4,9);R(c,'#5b5b5f',6,17-b+(L>0?1:0),2,6);R(c,'#5b5b5f',16,17-b+(L<0?1:0),2,6);R(c,w,6,22-b+(L>0?1:0),2,2);R(c,w,16,22-b+(L<0?1:0),2,2);
  if(!face){R(c,w,11,16-b,3,2)}
  R(c,w,5,6-b,14,10);R(c,w,6,5-b,12,12);R(c,s,16,8-b,3,8);R(c,k,5,4-b,14,4);R(c,k,6,3-b,12,2);R(c,k,4,6-b,2,5);
  if(face){R(c,k,5,6-b,14,8);R(c,'#434347',7,5-b,5,2)}else{R(c,k,10,10-b,2,3);R(c,k,15,10-b,2,3);R(c,k,6,7-b,5,2);R(c,'#434347',7,4-b,5,1)}
  return outline(m);
}
