const $=s=>document.querySelector(s);
const SITE='justuser-1212.github.io/signal13/204815163';
const mem=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
let set=Object.assign({bright:60,vol:60},mem('s13.set')||{});
let S={room:1,open:0,codes:{},done:[]},playing=false,ready=false;
const LAST=ROOMS.length-1;
function brightness(){return set.bright}
const save=()=>{mem('s13.save',{v:2,room:S.room,open:S.open,codes:S.codes,done:S.done});mem('s13.set',set)};

// 이미 푼 방(done, 단서 번호)이 이어지면 그 문까지 열어 둔다
const advance=()=>{while(S.open<LAST&&S.done.includes(ORDER[S.open]))S.open++};
// 28개 방 시절의 저장은 방 번호가 곧 단서 번호였다. 정답이 바뀐 10번만 다시 푼다
function migrate(s){
  if(!s||s.v===2)return s;const done=[];for(let i=1;i<=Math.min(28,s.open||0);i++)if(i!==10)done.push(i);
  const codes={...s.codes};delete codes[10];let open=0;while(done.includes(ORDER[open]))open++;
  return{v:2,room:open+1,open,codes,done};
}
// 기억(33번 단서)은 브라우저 저장소에 사람이 읽을 수 있는 글자로 둔다
const MEMO='기억';
function remembers(){try{return(localStorage.getItem(MEMO)||'').replace(/["'\s]/g,'')==='열림'}catch(e){return false}}
function keepMemo(reset){try{if(reset||!localStorage.getItem(MEMO))localStorage.setItem(MEMO,'닫힘')}catch(e){}}
// 다른 탭에 열린 게임이 있는지 서로 묻고 답한다
let met=0;const peer=()=>Date.now()-met<2500;
const chan='BroadcastChannel'in window?new BroadcastChannel('signal13'):null;
if(chan)chan.onmessage=e=>{if(e.data==='?')chan.postMessage('!');else if(e.data==='!')met=Date.now()};
let pairSeen=false;
setInterval(()=>{if(!playing||room.id!==48)return;if(chan)chan.postMessage('?');if(peer()!==pairSeen){pairSeen=peer();rebuild()}},500);
for(const k of['online','offline'])addEventListener(k,()=>{if(playing&&room.id===47)rebuild()});
addEventListener('beforeprint',()=>{$('#print').textContent=playing&&room.id===41?X('QNzADO'):''});

// ---------- 소리 ----------
let AC,out;
function audio(){if(AC){AC.resume();return}try{AC=new AudioContext();out=AC.createGain();out.gain.value=set.vol/100;out.connect(AC.destination);const b=AC.createBuffer(1,AC.sampleRate*3,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.985+(Math.random()*2-1)*.015;d[i]=l*4}const n=AC.createBufferSource(),g=AC.createGain();n.buffer=b;n.loop=true;g.gain.value=.06;n.connect(g).connect(out);n.start()}catch(e){AC=null}}
function tone(f,d,ty='square',v=.05,w=0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+w;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
const sfx={step:()=>tone(90+Math.random()*30,.05,'triangle',.14),key:()=>tone(520,.05),bad:()=>{tone(150,.12);tone(105,.2,'square',.05,.11)},ok:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.14,'square',.04,i*.08)),pick:()=>{tone(700,.04);tone(940,.06,'square',.04,.05)}};

// ---------- 방 준비 ----------
let R0,room,baked,ents=[],hots=[],solids=[],hero={x:3,y:4,face:0,flip:1,walk:0},frames;
const sprites={};const spr=t=>sprites[t]||(sprites[t]=propCanvas(t));
const artOf=o=>o.art?ART[o.art]():sign(o.t);
function load(n,from){
  S.room=n;room=ROOMS[n];rebuild();
  const N=room.N,M=room.M;
  if(from==='front'){hero.x=1;hero.y=M-1.4;hero.face=1;hero.flip=1}
  else if(from==='back'){hero.x=N-1.9;hero.y=1.1;hero.face=0;hero.flip=-1}
  else if(from==='hole'){hero.x=N/2;hero.y=M-1.6;hero.face=0;hero.flip=1}
  else if(n===1){hero.x=2.3;hero.y=2;hero.face=0;hero.flip=1}
  else{hero.x=1;hero.y=M-1.4;hero.face=1;hero.flip=1}
  if(stuck(hero.x,hero.y))for(let r=.3;r<4;r+=.3){let f=0;for(let a=0;a<12&&!f;a++){const x=hero.x+Math.cos(a/2)*r,y=hero.y+Math.sin(a/2)*r;if(!stuck(x,y)){hero.x=x;hero.y=y;f=1}}if(f)break}
  document.title=room.title||'Signal: 13';t0=performance.now();size();save();
  if(room.id===29)console.log(`%c...들려?\n\n나는 열세 번째였다. 너보다 먼저 이 방에서 눈을 떴다.\n벽에 대고 말하면 아무도 듣지 못한다. 그래서 여기에 적는다.\n\n내가 마지막으로 누른 번호는 ${X('AOzAjN')}.\n문은 열렸고, 나는 나가지 않았다.`,'font:14px/1.7 monospace');
}
function rebuild(){
  if(room.id===33)keepMemo();const n=S.room,th=THEME[room.th],N=room.N,M=room.M,ft=floorTex(room.fl,th,N,M),wr=wallTex(th,N,false,room.ws),wl=wallTex(th,M,true,room.ws,room.wall),open=S.open>=n;
  hots=[];solids=[];ents=[];
  const f=room.floor;if(f){const im=f.t?txt(f.t,th.ink,f.k,1):ART[f.art]();const c=cx(ft);put(c,im,f.x*U,f.y*U);if(!f.silent)hots.push({n:f.n||'바닥',r:[f.x,f.y,im.width/U,im.height/U],floor:1,go:()=>showFloor(f)})}
  for(const[side,tex]of[['R',wr],['L',wl]])(room[side]||[]).forEach(o=>{const im=artOf(o),c=cx(tex);
    if(o.light){R(c,PAP,o.u-5,o.v-5,im.width+10,im.height+10)}
    put(c,im,o.u,o.v);const a=side==='R'?[o.u/U,0,im.width/U,.5]:[0,M-(o.u+im.width)/U,.5,im.width/U];hots.push({n:o.n,r:a,go:()=>o.a?ACT[o.a]():look(o.n,o.big?ART[o.big]():artOf(o),o.art==='dark',o.bg)})});
  doorTex(cx(wr),N*U-44,n,open,th,open);hots.push({n:open?(n<LAST?(n+1)+'번 방':'문'):n+'번 문',r:[N-2.7,0,2,.5],door:1,go:()=>S.open>=S.room?leave():keypad()});
  if(n>1){doorTex(cx(wl),12,n-1,true,th);hots.push({n:(n-1)+'번 방',r:[0,M-2.3,.5,1.5],door:1,go:()=>travel(n-1,'back')})}
  baked=bake(N,M,ft,wl,wr,th);
  room.props.forEach(([t,x,y,k])=>{if(t==='seatB'&&peer())t='seatC';let p=PROP[t],im=spr(t),w=p.w,d=p.d;if(k==='L'){im=flipShelf();w=.6;d=2}ents.push({x,y,w,d,im,flat:p.flat});if(!p.flat)solids.push([x,y,w,d])});
  (room.hot||[]).forEach(h=>hots.push({n:h.n,r:h.at,go:()=>h.a?ACT[h.a]():look(h.n,ART[h.art]())}));
  if(room.bulb){const[x,y]=room.bulb;hots.push({n:'전등',r:[x-.4,y-.4,.8,.8],go:()=>ACT.bulb()})}
  if(room.extra==='home'&&S.open>=roomOf(20)-1)hots.push({n:`구멍 (${roomOf(20)}번 방)`,r:[5.4,6.1,1.2,1],go:()=>travel(roomOf(20),'hole')});
}
let shelfL;function flipShelf(){if(shelfL)return shelfL;const m=cv(140,130),c=cx(m);c.translate(140,0);c.scale(-1,1);c.drawImage(spr('shelf'),0,0);return shelfL=m}
function stuck(x,y){const q=.24;if(x<.35||y<.35||x>room.N-.3||y>room.M-.3)return true;return solids.some(([a,b,w,d])=>x+q>a&&x-q<a+w&&y+q>b&&y-q<b+d)}
function nearest(){let b=null,bs=1e9;for(const h of hots){const[x,y,w,d]=h.r,dx=Math.max(x-hero.x,0,hero.x-x-w),dy=Math.max(y-hero.y,0,hero.y-y-d),q=Math.hypot(dx,dy);if(q>(h.floor?.1:.95))continue;const s=q+(h.floor?5:0)+(h.door?.05:0)+Math.hypot(x+w/2-hero.x,y+d/2-hero.y)*.01;if(s<bs){bs=s;b=h}}return b}

// ---------- 이동 ----------
let fading=false;
function fade(f){if(fading)return;fading=true;keys.clear();$('#fade').style.opacity=1;setTimeout(()=>{f();$('#fade').style.opacity=0;setTimeout(()=>fading=false,120)},230)}
const travel=(n,from)=>{sfx.pick();fade(()=>load(n,from))};
function leave(){if(S.room<LAST)return travel(S.room+1,'front');modal('신호가 이어지는 중',`<p>${LAST+1}번 방은 아직 비어 있다.</p>`)}

// ---------- 팝업 ----------
let onKey=null,onPaste=null,closer=null;
function modal(t,html,o={}){close();keys.clear();$('#mt').textContent=t;$('#mb').innerHTML=html;$('#modal').hidden=false;onKey=o.key||null;closer=o.close||null;$('#mx').focus({preventScroll:true})}
function close(){if($('#modal').hidden)return;$('#modal').hidden=true;onKey=onPaste=null;const c=closer;closer=null;if(c)c();$('#mb').innerHTML='';document.activeElement&&document.activeElement.blur()}
function fit(im,maxH=.62){const k=Math.max(1,Math.floor(Math.min((Math.min(innerWidth,900)-80)/im.width,innerHeight*maxH/im.height)));im.style.width=im.width*k+'px';im.style.height=im.height*k+'px';im.className='pic';return im}
function look(t,im,dark,bg){sfx.pick();const w=im.width+24,h=im.height+20,m=cv(w,h),c=cx(m);R(c,dark?(set.bright>=92?'#b5b5b2':'#050506'):bg||'#8b8b88',0,0,w,h);put(c,im,12,10);modal(t,'');$('#mb').append(fit(m));}
function showFloor(f){sfx.pick();const im=f.t?txt(f.t,'#141417',f.k,1):ART[f.big||f.art](),p=f.raw?0:12,m=cv(im.width+p*2,im.height+p*2),c=cx(m);R(c,'#cdcdc7',0,0,m.width,m.height);put(c,im,p,p);modal(f.n||'바닥','');$('#mb').append(fit(m))}
function keypad(){
  sfx.pick();const n=S.room;let v='';
  modal(n+'번 문','<div id="out" role="status"></div><div class="pad">'+['1','2','3','4','5','6','7','8','9','지움','0','확인'].map(k=>`<button data-k="${k}"${k==='확인'?' class="main"':''}>${k}</button>`).join('')+'</div>',{key:e=>{const d=/^(Digit|Numpad)(\d)$/.exec(e.code);if(d)press(d[2]);else if(e.code==='Backspace')press('지움');else if(e.code==='Enter'||e.code==='NumpadEnter')press('확인');else return;e.preventDefault()}});
  const show=()=>{const o=$('#out');o.textContent=v||'번호 입력';o.className=v?'':'dim'};show();
  function press(k){if(k==='지움'){v=v.slice(0,-1);sfx.key()}else if(k==='확인'){if(!v)return;if(check(n,v)){S.open=Math.max(S.open,n);const id=ORDER[n-1];S.codes[id]=v;if(!S.done.includes(id))S.done.push(id);advance();save();sfx.ok();close();rebuild();return}sfx.bad();v='';show();$('#out').textContent='열리지 않는다';$('#out').className='bad';return}else if(v.length<24){v+=k;sfx.key()}show()}
  onPaste=s=>{for(const d of s.replace(/\D/g,''))press(d)};
  $('.pad').onclick=e=>{const b=e.target.closest('button');if(b){press(b.dataset.k);b.blur()}};
}
function copy(s){const old=()=>{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove()};if(navigator.clipboard)navigator.clipboard.writeText(s).catch(old);else old()}
const ACT={
  note(){let back=0;const d=()=>{sfx.pick();$('.note').textContent=back?'4190':'탈출 해';$('.note').classList.toggle('back',!!back)};modal('쪽지','<div class="note"></div><button id="flip">뒤집기</button>');d();$('#flip').onclick=()=>{back^=1;d()}},
  photo(){sfx.pick();modal('사진','<img class="shot" src="photo.jpg" alt="낡은 사진"><div class="row"><a class="btn" href="photo.jpg" download="photo.jpg">photo.jpg 내려받기</a></div>')},
  tape(){const a=new Audio('tape.wav');a.volume=set.vol/100;modal('테이프','<p>알아들을 수 없는 말소리.</p><div class="row"><button id="pl" class="main">들어 보기</button><a class="btn" href="tape.wav" download="tape.wav">tape.wav 내려받기</a></div>',{close:()=>a.pause()});$('#pl').onclick=()=>{a.currentTime=0;a.play().catch(()=>{})}},
  record(){look('레코드판',ART.record());$('#mb').insertAdjacentHTML('beforeend','<div class="row mid"><a class="btn main" href="https://www.youtube.com/watch?v=01AFmkSqZu0" target="_blank" rel="noopener">재생</a></div>')},
  printer(){look('고장 난 프린터',ART.printer())},
  keys(){look('키보드',ART.keyboard());copy(X('AO1kjM'))},
  exe(){sfx.pick();modal('컴퓨터','<div class="term"><p class="file"></p><form><span>&gt;</span><input type="text" aria-label="입력" autocomplete="off" spellcheck="false" maxlength="40"></form><p id="to" role="status"></p></div>');
    const m=cv(24,30),c=cx(m);poly(c,PAP,[[0,0],[16,0],[24,8],[24,30],[0,30]]);poly(c,'#a9a9a5',[[16,0],[24,8],[16,8]]);R(c,'#434347',4,13,16,12);R(c,PAP,6,15,12,8);m.style.cssText='width:72px;height:90px;image-rendering:pixelated';$('.file').append(m,'exe.31langis');
    const i=$('.term input');i.focus();$('.term form').onsubmit=e=>{e.preventDefault();const v=i.value.trim().toLowerCase();if(!v)return;const ok=v==='signal'+'13.exe';$('#to').textContent=ok?X('AN2ITO'):'찾을 수 없음';$('#to').className=ok?'huge':'';ok?sfx.ok():sfx.bad();i.value=''}},
  term(){sfx.pick();modal('컴퓨터','<div class="term"><pre id="tl"></pre><form><span>guest@signal:~$</span><input type="text" aria-label="명령" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60"></form></div>');
    const i=$('.term input'),o=$('#tl'),past=[];let at=0;i.focus();
    const run=l=>{const[c,...a]=l.split(/\s+/),fl=a.filter(x=>x[0]==='-').join(''),f=a.filter(x=>x[0]!=='-'),here=!f.length||['.','./','~','~/','/home/guest'].includes(f[0]);
      if(c==='ls'||c==='dir'){if(f[0]==='.13'||f[0]==='./.13')return'.13';if(!here)return`ls: ${f[0]}: 그런 파일이 없음`;const all=/a/i.test(fl),L=all?(/A/.test(fl)?['.13']:['.','..','.13']):[];return/l/.test(fl)?L.map(x=>(x==='.13'?'-rw-r--r-- 1 13    13    5 ':'drwxr-xr-x 2 guest guest 64 ')+x).join('\n'):L.join('  ')}
      if(['cat','less','more','head','tail'].includes(c)){if(!f.length)return`${c}: 파일 이름 없음`;return/^(\.\/|~\/)?\.13$/.test(f[0])?X('AOxcTN'):`${c}: ${f[0]}: 그런 파일이 없음`}
      if(c==='pwd')return'/home/guest';if(c==='whoami')return'guest';if(c==='echo')return a.join(' ');if(c==='cd')return here?'':`cd: ${f[0]}: 들어갈 수 없음`;
      return`${c}: 없는 명령`};
    i.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();at=Math.max(0,Math.min(past.length,at+(e.key==='ArrowUp'?-1:1)));i.value=past[at]||''}};
    $('.term form').onsubmit=e=>{e.preventDefault();const l=i.value.trim();i.value='';if(l){past.push(l);at=past.length}if(l==='clear'){o.textContent='';return}const r=l&&run(l);o.textContent+='guest@signal:~$ '+l+'\n'+(r?r+'\n':'');sfx.key();o.scrollTop=o.scrollHeight}},
  radio(){const a=new Audio('recording.wav');a.volume=set.vol/100*.5;modal('라디오','<p>치이이이익...</p><div class="row"><button id="pl" class="main">들어 보기</button><a class="btn" href="recording.wav" download="recording.wav">recording.wav 내려받기</a></div>',{close:()=>a.pause()});$('#pl').onclick=()=>{a.currentTime=0;a.play().catch(()=>{})}},
  cctv(){sfx.pick();const m=cv(29,29),c=cx(m);R(c,'#ffffff',0,0,29,29);QR.forEach((r,y)=>[...r].forEach((b,x)=>{if(b==='1')R(c,'#000000',x+4,y+4,1,1)}));modal('모니터','');$('#mb').append(fit(m))},
  bulb(){const m=cv(76,56),c=cx(m);let on=null;modal('전등','',{close:()=>clearInterval(iv)});$('#mb').append(fit(m));const iv=setInterval(()=>{const l=lampOn();if(l===on)return;on=l;R(c,l?'#8b8b88':'#1c1c20',0,0,76,56);put(c,ART.bulb(l),18,2)},16)},
  graph(){
    sfx.pick();const W=168,H=150,m=cv(W,H),c=cx(m);let p=[];modal('좌표평면','<div id="gw"></div><p class="mono">x - y + 1 = 0</p><button id="gc">지우기</button>');
    const im=fit(m,.56);im.style.cursor='crosshair';$('#gw').append(im);const sx=W/9.6,sy=H/11,ox=12,oy=H-12,P=(x,y)=>[ox+x*sx,oy-y*sy];
    const d=()=>{plot(c,W,H,24,24,'#141417',2);for(let i=1;i<=9;i++)tiny(c,i,...P(i,0).map((v,k)=>k?v+3:v-1),'#4c4c4c');for(let i=1;i<=9;i++)tiny(c,i,ox-7,P(0,i)[1]-2,'#4c4c4c');
      if(p.length===2){const[[a,b],[e,f]]=p,X=e-a,Y=f-b;line(c,'#e0352b',...P(a-X*30,b-Y*30),...P(a+X*30,b+Y*30),2);}
      p.forEach(q=>{const z=P(...q);oval(c,'#e0352b',z[0],z[1],3)})};d();
    im.onclick=e=>{const b=im.getBoundingClientRect(),x=Math.round(((e.clientX-b.left)/b.width*W-ox)/sx),y=Math.round((oy-(e.clientY-b.top)/b.height*H)/sy);if(x<0||y<0||x>9||y>10)return;if(p.length===2)p=[];if(!p.some(q=>q[0]===x&&q[1]===y))p.push([x,y]);sfx.key();d()};$('#gc').onclick=()=>{p=[];d()};
  },
  nono(){
    sfx.pick();const rowsC=['1 1','5','5','3','1'],colsC=['2','4','4','4','2'],D={1:8,9:1,17:5,22:3,0:4,2:7,4:2,15:6,19:0,20:9,21:2,23:7,24:4};
    modal('격자','<div class="nono"><i></i>'+colsC.map(k=>`<i>${k}</i>`).join('')+rowsC.map((r,y)=>`<i>${r}</i>`+[0,1,2,3,4].map(x=>`<button data-i="${y*5+x}" aria-label="${y+1}행 ${x+1}열">${D[y*5+x]??''}</button>`).join('')).join('')+'</div>');
    const on=room.fill||(room.fill=new Set());const b=[...document.querySelectorAll('.nono button')];b.forEach((k,i)=>{k.classList.toggle('on',on.has(i));k.onclick=()=>{on.has(i)?on.delete(i):on.add(i);k.classList.toggle('on');sfx.key()}});
  }
};
function settings(){
  modal('설정','<label>밝기 <output id="bo"></output><input id="br" type="range" min="0" max="100"></label><label>소리 <output id="vo"></output><input id="vr" type="range" min="0" max="100"></label>'+(playing&&S.open?'<details><summary>연 문의 번호</summary><p class="log">'+Array.from({length:S.open},(_,i)=>`<span>${i+1}번 <b>${S.codes[ORDER[i]]||'?'}</b></span>`).join('')+'</p></details>':'')+'<div class="row"><button id="tt">첫 화면으로</button></div>',{close:()=>{save();if(playing&&room.dark)rebuild()}});
  const u=()=>{$('#bo').textContent=set.bright;$('#vo').textContent=set.vol};$('#br').value=set.bright;$('#vr').value=set.vol;u();
  $('#br').oninput=e=>{set.bright=+e.target.value;u();if(playing&&room.dark)rebuild()};$('#vr').oninput=e=>{set.vol=+e.target.value;u();if(out)out.gain.value=set.vol/100};
  $('#tt').hidden=!playing;$('#tt').onclick=()=>{close();fade(toTitle)};
}

// ---------- 그리기 ----------
const view=$('#view'),V=view.getContext('2d');let VW=480,VH=270,K=3,t0=0,last=0,beepI=-1;
function size(){const w=innerWidth,h=innerHeight,bw=playing&&baked?baked.W+16:330,bh=playing&&baked?baked.H+44:236;K=Math.max(1,Math.min(6,Math.floor(Math.min(w/bw,h/bh)*2)/2));VW=Math.ceil(w/K);VH=Math.ceil(h/K);view.width=VW;view.height=VH;view.style.width=VW*K+'px';view.style.height=VH*K+'px'}
addEventListener('resize',size);
function lampOn(){if(!room||!room.morse)return false;const m=room.m||(room.m=morse(room.morse)),t=(performance.now()-t0)%m.len;return m.s.some(([a,b])=>t>=a&&t<b)}
function backdrop(t){R(V,'#17171b',0,0,VW,VH);const X=VW/2,Y=VH*.56;for(let i=0;i<6;i++){const r=((t/60+i*70)%420);V.fillStyle=`rgba(255,255,255,${.1*(1-r/420)})`;const n=Math.max(24,r|0);for(let k=0;k<n;k++){const a=k*6.283/n;V.fillRect(Math.round(X+Math.cos(a)*r),Math.round(Y+Math.sin(a)*r*.5),1,1)}}}
let splitA;
function splitPanel(){ // 두 판이 정확히 겹쳐야만 숫자가 드러난다
  const CW=38,CH=17,C=3;if(!splitA){const t=txt(room.split,'#fff',1,1),m=cv(CW,CH);put(cx(m),t,(CW-t.width)/2,(CH-t.height)/2);const d=cx(m).getImageData(0,0,CW,CH).data,a=cv(CW*C,CH*C),b=cv(CW*C,CH*C);let s=1301;for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){s=(s*16807)%2147483647;const r=s%2,g=d[(y*CW+x)*4+3]>0?1:0;R(cx(a),r?'#fff':'#000',x*C,y*C,C,C);R(cx(b),r^g?'#fff':'#000',x*C,y*C,C,C)}splitA=[a,b]}
  const w=CW*C,h=CH*C,gap=Math.round(Math.min(Math.max(0,(innerWidth-1000)/2/K),VW/2-w/2-4)),o=cv(w+gap*2,h),c=cx(o);
  c.drawImage(splitA[0],0,0);R(c,'#000',Math.max(w,gap*2),0,w,h);c.globalCompositeOperation='difference';c.drawImage(splitA[1],gap*2,0);
  const x=Math.round(VW/2-o.width/2),y=Math.max(4,Math.round((VH-baked.H)/2-2));
  for(const q of[x,x+gap*2]){R(V,'#0b0b0d',q-3,y-3,w+6,h+6);R(V,'#8b8b86',q-2,y-2,w+4,h+4)}
  V.drawImage(o,0,0,w,h,x,y,w,h);if(gap)V.drawImage(o,Math.max(w,gap*2),0,w,h,x+Math.max(w,gap*2),y,w,h)}
function label(s,x,y){const im=label.c[s]||(label.c[s]=txt(s,PAP)),w=im.width+25;x=Math.round(Math.max(4,Math.min(VW-w-4,x-w/2)));y=Math.round(y);R(V,'#0b0b0d',x,y,w,17);R(V,PAP,x+3,y+3,11,11);const f=label.f||(label.f=txt('F','#0b0b0d',1,1));put(V,f,x+6,y+4);put(V,im,x+19,y+9-im.height/2)}label.c={};
function frame_(t){
  requestAnimationFrame(frame_);if(!ready)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;backdrop(t);
  if(!playing)return titleScene(t);
  // 이동: 화면 방향 그대로
  let mv=false;
  if($('#modal').hidden&&!fading){const sx=(keys.has('R')?1:0)-(keys.has('L')?1:0),sy=(keys.has('D')?1:0)-(keys.has('U')?1:0);if(sx||sy){let dx=sx+sy,dy=sy-sx;const l=Math.hypot(dx,dy),v=4*dt;dx*=v/l;dy*=v/l;const X=hero.x,Y=hero.y;if(!stuck(X+dx,Y))hero.x+=dx;if(!stuck(hero.x,Y+dy))hero.y+=dy;mv=hero.x!==X||hero.y!==Y;if(sy)hero.face=sy<0?1:0;if(sx)hero.flip=sx;const w0=hero.walk|0;hero.walk+=dt*8;if(mv&&(hero.walk|0)!==w0&&(hero.walk|0)%2)sfx.step()}}
  const ox=Math.round((VW-baked.W)/2+baked.ox),oy=Math.round((VH-baked.H)/2+baked.oy+4),at=(x,y)=>{const p=iso(x,y);return[Math.round(ox+p[0]),Math.round(oy+p[1])]};
  V.drawImage(baked.m,ox-baked.ox,oy-baked.oy);
  if(room.extra==='home'&&S.open>=roomOf(20)-1){const p=[at(5.4,6.1),at(6.6,6.1),at(6.6,7.1),at(5.4,7.1)];poly(V,'#0b0b0d',p);line(V,'#5b5b5f',p[0][0],p[0][1]+4,p[2][0],p[2][1]-4)}
  const L=room.morse?lampOn():false;
  if(room.morse){const[bx,by]=at(...room.bulb);if(L){V.fillStyle='rgba(255,255,240,.32)';for(let j=-26;j<=26;j++){const w=Math.round(52*Math.sqrt(1-j*j/729));V.fillRect(bx-w,by+j,w*2,1)}}
    const m=room.m,k=m?m.s.findIndex(([a])=>{const q=(performance.now()-t0)%m.len;return q>=a&&q<a+40}):-1;if(k>=0&&k!==beepI){tone(620,(m.s[k][1]-m.s[k][0])/1000,'sine',.09)}beepI=k}
  const list=ents.map(e=>({...e,z:e.flat?-9:e.x+e.w/2+e.y+e.d/2}));list.push({hero:1,z:hero.x+hero.y});list.sort((a,b)=>a.z-b.z);
  for(const e of list){if(e.hero){const[x,y]=at(hero.x,hero.y);V.fillStyle='rgba(0,0,0,.28)';for(let j=-3;j<=3;j++){const w=Math.round(8*Math.sqrt(1-j*j/12));V.fillRect(x-w,y+j,w*2,1)}
      const im=frames[hero.face][mv?1+(hero.walk|0)%4:0];V.save();V.translate(x,y);if(hero.flip<0)V.scale(-1,1);V.drawImage(im,-12,-29);V.restore()}
    else{const[x,y]=at(e.x,e.y);V.drawImage(e.im,x-70,y-80)}}
  if(room.bulb){const[bx,by]=at(...room.bulb),y=by-62;R(V,'#5b5b5f',bx,0,1,y);put(V,L?bulbs[1]:bulbs[0],bx-20,y-6)}
  if(room.split)splitPanel();
  const b=set.bright;if(room.dark){const a=b<92?.985:.985-(b-91)/9*.75;V.fillStyle=`rgba(0,0,0,${a})`;V.fillRect(0,0,VW,VH);if(b<92&&t%3400>130&&!hero.face){const[x,y]=at(hero.x,hero.y);R(V,PAP,x+(hero.flip>0?-2:0),y-19,2,3);R(V,PAP,x+(hero.flip>0?3:-5),y-19,2,3)}}
  else if(room.wall);else if(b<60){V.fillStyle=`rgba(0,0,0,${(60-b)/60*.7})`;V.fillRect(0,0,VW,VH)}else if(b>60){V.fillStyle=`rgba(255,255,255,${(b-60)/40*.14})`;V.fillRect(0,0,VW,VH)}
  if($('#modal').hidden&&!fading){const h=nearest();if(h){const[x,y]=at(hero.x,hero.y);label(h.n,x,y-50)}}
}
let bulbs,tBase,tDoor;
function titleScene(t){
  if(!tBase){const th=THEME.light,wr=wallTex(th,4,false,''),wl=wallTex(th,4,true,'');doorTex(cx(wr),20,13,false,th,false);put(cx(wl),frame(draw(20,16,c=>{[[0,8,5,8],[5,8,7,3],[7,3,10,14],[10,14,13,5],[13,5,15,8],[15,8,20,8]].forEach(q=>line(c,INK,...q))}),{p:1}),18,20);tBase=bake(4,4,floorTex('check',th,4,4),wl,wr,th)}
  const x=Math.round(VW*(innerWidth>820?.7:.5)-tBase.W/2),y=Math.round(VH*(innerWidth>820?.52:.3)-tBase.H/2+Math.sin(t/900)*2);V.drawImage(tBase.m,x,y);
  const X=x+tBase.ox,Y=y+tBase.oy;put(V,spr('bin'),X+iso(.4,2.8)[0]-70,Y+iso(.4,2.8)[1]-80);const p=iso(2.2,2.2);R(V,'rgba(0,0,0,.25)',X+p[0]-7,Y+p[1]-1,14,3);V.drawImage(frames[t%5200>2600?1:0][0],Math.round(X+p[0]-12),Math.round(Y+p[1]-29));
  if(t%1600<800){const i=20+30;R(V,'#ff6a5c',X+i,Y+(i>>1)-72+42,4,2)}
}

// ---------- 입력 ----------
const keys=new Set(),MAP={ArrowUp:'U',KeyW:'U',ArrowDown:'D',KeyS:'D',ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R'};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(!$('#modal').hidden){if(e.code==='Escape'||(e.code==='KeyF'&&!e.repeat&&e.target.type!=='text')){e.preventDefault();return close()}if(onKey)onKey(e);return}
  if(!playing)return;const k=MAP[e.code];if(k){keys.add(k);e.preventDefault();return}
  if(e.code==='KeyF'&&!e.repeat&&!fading){e.preventDefault();audio();const h=nearest();if(h)h.go()}else if(e.code==='Escape')settings();
});
addEventListener('paste',e=>{if(onPaste){e.preventDefault();onPaste(e.clipboardData.getData('text'))}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)keys.delete(k)});addEventListener('blur',()=>keys.clear());
$('#mx').onclick=close;$('#modal').onclick=e=>{if(e.target===$('#modal'))close()};$('#gear').onclick=()=>{audio();settings()};
function toTitle(){playing=false;document.title='Signal: 13';$('#title').hidden=false;$('#cont').hidden=!mem('s13.save');$('#hud').hidden=true;size()}
function play(s){audio();fade(()=>{playing=true;$('#title').hidden=true;$('#hud').hidden=false;S={room:1,open:0,codes:{},done:[],...migrate(s)};if(!s)keepMemo(true);advance();S.room=Math.max(1,Math.min(LAST,S.room));load(S.room);if(!s)setTimeout(()=>{$('#hint').classList.add('go')},300)})}
$('#start').onclick=()=>{const s=mem('s13.save');if(s&&s.open){modal('새로 시작','<p>지금까지 연 문이 모두 다시 잠긴다.</p><div class="row"><button class="main" id="y">새로 시작</button><button id="n">취소</button></div>');$('#y').onclick=()=>{close();play()};$('#n').onclick=close}else play()};
$('#cont').onclick=()=>play(mem('s13.save'));$('#opt').onclick=()=>{audio();settings()};
(async()=>{try{await Promise.all([document.fonts.load('12px G','가A'),document.fonts.load('700 12px G','가A')])}catch(e){}
  frames=[0,1].map(f=>[0,1,2,3,4].map(i=>heroFrame(f,i)));bulbs=[ART.bulb(0),ART.bulb(1)];ready=true;toTitle();requestAnimationFrame(frame_)})();
