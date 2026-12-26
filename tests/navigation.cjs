// Run with Node.js 22+, jsdom 29 and Python 3: node tests/navigation.cjs
// Optionally pass a compatible assembler path to exercise another build of the same fixture.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {JSDOM, VirtualConsole} = require('jsdom');

function assemble() {
  const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'navigation-'));
  try {
    fs.writeFileSync(path.join(dir, 'manifest.json'), '{"title":"放映测试","output_html":"deck.html"}');
    fs.writeFileSync(path.join(dir, 'slides_01_test.html'), `
      <section class="slide-card" data-title="读句" data-guided>
        <p>他排出九文大钱。</p>
        <div data-step="1" class="reveal-slot" role="button" tabindex="0">
          <span class="slot-cue">核对</span><span class="slot-content" data-answer>排</span>
        </div>
        <button data-step="2">对照</button>
        <div data-no-swipe>拖动区</div><input><video controls></video>
      </section>
      <section class="slide-card" data-title="回看"><p>回看</p></section>
      <section class="slide-card" data-title="结束"><p>结束</p></section>`);
    const args = process.argv.length > 2 ? process.argv.slice(2) : [path.join(__dirname, '../scripts/assemble_courseware.py')];
    execFileSync(process.env.PYTHON || 'python3', [...args, '--build-dir', dir, '--qa']);
    return fs.readFileSync(path.join(dir, 'dist/deck.html'), 'utf8');
  } finally { fs.rmSync(dir, {recursive:true, force:true}); }
}

async function test(html, legacy) {
  const errors = [];
  const virtualConsole = new VirtualConsole().on('jsdomError', err => errors.push(err.message));
  const {window:w} = new JSDOM(html, {
    runScripts:'dangerously', pretendToBeVisual:true, virtualConsole,
    beforeParse(win) {
      win.HTMLMediaElement.prototype.pause = () => {};
      if (legacy) win.PointerEvent = undefined;
    }
  });
  try {
    await new Promise(resolve => w.addEventListener('load', resolve));
    const d = w.document, $ = s => d.querySelector(s);
    const state = (id, steps) => {
      assert.equal($('#stageWrap .is-active.slide-card').dataset.slideId, id);
      assert.equal(d.querySelectorAll('#stageWrap .is-active.slide-card .is-step-shown').length, steps);
    };
    const fire = (el, type, props) => el.dispatchEvent(Object.assign(
      new w.Event(type, {bubbles:true, cancelable:true}), props));
    const key = (key, options={}, el=d.body) => el.dispatchEvent(
      new w.KeyboardEvent('keydown', {key, bubbles:true, cancelable:true, ...options}));
    const point = (x=100, y=100) => ({clientX:x, clientY:y, identifier:1,
      pointerId:1, button:0, isPrimary:true, pointerType:'touch'});
    const swipe = (el, dx, dy=0, mode='') => {
      if (legacy) {
        fire(el, 'touchstart', {touches:[point()]});
        if (mode === 'multi') fire(el, 'touchstart', {touches:[point(),point()]});
        if (mode === 'cancel') fire(el, 'touchcancel', {});
        fire(el, 'touchend', {touches:[], changedTouches:[point(100+dx,100+dy)]});
      } else {
        fire(el, 'pointerdown', point());
        if (mode === 'multi') fire(el, 'pointerdown', {...point(),pointerId:2,isPrimary:false});
        if (mode === 'cancel') fire(el, 'pointercancel', point());
        fire(el, 'pointerup', point(100+dx,100+dy));
      }
    };
    assert.deepEqual(errors, []);
    state('s0', 0);
    const first = $('[data-step="1"]');
    for (const s of ['input','video','[data-no-swipe]']) swipe($(s),100);
    swipe(first, 100, 0, 'multi');
    swipe(first, 100, 0, 'cancel');
    swipe(first, 80, 120);
    swipe(first, 18);
    key('PageDown', {}, $('input'));
    key('PageDown', {}, $('video'));
    key('ArrowRight', {ctrlKey:true});
    key('PageDown', {isComposing:true});
    state('s0', 0);
    key('Enter', {repeat:true}, first);
    state('s0', 0);
    swipe(first, 120);
    fire(first, 'click', {detail:1});
    state('s0', 1);
    swipe(first, -120);
    state('s0', 0);
    for (const [next,prev] of [['PageDown','PageUp'],['ArrowRight','ArrowLeft'],
      ['ArrowDown','ArrowUp'],['MediaTrackNext','MediaTrackPrevious'],[' ','Backspace'],['Enter','PageUp']]) {
      key(next);
      key(next,{repeat:true});
      state('s0', 1);
      key(prev);
      state('s0', 0);
    }
    w.CoursewareDeck.toggleSlideHidden('s1');
    first.click();
    key('PageDown');
    state('s0', 2);
    swipe(first, 100);
    state('s2', 0);
    swipe($('.slide-card.is-active p'), -100);
    state('s0', 2);
    $('#hudPrevBtn').click();
    state('s0', 1);
    $('#hudSettingsBtn').click();
    $('#openSlideSorterBtn').click();
    key('PageDown'); swipe(first, 120);
    state('s0', 1);
    $('#sorterCloseBtn').click();
    if ($('#juniorEditBtn')) {
      $('#juniorEditBtn').click();
      assert.ok(d.body.classList.contains('junior-editing'));
      key('PageDown'); swipe(first, 120);
      state('s0', 1);
      $('#juniorEditor [data-exit]').click();
      assert.ok(!d.body.classList.contains('junior-editing'));
      state('s0', 1);
    }
    const btn = $('#fullscreenToggleBtn');
    key('f', {ctrlKey:true});
    assert.ok($('#settingsPopover').hidden);
    key('f');
    assert.ok(!$('#fullscreenTip').hidden);
    const eventName = legacy ? 'webkitfullscreenchange' : 'fullscreenchange';
    const setScreen = value => {
      d[legacy ? 'webkitFullscreenElement' : 'fullscreenElement'] = value;
      fire(d, eventName, {});
    };
    d.documentElement[legacy ? 'webkitRequestFullscreen' : 'requestFullscreen'] = () => setScreen(d.documentElement);
    d[legacy ? 'webkitExitFullscreen' : 'exitFullscreen'] = () => setScreen(null);
    btn.click();
    assert.equal(btn.getAttribute('aria-pressed'), 'true');
    assert.ok($('#settingsPopover').hidden);
    key('f');
    assert.equal(btn.getAttribute('aria-pressed'), 'false');
    key('f');
    setScreen(null);
    assert.equal(btn.getAttribute('aria-pressed'), 'false');
    d.documentElement[legacy ? 'webkitRequestFullscreen' : 'requestFullscreen'] =
      () => Promise.reject(new Error('Fullscreen unavailable'));
    key('f');
    await new Promise(resolve => setImmediate(resolve));
    assert.ok(!$('#fullscreenTip').hidden && !$('#settingsPopover').hidden);
    key('PageUp');
    state('s0', 0);
    assert.deepEqual(errors, []);
  } finally { w.close(); }
}

(async () => {
  const html = assemble();
  for (const legacy of [false,true]) {
    await test(html, legacy);
    console.log('OK', legacy ? 'touch + WebKit' : 'pointer + fullscreen');
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
