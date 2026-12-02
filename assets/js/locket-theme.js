// --- WEBGL GRADIENT MESH BACKGROUND ---
/* WebGL — nền gradient-mesh ấm, sáng, chuyển động mềm (phong cách Locket, không thư viện) */
(function(){
  var cv=document.getElementById('glbg');
  if(!cv) return;
  var gl=cv.getContext('webgl')||cv.getContext('experimental-webgl');
  if(!gl){ cv.style.display='none'; return; }

  var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';
  var FS=[
    'precision highp float;',
    'uniform vec2 u_res; uniform float u_time;',
    'uniform vec3 u_b,u_c1,u_c2,u_c3,u_c4,u_c5;',
    'float blobm(vec2 uv,vec2 c,float r){ return smoothstep(r,0.0,distance(uv,c)); }',
    'void main(){',
    '  vec2 uv=gl_FragCoord.xy/u_res.xy;',
    '  float a=u_res.x/u_res.y; vec2 p=uv; p.x*=a;',
    '  float t=u_time*0.22;',
    '  vec3 col=u_b;',          // nền kem sáng
    '  float m1=blobm(p, vec2(a*0.80+0.12*sin(t*0.7), 0.88+0.06*cos(t*0.9)), 0.62*a);',
    '  float m2=blobm(p, vec2(a*0.18+0.10*cos(t*0.6), 0.30+0.10*sin(t*0.8)), 0.58*a);',
    '  float m3=blobm(p, vec2(a*0.52+0.14*sin(t*0.5+2.0), 0.58+0.12*cos(t*0.45)), 0.5*a);',
    '  float m4=blobm(p, vec2(a*0.92+0.08*cos(t*0.9), 0.14+0.08*sin(t*1.1)), 0.46*a);',
    '  float m5=blobm(p, vec2(a*0.08+0.08*sin(t*0.8), 0.78+0.08*cos(t*0.7)), 0.4*a);',
    '  col=mix(col, u_c1, m1*0.55);',  // vàng ấm
    '  col=mix(col, u_c2, m2*0.5);',   // kem đậm
    '  col=mix(col, u_c3, m3*0.42);',  // hồng đào
    '  col=mix(col, u_c4, m4*0.45);',  // vàng
    '  col=mix(col, u_c5, m5*0.4);',   // hồng nhạt
    '  gl_FragColor=vec4(col,1.0);',
    '}'
  ].join('\n');

  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
  var prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));
  gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){ cv.style.display='none'; return; }
  gl.useProgram(prog);

  var buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  var loc=gl.getAttribLocation(prog,'p'); gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  var uRes=gl.getUniformLocation(prog,'u_res'), uT=gl.getUniformLocation(prog,'u_time');
  var uC=['u_b','u_c1','u_c2','u_c3','u_c4','u_c5'].map(function(n){ return gl.getUniformLocation(prog,n); });
  function norm(a){ return a.map(function(c){ return c.map(function(x){ return x/255; }); }); }
  var TH=window.__theme||{}, DEF=TH.DEF_GL||[[255,246,250],[255,176,208],[255,222,235],[214,198,255],[255,200,224],[200,240,226]];
  var curC=norm(TH.gl||DEF), fromC=curC, toC=curC, tc0=-1e4;
  function setColors(now){
    var k=Math.min(1,(now-tc0)/700); k=k*k*(3-2*k);
    curC=fromC.map(function(c,i){ return c.map(function(x,j){ return x+(toC[i][j]-x)*k; }); });
    uC.forEach(function(u,i){ gl.uniform3fv(u,curC[i]); });
  }
  document.addEventListener('locket-theme',function(e){
    fromC=curC.map(function(c){ return c.slice(); }); toC=norm(e.detail.gl); tc0=performance.now();
    if(!running){ tc0=-1e4; setColors(performance.now()); gl.uniform2f(uRes,cv.width,cv.height); gl.drawArrays(gl.TRIANGLES,0,3); }
  });

  var dpr=.35;   /* nền là dải màu mờ: vẽ 35% độ phân giải rồi phóng lên, nhìn như nhau mà nhẹ hơn rất nhiều */
  function size(){ var w=innerWidth,h=innerHeight; cv.width=Math.max(1,(w*dpr)|0); cv.height=Math.max(1,(h*dpr)|0); cv.style.width=w+'px'; cv.style.height=h+'px'; gl.viewport(0,0,cv.width,cv.height); }
  addEventListener('resize',size); size();

  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var start=performance.now(), raf=0, running=false;
  var last=0, lastScroll=-1e4;
  addEventListener('scroll',function(){ lastScroll=performance.now(); },{passive:true});   /* đang cuộn thì nhường CPU/GPU cho cuộn mượt */
  function frame(now){
    if(document.hidden){ running=false; return; }
    if(now-lastScroll<250){ 
      // Đang cuộn trang: tạm dừng render WebGL để tránh giật lag khung hình
      setTimeout(function(){ if(!running){ running=true; raf=requestAnimationFrame(frame); } }, 200);
      running=false;
      return;
    }
    if(now-last<45){ // Giới hạn ~22fps cho hiệu ứng nền mờ: cực kỳ nhẹ máy mà mắt thường vẫn thấy êm dịu
      raf=requestAnimationFrame(frame);
      return;
    }
    last=now; setColors(now); gl.uniform2f(uRes,cv.width,cv.height); gl.uniform1f(uT,(now-start)/1000); gl.drawArrays(gl.TRIANGLES,0,3);
    if(!reduce && !document.hidden){ raf=requestAnimationFrame(frame); } else { running=false; }
  }
  function run(){ if(running) return; running=true; raf=requestAnimationFrame(frame); }
  document.addEventListener('visibilitychange',function(){ if(document.hidden){cancelAnimationFrame(raf);running=false;} else if(!reduce){run();} });
  if(reduce){ frame(performance.now()); } else { run(); }
})();

// --- MODULE 1 ---
/* Bảng màu trang theo 14 chủ đề máy ảnh (0 = Tối = vàng gốc) */
(function(){
  var A=['','#4f9fd0','#9aa3ad','#3a3a3a','#b86fd6','#ff5fb8','#8b5cf6','#34b36b','#1fa6e0','#6f6cf0','#ef3b5a','#ff6b57','#e0a21a','#f2a51a'];
  var DEF_GL=[[255,246,250],[255,176,208],[255,222,235],[214,198,255],[255,200,224],[200,240,226]];
  function h2r(h){ h=h.replace('#',''); return [0,2,4].map(function(i){ return parseInt(h.substr(i,2),16); }); }
  function toHsl(c){ var r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;
    if(mx!==mn){ var d=mx-mn; s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4; h*=60; }
    return [h,s*100,l*100]; }
  function rgbOf(h,s,l){ h=((h%360)+360)%360; s/=100; l/=100;
    var a=s*Math.min(l,1-l), f=function(n){ var k=(n+h/30)%12; return l-a*Math.max(-1,Math.min(k-3,9-k,1)); };
    return [f(0),f(8),f(4)].map(function(x){ return Math.round(x*255); }); }
  function css(c){ return 'rgb('+c.join(',')+')'; }
  function pal(hex){
    var c=h2r(hex), H=toHsl(c), h=H[0], s=H[1], l=H[2], sat=Math.min(s,92), t=s<8?0:1;
    var lum=(.299*c[0]+.587*c[1]+.114*c[2])/255, dd=rgbOf(h,sat,Math.max(l-22,14)), cream=rgbOf(h,t?100:0,98.2);
    return {
      '--amber':hex, '--acc-rgb':c.join(','),
      '--acc-hi':css(rgbOf(h,sat,Math.min(l+16,80))),
      '--amber-d':css(rgbOf(h,sat,Math.min(l-6,40))),
      '--amber-dd':css(dd), '--acc-dd-rgb':dd.join(','),
      '--gold':css(rgbOf(h,sat,Math.min(l+8,70))),
      '--on-acc':lum>.62?css(rgbOf(h,30,12)):'#fff',
      '--acc-tint':css(rgbOf(h,t?90:0,95)),
      '--cream':css(cream), '--cream-rgb':cream.join(','),
      '--cream2':css(rgbOf(h,t?85:0,93)), '--card':css(rgbOf(h,t?85:0,96.5)), '--card2':css(rgbOf(h,t?100:0,99)),
      '--line':css(rgbOf(h,t?55:0,87)),
      '--ink':css(rgbOf(h,t?35:0,11)), '--ink2':css(rgbOf(h,t?18:0,24)), '--muted':css(rgbOf(h,t?12:0,50)),
      gl:[cream,rgbOf(h,sat,72),rgbOf(h,sat,86),rgbOf(h+28,sat,80),rgbOf(h,sat,78),rgbOf(h-28,sat,85)]
    };
  }
  var KEYS=Object.keys(pal(A[1])).filter(function(k){ return k.charAt(0)==='-'; }), tm=0;
  function apply(i,animate){
    var root=document.documentElement, p=(i>0 && A[i])?pal(A[i]):null;
    if(animate){ root.classList.add('theming'); clearTimeout(tm); tm=setTimeout(function(){ root.classList.remove('theming'); },650); }
    KEYS.forEach(function(k){ if(p) root.style.setProperty(k,p[k]); else root.style.removeProperty(k); });
    var meta=document.querySelector('meta[name="theme-color"]'); if(meta) meta.setAttribute('content',p?p['--cream']:'#FFF6FA');
    T.current=i; T.gl=p?p.gl:DEF_GL;
    try{ document.dispatchEvent(new CustomEvent('locket-theme',{detail:{i:i,gl:T.gl}})); }catch(e){}
  }
  var T=window.__theme={apply:apply,current:0,gl:DEF_GL,DEF_GL:DEF_GL};
  var sv=0; try{ sv=parseInt(localStorage.getItem('locket-theme'),10)||0; }catch(e){}
  if(sv>0 && sv<A.length) apply(sv,false);
})();

// --- MODULE 4 ---
/* Thay logo: bấm icon để xem trước */
(function(){
  var names=["app_icon", "black_on_gold", "flat_blue", "flat_pink", "flat_purple", "flat_yellow", "flowers_autumn", "flowers_beige", "flowers_magenta", "flowers_pink", "gem_bg_candy", "gem_bg_mono", "gem_bg_multi", "gem_bg_pink", "gold_on_black", "gold_on_black_outline", "light_hearts", "neon_blue", "neon_green", "neon_pink", "neon_yellow", "notebook", "pastel_3d_blue", "pastel_3d_gold", "pastel_3d_green", "pastel_3d_pink", "pendant", "photos_hearts", "photos_hearts_black", "tunnel", "waves_black", "waves_blue", "waves_gold", "waves_purple", "year_of_the_horse"];
  var grid=document.getElementById('lgrid'), big=document.getElementById('lpBig'), nm=document.getElementById('lpName');
  if(!grid) return;
  function label(n){ return n==='app_icon' ? 'Mặc định' : n.replace('_bg_','_').replace(/_/g,' '); }
  function src(n){ return 'assets/logos/'+n+'.webp'; }

  /* đổi logo ở thanh menu, chân trang và icon tab trình duyệt */
  var brandImgs=document.querySelectorAll('.brand img');
  var fav=document.querySelector('link[rel="icon"]');
  function applyBrand(n){
    brandImgs.forEach(function(img){
      img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap');
      img.src=src(n);
    });
    if(fav){ fav.type='image/webp'; fav.href=src(n); }
  }

  var saved=null;
  try{ saved=localStorage.getItem('locket-logo'); }catch(e){}
  if(names.indexOf(saved)<0) saved=null;

  function select(b,n,animate){
    var cur=grid.querySelector('.on'); if(cur) cur.classList.remove('on');
    b.classList.add('on');
    if(animate){
      big.classList.add('pop');
      setTimeout(function(){ big.src=src(n); nm.textContent=label(n); big.classList.remove('pop'); },130);
    } else { big.src=src(n); nm.textContent=label(n); }
    applyBrand(n);
  }

  var more=document.getElementById('lmore');
  function setAll(on){
    grid.classList.toggle('all',on);
    if(more){ more.textContent = on ? 'Thu gọn' : 'Xem tất cả '+names.length+' mẫu'; more.setAttribute('aria-expanded',on); }
  }
  if(more) more.addEventListener('click',function(){ setAll(!grid.classList.contains('all')); });
  if(saved && names.indexOf(saved)>=12) setAll(true);

  names.forEach(function(n){
    var b=document.createElement('button');
    b.type='button'; b.setAttribute('aria-label','Icon '+label(n));
    b.innerHTML='<img decoding="async" src="'+src(n)+'" alt="" width="64" height="64">';
    b.addEventListener('click',function(){
      select(b,n,true);
      try{ localStorage.setItem('locket-logo',n); }catch(e){}
    });
    grid.appendChild(b);
    if(n===(saved||'app_icon')){
      if(saved) select(b,n,false); else b.classList.add('on');
    }
  });
})();

// --- MODULE 5 ---
/* Chủ đề máy ảnh: chọn chủ đề + bật camera chụp thử */
(function(){
  var T=[
    {n:'Tối',       bg:'radial-gradient(120% 80% at 50% 45%,#3b3b3b,#1d1d1d)', card:'#3a3a3c', ring:'#f6b40e', ph:'rgba(255,255,255,.1)'},
    {n:'Kính',      bg:'linear-gradient(160deg,#8b9399,#5f7b8f 60%,#4e6777)', card:'linear-gradient(180deg,rgba(255,255,255,.34),rgba(150,190,215,.5))', ring:'#cfeaff', ph:'rgba(255,255,255,.22)'},
    {n:'Bạc',       bg:'linear-gradient(180deg,#7b7b7b,#646464)', card:'linear-gradient(180deg,#a5a5a5,#8f8f8f)', ring:'#e4e4e4', ph:'rgba(255,255,255,.18)'},
    {n:'Đen trắng', bg:'radial-gradient(120% 80% at 50% 45%,#373737,#1f1f1f)', card:'#38383a', ring:'#e8e8e8', ph:'rgba(255,255,255,.1)'},
    {n:'Cực quang', bg:'linear-gradient(170deg,#2f5b63,#5a4a66 50%,#7a4560)', card:'linear-gradient(170deg,#4f99a1,#8b6b9b 50%,#b05e88)', ring:'conic-gradient(from 200deg,#6fd0ff,#c47bd8,#ff7ab0,#6fd0ff)', ph:'rgba(255,255,255,.18)'},
    {n:'Hồng',      bg:'linear-gradient(180deg,#6c3451,#7e4161)', card:'linear-gradient(180deg,#b1618f,#a8508a)', ring:'#ff6fcf', ph:'rgba(255,255,255,.16)'},
    {n:'Tím',       bg:'linear-gradient(180deg,#3d2665,#4c3079)', card:'linear-gradient(180deg,#7141b1,#55309a)', ring:'#b996ff', ph:'rgba(255,255,255,.15)'},
    {n:'Rừng',      bg:'linear-gradient(180deg,#2f5d67,#3f6a4a 70%,#4a6a3a)', card:'linear-gradient(180deg,#5aa3ae,#6aaa72 60%,#5c9a52)', ring:'conic-gradient(from 180deg,#6fe3ff,#7dff9a,#6fe3ff)', ph:'rgba(255,255,255,.18)'},
    {n:'Đại dương', bg:'linear-gradient(180deg,#1f5b67,#1f3f6b)', card:'linear-gradient(180deg,#2aa9b9,#2a62b8)', ring:'#38c9ff', ph:'rgba(255,255,255,.18)'},
    {n:'Thiên hà',  bg:'linear-gradient(160deg,#2c2e66,#5a3c86 45%,#1e6a6a)', card:'linear-gradient(160deg,#5a50b8,#8a5ab8 45%,#2ab0a8)', ring:'#a8dcff', ph:'rgba(255,255,255,.18)'},
    {n:'Đỏ thẫm',   bg:'linear-gradient(170deg,#6b1a3f,#6b2a2a)', card:'linear-gradient(170deg,#c1306f,#c34a3a)', ring:'#ff3d63', ph:'rgba(255,255,255,.16)'},
    {n:'San hô',    bg:'linear-gradient(170deg,#6b3227,#6b2e35)', card:'linear-gradient(170deg,#c3614b,#c34a57)', ring:'#ff6b57', ph:'rgba(255,255,255,.16)'},
    {n:'Cát vàng',  bg:'linear-gradient(180deg,#6f675b,#6b5a2a)', card:'linear-gradient(180deg,#bdaf91,#b18a34)', ring:'linear-gradient(180deg,#ffe08a,#ffb800)', ph:'rgba(255,255,255,.2)'},
    {n:'Vàng đêm',  bg:'radial-gradient(120% 80% at 50% 75%,#4b3f19,#1f1e1b)', card:'linear-gradient(180deg,#38362f,#5b4919)', ring:'linear-gradient(180deg,#ffd36b,#f2a51a)', ph:'rgba(255,255,255,.1)'}
  ];
  var panel=document.getElementById('tpanel'), track=document.getElementById('tcTrack'),
      dots=document.getElementById('tDots'), nameEl=document.getElementById('tName'),
      msg=document.getElementById('tMsg'), camBtn=document.getElementById('tCam');
  if(!panel) return;

  var bgs=[], cards=[], dotBtns=[], cur=-1, stream=null, video=null, snapTimer=0;

  T.forEach(function(t,i){
    var bg=document.createElement('div'); bg.className='tp-bg'; bg.style.background=t.bg;
    panel.insertBefore(bg,panel.firstChild); bgs.push(bg);

    var c=document.createElement('div'); c.className='tcam';
    c.style.setProperty('--card',t.card); c.style.setProperty('--ring',t.ring); c.style.setProperty('--ph',t.ph);
    c.innerHTML='<div class="tc-top"><i></i><b></b><i></i></div>'+
      '<div class="tc-view"><span class="hint">Bấm “Bật camera thử” để xem camera của bạn</span><span class="flash"></span>'+
      '<svg class="tc-ring" viewBox="0 0 250 250" aria-hidden="true"><path pathLength="100"/></svg>'+
      '<span class="tc-rec" aria-hidden="true"><i></i><b>0:00</b></span></div>'+
      '<div class="tc-ctl"><i></i><button class="tc-shut" type="button" aria-label="Chụp thử"><span></span></button>'+
      '<button class="tc-flip" type="button" aria-label="Đổi camera trước/sau"><svg viewBox="0 0 24 24" aria-hidden="true">'+
      '<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.6"/><path d="M20 3.8v4.8h-4.8"/><path d="M20 12a8 8 0 0 1-13.7 5.7L4 15.4"/><path d="M4 20.2v-4.8h4.8"/></svg></button></div>'+
      '<div class="tc-bot"><i></i><b></b></div>';
    c.addEventListener('click',function(e){ if(i!==cur){ e.preventDefault(); go(i,true); } });
    var sh=c.querySelector('.tc-shut'), holdT=0, pressed=false, didRec=false;
    sh.setAttribute('aria-label','Chạm để chụp, giữ để quay video');
    sh.addEventListener('contextmenu',function(e){ e.preventDefault(); });
    sh.addEventListener('pointerdown',function(e){
      if(i!==cur) return;
      e.stopPropagation(); e.preventDefault(); pressed=true; didRec=false;
      try{ sh.setPointerCapture(e.pointerId); }catch(_){}
      holdT=setTimeout(function(){ if(pressed){ didRec=true; startRec(c); } },300);
    });
    function release(){
      if(!pressed) return; pressed=false; clearTimeout(holdT);
      if(rec.card===c) stopRec(); else if(!didRec) shoot(c);   /* đã tự dừng ở 10s thì thả tay không chụp thêm */
    }
    sh.addEventListener('pointerup',release);
    sh.addEventListener('pointercancel',release);
    sh.addEventListener('click',function(e){ e.stopPropagation(); if(i===cur && e.detail===0) shoot(c); });   /* bàn phím */
    c.querySelector('.tc-flip').addEventListener('click',function(e){ e.stopPropagation(); if(i!==cur){ go(i,true); return; } flip(this); });
    track.appendChild(c); cards.push(c);

    var d=document.createElement('button'); d.type='button'; d.style.setProperty('--ring',t.ring);
    d.setAttribute('aria-label','Chủ đề '+t.n);
    d.addEventListener('click',function(){ go(i,true); });
    dots.appendChild(d); dotBtns.push(d);
  });

  var themeT=0;
  function setActive(i){
    if(i===cur) return;
    if(rec.card) stopRec();
    clearTimeout(themeT);
    themeT=setTimeout(function(){   /* vuốt dừng hẳn mới đổi màu cả trang */
      if(window.__theme && window.__theme.current!==cur){ window.__theme.apply(cur,true); try{ localStorage.setItem('locket-theme',String(cur)); }catch(e){} }
    },280);
    if(cur>=0){ bgs[cur].classList.remove('on'); cards[cur].classList.remove('on'); dotBtns[cur].classList.remove('on'); dotBtns[cur].removeAttribute('aria-pressed'); }
    cur=i;
    bgs[i].classList.add('on'); cards[i].classList.add('on'); dotBtns[i].classList.add('on'); dotBtns[i].setAttribute('aria-pressed','true');
    nameEl.textContent=T[i].n;
    if(video){ cards[i].querySelector('.tc-view').insertBefore(video,cards[i].querySelector('.flash')); video.play().catch(function(){}); }
  }
  function go(i,smooth){
    i=(i+T.length)%T.length;
    var c=cards[i];
    track.scrollTo({left:c.offsetLeft-(track.clientWidth-c.offsetWidth)/2,behavior:smooth?'smooth':'auto'});
    setActive(i);
  }
  var raf=0;
  track.addEventListener('scroll',function(){
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(function(){
      var mid=track.scrollLeft+track.clientWidth/2, best=0, bd=1e9;
      cards.forEach(function(c,i){ var d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid); if(d<bd){bd=d;best=i;} });
      setActive(best);
    });
  },{passive:true});
  track.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){ e.preventDefault(); go(cur+1,true); }
    if(e.key==='ArrowLeft'){ e.preventDefault(); go(cur-1,true); }
  });
  document.getElementById('tPrev').addEventListener('click',function(){ go(cur-1,true); });
  document.getElementById('tNext').addEventListener('click',function(){ go(cur+1,true); });

  function say(t){ msg.textContent=t; }
  var HINT='Chạm nút chụp để chụp · Giữ để quay (tối đa 10 giây) · Nút ⟲ để đổi camera trước/sau';

  /* ---- giữ để quay: viền vàng 10 giây ---- */
  var rec={card:null,t0:0,timer:0,raf:0,mr:null,chunks:[]};
  function ringPath(view,svg){
    /* vẽ theo đúng kích thước pixel của khung để viền chạy liền một vòng, bắt đầu từ giữa cạnh trên */
    var w=view.clientWidth||250, h=view.clientHeight||w, a=3, R=parseFloat(getComputedStyle(view).borderTopLeftRadius)||44,
        r=Math.max(1,Math.min(Math.min(w,h)/2-a,R-a)), x2=w-a, y2=h-a, f=function(n){ return n.toFixed(1); };
    svg.setAttribute('viewBox','0 0 '+w+' '+h);
    return 'M'+f(w/2)+' '+a+' H'+f(x2-r)+' A'+f(r)+' '+f(r)+' 0 0 1 '+f(x2)+' '+f(a+r)+' V'+f(y2-r)+' A'+f(r)+' '+f(r)+' 0 0 1 '+f(x2-r)+' '+f(y2)+
           ' H'+f(a+r)+' A'+f(r)+' '+f(r)+' 0 0 1 '+a+' '+f(y2-r)+' V'+f(a+r)+' A'+f(r)+' '+f(r)+' 0 0 1 '+f(a+r)+' '+a+' Z';
  }
  function fmtT(sec){ sec=Math.floor(sec); return '0:'+(sec<10?'0':'')+sec; }
  function clearPlay(card){
    var pv=card.querySelector('.tc-play');
    if(pv){ clearTimeout(pv._t); pv.pause(); if(pv._url) URL.revokeObjectURL(pv._url); pv.remove(); }
  }
  function playBack(card,url){
    var view=card.querySelector('.tc-view'); clearPlay(card);
    var pv=document.createElement('video'); pv.className='tc-play'+(video && video.classList.contains('mirror')?' mirror':'');
    pv.muted=true; pv.loop=true; pv.playsInline=true; pv.setAttribute('playsinline',''); pv.src=url; pv._url=url;
    view.insertBefore(pv,view.querySelector('.flash')); pv.play().catch(function(){});
    pv._t=setTimeout(function(){ clearPlay(card); say(HINT); },6000);
  }
  function startRec(card){
    if(rec.card) return;
    clearPlay(card);
    var view=card.querySelector('.tc-view'), path=card.querySelector('.tc-ring path'), lbl=card.querySelector('.tc-rec b');
    path.setAttribute('d',ringPath(view,card.querySelector('.tc-ring')));
    card.classList.remove('rec'); void card.offsetWidth; card.classList.add('rec');
    rec.card=card; rec.t0=performance.now(); lbl.textContent='0:00';
    (function tick(){
      var sec=(performance.now()-rec.t0)/1000; lbl.textContent=fmtT(Math.min(10,sec));
      if(rec.card===card) rec.raf=requestAnimationFrame(tick);
    })();
    rec.timer=setTimeout(stopRec,10000);
    say('Đang quay… thả tay để dừng (tối đa 10 giây)');
    rec.mr=null; rec.chunks=[];
    if(stream && window.MediaRecorder){
      try{
        var type=['video/mp4','video/webm;codecs=vp8','video/webm'].filter(function(t){ return MediaRecorder.isTypeSupported(t); })[0];
        rec.mr=new MediaRecorder(stream, type?{mimeType:type}:undefined);
        rec.mr.ondataavailable=function(e){ if(e.data && e.data.size) rec.chunks.push(e.data); };
        rec.mr.start();
      }catch(err){ rec.mr=null; }
    }
  }
  function stopRec(){
    var card=rec.card; if(!card) return;
    var sec=Math.min(10,(performance.now()-rec.t0)/1000), txt=sec.toFixed(1).replace('.',',');
    clearTimeout(rec.timer); cancelAnimationFrame(rec.raf); rec.card=null;
    setTimeout(function(){ card.classList.remove('rec'); }, sec>=9.9?600:250);
    var mr=rec.mr, chunks=rec.chunks; rec.mr=null;
    if(mr && mr.state!=='inactive'){
      mr.onstop=function(){
        var blob=new Blob(chunks,{type:mr.mimeType||'video/webm'});
        if(!blob.size){ say('Đã quay '+txt+' giây.'); return; }
        playBack(card,URL.createObjectURL(blob));
        say('Đã quay '+txt+' giây, đang phát lại. Video chỉ ở trên máy bạn.');
      };
      mr.stop();
    } else {
      say('Đã quay thử '+txt+' giây'+(stream?'.':'. Bật camera để quay thật nhé!'));
    }
  }

  function shoot(card){
    var view=card.querySelector('.tc-view'), fl=view.querySelector('.flash');
    fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    if(!video || !video.videoWidth){ say('Bật camera để chụp thử nhé!'); return; }
    var cv=document.createElement('canvas'), sz=Math.min(video.videoWidth,video.videoHeight);
    cv.width=cv.height=sz;
    var ctx=cv.getContext('2d');
    if(video.classList.contains('mirror')){ ctx.translate(sz,0); ctx.scale(-1,1); }
    ctx.drawImage(video,(video.videoWidth-sz)/2,(video.videoHeight-sz)/2,sz,sz,0,0,sz,sz);
    view.style.backgroundImage='url('+cv.toDataURL('image/jpeg',.85)+')';
    video.style.visibility='hidden';
    say('Đã chụp! Ảnh chỉ hiện trên máy bạn, không gửi đi đâu.');
    clearTimeout(snapTimer);
    snapTimer=setTimeout(function(){ view.style.backgroundImage=''; if(video) video.style.visibility=''; },1800);
  }

  function stopCam(){
    if(rec.card) stopRec();
    cards.forEach(clearPlay);
    if(stream){ stream.getTracks().forEach(function(t){ t.stop(); }); stream=null; }
    if(video){ video.remove(); video=null; }
    cards.forEach(function(c){ c.querySelector('.tc-view').style.backgroundImage=''; });
    camBtn.textContent='📷 Bật camera thử'; say(HINT);
  }
  var facing='user';
  function startCam(face){
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
      say('Trình duyệt này không hỗ trợ camera. Hãy mở trang bằng Safari/Chrome qua https.'); return;
    }
    if(rec.card) stopRec();
    var old=stream, oldId='';
    if(old){
      var ot=old.getVideoTracks()[0]; oldId=(ot && ot.getSettings && ot.getSettings().deviceId)||'';
      old.getTracks().forEach(function(t){ t.stop(); }); stream=null;   /* iPhone cần tắt camera cũ trước khi mở camera mới */
    }
    say(old?'Đang đổi camera…':'Đang xin quyền camera…');
    navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:face},width:{ideal:720},height:{ideal:720}},audio:false})
      .then(function(st){
        stream=st; facing=face;
        var tr=st.getVideoTracks()[0], set=(tr && tr.getSettings)?tr.getSettings():{};
        var real=set.facingMode||face;
        if(!video){
          video=document.createElement('video');
          video.muted=true; video.playsInline=true; video.setAttribute('playsinline',''); video.autoplay=true;
          cards[cur].querySelector('.tc-view').insertBefore(video,cards[cur].querySelector('.flash'));
        }
        video.classList.toggle('mirror',real!=='environment');
        video.srcObject=st; video.play().catch(function(){});
        camBtn.textContent='✕ Tắt camera';
        if(old && oldId && set.deviceId===oldId) say('Máy này chỉ có một camera.');
        else say((real==='environment'?'📷 Camera sau':'🤳 Camera trước')+' · Chạm để chụp, giữ để quay (tối đa 10 giây).');
      })
      .catch(function(){
        if(video){ video.remove(); video=null; }
        camBtn.textContent='📷 Bật camera thử';
        say('Chưa bật được camera. Hãy cho phép quyền camera rồi thử lại.');
      });
  }
  function flip(btn){
    btn.classList.remove('spin'); void btn.offsetWidth; btn.classList.add('spin');
    startCam(facing==='user'?'environment':'user');
  }
  camBtn.addEventListener('click',function(){ if(stream){ stopCam(); return; } startCam(facing); });
  document.addEventListener('visibilitychange',function(){ if(document.hidden && stream) stopCam(); });

  go((window.__theme && window.__theme.current)||0,false);
  say(HINT);
  addEventListener('resize',function(){ go(cur,false); });
})();

// --- MODULE 6 ---
/* Demo video: tự phát khi cuộn tới, dừng khi cuộn qua; nút bật/tắt tiếng */
(function(){
  var v=document.getElementById('vdVideo'), snd=document.getElementById('vdSound');
  if(!v) return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){ v.controls=true; }
  function play(){ if(v.preload!=='auto'){ v.preload='auto'; } var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  if('IntersectionObserver' in window && !reduce){
    new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting) play(); else v.pause(); });
    },{threshold:.4}).observe(v);
  }
  v.addEventListener('click',function(){ if(reduce) return; v.paused ? play() : v.pause(); });
  if(snd) snd.addEventListener('click',function(){
    v.muted=!v.muted;
    snd.textContent=v.muted?'🔇':'🔊';
    snd.setAttribute('aria-label',v.muted?'Bật tiếng':'Tắt tiếng');
    snd.setAttribute('aria-pressed',String(!v.muted));
    if(!v.muted && v.paused) play();
  });
})();

// --- MODULE 8 ---
/* Hiệu ứng khi lướt: hiện dần từng mục, thanh tiến độ, hero trôi nhẹ */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.documentElement, bar=document.getElementById('sprog'), scene=document.querySelector('.scene'), hero=document.querySelector('.hero');

  /* 1. hiện dần khi cuộn tới */
  if(!reduce && 'IntersectionObserver' in window){
    var groups=[
      ['main section:not(.hero) .sec-head, section:not(.hero) > .wrap > .sec-head',false,0],
      ['.gfeat .gf',true,.07],
      ['.vdemo, .logos, .tpanel',false,0],
      ['.uv-copy, .uv-phone',false,.1],
      ['.pv-head, .pv-ctrl',false,.1],
      ['.pv-phone',true,0],
      ['.ck-grid .ck',true,.08],
      ['.ck-note',false,0],
      ['.plans .plan',true,.11],
      ['.plans-note, .plan-detail',false,.1],
      ['.tmarq',false,0],
      ['.cta .box',true,0],
      ['footer .foot-in',false,0]
    ];
    var targets=[];
    groups.forEach(function(g){
      [].forEach.call(document.querySelectorAll(g[0]),function(el){
        if(el.classList.contains('sr')) return;
        var sib=[].indexOf.call(el.parentNode.children,el);
        el.classList.add('sr'); if(g[1]) el.classList.add('sr-pop');
        if(g[2]) el.style.setProperty('--sd',(sib*g[2]).toFixed(2)+'s');
        targets.push(el);
      });
    });
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var el=e.target; io.unobserve(el); el.classList.add('in');
        var d=parseFloat(getComputedStyle(el).getPropertyValue('--sd'))||0;
        /* xong hiệu ứng thì trả lại style gốc (để hover/scale của thẻ chạy bình thường) */
        setTimeout(function(){ el.classList.remove('sr','sr-pop','in'); el.style.removeProperty('--sd'); }, 1000+d*1000);
      });
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    targets.forEach(function(el){ io.observe(el); });
  }

  /* 2. thanh tiến độ + 3. hero trôi nhẹ */
  var ticking=false, max=1, heroH=1, lastPy='', lastFanScroll=scrollY, fanTravel=0;
  function measure(){ max=Math.max(1,root.scrollHeight-innerHeight); heroH=(hero&&hero.offsetHeight)||1; }   /* chỉ đo khi đổi kích thước */
  function update(){
    ticking=false;
    var sy = window.scrollY || window.pageYOffset || 0;
    if(bar) bar.style.transform='scaleX('+Math.min(1,sy/max).toFixed(4)+')';
    
    // Nếu cuộn qua khỏi khu vực hero thì bỏ qua tính toán scene để cuộn nhẹ nhất có thể
    if(sy > heroH * 1.4) return;

    if(!reduce && scene){
      var sceneRect=scene.getBoundingClientRect(), delta=sy-lastFanScroll;
      var sceneCenter=sceneRect.top+sceneRect.height/2;
      var atPhones=sceneCenter>=innerHeight*.25 && sceneCenter<=innerHeight*.72;
      lastFanScroll=sy;
      if(delta){
        fanTravel=(fanTravel*delta<0 ? 0 : fanTravel)+delta;
        if(fanTravel<=-12){
          scene.style.setProperty('--fan','0');
          fanTravel=0;
        }else if(delta>0 && atPhones){
          scene.style.setProperty('--fan','1');
          fanTravel=0;
        }else if(delta>0 && sceneCenter>innerHeight*.72){
          scene.style.setProperty('--fan','0');
        }
      }
      if(sy<=2){scene.style.setProperty('--fan',atPhones ? '1' : '0');fanTravel=0;}
    }
    if(!reduce && scene && sy<heroH*1.2){
      var py=Math.max(0,Math.min(1,sy/heroH)).toFixed(3);
      if(py!==lastPy){ lastPy=py; scene.style.setProperty('--py',py); }
    }
  }
  addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } },{passive:true});
  addEventListener('resize',function(){ measure(); update(); });
  addEventListener('load',function(){ measure(); update(); });
  if(window.ResizeObserver) new ResizeObserver(function(){ measure(); }).observe(document.body);
  measure(); update();
})();

// --- MODULE 9 ---
/* Dải đánh giá tự trôi ngang (marquee vô tận) */
(function(){
  var marq=document.getElementById('tmarq'), track=document.getElementById('ttrack');
  if(!marq || !track) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var base=[].slice.call(track.children);
  function build(){
    [].slice.call(track.querySelectorAll('[data-clone]')).forEach(function(n){ n.remove(); });
    var setW=track.scrollWidth, need=marq.clientWidth, reps=Math.max(1,Math.ceil(need/setW));
    var set=base.slice();
    for(var r=1;r<reps;r++) base.forEach(function(c){ var k=c.cloneNode(true); k.setAttribute('data-clone',''); k.setAttribute('aria-hidden','true'); track.appendChild(k); set.push(k); });
    set.forEach(function(c){ var k=c.cloneNode(true); k.setAttribute('data-clone',''); k.setAttribute('aria-hidden','true'); track.appendChild(k); });
    track.style.setProperty('--tdur',(track.scrollWidth/2/45).toFixed(1)+'s');   /* ~45px mỗi giây */
  }
  build();
  var rt=0; addEventListener('resize',function(){ clearTimeout(rt); rt=setTimeout(build,200); });
  /* chạm giữ để dừng */
  marq.addEventListener('pointerdown',function(){ marq.classList.add('paused'); });
  ['pointerup','pointercancel','pointerleave'].forEach(function(ev){ marq.addEventListener(ev,function(){ marq.classList.remove('paused'); }); });
  /* cuộn qua thì dừng cho đỡ tốn pin */
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){ track.style.animationPlayState=e.isIntersecting?'':'paused'; }); }).observe(marq);
  }
})();

// --- MODULE 10 ---
/* Đăng riêng tư: chọn ai được xem ảnh */
(function(){
  var pv=document.getElementById('pv'); if(!pv || !document.getElementById('pvPill') || !document.querySelector('#pvStatus span')) return;
  var opts=[].slice.call(pv.querySelectorAll('.pv-opt')), friends=[].slice.call(pv.querySelectorAll('.pv-f')),
      pill=document.getElementById('pvPill'), status=document.querySelector('#pvStatus span');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mode='private', picked={karima:true,kyle:true};

  function names(list){ return list.length<=2 ? list.join(' và ') : list.slice(0,-1).join(', ')+' và '+list[list.length-1]; }
  function render(animate){
    var prevPill=pill.textContent;
    opts.forEach(function(o){ o.setAttribute('aria-checked',String(o.dataset.mode===mode)); });
    pv.classList.toggle('priv',mode==='private');
    pv.classList.toggle('pick',mode==='pick');
    var seeing=[];
    friends.forEach(function(f){
      var can = mode==='all' || (mode==='pick' && !!picked[f.dataset.id]);
      f.classList.toggle('can',can); f.classList.toggle('no',!can);
      f.querySelector('.fs').textContent = can ? '✓' : '🔒';
      if(mode==='pick'){ f.setAttribute('aria-pressed',String(can)); f.tabIndex=0; } else { f.removeAttribute('aria-pressed'); f.tabIndex=-1; }
      f.setAttribute('aria-label',f.dataset.name+(can?' được xem':' không được xem'));
      if(can) seeing.push(f.dataset.name);
    });
    var txt, isPriv=false;
    if(mode==='private'){ txt='🔒 Riêng tư'; isPriv=true; status.textContent='Chỉ mình bạn thấy ảnh này. Bạn bè sẽ không thấy.'; }
    else if(mode==='all'){ txt='👥 Tất cả bạn bè'; status.textContent='Cả '+friends.length+' người bạn đều thấy ảnh này.'; }
    else if(seeing.length){ txt='⭐ '+seeing.length+' người bạn'; status.textContent='Chỉ '+names(seeing)+' thấy ảnh này.'; }
    else { txt='🔒 Riêng tư'; isPriv=true; status.textContent='Bấm vào avatar để chọn người được xem.'; }
    pill.textContent=txt; pill.classList.toggle('priv',isPriv);
    if(animate && !reduce && pill.animate && txt!==prevPill){
      pill.animate([{transform:'scale(.8)',opacity:.3},{transform:'scale(1.08)',opacity:1},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});
    }
  }
  opts.forEach(function(o){ o.addEventListener('click',function(){ mode=o.dataset.mode; render(true); }); });
  friends.forEach(function(f){
    f.addEventListener('click',function(){
      if(mode!=='pick'){ mode='pick'; picked={}; }
      picked[f.dataset.id]=!picked[f.dataset.id];
      render(true);
      if(!reduce && f.animate) f.querySelector('.fa').animate([{transform:'scale(.85)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:360,easing:'ease-out'});
    });
  });
  render(false);
})();

// --- MODULE 13 ---
/* Đăng video: chọn/kéo video, kiểm tra 10 giây & 6MB ngay trên máy (không tải lên) */
(function(){
  var box=document.getElementById('uv'); if(!box) return;
  var input=document.getElementById('uvInput'), vid=document.getElementById('uvVideo'),
      barI=document.getElementById('uvBar'), res=document.getElementById('uvRes'), redo=document.getElementById('uvRedo');
  var MAXS=10.4, MAXB=6*1024*1024, url=null, raf=0;
  function n1(x){ return (Math.round(x*10)/10).toString().replace('.',','); }
  function fmtB(b){ return b<1048576 ? Math.round(b/1024)+' KB' : n1(b/1048576)+' MB'; }
  function reset(){
    cancelAnimationFrame(raf); box.classList.remove('has');
    if(url){ URL.revokeObjectURL(url); url=null; }
    vid.pause(); vid.removeAttribute('src'); try{ vid.load(); }catch(e){}
    input.value=''; res.className='uv-res'; res.innerHTML=''; barI.style.width='0';
  }
  function handle(file){
    if(!file || file.type.indexOf('video/')!==0){ res.className='uv-res bad'; box.classList.add('has'); res.innerHTML='<span class="dot">!</span><span>Hãy chọn một tệp video nhé</span>'; return; }
    if(url) URL.revokeObjectURL(url);
    url=URL.createObjectURL(file); box.classList.add('has');
    vid.src=url; vid.muted=true; vid.loop=true; vid.play().catch(function(){});
    res.className='uv-res'; res.innerHTML='Đang kiểm tra…'; barI.style.width='0';
    cancelAnimationFrame(raf);
    var t0=performance.now();
    (function tick(now){ var k=Math.min(1,(now-t0)/900); barI.style.width=(k*100).toFixed(0)+'%'; if(k<1) raf=requestAnimationFrame(tick); })(t0);
    var meta=new Promise(function(r){ if(vid.readyState>=1) r(); else { vid.addEventListener('loadedmetadata',r,{once:true}); setTimeout(r,2500); } });
    Promise.all([meta,new Promise(function(r){ setTimeout(r,950); })]).then(function(){
      var dur=vid.duration||0, size=file.size, okD=dur<=MAXS, okS=size<=MAXB;
      if(okD && okS){
        res.className='uv-res ok';
        res.innerHTML='<span class="dot">✓</span><span>Hợp lệ! '+n1(dur)+'s · '+fmtB(size)+' — sẵn sàng đăng</span>';
      } else {
        var w=[]; if(!okD) w.push('dài '+n1(dur)+'s (giới hạn 10s)'); if(!okS) w.push(fmtB(size)+' (giới hạn 6MB)');
        res.className='uv-res bad';
        res.innerHTML='<span class="dot">!</span><span>Chưa đạt: '+w.join(' · ')+'</span>';
      }
    });
  }
  input.addEventListener('change',function(){ if(input.files && input.files[0]) handle(input.files[0]); });
  redo.addEventListener('click',function(e){ e.preventDefault(); reset(); input.click(); });
  ['dragenter','dragover'].forEach(function(ev){ box.addEventListener(ev,function(e){ e.preventDefault(); box.classList.add('drag'); }); });
  ['dragleave','drop'].forEach(function(ev){ box.addEventListener(ev,function(e){ e.preventDefault(); box.classList.remove('drag'); }); });
  box.addEventListener('drop',function(e){ var f=e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if(f) handle(f); });
})();

// --- MODULE 14 ---
(function(){
  var photo=document.getElementById('framePhoto'), overlay=document.getElementById('frameOverlay'),
      input=document.getElementById('frameInput'), save=document.getElementById('frameSave'),
      status=document.getElementById('frameStatus'), name=document.getElementById('frameName');
  if(!photo) return;
  var selected='assets/frames/frame-1.png', customUrl=null, uploadVersion=0;
  var custom=document.getElementById('frameCustom');
  document.querySelectorAll('.frame-options button').forEach(function(button){
    button.addEventListener('click',function(){
      selected=button.dataset.frame;
      document.querySelectorAll('.frame-options button').forEach(function(b){b.setAttribute('aria-pressed',String(b===button));});
      overlay.hidden=!selected;
      if(selected) overlay.src=selected;
      overlay.alt='Khung widget '+button.dataset.name;
      name.textContent=button.dataset.name;
      save.disabled=!selected;
      status.textContent='';
    });
  });
  document.getElementById('frameUpload').addEventListener('click',function(){input.click();});
  input.addEventListener('change',function(){
    var file=input.files[0]; input.value=''; if(!file) return;
    if(file.type!=='image/png' && !/\.png$/i.test(file.name)){status.textContent='Vui lòng chọn khung PNG có nền trong suốt.';return;}
    var version=++uploadVersion, url=URL.createObjectURL(file), image=new Image();
    status.textContent='Đang mở khung widget…';
    image.onload=function(){
      if(version!==uploadVersion){URL.revokeObjectURL(url);return;}
      if(customUrl) URL.revokeObjectURL(customUrl);
      customUrl=url;custom.dataset.frame=url;custom.querySelector('img').src=url;custom.hidden=false;
      custom.click();status.textContent='Đã áp dụng khung của bạn vào widget.';
    };
    image.onerror=function(){URL.revokeObjectURL(url);if(version===uploadVersion) status.textContent='Không mở được khung này. Vui lòng thử một tệp PNG khác.';};
    image.src=url;
  });
  save.addEventListener('click',async function(){
    if(!selected) return;
    var src=selected;save.disabled=true;status.textContent='Đang chuẩn bị khung 1024 × 1024…';
    try{
      var image=await new Promise(function(resolve,reject){var img=new Image();img.onload=function(){resolve(img);};img.onerror=reject;img.src=src;});
      var canvas=document.createElement('canvas');canvas.width=canvas.height=1024;
      canvas.getContext('2d').drawImage(image,0,0,1024,1024);
      var blob=await new Promise(function(resolve){canvas.toBlob(resolve,'image/png');});if(!blob) throw new Error('export');
      var url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='locket-widget-1024.png';
      document.body.appendChild(link);link.click();link.remove();setTimeout(function(){URL.revokeObjectURL(url);},60000);
      status.textContent='Đang tải khung PNG trong suốt 1024 × 1024.';
    }catch(e){status.textContent='Chưa tải được khung. Vui lòng thử lại.';}
    finally{save.disabled=!selected;}
  });
})();