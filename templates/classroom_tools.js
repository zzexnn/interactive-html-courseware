// Session-only tools live outside the slide tree and the clean export snapshot.
function installClassTools({stage, active, visible, goto, jump, editing, sorter, settings, notes}) {
  const root = document.createElement('div');
  root.id = 'cwClass';
  root.setAttribute('data-ppt-skip', '');
  root.innerHTML = `
    <canvas hidden aria-label="本页批注"></canvas>
    <section hidden class="cw-inkbar" aria-label="批注工具">
      <button data-tool="pen">画笔</button><input type="color" aria-label="笔色" value="#bf3124">
      <select aria-label="笔宽"><option value="3">细</option><option value="6" selected>中</option><option value="11">粗</option></select>
      <button data-tool="erase">橡皮</button><button data-tool="undo">撤笔</button>
      <button data-tool="clear">清本页</button><button data-tool="done">完成</button>
    </section>
    <section hidden class="cw-utility" aria-label="课堂工具">
      <div><strong>课堂工具</strong><button data-tool="close">收起</button></div>
      <div><button data-tool="pen">画笔 P</button><button data-tool="black">黑屏 B</button><button data-tool="white">白屏 W</button><button data-tool="sound" aria-pressed="false" title="切换课堂合成音效">音效</button></div>
      <div><button data-tool="prev">上一页</button><button data-tool="grid">总览 G</button><button data-tool="next">下一页</button></div>
      <div><label>跳至 <input type="number" min="1" data-number> 页</label><button data-tool="goto">前往</button></div>
      <div data-period-list hidden></div>
      <div><label>计时 <input type="number" data-minutes min="0.5" max="120" step="0.5" value="3"> 分</label>
        <button data-tool="timer">开始 T</button><button data-tool="zero">重置</button></div>
      <div><label>全班 <input type="number" data-size min="1" max="200" value="50"> 人</label>
        <button data-tool="draw">抽号 R</button><button data-tool="again">新一轮</button></div>
      <output data-result aria-live="polite"></output><small data-count></small>
      <details><summary>小组计分</summary><div data-teams></div>
        <div><button data-tool="team">增加一组</button><button data-tool="scoreReset">清零</button></div>
      </details>
    </section>
    <button hidden data-clock aria-label="计时器，点击暂停或继续"></button>
    <button hidden data-blank aria-label="结束遮屏"></button>`;
  document.body.append(root);
  const q = s => root.querySelector(s), all = s => root.querySelectorAll(s);
  const hud = document.getElementById('cwToolsBtn'), panel = q('.cw-utility');
  const canvas = q('canvas'), bar = q('.cw-inkbar'), blank = q('[data-blank]');
  const number = q('[data-number]'), clock = q('[data-clock]'), minutes = q('[data-minutes]');
  const size = q('[data-size]'), drawn = [], scores = [0,0,0,0];
  const soundBtn = q('[data-tool="sound"]');
  function syncSoundBtn() {
    if (!soundBtn) return;
    const snd = window.cwSound;
    const enabled = !!snd && (document.body.dataset.sound === 'on' || !!stage.querySelector('[data-sound]'));
    soundBtn.hidden = !enabled;
    if (!snd) return;
    const muted = snd.isMuted();
    soundBtn.textContent = muted ? '已静音' : '音效开';
    soundBtn.setAttribute('aria-pressed', String(!muted));
  }
  syncSoundBtn();
  document.addEventListener('cw:soundchange', syncSoundBtn);
  const ink = new Map();
  let raf=0;
  let mode = '', stroke = null, timer = 0, end = 0, left = 0;
  function periods() {
    const map=JSON.parse(document.body.dataset.periods || '{}') || {};
    const starts=new Map();
    const slides=new Map([...stage.querySelectorAll('.slide-card')].map(p=>[p.dataset.slideId,p]));
    for(const id of visible()){
      const p=slides.get(id), n=Number(p.dataset.period || map[p.dataset.block]);
      if(Number.isInteger(n)&&n>0&&!starts.has(n))starts.set(n,id);
    }
    return starts;
  }
  function show(open) {
    panel.hidden = !open;
    hud.setAttribute('aria-expanded', String(open));
    if (open) {
      settings.hidden = notes.hidden = true;
      syncSoundBtn();
      const row=q('[data-period-list]'), starts=periods();
      row.replaceChildren(); row.hidden=starts.size<2;
      for(const [n,id] of starts){
        const b=document.createElement('button');b.textContent='第 '+n+' 课时';
        b.onclick=()=>{show(false);goto(id);};row.append(b);
      }
      number.max = visible().length;
      number.value = visible().indexOf(active()) + 1;
    }
  }
  function jumpNumber() {
    const target = visible()[Number(number.value)-1];
    if (!target) { number.focus(); number.select(); return; }
    show(false); number.blur(); goto(target);
  }
  number.onkeydown = e => { if (e.key==='Enter') { e.preventDefault(); jumpNumber(); } };
  const strokes = () => ink.get(active()) || [];
  function paint() {
    if (!mode && !strokes().length) { canvas.hidden=true; return; }
    canvas.hidden=false;
    const rect = stage.getBoundingClientRect();
    Object.assign(canvas.style, {
      left: rect.left + 'px', top: rect.top + 'px',
      width: rect.width + 'px', height: rect.height + 'px'
    });
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1,Math.round(rect.width*ratio)), h = Math.max(1,Math.round(rect.height*ratio));
    if (canvas.width!==w || canvas.height!==h) {canvas.width=w; canvas.height=h;}
    const ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,w,h);
    ctx.lineCap=ctx.lineJoin='round';
    for (const line of stroke ? [...strokes(),stroke] : strokes()) {
      if (line.clear) {ctx.clearRect(0,0,w,h); continue;}
      ctx.globalCompositeOperation=line.erase?'destination-out':'source-over';
      ctx.strokeStyle=line.color; ctx.lineWidth=line.width*h/1080;
      ctx.beginPath();
      line.points.forEach(([x,y],i)=>{
        const px=x*w, py=y*h;
        if (!i) {ctx.moveTo(px,py);ctx.lineTo(px+.01,py);}
        else ctx.lineTo(px,py);
      });
      ctx.stroke();
    }
  }
  function tool(name) {
    show(false); mode=name; stroke=null;
    bar.hidden=!mode;
    canvas.style.pointerEvents=mode?'auto':'none';
    for (const b of bar.querySelectorAll('[data-tool]')) b.setAttribute('aria-pressed',String(b.dataset.tool===mode));
    paint();
  }
  function point(e) {
    const r=canvas.getBoundingClientRect();
    return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];
  }
  canvas.onpointerdown=e=>{
    if (!mode || stroke || e.button!==0) return;
    e.preventDefault();canvas.setPointerCapture(e.pointerId);
    stroke={id:e.pointerId,erase:mode==='erase',width:mode==='erase'?40:Number(q('select').value),
      color:q('[type=color]').value,points:[point(e)]};
    paint();
  };
  canvas.onpointermove=e=>{
    if (stroke && stroke.id===e.pointerId) {stroke.points.push(point(e));if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint();});}
  };
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
    if (!stroke || e.pointerId!==stroke.id) return;
    ink.set(active(),[...strokes(),stroke]); stroke=null;paint();
  };
  window.addEventListener('resize',paint);
  function tick() {
    if (timer) left=Math.max(0,end-Date.now());
    const s=Math.ceil(left/1000);
    clock.textContent=s?[Math.floor(s/60),s%60].map(x=>String(x).padStart(2,'0')).join(':'):'时间到';
    if (!s) {clearInterval(timer);timer=0;}
    q('[data-tool=timer]').textContent=timer?'暂停 T':left?'继续 T':'开始 T';
    clock.classList.toggle('cw-timeout',!s);
  }
  function stop() {clearInterval(timer);timer=left=0;tick();clock.hidden=true;}
  function toggle() {
    if (timer) {tick();clearInterval(timer);timer=0;}
    else {
      if (!minutes.checkValidity() || !minutes.value) {show(true);minutes.focus();return;}
      end=Date.now()+(left || Number(minutes.value)*60000);
      clock.hidden=false;timer=setInterval(tick,250);
    }
    tick();
  }
  minutes.onchange=stop; clock.onclick=toggle;
  function resetDraw() {
    drawn.length=0;q('[data-result]').textContent=q('[data-count]').textContent='';
  }
  size.onchange=resetDraw;
  function draw() {
    if (panel.hidden) show(true);
    if (!size.checkValidity() || !size.value) {size.focus();return;}
    const pool=Array.from({length:Number(size.value)},(_,i)=>i+1).filter(n=>!drawn.includes(n));
    if (!pool.length) {q('[data-count]').textContent='本轮已抽完，请点“新一轮”';return;}
    drawn.push(pool[Math.floor(Math.random()*pool.length)]);
    q('[data-result]').textContent=drawn.at(-1)+' 号';
    q('[data-count]').textContent='已抽 '+drawn.length+' 人 · 最近 '+drawn.slice(-8).join('、');
  }
  function teams() {
    const zone=q('[data-teams]'); zone.replaceChildren();
    scores.forEach((score,i)=>{
      const row=document.createElement('div');
      row.textContent='第 '+(i+1)+' 组　'+score+' 分';
      for (const delta of [-1,1]) {
        const b=document.createElement('button'); b.textContent=delta>0?'＋':'−';
        b.onclick=()=>{scores[i]=Math.max(0,scores[i]+delta);teams();};
        row.append(b);
      }
      zone.append(row);
    });
  }
  teams();
  function cover(color) {
    tool(''); settings.hidden=notes.hidden=true;
    blank.style.background=color;blank.hidden=false;
    stage.querySelectorAll('video,audio').forEach(v=>v.pause());
    document.getElementById('globalAudio')?.pause();
    document.dispatchEvent(new CustomEvent('cw:cover'));
    window.speechSynthesis?.cancel();
    blank.focus();
  }
  function uncover() {
    blank.hidden=true;blank.blur();
    document.dispatchEvent(new CustomEvent('cw:uncover'));
  }
  blank.onclick=uncover;
  const actions={
    close:()=>show(false),prev:()=>{show(false);jump(-1);},next:()=>{show(false);jump(1);},
    grid:()=>{tool('');document.getElementById('openSlideSorterBtn').click();},
    goto:jumpNumber,pen:()=>tool('pen'),erase:()=>tool('erase'),done:()=>tool(''),
    undo:()=>{strokes().pop();paint();},
    clear:()=>{if(strokes().length)strokes().push({clear:true});paint();},
    timer:toggle,zero:stop,draw,again:resetDraw,black:()=>cover('black'),white:()=>cover('white'),
    sound:()=>{window.cwSound?.toggleMute();syncSoundBtn();},
    team:()=>{if(scores.length<16){scores.push(0);teams();}},scoreReset:()=>{scores.fill(0);teams();}
  };
  for(const b of all('[data-tool]')) b.onclick=actions[b.dataset.tool];
  hud.onclick=()=>show(panel.hidden);
  const counter=document.getElementById('hudPageCounter');
  counter.onclick=actions.grid;
  document.addEventListener('pointerdown',e=>{
    if (!root.contains(e.target) && !hud.contains(e.target)) show(false);
  },true);
  document.addEventListener('cw:slidechange',()=>{stroke=null;show(false);paint();});
  document.addEventListener('cw:remove',e=>ink.delete(e.detail.page.dataset.slideId));
  document.addEventListener('cw:reset',()=>{ink.clear();tool('');resetDraw();scores.fill(0);teams();stop();});
  new MutationObserver(()=>{if(editing())tool('');}).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('keydown',e=>{
    if(editing() || !sorter.hidden || e.isComposing || e.defaultPrevented) return;
    const k=e.key?.toLowerCase();
    if(!blank.hidden) {
      if(!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)uncover();}
      return;
    }
    if(k==='escape' && (!panel.hidden || mode)) {
      e.preventDefault();e.stopImmediatePropagation();tool('');document.activeElement?.blur();return;
    }
    if(e.target.closest?.('input,select,textarea,video,audio,[contenteditable],[role="textbox"],[role="slider"]'))return;
    const undo=mode && (e.ctrlKey || e.metaKey) && k==='z';
    if(!undo && (e.ctrlKey||e.metaKey||e.altKey||e.shiftKey))return;
    if(/^[1-9]$/.test(k)) {
      const starts=periods();
      if(starts.size>1 && starts.has(+k)) {
        e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)goto(starts.get(+k));
      }
      return;
    }
    const fn=undo?actions.undo:({p:()=>tool(mode?'':'pen'),g:actions.grid,t:toggle,r:draw,b:actions.black,
      '.':actions.black,w:actions.white,home:()=>goto(visible()[0]),end:()=>goto(visible().at(-1)),
      e:document.getElementById('juniorEditBtn')?()=>document.getElementById('juniorEditBtn').click():null,
      f5:()=>document.getElementById('fullscreenToggleBtn').click()})[k];
    if(typeof fn==='function'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)fn();}
  },true);
}
