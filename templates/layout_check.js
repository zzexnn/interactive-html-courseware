/* Only present in a separate, sandboxed QA preview. */
window.addEventListener('load', async () => {
  const issues = new Set();
  let pages = 0, states = 0;
  try {
    const deck = window.CoursewareDeck;
    if (!deck) throw Error('课件未启动');
    document.body.classList.add('reduce-motion');
    await document.fonts.ready;
    const stage = document.getElementById('stageWrap');
    // Let the sandboxed preview acquire a real layout before measuring.
    async function waitForLayout(element) {
      for (let attempt=0; attempt<24; attempt++) {
        if (element.offsetWidth && element.offsetHeight && innerWidth && innerHeight) return;
        await new Promise(resolve => setTimeout(resolve, 25));
      }
      throw Error('浏览器未完成画面布局，请保持检查页可见后重试');
    }
    await waitForLayout(stage);
    // Initial sandboxed frame dimensions may be zero until its first layout.
    window.dispatchEvent(new Event('resize'));
    await new Promise(resolve => setTimeout(resolve, 30));
    const slides = Array.from(stage.querySelectorAll('.slide-card'));
    const hud = document.querySelector('.deck-hud-dock');
    function visible(el) {
      const box=el.getBoundingClientRect();
      if (!box.width || !box.height || getComputedStyle(el).visibility !== 'visible') return false;
      for(let node=el; node && node!==stage; node=node.parentElement) {
        if (parseFloat(getComputedStyle(node).opacity)===0) return false;
      }
      return true;
    }
    // Reference units are measured against the locked 1920x1080 stage independently of CSS transforms.
    const baseScale = Math.min(innerWidth / 1920, innerHeight / 1080);
    function readingRule(host) {
      const role=host.closest('.slide-question-title,.slide-title-compact,.jingyi-original,.recite-passage,.classic-trans-text,.pron-pinyin-slot,.pron-pinyin-text,.kw-gloss-pop,.slot-body,.slot-content,[data-answer],[data-reading-role],.micro-util-btn,.trans-badge,.slot-cue-num,.lex-row-cue,.poly-gloss-placeholder,.cw-seal');
      if (role?.matches('.micro-util-btn,.trans-badge') &&
          !host.closest('[data-answer],.slot-content') && host.textContent.trim().length<=8) return null;
      if (role?.matches('.slot-cue-num,.lex-row-cue,.poly-gloss-placeholder,.cw-seal')) return ['教学提示',40,Infinity];
      if (role?.matches('.slide-question-title,[data-reading-role="question"]')) return ['问题标题',40,58];
      if (role?.matches('.slide-title-compact')) return ['页标题',40,Infinity];
      if (role?.matches('.jingyi-original,.recite-passage,[data-reading-role="passage"]')) return ['原文',46,68];
      if (role?.matches('.classic-trans-text,[data-reading-role="translation"]')) return ['译文',40,50];
      if (role?.matches('.pron-pinyin-slot,.pron-pinyin-text,[data-reading-role="pinyin"]')) return ['正音',40,Infinity];
      if (role?.matches('.kw-gloss-pop,[data-reading-role="gloss"]')) return ['释义',40,Infinity];
      return ['正文',40,Infinity];
    }
    function zoomFactor(node) {
      let factor=1;
      for(let el=node;el;el=el.parentElement) {
        const cs=getComputedStyle(el);
        const zoom=parseFloat(cs.zoom);
        if (zoom>0) factor*=zoom;
        if(cs.scale && cs.scale!=='none') {
          const values=cs.scale.trim().split(/\s+/).slice(0,2).map(v=>Math.abs(parseFloat(v))/(v.endsWith('%')?100:1));
          if(values.every(Number.isFinite))factor*=Math.min(...values);
        }
        if(cs.transform && cs.transform!=='none'){
          const m=new DOMMatrixReadOnly(cs.transform);
          factor*=Math.min(Math.hypot(m.a,m.b),Math.hypot(m.c,m.d));
        }
      }
      return factor;
    }
    function readRGBA(s) {
      if(!/^rgba?\(/.test(s))return null;
      const a=s.match(/[\d.]+/g)?.map(Number);
      if(!a || a.length<3)return null;
      if(a.length===3)a.push(1);
      return a;
    }
    function blend(top,back) {
      return back.slice(0,3).map((v,i)=>top[i]*top[3]+v*(1-top[3]));
    }
    function lum(rgb) {
      return rgb.reduce((n,x,i)=>{
        const c=x/255;
        return n+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
      },0);
    }
    function textContrast(node) {
      // Approximate the CSS colour stack. Images, compositing and drawing need human review.
      const fg=readRGBA(getComputedStyle(node).color), layers=[];
      if(!fg)return null;
      for(let el=node;el;el=el.parentElement){
        const st=getComputedStyle(el);
        if(+st.opacity<.999 || st.mixBlendMode && st.mixBlendMode!=='normal')return null;
        if(layers.length && layers[layers.length-1][3]===1)continue;
        const bg=readRGBA(st.backgroundColor);
        if(!bg || st.backgroundImage!=='none')return null;
        if(bg[3])layers.push(bg);
      }
      if(!layers.length || layers[layers.length-1][3]!==1)return null;
      const back=layers.reverse().reduce((base,top)=>blend(top,base),[255,255,255]);
      const a=lum(back)+.05, b=lum(blend(fg,back))+.05;
      return Math.max(a,b)/Math.min(a,b);
    }
    function inspectReadingText(host,sample,warn) {
      const rule=readingRule(host);
      if(!rule)return;
      const [kind,lower,upper]=rule;
      const px=parseFloat(getComputedStyle(host).fontSize)*zoomFactor(host);
      const size=px/baseScale;
      if(!Number.isFinite(size) || size<lower-.05 || size>upper+.05) {
        const target=Number.isFinite(upper)?lower+'–'+upper:'≥'+lower;
        warn(kind+'字号不合规「'+sample+'」实显 '+px.toFixed(1)+'px，折合基准 '+size.toFixed(1)+'px，要求 '+target+'px');
      }
      const ratio=textContrast(host);
      if(ratio!==null && ratio<7) warn(kind+'对比度偏低「'+sample+'」'+ratio.toFixed(2)+':1，需 ≥7:1');
      if(ratio===null) warn('背景或透明效果需人工核对对比度「'+sample+'」');
    }
    function checkText(slide, stageBox, warn) {
      const inspected=new Set();
      const walker=document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
      const range=document.createRange(), boxes=[];
      while (walker.nextNode()) {
        const text=walker.currentNode, host=text.parentElement;
        if (!text.data.trim() || host.closest('rt,script,style,template,svg,option') || !visible(host)) continue;
        if (!inspected.has(host)) {
          inspectReadingText(host,text.data.trim().slice(0,14),warn);
          inspected.add(host);
        }
        range.selectNodeContents(text);
        for (const r of range.getClientRects()) {
          if (r.width < 4 || r.height < 4) continue;
          if (r.top < stageBox.top - 2 || r.bottom > stageBox.bottom + 2)
            warn('文字超出上下边界 '+text.data.trim().slice(0,14));
          boxes.push({r,text});
        }
      }
      boxes.sort((a,b)=>a.r.top-b.r.top);
      for(let a=0;a<boxes.length;a++){
        const {r,text}=boxes[a];
        for(let b=a+1;b<boxes.length && boxes[b].r.top<r.bottom;b++){
          const other=boxes[b], o=other.r;
          if (text===other.text) continue;
          const x=Math.min(r.right,o.right)-Math.max(r.left,o.left);
          const y=Math.min(r.bottom,o.bottom)-o.top;
          if(x>Math.min(r.width,o.width)*.35 && y>Math.min(r.height,o.height)*.54)
            warn('文字重叠 '+text.data.trim().slice(0,12)+' / '+other.text.data.trim().slice(0,12));
        }
      }
    }
    const audio = document.querySelector('#globalAudio[src]');
    if (audio && (audio.error || !/^data:audio\/[^,]+,\S/i.test(audio.getAttribute('src'))))
      issues.add('跨页音频为空或无法离线加载');
    for(const [i,s] of slides.entries()) {
      const label='第 '+(i+1)+' 页 '+(s.dataset.title||'');
      if (s.dataset.hiddenSlide==='true') deck.toggleSlideHidden(s.dataset.slideId);
      deck.goToSlideId(s.dataset.slideId);
      if(!s.classList.contains('is-active')) throw Error(label+' 未切换到本页');
      await waitForLayout(s);
      ++pages;
      const steps=Array.from(s.querySelectorAll('[data-step]'));
      const answers=Array.from(s.querySelectorAll('[data-answer],.reveal-slot > .slot-content,.classic-trans-text,.lex-answer-cols,.poly-gloss-val,.pron-card-compact .pron-pinyin-text,.rv > .rv-a,.rv > .a,.fill > .rv-a,.fill > .a'));
      for(const media of s.querySelectorAll('video,audio,img,source,track')) {
        if(media.error || (media.hasAttribute('src') && !/^data:/i.test(media.getAttribute('src'))))
          issues.add(label+' · 媒体无法离线加载 '+media.tagName);
      }
      function scan(state) {
        ++states;
        const warn=msg=>issues.add(label+' · '+state+'　'+msg);
        const stageBox=stage.getBoundingClientRect();
        checkText(s,stageBox,warn);
        const extra=Math.ceil(Math.max(s.scrollHeight-s.clientHeight, stage.scrollHeight-stage.clientHeight));
        if(extra>2) warn('纵向超出 '+extra+' px');
        if(s.scrollWidth>s.clientWidth+2 || stage.scrollWidth>stage.clientWidth+2) warn('横向溢出');
        const bar=hud?.getBoundingClientRect();
        const targets=s.querySelectorAll('h1,h2,h3,p,button,video,audio,img,[data-step],.slot-content,.lex-answer-cols,.kw-gloss-pop,[data-answer],li,.slide-body-fill,td,th');
        for (const el of targets) {
          // Only decorative art may deliberately extend beyond the cropped frame.
          if(!visible(el) || el.matches('.cw-scene[aria-hidden="true"] > .cw-plane > :is(img,video)')) continue;
          const r=el.getBoundingClientRect();
          const name=el.innerText.trim().slice(0,14);
          if(r.top < stageBox.top - 2 || r.bottom > stageBox.bottom + 2) warn('超出上下边界 '+(name||el.tagName));
          if(r.left < stageBox.left - 2 || r.right > stageBox.right + 2) warn('超出左右边界 '+name);
          if((el.clientWidth && el.scrollWidth>el.clientWidth+3 || el.clientHeight && el.scrollHeight>el.clientHeight+3)
              && ['hidden','clip'].includes(getComputedStyle(el).overflow)) warn('内容可能被裁切 '+name);
          if(bar && !el.matches('.slide-body-fill') && r.right>bar.left && r.left<bar.right &&
              r.bottom>bar.top && r.top<bar.bottom) warn('与导航栏重叠 '+name);
        }
        if((state==='初始' || state==='重置') && answers.some(visible)) warn('答案已可见');
        if(state.startsWith('第 ')) for (const el of answers) {
          const step=el.closest('[data-step]');
          if(step && !step.classList.contains('is-step-shown') && visible(el)) warn('后续答案提前出现');
        }
        if(state==='全展开') for (const el of answers.filter(el=>!visible(el) && !el.closest('[data-before],.kw-gloss-pop'))) {
          let node=el;
          while(node.parentElement && !visible(node.parentElement)) node=node.parentElement;
          const style=getComputedStyle(node);
          warn('答案仍隐藏 '+el.textContent.trim().slice(0,12)+' · '+node.className+' '+style.visibility+' '+style.opacity+' '+node.offsetWidth+'×'+node.offsetHeight);
        }
      }
      await inspectModuleSlide(s, label, deck, issues, steps);
      scan('初始');
      // Exercise the click path separately. Advancing by keyboard alone can mask inert buttons.
      const first = steps.slice().sort((a,b)=>Number(a.dataset.step)-Number(b.dataset.step))[0];
      if (first && first.matches('button,[role="button"]') && visible(first)) {
        first.click();
        if (!first.classList.contains('is-step-shown')) issues.add(label+' · 点击第一步未展开');
        first.click();
        if (first.classList.contains('is-step-shown')) issues.add(label+' · 再次点击未收起');
        deck.resetClassroom();
      }
      for(let n=0;n<steps.length;n++) {
        deck.stepForward();
        if(steps.filter(x=>x.classList.contains('is-step-shown')).length!==n+1)
          issues.add(label+' · 第 '+(n+1)+' 步未正确推进');
        scan('第 '+(n+1)+' 步');
      }
      for(const btn of s.querySelectorAll('[data-toggle-glosses],[data-toggle-class="show-pinyin"],[data-toggle-class="show-rhythm"],button[data-variant],button[data-evidence],button[data-points],button[data-v]')) {
        if(visible(btn)) btn.click();
      }
      await waitForLayout(s);
      scan('全展开');
      deck.resetClassroom();
      if(s.matches('.show-pinyin,.show-rhythm') || s.querySelector('.is-step-shown,.kw-token.is-open,[aria-pressed="true"]'))
        issues.add(label+' · 重置后仍有展开或选中内容');
      scan('重置');
      if(i%4===3) await new Promise(resolve=>setTimeout(resolve,0));
    }
    if(!pages) issues.add('未检出页面');
  } catch(err) {
    issues.add('检查未完成 '+err.message);
  }
  parent.postMessage({kind:'lesson-report',issues:[...issues],pages,states},'*');
});
