// Scene contracts and playback lifecycle. Mocks media events, not visual fidelity.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {JSDOM, VirtualConsole} = require('jsdom');
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'cw-scenes-'));
const put = (file, content) => fs.writeFileSync(path.join(dir, file), content);
const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
const html = fs.readFileSync(path.join(__dirname,'../references/scene-composition.md'),'utf8')
  .split('```html')[1].split('```')[0] + '<section class="slide-card" data-title="B"><video controls></video></section>';
const slot = {slot:'image', composition:{focus:'焦点靠左',safe_area:'右侧留白',detail:'接触阴影',continuity:'保持光向'}};
function build(source, error, spec=slot) {
  put('manifest.json',JSON.stringify({title:'Test',output_html:'demo.html',image_slots:[spec]}));
  put('slides_01_scene.html',source);
  const args = process.argv.length>2 ? process.argv.slice(2) : [path.join(__dirname,'../scripts/assemble_courseware.py')];
  const r = spawnSync(process.env.PYTHON||'python3',[...args,'--qa','--build-dir',dir],{encoding:'utf8'});
  if (error) {
    assert.notEqual(r.status,0);
    assert.match(r.stderr,error);
    return;
  }
  assert.equal(r.status,0,r.stderr);
  return read('dist/demo.html');
}
async function run(markup, frozen=false) {
  const errors=[];
  const virtualConsole=new VirtualConsole().on('jsdomError',e=>errors.push(e.message));
  let prefers, blocked=false, plays=0;
  const {window:w}=new JSDOM(markup,{runScripts:'dangerously',pretendToBeVisual:true,virtualConsole,
    beforeParse(win) {
      win.__cwStatic=frozen;
      prefers=new win.EventTarget();
      win.matchMedia=()=>prefers;
      const proto=win.HTMLMediaElement.prototype;
      Object.defineProperty(proto,'paused',{get(){return !this.running;}});
      proto.play=function(){
        plays++;
        if(blocked)return Promise.reject(new Error('playback denied'));
        this.running=true;
        this.dispatchEvent(new win.Event('playing'));
        return Promise.resolve();
      };
      proto.pause=function(){this.running=false;this.dispatchEvent(new win.Event('pause'));};
    }});
  try {
    await new Promise(resolve=>w.addEventListener('load',resolve));
    const d=w.document, $=s=>d.querySelector(s), deck=w.CoursewareDeck;
    const v=$('video[data-motion-window]'), cue=$('[data-scene-at]'), btn=$('#cwMotionBtn');
    const live=()=>v.classList.contains('cw-playing'), shown=()=>cue.classList.contains('cw-shown');
    assert.match(v.src,/^data:video\/mp4/);
    assert.match($('.cw-plane img').src,/^data:image\//);
    assert.equal(v.style.left,'60%');
    assert.equal(v.style.height,'40%');
    assert.ok(!shown() && v.muted && !btn.hidden);
    if(frozen){assert.equal(plays,0);assert.ok(!live());}
    else {
      assert.ok(live());
      btn.click(); assert.ok(!live() && v.paused);
      btn.click(); assert.ok(live());
      prefers.matches=true; prefers.dispatchEvent(new w.Event('change')); assert.ok(!live());
      prefers.matches=false; prefers.dispatchEvent(new w.Event('change')); assert.ok(live());
      d.body.classList.add('junior-editing'); await Promise.resolve(); assert.ok(!live());
      d.body.classList.remove('junior-editing'); await Promise.resolve(); assert.ok(live());
      v.dispatchEvent(new w.Event('error')); assert.ok(!live());
    }
    deck.stepForward(); assert.ok(shown());
    deck.stepBackward(); assert.ok(!shown());
    $('[data-step]').click(); assert.ok(shown());
    v.currentTime=3;
    deck.resetClassroom(); assert.ok(!shown()); assert.equal(v.currentTime,0);
    deck.goToSlideId('s1'); assert.ok(!live() && v.paused);
    assert.equal($('#stageWrap').style.getPropertyValue('--cw-progress'),'1');
    blocked=true; deck.goToSlideId('s0'); await Promise.resolve(); assert.ok(!live());
    assert.equal($('#stageWrap').style.getPropertyValue('--cw-progress'),'0.5');
    deck.toggleSlideHidden('s1'); assert.equal($('#stageWrap').style.getPropertyValue('--cw-progress'),'1');
    assert.deepEqual(errors,[]);
  } finally {w.close();}
}
(async()=>{
  try {
    for(const file of ['images','media'])fs.mkdirSync(path.join(dir,file));
    for(const file of ['images/base.webp','images/mark.png','media/patch.mp4'])put(file,'mock');
    build(html.replace('60 30 30 40','90 30 30 40'),/data-motion-window/);
    build(html.replace('60 30 30 40','NaN 0 50 50'),/data-motion-window/);
    build(html.replace('muted','autoplay'),/muted/);
    build(html.replace(/<img [^>]+>/,''),/常显静图/);
    build(html.replace('data-scene-at="1"','data-scene-at="3"'),/data-scene-at/);
    build(html,/composition/,{slot:'image',composition:{focus:42}});
    const markup=build(html);
    const prompt=read('dist/'+fs.readdirSync(path.join(dir,'dist')).find(n=>n.endsWith('.md')));
    for(const value of Object.values(slot.composition))assert.ok(prompt.includes(value));
    assert.ok(read('layout_check.html').includes('window.__cwStatic=true'));
    await run(markup);
    await run(markup,true);
    console.log('OK scene validation, composition prompts, offline embedding, cues, motion, static mode');
  } finally {fs.rmSync(dir,{recursive:true,force:true});}
})().catch(e=>{console.error(e);process.exitCode=1;});
