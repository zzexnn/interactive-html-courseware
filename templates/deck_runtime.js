/* ==========================================================================
   4K Classroom Courseware Runtime Controller (1920x1080 Locked Scaled Stage)
   Includes: 1920x1080 Proportional Fitting, Step/Tap Anti-Spoiler Engine,
   Zero-Jump Marks & Word Bank, Edit-Safe Counter Roll-Up, Opt-In Web Audio
   Foley Synthesizer, Static/Edit Mode Contract, and Clean Single-File Export.
   ========================================================================== */
(function () {
  const SVG_EYE_OPEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const SVG_EYE_CLOSED = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10c2.5 3.8 5.7 5.7 9 5.7s6.5-1.9 9-5.7"/><path d="M6.2 13.3 4.5 16M10 15.2 9.2 18.3M14 15.2l.8 3.1M17.8 13.3 19.5 16"/></svg>';

  let userFontScale = 1;
  try { userFontScale = Number(localStorage.getItem('cw_user_scale')) || 1; } catch {}
  const classroomScales = [1, 1.08, 1.16];
  if (!classroomScales.includes(userFontScale)) userFontScale = 1;
  function updateViewportScale() {
    const vw = window.innerWidth || 1920;
    const vh = window.innerHeight || 1080;
    const stageScale = Math.max(0.2, Math.min(vw / 1920, vh / 1080));
    const sx = Math.round((vw - 1920 * stageScale) / 2);
    const sy = Math.round((vh - 1080 * stageScale) / 2);
    const root = document.documentElement.style;
    root.setProperty('--stage-scale', stageScale.toFixed(5));
    root.setProperty('--stage-x', sx + 'px');
    root.setProperty('--stage-y', sy + 'px');
    root.setProperty('--scale', String(userFontScale));
  }

  const isStaticMode = () => !!window.__cwStatic || document.body.classList.contains('is-static');
  const isEditingMode = () => document.body.classList.contains('junior-editing') || document.body.classList.contains('is-editing');

  // Lightweight zero-asset Web Audio foley synthesizer (opt-in per deck or via data-sound).
  const cwSound = (() => {
    let ctx = null;
    let muted = false;
    try { muted = localStorage.getItem('cw_sound_muted') === '1'; } catch {}
    function getCtx() {
      if (!ctx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return null;
        try { ctx = new Ctor(); } catch { return null; }
      }
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch {} }
      return ctx;
    }
    function tone(f0, f1, dur, type = 'sine', vol = 0.12, dt = 0) {
      if (muted || isStaticMode() || isEditingMode()) return;
      const c = getCtx();
      if (!c) return;
      const t = c.currentTime + (dt || 0);
      const o = c.createOscillator(), g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.04);
    }
    function play(kind, delay = 0) {
      if (!kind || muted || isStaticMode() || isEditingMode()) return;
      if (kind === 'tick') tone(880, 660, 0.08, 'triangle', 0.07, delay);
      else if (kind === 'ok') { tone(659, 659, 0.15, 'sine', 0.11, delay); tone(988, 988, 0.28, 'sine', 0.11, delay + 0.11); }
      else if (kind === 'no') tone(233, 196, 0.26, 'triangle', 0.11, delay);
      else if (kind === 'pluck') { tone(392, 390, 0.45, 'triangle', 0.11, delay); tone(784, 780, 0.32, 'sine', 0.05, delay); }
      else if (kind === 'bell') { tone(523, 523, 1.2, 'sine', 0.09, delay); tone(1046, 1046, 0.8, 'sine', 0.04, delay); tone(1568, 1568, 0.45, 'sine', 0.02, delay); }
      else if (kind === 'win') [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.32, 'sine', 0.10, delay + i * 0.12));
      else if (kind === 'drum') { tone(150, 52, 0.32, 'sine', 0.26, delay); tone(98, 45, 0.38, 'triangle', 0.14, delay); }
      else if (kind === 'thud') tone(190, 70, 0.16, 'sine', 0.26, delay);
      else if (kind === 'clink') {
        const c = getCtx(); if (!c) return;
        const t = c.currentTime + (delay || 0), g = c.createGain();
        g.connect(c.destination);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.14, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 0.48);
        [2860, 4190, 5630, 7480].forEach((f, i) => {
          const o = c.createOscillator(), og = c.createGain();
          o.type = i ? 'sine' : 'triangle';
          o.frequency.setValueAtTime(f * (1 + (Math.random() - 0.5) * 0.03), t);
          og.gain.value = [1, 0.7, 0.4, 0.22][i];
          o.connect(og); og.connect(g); o.start(t); o.stop(t + 0.52);
        });
      }
    }
    return {
      play, tone,
      isMuted: () => muted,
      setMuted(v) {
        muted = !!v;
        try { localStorage.setItem('cw_sound_muted', muted ? '1' : '0'); } catch {}
        document.dispatchEvent(new CustomEvent('cw:soundchange', { detail: { muted } }));
      },
      toggleMute() { this.setMuted(!muted); return muted; }
    };
  })();
  window.cwSound = cwSound;

  // Capture the authored markup before any lesson script, drawing or answer can mutate it.
  // Rebuild from that markup so custom widgets and open notes cannot leak into a new class.
  const originalBody = document.body.cloneNode(true);
  installModules(originalBody, exportOfflineSingleFile);
  const originalStage = originalBody.querySelector('#stageWrap');
  const originalSlides = Array.from(originalStage.querySelectorAll('.slide-card'));
  originalSlides.forEach((slide, i) => {
    if (!slide.dataset.slideId) slide.dataset.slideId = 's' + i;
  });
  const initialById = new Map(originalSlides.map(el => [el.dataset.slideId, el]));
  function exportOfflineSingleFile(filename, asBlob = false) {
    const imported = JSON.parse(document.getElementById('embeddedImagesData')?.textContent || '{}');
    const loose = Array.from(document.querySelectorAll('#stageWrap [data-img-slot].has-slot-image'))
      .filter(host => !host.dataset.cwPicture && !imported[host.dataset.imgSlot]);
    if (loose.length) {
      alert('当前画面含未内嵌的本地图片，请先在设置中导入对应配图再导出。');
      return false;
    }
    const outName = filename || (document.title || 'courseware').replace(/[\\/:*?"<>|]/g, '_') + '.html';
    const cloneDoc = document.documentElement.cloneNode(false);
    const body = originalBody.cloneNode(true);
    // A newly exported copy must open with its saved order even on the original computer.
    body.dataset.exportId = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    cloneDoc.append(document.head.cloneNode(true), body);
    const dest = body.querySelector('#stageWrap');
    const anchor = dest.querySelector(':scope > .cw-stage-frame');
    const slides = new Map(Array.from(dest.querySelectorAll('.slide-card'), s => [s.dataset.slideId, s]));
    for (const current of document.querySelectorAll('#stageWrap .slide-card')) {
      const clean = slides.get(current.dataset.slideId);
      if (!clean) continue;
      clean.dataset.hiddenSlide = String(current.dataset.hiddenSlide === 'true');
      dest.insertBefore(clean, anchor || null);
    }
    const embedded = body.querySelector('#embeddedImagesData');
    if (embedded) embedded.textContent = document.getElementById('embeddedImagesData').textContent;
    // The runtime is inline. At capture time subsequent scripts have not necessarily parsed.
    for (const id of ['customCoursewareJs']) {
      const script = document.getElementById(id);
      if (script && !body.querySelector('#' + id)) body.appendChild(script.cloneNode(true));
    }
    const html = '<!DOCTYPE html>\n' + cloneDoc.outerHTML;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    if (asBlob) return blob;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    a.click();
    document.dispatchEvent(new CustomEvent('cw:filesaved'));
    setTimeout(() => URL.revokeObjectURL(a.href), 2500);
  }
  window.exportOfflineSingleFile = exportOfflineSingleFile;

  function bootCourseware() {
    if (window.__cwStatic) document.body.classList.add('is-static');
    updateViewportScale();
    window.addEventListener('resize', updateViewportScale);

    if (window.CoursewareAtmo) window.CoursewareAtmo.init();

    const fontButton=document.getElementById('fontScaleCycleBtn');
    if(fontButton) fontButton.textContent='字号缩放 ('+Math.round(userFontScale*100)+'%)';
    const stageContainer = document.getElementById('stageWrap');
    const outlineContainer = document.getElementById('outlineContainer');
    const pageCounterEl = document.getElementById('hudPageCounter');
    const settingsPopover = document.getElementById('settingsPopover');
    const noteDrawer = document.getElementById('teacherNoteDrawer');
    const sorterModal = document.getElementById('slideSorterModal');
    if (!stageContainer) return;

    const identity = document.body.dataset;
    const structure = originalSlides.map(s => [s.dataset.block, s.dataset.title, s.dataset.slideId]);
    const deckKey = JSON.stringify([identity.deckId || document.title, identity.revision, identity.exportId, structure]);
    const ORDER_KEY = `cw_order_${deckKey}`;
    const HIDDEN_KEY = `cw_hidden_${deckKey}`;

    const initialSlides = Array.from(stageContainer.querySelectorAll('.slide-card'));
    if (!initialSlides.length) return;
    const slideMap = new Map();
    const defaultOrder = [];
    initialSlides.forEach((el, i) => {
      if (!el.dataset.slideId) el.dataset.slideId = `s${i}`;
      if (!el.dataset.defaultOrder) el.dataset.defaultOrder = String(i);
      slideMap.set(el.dataset.slideId, el);
    });
    Array.from(slideMap.values())
      .sort((a, b) => Number(a.dataset.defaultOrder) - Number(b.dataset.defaultOrder))
      .forEach((el) => defaultOrder.push(el.dataset.slideId));

    const validOrder = ids => Array.isArray(ids) && ids.length === slideMap.size &&
      new Set(ids).size === ids.length && ids.every(id => slideMap.has(id));
    let committedOrder = initialSlides.map((el) => el.dataset.slideId);
    try {
      const savedOrder = JSON.parse(localStorage.getItem(ORDER_KEY) || 'null');
      if (validOrder(savedOrder)) {
        committedOrder = savedOrder;
      }
    } catch {}

    const stageChromeAnchor = stageContainer.querySelector(':scope > .cw-stage-frame');
    const applyOrderToDom = (orderIds) => {
      orderIds.forEach((id) => {
        const el = slideMap.get(id);
        if (el) stageContainer.insertBefore(el, stageChromeAnchor || null);
      });
    };
    applyOrderToDom(committedOrder);

    const hiddenIds = new Set();
    committedOrder.forEach((id) => {
      if (slideMap.get(id)?.dataset.hiddenSlide === 'true') hiddenIds.add(id);
    });
    try {
      const savedHidden = JSON.parse(localStorage.getItem(HIDDEN_KEY) || 'null');
      if (Array.isArray(savedHidden)) {
        hiddenIds.clear();
        savedHidden.forEach((id) => { if (slideMap.has(id)) hiddenIds.add(id); });
      }
    } catch {}
    if (hiddenIds.size >= slideMap.size) hiddenIds.clear();

    const getVisibleIds = () => committedOrder.filter((id) => !hiddenIds.has(id));
    let currentSlideId = getVisibleIds()[0] || committedOrder[0];

    const persistDeckState = () => {
      committedOrder.forEach((id) => {
        const el = slideMap.get(id);
        if (el) el.dataset.hiddenSlide = hiddenIds.has(id) ? 'true' : 'false';
      });
      try {
        localStorage.setItem(ORDER_KEY, JSON.stringify(committedOrder));
        localStorage.setItem(HIDDEN_KEY, JSON.stringify(Array.from(hiddenIds)));
      } catch {}
    };

    // A video is only a patch over an always-present still. Leave lecture media alone.
    const patches = Array.from(stageContainer.querySelectorAll('.cw-plane > video[data-motion-window]'));
    const reduced = patches.length && window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let motionPaused = false;
    const allowMotion = v => !isStaticMode() && !document.querySelector('#cwClass [data-blank]:not([hidden])') && !motionPaused && !document.hidden &&
      !reduced?.matches && !isEditingMode() &&
      !!v.closest('.slide-card.is-active') && !v.closest('[data-scene-at]:not(.cw-shown)');
    function syncMotion() {
      for (const v of patches) {
        if (!allowMotion(v)) {
          v.classList.remove('cw-playing');
          if (!v.paused) v.pause();
        } else if (v.paused && !v.error) {
          try { v.play()?.catch(() => { if (v.paused) v.classList.remove('cw-playing'); }); }
          catch { v.classList.remove('cw-playing'); }
        }
      }
    }
    function registerPatch(v) {
        const [left, top, width, height] = v.dataset.motionWindow.trim().split(/\s+/).map(Number);
        Object.assign(v.style, {left:left+'%', top:top+'%', width:width+'%', height:height+'%'});
        v.muted = true;
        v.playsInline = true;
        v.addEventListener('playing', () => {
          if (allowMotion(v)) v.classList.add('cw-playing');
          else v.pause();
        });
        for (const event of ['error','pause','ended','waiting','emptied']) {
          v.addEventListener(event, () => v.classList.remove('cw-playing'));
        }
    }
    if (patches.length) {
      patches.forEach(registerPatch);
      const btn = document.getElementById('cwMotionBtn');
      const syncButton = () => {
        btn.disabled = !!reduced?.matches;
        btn.textContent = btn.disabled ? '已按系统设置减少动态' : motionPaused ? '恢复局部动态' : '暂停局部动态';
      };
      syncButton();
      btn.hidden = false;
      btn.addEventListener('click', () => {
        motionPaused = !motionPaused;
        btn.setAttribute('aria-pressed', String(motionPaused));
        syncButton();
        syncMotion();
      });
      document.addEventListener('visibilitychange', syncMotion);
      document.addEventListener('cw:slidechange', syncMotion);
      document.addEventListener('cw:uncover', syncMotion);
      reduced?.addEventListener?.('change', () => { syncButton(); syncMotion(); });
    }

    // Edit-safe counter roll-up: preserves exact authored/edited text and skips in static/edit modes.
    function stopCountUps(slideEl) {
      if (!slideEl) return;
      slideEl.querySelectorAll('[data-count]').forEach(el => {
        if (el._cwRaf) { cancelAnimationFrame(el._cwRaf); el._cwRaf = 0; }
        if (el.hasAttribute('data-cw-n')) {
          el.textContent = el.getAttribute('data-cw-n');
          el.removeAttribute('data-cw-n');
        }
        el._cwCounted = false;
      });
    }
    function runCountUps(slideEl) {
      if (!slideEl || isStaticMode() || isEditingMode() || !slideEl.classList.contains('is-active')) return;
      slideEl.querySelectorAll('[data-count]').forEach(el => {
        const host = el.closest('[data-step]');
        const active = !host || host.classList.contains('is-step-shown');
        if (!active) { el._cwCounted = false; return; }
        if (el._cwCounted) return;
        el._cwCounted = true;
        const raw = el.getAttribute('data-cw-n') || el.textContent;
        const match = String(raw).match(/^([^0-9]*)([\d,]+)(.*)$/);
        if (!match) return;
        const target = parseInt(match[2].replace(/,/g, ''), 10);
        if (!Number.isFinite(target) || target <= 0) return;
        const useComma = match[2].includes(',');
        const dur = Number(el.dataset.count) || (target >= 1000 ? 1500 : 1000);
        el.setAttribute('data-cw-n', raw);
        let t0 = 0;
        const tick = (now) => {
          if (isStaticMode() || isEditingMode() || !slideEl.classList.contains('is-active')) {
            el.textContent = raw; el.removeAttribute('data-cw-n'); el._cwRaf = 0; return;
          }
          if (!t0) t0 = now;
          const p = Math.min(1, (now - t0) / dur);
          const cur = Math.round(target * (1 - Math.pow(1 - p, 3)));
          el.textContent = match[1] + (useComma ? cur.toLocaleString('en-US') : String(cur)) + match[3];
          if (p < 1) el._cwRaf = requestAnimationFrame(tick);
          else { el.textContent = raw; el.removeAttribute('data-cw-n'); el._cwRaf = 0; }
        };
        el._cwRaf = requestAnimationFrame(tick);
      });
    }

    // Sync .is-editing with .junior-editing and emit cw:modechange for custom interactive widgets.
    let lastEditing = isEditingMode();
    new MutationObserver(() => {
      const nowEditing = document.body.classList.contains('junior-editing');
      if (nowEditing !== document.body.classList.contains('is-editing')) {
        document.body.classList.toggle('is-editing', nowEditing);
      }
      if (nowEditing !== lastEditing) {
        lastEditing = nowEditing;
        if (nowEditing) stopCountUps(slideMap.get(currentSlideId));
        document.dispatchEvent(new CustomEvent('cw:modechange', {
          detail: { editing: nowEditing, static: isStaticMode() }
        }));
      }
      if (patches.length) syncMotion();
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

    const getOrderedSteps = (slideEl) =>
      Array.from(slideEl.querySelectorAll('[data-step]'))
        .sort((a, b) => (Number(a.dataset.step) || 0) - (Number(b.dataset.step) || 0));

    const syncBank = (slideEl) => {
      const banks = slideEl.querySelectorAll('.bank');
      if (!banks.length) return;
      const used = new Set();
      slideEl.querySelectorAll('.fill.is-step-shown').forEach(el => {
        const inner = el.querySelector(':scope > .rv-a, :scope > .a') || el;
        const txt = inner.textContent.trim();
        if (txt) used.add(txt);
      });
      banks.forEach(bank => {
        bank.querySelectorAll('li').forEach(li => li.classList.toggle('is-used', used.has(li.textContent.trim())));
      });
    };

    const syncStepDots = (slideEl) => {
      const strip = slideEl.querySelector('[data-step-dots]');
      const steps = getOrderedSteps(slideEl);
      let waiting = false;
      for (const el of steps) {
        const open = el.classList.contains('is-step-shown');
        el.setAttribute('aria-expanded', String(open));
        if (slideEl.hasAttribute('data-guided')) {
          el.setAttribute('aria-disabled', String(waiting));
          el.tabIndex = waiting ? -1 : 0;
          if (!open) waiting = true;
        }
      }
      const cues = slideEl.querySelectorAll('.cw-scene [data-scene-at], [data-cw-at]');
      if (cues.length) {
        const shown = new Set(steps.filter(el => el.classList.contains('is-step-shown')).map(el => el.dataset.step));
        for (const cue of cues) {
          const on = shown.has(cue.dataset.sceneAt || cue.dataset.cwAt);
          cue.classList.toggle('cw-shown', on);
          if (!on && cue.hasAttribute('data-cw-at')) cue.querySelectorAll('video,audio').forEach(v => v.pause());
        }
        if (slideEl.classList.contains('is-active')) syncMotion();
      }
      syncBank(slideEl);
      runCountUps(slideEl);
      if (!strip) return;
      strip.innerHTML = steps
        .map((el) => `<span class="step-dot${el.classList.contains('is-step-shown') ? ' is-done' : ''}"></span>`)
        .join('');
    };

    // Evidence is selected by the class. No predefined "correct" marks.
    function updateScores(slide) {
      slide.querySelectorAll('[data-rubric]').forEach(box => {
        const items = Array.from(box.querySelectorAll('button[data-points]'));
        const sum = rows => rows.reduce((n, el) => n + Number(el.dataset.points), 0);
        const score = sum(items.filter(el => el.getAttribute('aria-pressed') === 'true'));
        const output = box.querySelector('[data-score]');
        if (output) output.textContent = score + ' / ' + sum(items) + ' 分';
      });
    }
    function clearActivities(slide) {
      slide.querySelectorAll('button[data-evidence],button[data-points],button[data-variant],button[data-v]')
        .forEach(el => el.setAttribute('aria-pressed', 'false'));
      [slide, ...slide.querySelectorAll('[data-v-host]')].forEach(host => {
        Array.from(host.classList).filter(c => c.startsWith('is-v-')).forEach(c => host.classList.remove(c));
      });
      updateScores(slide);
    }
    function bindActivities(slide) {
      clearActivities(slide);
      slide.querySelectorAll('button[data-evidence],button[data-points],button[data-variant]')
        .forEach(btn => btn.addEventListener('click', event => {
          event.stopPropagation();
          btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
          if (btn.dataset.sound) cwSound.play(btn.dataset.sound);
          if (btn.hasAttribute('data-points')) updateScores(slide);
        }));
      slide.querySelectorAll('button[data-v]').forEach(btn => btn.addEventListener('click', event => {
        event.stopPropagation();
        const host = btn.closest('[data-v-host]') || slide;
        const val = btn.dataset.v;
        const cls = 'is-v-' + val;
        const wasOn = host.classList.contains(cls);
        Array.from(host.classList).filter(c => c.startsWith('is-v-')).forEach(c => host.classList.remove(c));
        const nextOn = wasOn ? host.hasAttribute('data-keep') : true;
        if (nextOn && val) host.classList.add(cls);
        host.querySelectorAll('button[data-v]').forEach(b => {
          if ((b.closest('[data-v-host]') || slide) === host) {
            b.setAttribute('aria-pressed', String(nextOn && b.dataset.v === val));
          }
        });
        if (btn.dataset.sound) cwSound.play(btn.dataset.sound);
      }));
      slide.querySelectorAll('[data-sound]:not([data-step]):not([data-evidence]):not([data-points]):not([data-variant]):not([data-v])')
        .forEach(el => el.addEventListener('click', () => cwSound.play(el.dataset.sound)));
    }

    function bindSlide(slideEl) {
      bindActivities(slideEl);
      getOrderedSteps(slideEl).forEach((stepEl) => {
        const toggle = (e) => {
          // Native step buttons handle their own click. Leave nested controls alone.
          const control = e.target.closest('button, video, audio, .kw-token, [data-rubric], a, input, select, textarea, [contenteditable="true"]');
          if (control && control !== stepEl) return;
          if (slideEl.hasAttribute('data-guided')) {
            if (stepEl.getAttribute('aria-disabled') === 'true') return;
            if (stepEl.classList.contains('is-step-shown')) {
              getOrderedSteps(slideEl).filter(el => +el.dataset.step > +stepEl.dataset.step)
                .forEach(el => el.classList.remove('is-step-shown'));
            }
          }
          const shown = stepEl.classList.toggle('is-step-shown');
          if (shown && stepEl.dataset.sound) cwSound.play(stepEl.dataset.sound);
          syncStepDots(slideEl);
        };
        stepEl.addEventListener('click', toggle);
        stepEl.addEventListener('keydown', (e) => {
          if (e.target !== stepEl || (e.key !== 'Enter' && e.key !== ' ')) return;
          if (e.repeat) { e.preventDefault(); return; }
          if (!stepEl.matches('button')) { e.preventDefault(); e.stopPropagation(); toggle(e); }
        });
      });

      slideEl.querySelectorAll('.kw-token').forEach((tok) => {
        tok.addEventListener('click', (e) => { e.stopPropagation(); tok.classList.toggle('is-open'); });
        tok.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            if (!e.repeat) tok.classList.toggle('is-open');
          }
        });
      });

      slideEl.querySelectorAll('[data-toggle-glosses]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const toks = Array.from(slideEl.querySelectorAll('.kw-token'));
          const shouldOpen = toks.some((t) => !t.classList.contains('is-open'));
          toks.forEach((t) => t.classList.toggle('is-open', shouldOpen));
          btn.classList.toggle('is-active', shouldOpen);
          btn.textContent = shouldOpen ? '收起释义' : '展开释义';
        });
      });

      slideEl.querySelectorAll('[data-toggle-class]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cls = btn.dataset.toggleClass;
          const on = slideEl.classList.toggle(cls);
          btn.classList.toggle('is-active', on);
          btn.setAttribute('aria-pressed', String(on));
        });
      });

      syncStepDots(slideEl);
    }
    slideMap.forEach(bindSlide);

    /* Cross-page audio & speechSynthesis fallback */
    const globalAudio = document.getElementById('globalAudio');
    let synthSpeaking = false;
    const syncAudioButtons = (playing) => {
      document.querySelectorAll('[data-toggle-audio]').forEach((b) => {
        b.classList.toggle('is-active', playing);
        b.setAttribute('aria-pressed', String(playing));
      });
    };
    document.addEventListener('cw:cover',()=>{synthSpeaking=false;syncAudioButtons(false);});
    function bindAudio(btn) {
      btn.addEventListener('click', () => {
        if (globalAudio && globalAudio.getAttribute('src')) {
          if (globalAudio.paused) { globalAudio.play().catch(() => {}); syncAudioButtons(true); }
          else { globalAudio.pause(); syncAudioButtons(false); }
          return;
        }
        if (!('speechSynthesis' in window)) return;
        if (synthSpeaking) {
          window.speechSynthesis.cancel();
          synthSpeaking = false;
          syncAudioButtons(false);
          return;
        }
        const cur = slideMap.get(currentSlideId);
        const passage = cur?.querySelector('.recite-passage, .jingyi-original')?.innerText || cur?.innerText || '';
        const cleanText = passage.replace(/\//g, '').trim();
        if (!cleanText) return;
        const utter = new SpeechSynthesisUtterance(cleanText);
        utter.lang = 'zh-CN';
        utter.rate = 0.86;
        utter.onend = () => { synthSpeaking = false; syncAudioButtons(false); };
        utter.onerror = () => { synthSpeaking = false; syncAudioButtons(false); };
        synthSpeaking = true;
        syncAudioButtons(true);
        window.speechSynthesis.speak(utter);
      });
    }
    document.querySelectorAll('[data-toggle-audio]').forEach(bindAudio);
    if (globalAudio) {
      globalAudio.addEventListener('ended', () => syncAudioButtons(false));
      globalAudio.addEventListener('pause', () => syncAudioButtons(false));
    }

    const getSlideLabel = (slideEl, fallbackIdx) =>
      slideEl?.dataset.title ||
      slideEl?.querySelector('.slide-question-title, .slide-title-compact, h1, h2')?.textContent?.trim() ||
      `第 ${fallbackIdx + 1} 页`;

    function syncNoteDrawer() {
      if (!noteDrawer) return;
      const cur = slideMap.get(currentSlideId);
      noteDrawer.hidden = true;
      noteDrawer.replaceChildren();
      const line = document.createElement('div');
      line.textContent = cur?.dataset.prompt || '备注可能含答案，投屏时全班可见。';
      noteDrawer.appendChild(line);
      if (cur?.dataset.note) {
        const full = document.createElement('details');
        const label = document.createElement('summary');
        label.textContent = '查看教师备注（全班可见）';
        const text = document.createElement('div');
        text.textContent = cur.dataset.note;
        full.append(label, text);
        noteDrawer.appendChild(full);
      }
    }
    function toggleNotes() {
      if (!noteDrawer) return;
      const open = noteDrawer.hidden;
      syncNoteDrawer();
      noteDrawer.hidden = !open;
      if (settingsPopover) settingsPopover.hidden = true;
    }

    const renderOutlineAndCounter = () => {
      const visibleIds = getVisibleIds();
      const visPos = visibleIds.indexOf(currentSlideId);
      stageContainer.style.setProperty('--cw-progress', String((visPos + 1) / visibleIds.length));
      if (pageCounterEl) pageCounterEl.textContent = `${visPos >= 0 ? visPos + 1 : 1} / ${visibleIds.length}`;
      syncNoteDrawer();
      if (!outlineContainer) return;
      outlineContainer.innerHTML = '';
      committedOrder.forEach((id, idx) => {
        const slideEl = slideMap.get(id);
        const isHidden = hiddenIds.has(id);
        const visNum = visibleIds.indexOf(id);
        const row = document.createElement('div');
        row.className = `outline-row${id === currentSlideId ? ' is-current' : ''}${isHidden ? ' is-hidden-slide' : ''}`;

        const jumpBtn = document.createElement('button');
        jumpBtn.type = 'button';
        jumpBtn.className = 'outline-jump-btn';
        jumpBtn.textContent = `${isHidden ? '已隐藏 ·' : `${visNum + 1}.`} ${getSlideLabel(slideEl, idx)}`;
        jumpBtn.addEventListener('click', () => {
          if (isHidden) { hiddenIds.delete(id); persistDeckState(); }
          goToSlideId(id);
        });

        const eyeBtn = document.createElement('button');
        eyeBtn.type = 'button';
        eyeBtn.className = 'eye-toggle-btn';
        eyeBtn.setAttribute('aria-pressed', String(isHidden));
        eyeBtn.title = isHidden ? '已隐藏（点击睁眼恢复讲授）' : '点击闭眼隐藏本页（翻页自动跳过）';
        eyeBtn.innerHTML = isHidden ? SVG_EYE_CLOSED : SVG_EYE_OPEN;
        eyeBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleSlideHidden(id); });

        row.append(jumpBtn, eyeBtn);
        outlineContainer.appendChild(row);
      });
    };

    const goToSlideId = (id) => {
      if (!slideMap.has(id) || hiddenIds.has(id)) return;
      // Keep page-local media at the last position for a manual resume.
      // The global recitation player intentionally spans slides.
      if (id !== currentSlideId) {
        const prev = slideMap.get(currentSlideId);
        prev?.querySelectorAll('video, audio').forEach(media => media.pause());
        stopCountUps(prev);
      }
      committedOrder.forEach((sid) => slideMap.get(sid).classList.toggle('is-active', sid === id));
      currentSlideId = id;
      const activeSlide = slideMap.get(id);
      const isFull = activeSlide.hasAttribute('data-full-bleed') ||
        !!activeSlide.querySelector('.cover-atmospheric-stage, .fullbleed-scenic-stage');
      stageContainer.classList.toggle('is-full-stage', isFull);
      stageContainer.scrollTop = 0;
      if (settingsPopover) settingsPopover.hidden = true;
      renderOutlineAndCounter();
      runCountUps(activeSlide);
      if (window.CoursewareAtmo) requestAnimationFrame(() => window.CoursewareAtmo.refreshActiveSlide());
      document.dispatchEvent(new CustomEvent('cw:slidechange', { detail: { slideId: id, slideEl: activeSlide } }));
    };

    const goVisibleDelta = (delta) => {
      const visibleIds = getVisibleIds();
      const nextPos = visibleIds.indexOf(currentSlideId) + delta;
      if (nextPos >= 0 && nextPos < visibleIds.length) goToSlideId(visibleIds[nextPos]);
    };

    const stepForward = () => {
      if (!noteDrawer.hidden) syncNoteDrawer();
      settingsPopover.hidden = true;
      const curSlide = slideMap.get(currentSlideId);
      const nextStep = getOrderedSteps(curSlide).find((el) => !el.classList.contains('is-step-shown'));
      if (nextStep) {
        nextStep.classList.add('is-step-shown');
        if (nextStep.dataset.sound) cwSound.play(nextStep.dataset.sound);
        syncStepDots(curSlide);
        return;
      }
      goVisibleDelta(1);
    };

    const stepBackward = () => {
      if (!noteDrawer.hidden) syncNoteDrawer();
      settingsPopover.hidden = true;
      const curSlide = slideMap.get(currentSlideId);
      const shown = getOrderedSteps(curSlide).filter((el) => el.classList.contains('is-step-shown'));
      if (shown.length > 0) {
        shown[shown.length - 1].classList.remove('is-step-shown');
        syncStepDots(curSlide);
        return;
      }
      goVisibleDelta(-1);
    };

    const toggleSlideHidden = (id) => {
      if (!hiddenIds.has(id)) {
        if (getVisibleIds().length <= 1) return;
        hiddenIds.add(id);
        persistDeckState();
        if (id === currentSlideId) {
          const curIdx = committedOrder.indexOf(id);
          const nextVisible = committedOrder.slice(curIdx + 1).find((sid) => !hiddenIds.has(sid))
            || getVisibleIds()[getVisibleIds().length - 1];
          goToSlideId(nextVisible);
          return;
        }
      } else {
        hiddenIds.delete(id);
        persistDeckState();
      }
      renderOutlineAndCounter();
    };

    const commitNewSlideOrder = (newOrderIds) => {
      if (!validOrder(newOrderIds)) return;
      committedOrder = [...newOrderIds];
      applyOrderToDom(committedOrder);
      persistDeckState();
      renderOutlineAndCounter();
    };

    /* HUD & Settings Bindings */
    document.getElementById('hudPrevBtn')?.addEventListener('click', stepBackward);
    document.getElementById('hudNextBtn')?.addEventListener('click', stepForward);
    document.getElementById('hudSettingsBtn')?.addEventListener('click', () => {
      if (settingsPopover) settingsPopover.hidden = !settingsPopover.hidden;
      if (noteDrawer) noteDrawer.hidden = true;
    });
    document.getElementById('hudNoteBtn')?.addEventListener('click', () => {
      toggleNotes();
    });

    const fullscreenBtn = document.getElementById('fullscreenToggleBtn');
    const fullscreenTip = document.getElementById('fullscreenTip');
    const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
    function syncFullscreen() {
      const on = !!fullscreenElement();
      fullscreenBtn.textContent = on ? '退出全屏 (F)' : '全屏放映 (F)';
      fullscreenBtn.setAttribute('aria-pressed', String(on));
      fullscreenBtn.classList.toggle('is-active', on);
      fullscreenTip.hidden = true;
      updateViewportScale();
    }
    function fullscreenFailed() {
      settingsPopover.hidden = false;
      fullscreenTip.textContent = fullscreenElement()
        ? '请按 Esc 退出全屏。'
        : '当前窗口无法全屏。请用浏览器单独打开课件，或从浏览器菜单进入全屏。';
      fullscreenTip.hidden = false;
      fullscreenTip.scrollIntoView?.({ block: 'nearest' });
    }
    async function toggleFullscreen() {
      const leaving = !!fullscreenElement();
      const target = leaving ? document : document.documentElement;
      const action = leaving ? document.exitFullscreen || document.webkitExitFullscreen
        : target.requestFullscreen || target.webkitRequestFullscreen;
      if (!action) return fullscreenFailed();
      settingsPopover.hidden = true;
      try {
        await action.call(target);
      } catch {
        fullscreenFailed();
      }
    }
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    for (const prefix of ['', 'webkit']) {
      document.addEventListener(prefix + 'fullscreenchange', syncFullscreen);
      document.addEventListener(prefix + 'fullscreenerror', fullscreenFailed);
    }
    syncFullscreen();

    function resetClassroom() {
      if (synthSpeaking && window.speechSynthesis) window.speechSynthesis.cancel();
      synthSpeaking = false;
      document.querySelectorAll('#globalAudio, #stageWrap video, #stageWrap audio').forEach(media => {
        media.pause();
        try { media.currentTime = 0; } catch {}
      });
      syncAudioButtons(false);
      slideMap.forEach((s, id) => {
        stopCountUps(s);
        clearActivities(s);
        const initial = initialById.get(id);
        s.querySelectorAll('.is-step-shown').forEach(el => el.classList.remove('is-step-shown'));
        s.querySelectorAll('.kw-token.is-open').forEach(el => el.classList.remove('is-open'));
        s.classList.remove('show-pinyin', 'show-rhythm');
        s.querySelectorAll('[data-toggle-class], [data-toggle-glosses]').forEach((btn, i) => {
          const old = initial?.querySelectorAll('[data-toggle-class], [data-toggle-glosses]')[i];
          const key = btn.dataset.toggleClass;
          if (key) s.classList.toggle(key, !!initial?.classList.contains(key));
          const active = !!old?.classList.contains('is-active');
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
          if (btn.hasAttribute('data-toggle-glosses')) btn.textContent = old?.textContent || '展开释义';
        });
        syncStepDots(s);
      });
      syncNoteDrawer();
      if (settingsPopover) settingsPopover.hidden = true;
      stageContainer.scrollTop = 0;
      document.dispatchEvent(new CustomEvent('cw:reset'));
    }
    document.addEventListener('cw:reset', syncMotion);
    document.getElementById('resetDeckStepsBtn')?.addEventListener('click', resetClassroom);

    document.getElementById('fontScaleCycleBtn')?.addEventListener('click', (e) => {
      const scales = classroomScales;
      const next = scales[(scales.indexOf(userFontScale) + 1) % scales.length] || 1;
      userFontScale = next;
      try { localStorage.setItem('cw_user_scale', String(next)); } catch {}
      updateViewportScale();
      e.currentTarget.textContent = `字号缩放 (${Math.round(next * 100)}%)`;
    });

    document.getElementById('exportOfflineBtn')?.addEventListener('click', () => exportOfflineSingleFile());

    const importInput = document.getElementById('importSlotImagesInput');
    const importBtn = document.getElementById('importAndExportBtn');
    if (importBtn && importInput) {
      importBtn.addEventListener('click', () => importInput.click());
      importInput.addEventListener('change', async () => {
        if (!importInput.files?.length || !window.CoursewareAtmo) return;
        const origText = importBtn.textContent;
        importBtn.textContent = '正在压缩内嵌...';
        importBtn.disabled = true;
        try {
          const count = await window.CoursewareAtmo.importFilesAndBake(importInput.files);
          if (!count) importBtn.textContent = '没有匹配图位的图片，未导出';
          else if (exportOfflineSingleFile() !== false) importBtn.textContent = `✓ 已内嵌 ${count} 张并导出`;
          else importBtn.textContent = '请补齐本地配图';
        } catch (error) {
          importBtn.textContent = '导入失败，请检查图片文件';
        } finally {
          importInput.value = '';
          setTimeout(() => { importBtn.textContent = origText; importBtn.disabled = false; }, 2400);
        }
      });
    }

    /* Full-Screen 16:9 Slide Sorter */
    if (sorterModal) {
      const gridEl = sorterModal.querySelector('#sorterThumbGrid');
      const saveBanner = sorterModal.querySelector('#sorterSaveBanner');
      const exitGuard = sorterModal.querySelector('#sorterExitGuard');
      const savedToast = sorterModal.querySelector('#sorterSavedToast');
      let draftOrder = [];
      let selectedId = null;
      let dragSourceId = null;
      const pending = new Map(), deleted = [];
      let pendingJump = null, unsavedPages = false, serial = 0;
      const lookup = id => pending.get(id) || slideMap.get(id);
      const control = id => sorterModal.querySelector('#'+id);
      const clearDraft = () => {
        pending.clear(); deleted.length=0; pendingJump=null; draftOrder=[...committedOrder]; selectedId=currentSlideId;
      };
      window.addEventListener('beforeunload',e=>{
        if(unsavedPages || (!sorterModal.hidden && isDirty())){e.preventDefault();e.returnValue='';}
      });
      document.addEventListener('cw:filesaved',()=>{unsavedPages=false;});
      function makePage(copy) {
        const source = initialById.get(selectedId) || pending.get(selectedId);
        let id;
        do {id='extra-'+(++serial);} while(lookup(id) || initialById.has(id));
        const p=copy?source.cloneNode(true):document.createElement('section');
        if(copy) {
          if(p.querySelector('script,iframe,[data-no-duplicate]') || p.hasAttribute('data-no-duplicate')){
            alert('此页包含独立脚本或限制复制的组件，请新建页。');return;
          }
          p.dataset.title=getSlideLabel(source,draftOrder.indexOf(selectedId))+' · 副本';
          // Keep references inside a duplicated SVG or label local to this slide.
          const ids=new Map();
          for(const el of [p,...p.querySelectorAll('[id]')])if(el.id){
            ids.set(el.id,id+'-'+el.id);el.id=ids.get(el.id);
          }
          for(const el of [p,...p.querySelectorAll('*')])for(const attr of [...el.attributes]){
            const key=attr.name, val=attr.value;
            if(['aria-labelledby','aria-describedby','aria-controls','for'].includes(key))
              attr.value=val.split(' ').map(k=>ids.get(k)||k).join(' ');
            else if(['href','xlink:href'].includes(key)&&val.startsWith('#')&&ids.has(val.slice(1)))
              attr.value='#'+ids.get(val.slice(1));
            else if(val.includes('url(#'))attr.value=val.replace(/url\(#([^)]+)\)/g,(m,k)=>ids.has(k)?'url(#'+ids.get(k)+')':m);
          }
        } else {
          const title=prompt('请输入新页标题','课堂补充');
          if(!title?.trim())return;
          p.className='slide-card';p.dataset.title=title.trim();
          p.innerHTML='<div class="slide-stage-shell"><header class="slide-head-bar"><h2 class="slide-title-compact"></h2></header><div class="slide-body-fill"><p></p></div></div>';
          p.querySelector('h2').textContent=p.dataset.title;
          const body=prompt('请输入补充文字','');
          if(body===null)return;
          p.querySelector('p').textContent=body || (document.getElementById('juniorEditBtn')?'点击编辑后输入正文':'');
        }
        p.dataset.slideId=id;p.dataset.hiddenSlide='false';p.classList.remove('is-active');
        delete p.dataset.defaultOrder;
        pending.set(id,p);draftOrder.splice(draftOrder.indexOf(selectedId)+1,0,id);
        selectedId=id;refreshSelection();
      }
      function refreshSelection() {
        exitGuard.hidden=true;pendingJump=null;renderGrid();updateSavePromptUI();
        gridEl.querySelector('.is-selected')?.scrollIntoView?.({block:'nearest'});
      }
      function applyStructure() {
        const keep=new Set(draftOrder);
        if(!draftOrder.some(id=>!hiddenIds.has(id)))return false;
        for(const [id,el] of slideMap)if(!keep.has(id)){
          unsavedPages=true;
          el.querySelectorAll('video,audio').forEach(m=>m.pause());
          window.CoursewareAtmo?.unmount(el);
          for(let i=patches.length-1;i>=0;i--)if(el.contains(patches[i]))patches.splice(i,1);
          document.dispatchEvent(new CustomEvent('cw:remove',{detail:{page:el}}));
          el.remove();initialById.get(id)?.remove();
          slideMap.delete(id);initialById.delete(id);hiddenIds.delete(id);
          defaultOrder.splice(defaultOrder.indexOf(id),1);
        }
        for(const id of draftOrder)if(!slideMap.has(id)){
          unsavedPages=true;
          const clean=pending.get(id), page=clean.cloneNode(true);
          originalStage.append(clean);initialById.set(id,clean);stageContainer.append(page);
          defaultOrder.push(id);slideMap.set(id,page);
          document.dispatchEvent(new CustomEvent('cw:insert',{detail:{page,clean}}));
          page.querySelectorAll('video[data-motion-window]').forEach(v=>{patches.push(v);registerPatch(v);});
          bindSlide(page);page.querySelectorAll('[data-toggle-audio]').forEach(bindAudio);
          window.CoursewareAtmo?.mount(page);
        }
        if(unsavedPages)defaultOrder.forEach((id,i)=>{initialById.get(id).dataset.defaultOrder=String(i);});
        return true;
      }
      control('pgNew').onclick=()=>makePage(false);
      control('pgCopy').onclick=()=>makePage(true);
      control('pgDelete').onclick=()=>{
        const i=draftOrder.indexOf(selectedId);
        if(i<0 || !draftOrder.some(id=>id!==selectedId&&!hiddenIds.has(id)))return;
        deleted.push([i,selectedId]);draftOrder.splice(i,1);
        selectedId=draftOrder[Math.min(i,draftOrder.length-1)];refreshSelection();
      };
      control('pgUndo').onclick=()=>{
        if(!deleted.length)return;
        const [i,id]=deleted.pop();draftOrder.splice(i,0,id);selectedId=id;refreshSelection();
      };
      control('pgJump').onclick=()=>{
        if(hiddenIds.has(selectedId))return;
        if(isDirty()){pendingJump=selectedId;exitGuard.hidden=false;return;}
        sorterModal.hidden=true;goToSlideId(selectedId);clearDraft();
      };

      const isDirty = () =>
        draftOrder.length !== committedOrder.length || draftOrder.some((id, i) => id !== committedOrder[i]);

      const syncThumbScales = () => {
        gridEl.querySelectorAll('.sorter-thumb-viewport').forEach((vp) => {
          const w = vp.clientWidth || 300;
          vp.style.setProperty('--thumb-scale', (w / 1920).toFixed(4));
        });
      };

      const updateSavePromptUI = () => {
        control('pgUndo').disabled=!deleted.length;
        control('pgJump').disabled=hiddenIds.has(selectedId);
        control('pgDelete').disabled=!draftOrder.some(id=>id!==selectedId&&!hiddenIds.has(id));
        const dirty = isDirty();
        saveBanner.hidden = !dirty;
        if (dirty) savedToast.hidden = true;
      };

      const buildSanitizedThumbClone = (slideEl) => {
        const wrap = document.createElement('div');
        wrap.className = 'sorter-thumb-stage-clone';
        const clone = (initialById.get(slideEl.dataset.slideId) || slideEl).cloneNode(true);
        clone.setAttribute('inert', '');
        clone.removeAttribute('data-note');
        const hosts=slideEl.querySelectorAll('[data-img-slot]');
        clone.querySelectorAll('[data-img-slot]').forEach((host,i) => {
          const live = hosts[i];
          const image = live?.querySelector(':scope > .slot-img-layer');
          if (image) {
            host.classList.add('has-slot-image');
            host.appendChild(image.cloneNode(true));
          }
        });
        clone.removeAttribute('id');
        clone.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
        clone.querySelectorAll('.atmo-canvas, video, audio').forEach((m) => m.remove());
        wrap.appendChild(clone);
        return wrap;
      };

      const moveItem = (fromIdx, toIdx) => {
        if (fromIdx < 0 || toIdx < 0 || fromIdx >= draftOrder.length || toIdx >= draftOrder.length || fromIdx === toIdx) return;
        const [moved] = draftOrder.splice(fromIdx, 1);
        draftOrder.splice(toIdx, 0, moved);
        exitGuard.hidden = true;
        renderGrid();
        updateSavePromptUI();
      };

      const renderGrid = () => {
        gridEl.innerHTML = '';
        draftOrder.forEach((id, idx) => {
          const slideEl = lookup(id);
          const hidden = hiddenIds.has(id);
          const card = document.createElement('div');
          card.className = `sorter-thumb-card${id === selectedId ? ' is-selected' : ''}${hidden ? ' is-hidden-thumb' : ''}`;
          card.dataset.slideId = id;

          const vp = document.createElement('div');
          vp.className = 'sorter-thumb-viewport';
          vp.appendChild(buildSanitizedThumbClone(slideEl));

          const footer = document.createElement('div');
          footer.className = 'sorter-thumb-footer';
          footer.innerHTML = `
            <div class="sorter-thumb-meta">
              <span class="sorter-num-badge">${hidden ? `${idx + 1}·藏` : idx + 1}</span>
              <span class="sorter-thumb-title"></span>
            </div>
            <div class="sorter-move-btns">
              <button type="button" class="sorter-mini-move" data-move="-1" title="前移一页" ${idx === 0 ? 'disabled' : ''}>←</button>
              <button type="button" class="sorter-mini-move" data-move="1" title="后移一页" ${idx === draftOrder.length - 1 ? 'disabled' : ''}>→</button>
            </div>`;
          footer.querySelector('.sorter-thumb-title').textContent = getSlideLabel(slideEl, idx);

          footer.querySelectorAll('[data-move]').forEach((btn) => {
            btn.addEventListener('pointerdown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              selectedId = id;
              moveItem(idx, idx + Number(btn.dataset.move));
            });
          });

          let sx = 0, sy = 0, dragging = false;
          card.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button')) return;
            selectedId = id; dragSourceId = id; sx = e.clientX; sy = e.clientY; dragging = false;
            card.setPointerCapture(e.pointerId);
          });
          card.addEventListener('pointermove', (e) => {
            if (dragSourceId !== id) return;
            if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) dragging = true;
            if (!dragging) return;
            gridEl.querySelectorAll('.sorter-thumb-card').forEach((c) => c.classList.remove('is-drag-over'));
            const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest('.sorter-thumb-card');
            if (hit && hit.dataset.slideId !== id) hit.classList.add('is-drag-over');
          });
          card.addEventListener('pointerup', (e) => {
            if (dragSourceId !== id) return;
            gridEl.querySelectorAll('.sorter-thumb-card').forEach((c) => c.classList.remove('is-drag-over'));
            if (dragging) {
              const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest('.sorter-thumb-card');
              if (hit && hit.dataset.slideId && hit.dataset.slideId !== id) {
                moveItem(draftOrder.indexOf(id), draftOrder.indexOf(hit.dataset.slideId));
              } else refreshSelection();
            } else refreshSelection();
            dragSourceId = null; dragging = false;
          });
          card.addEventListener('pointercancel', () => { dragSourceId = null; dragging = false; });

          card.append(vp, footer);
          gridEl.appendChild(card);
        });
        requestAnimationFrame(syncThumbScales);
      };

      const openSorter = () => {
        if (settingsPopover) settingsPopover.hidden = true;
        clearDraft();
        exitGuard.hidden = true; savedToast.hidden = true;
        sorterModal.hidden = false;
        gridEl.tabIndex=-1;gridEl.focus({preventScroll:true});
        refreshSelection();
      };

      const requestClose = () => {
        if (isDirty()) { exitGuard.hidden = false; return; }
        clearDraft(); sorterModal.hidden = true;
      };

      const saveDraft = (closeAfter) => {
        if(!applyStructure())return;
        commitNewSlideOrder(draftOrder);
        const target=pendingJump || (slideMap.has(currentSlideId)?currentSlideId:getVisibleIds()[0]);
        pending.clear();deleted.length=0;pendingJump=null;
        goToSlideId(target);
        exitGuard.hidden = true;
        updateSavePromptUI();
        if (closeAfter) sorterModal.hidden = true;
        else { savedToast.hidden = false; renderGrid(); }
      };

      document.getElementById('openSlideSorterBtn')?.addEventListener('click', openSorter);
      sorterModal.querySelector('#sorterCloseBtn')?.addEventListener('click', requestClose);
      sorterModal.querySelector('#sorterCommitSaveBtn')?.addEventListener('click', () => saveDraft(false));
      sorterModal.querySelector('#sorterDiscardDraftBtn')?.addEventListener('click', () => {
        clearDraft(); exitGuard.hidden = true; renderGrid(); updateSavePromptUI();
      });
      sorterModal.querySelector('#sorterResetDefaultBtn')?.addEventListener('click', () => {
        clearDraft(); draftOrder = [...defaultOrder]; exitGuard.hidden = true; renderGrid(); updateSavePromptUI();
      });
      sorterModal.querySelector('#guardSaveAndExitBtn')?.addEventListener('click', () => saveDraft(true));
      sorterModal.querySelector('#guardDiscardAndExitBtn')?.addEventListener('click', () => {
        const target=pendingJump;
        clearDraft();exitGuard.hidden=true;sorterModal.hidden=true;
        if(target&&slideMap.has(target))goToSlideId(target);
      });
      sorterModal.querySelector('#guardCancelExitBtn')?.addEventListener('click', () => { exitGuard.hidden = true; });
      window.addEventListener('resize', () => { if (!sorterModal.hidden) syncThumbScales(); });
      document.addEventListener('keydown', (e) => {
        if(sorterModal.hidden || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey)return;
        if(e.key==='Escape'||e.key==='g'){e.preventDefault();requestClose();return;}
        if(!exitGuard.hidden)return;
        if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();control('pgJump').click();return;}
        const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];
        if(dir){e.preventDefault();selectedId=draftOrder[draftOrder.indexOf(selectedId)+dir]||selectedId;refreshSelection();}
        if(e.key==='Delete'&&!e.repeat){e.preventDefault();control('pgDelete').click();}
      });
    }

    /* Presentation controls share the same reveal order as the HUD. */
    const editing = () => document.body.classList.contains('junior-editing');
    installClassTools({stage:stageContainer, active:()=>currentSlideId, visible:getVisibleIds,
      goto:goToSlideId, jump:goVisibleDelta, editing, sorter:sorterModal, settings:settingsPopover, notes:noteDrawer});
    const inControl = el => el.isContentEditable ||
      el.closest('input, textarea, select, video, audio, [role="textbox"], [role="slider"], [contenteditable]:not([contenteditable="false"])');
    const forwardKeys = ['ArrowRight', 'ArrowDown', 'PageDown', 'MediaTrackNext'];
    const backKeys = ['ArrowLeft', 'ArrowUp', 'PageUp', 'MediaTrackPrevious', 'Backspace'];
    document.addEventListener('keydown', e => {
      const target = e.target instanceof Element ? e.target : document.body;
      if (!sorterModal.hidden || editing() || e.defaultPrevented || e.isComposing ||
          e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || inControl(target)) return;
      const key = e.key && e.key !== 'Unidentified' ? e.key : e.code;
      if (key === 'Escape') {
        settingsPopover.hidden = true;
        syncNoteDrawer();
        return;
      }
      const activate = [' ', 'Space', 'Spacebar', 'Enter'].includes(key);
      if (activate && target.closest('button, [role="button"], .kw-token, summary, a[href]')) {
        if (e.repeat) e.preventDefault();
        return;
      }
      let action;
      if (activate || forwardKeys.includes(key)) action = stepForward;
      else if (backKeys.includes(key)) action = stepBackward;
      else if (key === 'f' || key === 'F') action = toggleFullscreen;
      else if (key === 'n' || key === 'N') action = toggleNotes;
      if (!action) return;
      e.preventDefault();
      if (!e.repeat) action();
    });

    // Prefer pointer events on touchscreens. Never handle the same gesture twice.
    let swipe = null;
    let suppressClickUntil = 0;
    const cancelSwipe = () => { swipe = null; };
    const canSwipe = () => sorterModal.hidden && settingsPopover.hidden && !editing() &&
      (window.visualViewport?.scale || 1) <= 1;
    function beginSwipe(e, point, id) {
      if (!canSwipe() || e.defaultPrevented || inControl(e.target) ||
          e.target.closest('[data-no-swipe], [draggable="true"], a[href], button:not([data-step]), .kw-token')) return;
      swipe = { id, x: point.clientX, y: point.clientY };
    }
    function finishSwipe(e, point, id) {
      const start = swipe;
      cancelSwipe();
      if (!start || start.id !== id || !canSwipe() || e.defaultPrevented) return;
      const dx = point.clientX - start.x;
      const dy = point.clientY - start.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (e.cancelable) e.preventDefault();
      suppressClickUntil = performance.now() + 500;
      if (dx > 0) stepForward(); else stepBackward();
    }
    // A swipe starting on a reveal must not also toggle it on release.
    stageContainer.addEventListener('click', e => {
      if (!e.detail || performance.now() >= suppressClickUntil) return;
      suppressClickUntil = 0;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    if (window.PointerEvent) {
      document.addEventListener('pointerdown', e => {
        suppressClickUntil = 0;
        if (swipe || !e.isPrimary) {
          cancelSwipe();
          return;
        }
        if (e.button === 0 && (e.pointerType === 'touch' || e.pointerType === 'pen') &&
            stageContainer.contains(e.target)) beginSwipe(e, e, e.pointerId);
      }, true);
      document.addEventListener('pointerup', e => finishSwipe(e, e, e.pointerId), true);
      document.addEventListener('pointercancel', cancelSwipe, true);
    } else {
      document.addEventListener('touchstart', e => {
        cancelSwipe();
        suppressClickUntil = 0;
        if (e.touches.length === 1 && stageContainer.contains(e.target)) {
          beginSwipe(e, e.touches[0], e.touches[0].identifier);
        }
      }, { capture: true, passive: true });
      document.addEventListener('touchcancel', cancelSwipe, true);
      document.addEventListener('touchend', e => {
        if (e.touches.length || e.changedTouches.length !== 1) return cancelSwipe();
        finishSwipe(e, e.changedTouches[0], e.changedTouches[0].identifier);
      }, { passive: false });
    }
    window.addEventListener('blur', cancelSwipe);
    document.addEventListener('cw:slidechange', cancelSwipe);

    // Reflect restored visibility in the DOM as well as the local storage cache.
    committedOrder.forEach(id => {
      slideMap.get(id).dataset.hiddenSlide = String(hiddenIds.has(id));
    });
    goToSlideId(currentSlideId);
    window.CoursewareDeck = {
      syncEditedSteps: syncStepDots, resetClassroom, goToSlideId, goVisibleDelta,
      stepForward, stepBackward, toggleSlideHidden, commitNewSlideOrder,
      isStatic: isStaticMode, isEditing: isEditingMode, sound: cwSound
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootCourseware);
  else bootCourseware();
})();
