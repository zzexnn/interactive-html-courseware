/* ==========================================================================
   HTML5 <canvas> Dynamic Atmospheric Stage Engine + Smart Image Slot Loader
   - Zero-SVG-bloat dynamic motion backdrops ("code-driven video" aesthetics)
   - Auto-probes ./images/<slot>.{png,jpg,jpeg,webp} with zero broken icons
   - One-click FileReader Base64 baking for standalone USB single-file export
   ========================================================================== */
(function () {
  const PRESETS = {
    'song-landscape': {
      ridges: [
        { y: 0.56, amp: 0.11, freq: 1.1, phase: 0.4, color: 'rgba(92, 134, 126, 0.34)' },
        { y: 0.68, amp: 0.13, freq: 1.6, phase: 1.9, color: 'rgba(46, 102, 92, 0.44)' },
        { y: 0.81, amp: 0.09, freq: 2.2, phase: 3.5, color: 'rgba(29, 78, 70, 0.52)' },
      ],
      mist: 'rgba(248, 246, 238, 0.42)',
      rays: 'rgba(255, 248, 226, 0.18)',
      particle: { kind: 'mote', count: 26, color: 'rgba(255, 252, 240, 0.55)', vx: 0.18, vy: -0.06 },
    },
    'song-dawn': {
      ridges: [
        { y: 0.60, amp: 0.10, freq: 1.3, phase: 0.8, color: 'rgba(116, 142, 118, 0.32)' },
        { y: 0.75, amp: 0.12, freq: 1.9, phase: 2.4, color: 'rgba(56, 104, 88, 0.45)' },
      ],
      mist: 'rgba(255, 244, 218, 0.46)',
      rays: 'rgba(252, 206, 116, 0.28)',
      particle: { kind: 'mote', count: 30, color: 'rgba(255, 236, 178, 0.68)', vx: 0.22, vy: -0.10 },
    },
    'song-dusk': {
      ridges: [
        { y: 0.54, amp: 0.12, freq: 1.2, phase: 1.2, color: 'rgba(58, 82, 104, 0.48)' },
        { y: 0.70, amp: 0.13, freq: 1.8, phase: 2.9, color: 'rgba(26, 42, 58, 0.68)' },
        { y: 0.84, amp: 0.08, freq: 2.5, phase: 4.1, color: 'rgba(14, 24, 36, 0.82)' },
      ],
      mist: 'rgba(148, 174, 198, 0.20)',
      rays: null,
      particle: { kind: 'mote', count: 24, color: 'rgba(210, 228, 245, 0.48)', vx: -0.15, vy: 0.04 },
    },
    'season-spring': {
      ridges: [{ y: 0.74, amp: 0.09, freq: 1.5, phase: 0.5, color: 'rgba(118, 164, 136, 0.30)' }],
      mist: 'rgba(255, 245, 246, 0.36)',
      rays: 'rgba(255, 228, 232, 0.22)',
      particle: { kind: 'petal', count: 22, color: 'rgba(232, 138, 156, 0.62)', vx: 0.32, vy: 0.38 },
    },
    'season-summer': {
      ridges: [{ y: 0.72, amp: 0.11, freq: 1.7, phase: 1.4, color: 'rgba(38, 112, 82, 0.36)' }],
      mist: 'rgba(226, 246, 234, 0.28)',
      rays: 'rgba(218, 250, 205, 0.24)',
      particle: { kind: 'bokeh', count: 18, color: 'rgba(235, 255, 215, 0.36)', vx: 0.10, vy: -0.08 },
    },
    'season-autumn': {
      ridges: [{ y: 0.73, amp: 0.10, freq: 1.4, phase: 2.2, color: 'rgba(168, 112, 54, 0.32)' }],
      mist: 'rgba(255, 244, 224, 0.30)',
      rays: 'rgba(250, 204, 128, 0.22)',
      particle: { kind: 'petal', count: 20, color: 'rgba(214, 126, 44, 0.58)', vx: 0.36, vy: 0.28 },
    },
    'season-winter': {
      ridges: [
        { y: 0.68, amp: 0.10, freq: 1.3, phase: 0.9, color: 'rgba(120, 146, 168, 0.32)' },
        { y: 0.82, amp: 0.07, freq: 2.1, phase: 3.0, color: 'rgba(78, 104, 126, 0.40)' },
      ],
      mist: 'rgba(244, 249, 253, 0.42)',
      rays: null,
      particle: { kind: 'snow', count: 28, color: 'rgba(255, 255, 255, 0.78)', vx: 0.14, vy: 0.34 },
    },
    'frost-moon': {
      ridges: [
        { y: 0.64, amp: 0.09, freq: 1.2, phase: 1.7, color: 'rgba(54, 78, 98, 0.45)' },
        { y: 0.80, amp: 0.06, freq: 2.0, phase: 3.4, color: 'rgba(28, 46, 64, 0.62)' },
      ],
      mist: 'rgba(220, 234, 246, 0.26)',
      moon: true,
      particle: { kind: 'snow', count: 30, color: 'rgba(245, 250, 255, 0.72)', vx: 0.12, vy: 0.28 },
    },
    'red-monument': {
      ridges: [
        { y: 0.64, amp: 0.13, freq: 1.4, phase: 0.6, color: 'rgba(98, 32, 24, 0.52)' },
        { y: 0.79, amp: 0.11, freq: 2.0, phase: 2.3, color: 'rgba(38, 18, 16, 0.78)' },
      ],
      mist: 'rgba(218, 92, 48, 0.20)',
      rays: 'rgba(246, 182, 92, 0.24)',
      particle: { kind: 'ember', count: 32, color: 'rgba(255, 196, 98, 0.72)', vx: 0.18, vy: -0.46 },
    },
    'warm-cinema': {
      ridges: [],
      mist: 'rgba(248, 228, 196, 0.26)',
      rays: 'rgba(252, 214, 148, 0.26)',
      particle: { kind: 'bokeh', count: 22, color: 'rgba(255, 236, 196, 0.42)', vx: 0.09, vy: -0.07 },
    },
    'stark-woodcut': {
      ridges: [{ y: 0.76, amp: 0.08, freq: 1.8, phase: 1.1, color: 'rgba(52, 48, 44, 0.34)' }],
      mist: 'rgba(210, 204, 194, 0.24)',
      rays: 'rgba(255, 250, 240, 0.16)',
      particle: { kind: 'mote', count: 18, color: 'rgba(70, 64, 58, 0.28)', vx: 0.16, vy: 0.05 },
    },
    'modern-blueprint': {
      ridges: [],
      blueprint: true,
      particle: { kind: 'mote', count: 22, color: 'rgba(25, 110, 162, 0.36)', vx: 0.14, vy: -0.08 },
    },
  };

  function ridgeHeight(nx, freq, phase, t) {
    return (
      Math.sin(nx * Math.PI * 2 * freq + phase + t * 0.08) * 0.55 +
      Math.sin(nx * Math.PI * 4.3 * freq - phase * 0.7) * 0.28 +
      Math.cos(nx * Math.PI * 7.1 * freq + phase * 1.3) * 0.17
    );
  }

  const instances = [];

  function createAtmoInstance(host) {
    const presetName = host.dataset.atmo || 'song-landscape';
    const cfg = PRESETS[presetName] || PRESETS['song-landscape'];
    let canvas = host.querySelector(':scope > .atmo-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'atmo-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      host.prepend(canvas);
    }
    const ctx = canvas.getContext('2d');
    const pCfg = cfg.particle || { kind: 'mote', count: 16, color: 'rgba(255,255,255,0.4)', vx: 0.1, vy: -0.05 };
    const particles = Array.from({ length: pCfg.count }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 61 + 17) % 100) / 100,
      r: pCfg.kind === 'bokeh' ? 10 + (i % 5) * 7 : 2.2 + (i % 4) * 1.3,
      rot: (i * 1.1) % 6.28,
      spd: 0.65 + (i % 5) * 0.18,
    }));

    let w = 0, h = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      const nw = Math.max(320, Math.min(1280, Math.round(rect.width || 960)));
      const nh = Math.max(180, Math.min(720, Math.round(rect.height || 540)));
      if (nw !== w || nh !== h) { w = canvas.width = nw; h = canvas.height = nh; }
    };

    const draw = (timeMs) => {
      if (!ctx) return;
      if (!w || !h) resize();
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, w, h);

      if (cfg.rays) {
        ctx.save();
        for (let i = 0; i < 3; i++) {
          const swing = Math.sin(t * 0.35 + i * 1.4) * w * 0.04;
          const x0 = w * (0.18 + i * 0.22) + swing;
          const grad = ctx.createLinearGradient(x0, 0, x0 + w * 0.28, h * 0.92);
          grad.addColorStop(0, cfg.rays);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(x0 - w * 0.06, 0);
          ctx.lineTo(x0 + w * 0.11, 0);
          ctx.lineTo(x0 + w * 0.42, h);
          ctx.lineTo(x0 + w * 0.14, h);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      if (cfg.moon) {
        const mx = w * 0.74, my = h * 0.24, mr = Math.min(w, h) * 0.075;
        const mg = ctx.createRadialGradient(mx, my, mr * 0.2, mx, my, mr * 3.2);
        mg.addColorStop(0, 'rgba(255, 253, 245, 0.92)');
        mg.addColorStop(0.32, 'rgba(225, 238, 250, 0.42)');
        mg.addColorStop(1, 'rgba(225, 238, 250, 0)');
        ctx.fillStyle = mg;
        ctx.beginPath(); ctx.arc(mx, my, mr * 3.2, 0, Math.PI * 2); ctx.fill();
      }

      if (cfg.blueprint) {
        ctx.save();
        ctx.strokeStyle = 'rgba(23, 86, 130, 0.09)';
        ctx.lineWidth = 1;
        const step = Math.max(36, Math.round(w / 22));
        const ox = (t * 8) % step;
        for (let x = -step + ox; x < w + step; x += step) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = step * 0.5; y < h; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(23, 86, 130, 0.16)';
        ctx.beginPath(); ctx.arc(w * 0.78, h * 0.26, Math.min(w, h) * 0.28, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      (cfg.ridges || []).forEach((rg, idx) => {
        ctx.save();
        const g = ctx.createLinearGradient(0, h * (rg.y - rg.amp), 0, h);
        g.addColorStop(0, rg.color);
        g.addColorStop(1, 'rgba(255,255,255,0.02)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, h);
        const segs = 48;
        for (let s = 0; s <= segs; s++) {
          const nx = s / segs;
          const dy = ridgeHeight(nx, rg.freq, rg.phase, t * (0.6 + idx * 0.2)) * h * rg.amp;
          ctx.lineTo(nx * w, h * rg.y + dy);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      if (cfg.mist) {
        for (let m = 0; m < 2; m++) {
          const my = h * (0.52 + m * 0.2) + Math.sin(t * 0.4 + m * 2) * h * 0.025;
          const mg = ctx.createLinearGradient(0, my - h * 0.14, 0, my + h * 0.14);
          mg.addColorStop(0, 'rgba(255,255,255,0)');
          mg.addColorStop(0.5, cfg.mist);
          mg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = mg;
          ctx.fillRect(0, my - h * 0.14, w, h * 0.28);
        }
      }

      ctx.save();
      ctx.fillStyle = pCfg.color;
      particles.forEach((p, i) => {
        const px = ((p.x * w + t * 24 * pCfg.vx * p.spd) % w + w) % w;
        const py = ((p.y * h + t * 24 * pCfg.vy * p.spd + Math.sin(t + i) * 6) % h + h) % h;
        if (pCfg.kind === 'petal') {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(p.rot + t * 0.7);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.6, p.r * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();
    };

    const slideCard = host.closest('.slide-card');
    return { host, slideCard, resize, draw };
  }

  /* ---------------- Smart Image Slot Loader & Offline Baker ---------------- */
  const EXT_CANDIDATES = ['png', 'jpg', 'jpeg', 'webp'];

  function getEmbeddedStore() {
    if (window.__EMBEDDED_SLOT_MAP) return window.__EMBEDDED_SLOT_MAP;
    let map = {};
    const tag = document.getElementById('embeddedImagesData');
    if (tag && tag.textContent.trim()) {
      try { map = JSON.parse(tag.textContent); } catch {}
    }
    window.__EMBEDDED_SLOT_MAP = map;
    return map;
  }

  function applyImageToHost(host, url) {
    url=host.dataset.cwPicture || url;
    let layer = host.querySelector(':scope > .slot-img-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'slot-img-layer';
      layer.setAttribute('aria-hidden', 'true');
      host.appendChild(layer);
    }
    layer.style.backgroundImage = `url("${url}")`;
    host.classList.add('has-slot-image');
  }

  function probeLocalSlotImage(host, slotName) {
    const store = getEmbeddedStore();
    if (host.dataset.cwPicture || store[slotName]) {
      applyImageToHost(host, store[slotName]);
      return;
    }
    const candidates = [];
    if (host.dataset.imgFile) candidates.push(`./images/${host.dataset.imgFile}`);
    EXT_CANDIDATES.forEach((ext) => candidates.push(`./images/${slotName}.${ext}`));

    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) return;
      const candidateUrl = candidates[idx++];
      const img = new Image();
      img.onload = () => applyImageToHost(host, store[slotName] || candidateUrl);
      img.onerror = tryNext;
      img.src = candidateUrl;
    };
    tryNext();
  }

  function normalizeStem(filename) {
    return filename
      .replace(/\.[^.]+$/, '')
      .trim()
      .replace(/\s*\(\d+\)$/, '')
      .toLowerCase();
  }

  function compressImageFileToDataUri(file, maxEdge = 1920, quality = 0.86) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error(file.name));
        img.onload = () => {
          try {
          const nw = img.naturalWidth || 1280, nh = img.naturalHeight || 720;
          const scale = Math.min(1, maxEdge / Math.max(nw, nh));
          const cw = Math.round(nw * scale), ch = Math.round(nh * scale);
          const c = document.createElement('canvas');
          c.width = cw; c.height = ch;
          const cctx = c.getContext('2d');
          cctx.fillStyle = '#F6F3EB';
          cctx.fillRect(0, 0, cw, ch);
          cctx.drawImage(img, 0, 0, cw, ch);
          resolve(c.toDataURL('image/jpeg', quality));
          } catch (error) { reject(error); }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function importFilesAndBake(fileList) {
    if (!fileList || !fileList.length) return 0;
    const store = getEmbeddedStore();
    const slotHosts = Array.from(document.querySelectorAll('#stageWrap [data-img-slot]:not([data-cw-picture])'));
    const slotKeyLookup = new Map();
    slotHosts.forEach((h) => slotKeyLookup.set(h.dataset.imgSlot.toLowerCase(), h.dataset.imgSlot));

    const updates = new Map();
    for (const file of Array.from(fileList)) {
      const exact = file.name.replace(/\.[^.]+$/, '').trim().toLowerCase();
      const slot = slotKeyLookup.get(exact) || slotKeyLookup.get(normalizeStem(file.name));
      if (!slot || !/\.(?:png|jpe?g|webp)$/i.test(file.name)) continue;
      if (updates.has(slot)) throw Error('同一图位选择了多张图片');
      updates.set(slot, await compressImageFileToDataUri(file));
    }
    if (!updates.size) return 0;
    for (const [slot, dataUri] of updates) {
      store[slot] = dataUri;
      slotHosts.filter(h => h.dataset.imgSlot === slot).forEach(h => applyImageToHost(h, dataUri));
    }

    let tag = document.getElementById('embeddedImagesData');
    if (!tag) {
      tag = document.createElement('script');
      tag.id = 'embeddedImagesData';
      tag.type = 'application/json';
      document.body.appendChild(tag);
    }
    tag.textContent = JSON.stringify(store);
    return updates.size;
  }

  function mount(root) {
    root.querySelectorAll('[data-atmo]').forEach((host) => {
      const inst = createAtmoInstance(host);
      inst.resize();
      inst.draw(1200);
      instances.push(inst);
    });

    root.querySelectorAll('[data-img-slot]').forEach((host) => {
      if (host.dataset.imgSlot) probeLocalSlotImage(host, host.dataset.imgSlot);
    });
  }
  function initAtmosphereAndSlots() {
    mount(document);

    window.addEventListener('resize', () => {
      instances.forEach((inst) => {
        if (!inst.slideCard || inst.slideCard.classList.contains('is-active')) {
          inst.resize();
          inst.draw(performance.now());
        }
      });
    });

    const tick = (now) => {
      if (!document.hidden && !document.body.classList.contains('reduce-motion')) {
        instances.forEach((inst) => {
          if (!inst.slideCard || inst.slideCard.classList.contains('is-active')) {
            inst.draw(now);
          }
        });
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  window.CoursewareAtmo = {
    init: initAtmosphereAndSlots, mount,
    refreshPicture(host){
      host.classList.remove('has-slot-image');
      host.querySelector(':scope > .slot-img-layer')?.remove();
      probeLocalSlotImage(host,host.dataset.imgSlot);
    },
    unmount(slide) {
      for (let i=instances.length-1;i>=0;i--) if (instances[i].slideCard===slide) instances.splice(i,1);
    },
    importFilesAndBake,
    refreshActiveSlide() {
      const now = performance.now();
      instances.forEach((inst) => {
        if (!inst.slideCard || inst.slideCard.classList.contains('is-active')) {
          inst.resize();
          inst.draw(now);
        }
      });
    },
  };
})();
