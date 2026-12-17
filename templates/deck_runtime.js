/* ==========================================================================
   4K Classroom Courseware Runtime Controller
   Includes: Calibrated 4K Scaling, Step/Tap Anti-Spoiler Engine, Inline Gloss
   & Audio Recitation, Eye-Icon Slide Hiding, Full-Screen 16:9 Thumbnail Sorter
   with Save Guard, and Clean Single-File Offline HTML Exporter.
   ========================================================================== */
(function () {
  const SVG_EYE_OPEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const SVG_EYE_CLOSED = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10c2.5 3.8 5.7 5.7 9 5.7s6.5-1.9 9-5.7"/><path d="M6.2 13.3 4.5 16M10 15.2 9.2 18.3M14 15.2l.8 3.1M17.8 13.3 19.5 16"/></svg>';

  let userFontScale = Number(localStorage.getItem('cw_user_scale') || '1') || 1;
  function updateViewportScale() {
    const effH = Math.min(window.innerHeight || 960, (window.innerWidth || 1707) * 0.5625);
    const finalScale = Math.max(0.58, effH / 960) * userFontScale;
    document.documentElement.style.setProperty('--scale', finalScale.toFixed(4));
  }

  function exportOfflineSingleFile(filename) {
    const outName = filename || `${(document.title || 'courseware').replace(/[\\/:*?"<>|]/g, '_')}.html`;
    const cloneDoc = document.documentElement.cloneNode(true);
    cloneDoc.querySelectorAll('#slideSorterModal, #settingsPopover, #teacherNoteDrawer').forEach((el) => el.setAttribute('hidden', ''));
    cloneDoc.querySelectorAll('.atmo-canvas, .slot-img-layer').forEach((el) => el.remove());
    cloneDoc.querySelectorAll('.has-slot-image').forEach((el) => el.classList.remove('has-slot-image'));
    const sorterGrid = cloneDoc.querySelector('#sorterThumbGrid');
    if (sorterGrid) sorterGrid.innerHTML = '';
    const outline = cloneDoc.querySelector('#outlineContainer');
    if (outline) outline.innerHTML = '';
    const html = '<!DOCTYPE html>\n' + cloneDoc.outerHTML;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2500);
  }
  window.exportOfflineSingleFile = exportOfflineSingleFile;

  function bootCourseware() {
    updateViewportScale();
    window.addEventListener('resize', updateViewportScale);

    if (window.CoursewareAtmo) window.CoursewareAtmo.init();

    const stageContainer = document.getElementById('stageWrap');
    const outlineContainer = document.getElementById('outlineContainer');
    const pageCounterEl = document.getElementById('hudPageCounter');
    const settingsPopover = document.getElementById('settingsPopover');
    const noteDrawer = document.getElementById('teacherNoteDrawer');
    const sorterModal = document.getElementById('slideSorterModal');
    if (!stageContainer) return;

    const deckKey = document.body.dataset.deckId || document.title || 'courseware';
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

    let committedOrder = initialSlides.map((el) => el.dataset.slideId);
    try {
      const savedOrder = JSON.parse(localStorage.getItem(ORDER_KEY) || 'null');
      if (Array.isArray(savedOrder) && savedOrder.length === slideMap.size && savedOrder.every((id) => slideMap.has(id))) {
        committedOrder = savedOrder;
      }
    } catch {}

    const applyOrderToDom = (orderIds) => {
      orderIds.forEach((id) => {
        const el = slideMap.get(id);
        if (el) stageContainer.appendChild(el);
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

    const getOrderedSteps = (slideEl) =>
      Array.from(slideEl.querySelectorAll('[data-step]'))
        .sort((a, b) => (Number(a.dataset.step) || 0) - (Number(b.dataset.step) || 0));

    const syncStepDots = (slideEl) => {
      const strip = slideEl.querySelector('[data-step-dots]');
      const steps = getOrderedSteps(slideEl);
      steps.forEach((el) => el.setAttribute('aria-expanded', String(el.classList.contains('is-step-shown'))));
      if (!strip) return;
      strip.innerHTML = steps
        .map((el) => `<span class="step-dot${el.classList.contains('is-step-shown') ? ' is-done' : ''}"></span>`)
        .join('');
    };

    slideMap.forEach((slideEl) => {
      getOrderedSteps(slideEl).forEach((stepEl) => {
        const toggle = (e) => {
          if (e.target.closest('.kw-token, a, input, button:not(.reveal-slot):not(.pron-card-compact):not(.classic-trans-box)')) return;
          stepEl.classList.toggle('is-step-shown');
          syncStepDots(slideEl);
        };
        stepEl.addEventListener('click', toggle);
        stepEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); }
        });
      });

      slideEl.querySelectorAll('.kw-token').forEach((tok) => {
        tok.addEventListener('click', (e) => { e.stopPropagation(); tok.classList.toggle('is-open'); });
        tok.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); tok.classList.toggle('is-open'); }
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
    });

    /* Cross-page audio & speechSynthesis fallback */
    const globalAudio = document.getElementById('globalAudio');
    let synthSpeaking = false;
    const syncAudioButtons = (playing) => {
      document.querySelectorAll('[data-toggle-audio]').forEach((b) => {
        b.classList.toggle('is-active', playing);
        b.setAttribute('aria-pressed', String(playing));
      });
    };
    document.querySelectorAll('[data-toggle-audio]').forEach((btn) => {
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
    });
    if (globalAudio) {
      globalAudio.addEventListener('ended', () => syncAudioButtons(false));
      globalAudio.addEventListener('pause', () => syncAudioButtons(false));
    }

    const getSlideLabel = (slideEl, fallbackIdx) =>
      slideEl?.dataset.title ||
      slideEl?.querySelector('.slide-question-title, .slide-title-compact, h1, h2')?.textContent?.trim() ||
      `第 ${fallbackIdx + 1} 页`;

    const syncNoteDrawer = () => {
      if (!noteDrawer) return;
      const cur = slideMap.get(currentSlideId);
      const note = cur?.dataset.note || '本页暂无额外教师串词备注。';
      noteDrawer.textContent = `【教师备注】${note}`;
    };

    const renderOutlineAndCounter = () => {
      const visibleIds = getVisibleIds();
      const visPos = visibleIds.indexOf(currentSlideId);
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
      committedOrder.forEach((sid) => slideMap.get(sid).classList.toggle('is-active', sid === id));
      currentSlideId = id;
      stageContainer.scrollTop = 0;
      renderOutlineAndCounter();
      if (window.CoursewareAtmo) requestAnimationFrame(() => window.CoursewareAtmo.refreshActiveSlide());
      document.dispatchEvent(new CustomEvent('cw:slidechange', { detail: { slideId: id, slideEl: slideMap.get(id) } }));
    };

    const goVisibleDelta = (delta) => {
      const visibleIds = getVisibleIds();
      const nextPos = visibleIds.indexOf(currentSlideId) + delta;
      if (nextPos >= 0 && nextPos < visibleIds.length) goToSlideId(visibleIds[nextPos]);
    };

    const stepForward = () => {
      const curSlide = slideMap.get(currentSlideId);
      const nextStep = getOrderedSteps(curSlide).find((el) => !el.classList.contains('is-step-shown'));
      if (nextStep) {
        nextStep.classList.add('is-step-shown');
        syncStepDots(curSlide);
        return;
      }
      goVisibleDelta(1);
    };

    const stepBackward = () => {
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
      if (!Array.isArray(newOrderIds) || newOrderIds.length !== slideMap.size) return;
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
    });
    document.getElementById('hudNoteBtn')?.addEventListener('click', () => {
      if (noteDrawer) noteDrawer.hidden = !noteDrawer.hidden;
    });

    const pureBtn = document.getElementById('pureSceneToggleBtn');
    const togglePureScene = () => {
      const on = document.body.classList.toggle('pure-scene-view');
      if (pureBtn) pureBtn.classList.toggle('is-active', on);
    };
    pureBtn?.addEventListener('click', togglePureScene);

    document.getElementById('resetDeckStepsBtn')?.addEventListener('click', () => {
      slideMap.forEach((s) => {
        s.querySelectorAll('.is-step-shown').forEach((el) => el.classList.remove('is-step-shown'));
        s.querySelectorAll('.kw-token.is-open').forEach((el) => el.classList.remove('is-open'));
        syncStepDots(s);
      });
    });

    document.getElementById('fontScaleCycleBtn')?.addEventListener('click', (e) => {
      const scales = [1, 1.08, 0.92];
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
        const count = await window.CoursewareAtmo.importFilesAndBake(importInput.files);
        importBtn.textContent = `✓ 已内嵌 ${count} 张并导出`;
        exportOfflineSingleFile();
        setTimeout(() => { importBtn.textContent = origText; importInput.value = ''; }, 2400);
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

      const isDirty = () =>
        draftOrder.length !== committedOrder.length || draftOrder.some((id, i) => id !== committedOrder[i]);

      const syncThumbScales = () => {
        gridEl.querySelectorAll('.sorter-thumb-viewport').forEach((vp) => {
          const w = vp.clientWidth || 300;
          vp.style.setProperty('--thumb-scale', (w / 1707).toFixed(4));
        });
      };

      const updateSavePromptUI = () => {
        const dirty = isDirty();
        saveBanner.hidden = !dirty;
        if (dirty) savedToast.hidden = true;
      };

      const buildSanitizedThumbClone = (slideEl) => {
        const wrap = document.createElement('div');
        wrap.className = 'sorter-thumb-stage-clone';
        const clone = slideEl.cloneNode(true);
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
          const slideEl = slideMap.get(id);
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
              } else renderGrid();
            } else renderGrid();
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
        draftOrder = [...committedOrder];
        selectedId = currentSlideId || draftOrder[0] || null;
        exitGuard.hidden = true; savedToast.hidden = true;
        sorterModal.hidden = false;
        renderGrid(); updateSavePromptUI();
      };

      const requestClose = () => {
        if (isDirty()) { exitGuard.hidden = false; return; }
        sorterModal.hidden = true;
      };

      const saveDraft = (closeAfter) => {
        commitNewSlideOrder(draftOrder);
        exitGuard.hidden = true;
        updateSavePromptUI();
        if (closeAfter) sorterModal.hidden = true;
        else { savedToast.hidden = false; renderGrid(); }
      };

      document.getElementById('openSlideSorterBtn')?.addEventListener('click', openSorter);
      sorterModal.querySelector('#sorterCloseBtn')?.addEventListener('click', requestClose);
      sorterModal.querySelector('#sorterCommitSaveBtn')?.addEventListener('click', () => saveDraft(false));
      sorterModal.querySelector('#sorterDiscardDraftBtn')?.addEventListener('click', () => {
        draftOrder = [...committedOrder]; exitGuard.hidden = true; renderGrid(); updateSavePromptUI();
      });
      sorterModal.querySelector('#sorterResetDefaultBtn')?.addEventListener('click', () => {
        draftOrder = [...defaultOrder]; exitGuard.hidden = true; renderGrid(); updateSavePromptUI();
      });
      sorterModal.querySelector('#guardSaveAndExitBtn')?.addEventListener('click', () => saveDraft(true));
      sorterModal.querySelector('#guardDiscardAndExitBtn')?.addEventListener('click', () => {
        exitGuard.hidden = true; sorterModal.hidden = true;
      });
      sorterModal.querySelector('#guardCancelExitBtn')?.addEventListener('click', () => { exitGuard.hidden = true; });
      window.addEventListener('resize', () => { if (!sorterModal.hidden) syncThumbScales(); });
      document.addEventListener('keydown', (e) => {
        if (!sorterModal.hidden && e.key === 'Escape') { e.preventDefault(); requestClose(); }
      });
    }

    /* Keyboard & Touch Swipe Navigation */
    document.addEventListener('keydown', (e) => {
      if (sorterModal && !sorterModal.hidden) return;
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.target.closest('button, [role="button"], .kw-token'))) {
        e.preventDefault(); stepForward();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault(); stepBackward();
      } else if (e.key === 'v' || e.key === 'V') {
        togglePureScene();
      } else if (e.key === 'n' || e.key === 'N') {
        if (noteDrawer) noteDrawer.hidden = !noteDrawer.hidden;
      }
    });

    let touchX = 0, touchY = 0;
    stageContainer.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }
    }, { passive: true });
    stageContainer.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX;
      const dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0) stepForward(); else stepBackward();
      }
    }, { passive: true });

    goToSlideId(currentSlideId);
    window.CoursewareDeck = { goToSlideId, stepForward, stepBackward, toggleSlideHidden, commitNewSlideOrder };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootCourseware);
  else bootCourseware();
})();
