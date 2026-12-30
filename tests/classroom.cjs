// Node 22+, jsdom 29. Optionally run with a companion assembler and its CLI flags.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {JSDOM,VirtualConsole}=require('jsdom');
function build(){
  const dir=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'classroom-'));
  try {
    const put=(name,value)=>fs.writeFileSync(path.join(dir,name),value);
    put('manifest.json','{"title":"Demo","output_html":"demo.html"}');
    put('slides_01.html',`<section class="slide-card" data-title="A" data-period="1">
      <p>第一段</p><button data-step="1">甲</button><button data-step="2">乙</button>
      <div data-img-slot="fixture"></div><svg><path id="shape"/><use href="#shape"/></svg>
    </section><section class="slide-card" data-title="B" data-period="2" data-lock-steps>
      <button data-step="1">先</button><button data-step="2">后</button>
    </section><section class="slide-card" data-title="C"><p>结束</p></section>`);
    const args=process.argv.length>2?process.argv.slice(2):[path.join(__dirname,'../scripts/assemble_courseware.py')];
    execFileSync(process.env.PYTHON||'python3',[...args,'--build-dir',dir,'--qa']);
    return fs.readFileSync(path.join(dir,'dist/demo.html'),'utf8');
  } finally {fs.rmSync(dir,{recursive:true,force:true});}
}
async function open(html){
  const errors=[], strokes=[], prompts=['补充页','<b>新增</b>'];
  let download=null;
  const {window:w}=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,
    virtualConsole:new VirtualConsole().on('jsdomError',e=>errors.push(e.stack)),beforeParse(win){
      const src=Object.getOwnPropertyDescriptor(win.HTMLImageElement.prototype,'src');
      Object.defineProperty(win.HTMLImageElement.prototype,'src',{...src,set(value){
        src.set.call(this,value);
        if(!value.startsWith('data:'))return;
        Object.defineProperties(this,{naturalWidth:{value:80},naturalHeight:{value:50}});
        win.queueMicrotask(()=>this.onload?.());
      }});
      win.prompt=()=>prompts.shift();win.confirm=()=>true;win.HTMLMediaElement.prototype.pause=()=>{};
      win.HTMLCanvasElement.prototype.getContext=()=>({clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){strokes.push(this.globalCompositeOperation);}});
      win.HTMLCanvasElement.prototype.setPointerCapture=()=>{};
      win.URL.createObjectURL=b=>{download=b;return 'blob:mock';};win.URL.revokeObjectURL=()=>{};
      win.HTMLAnchorElement.prototype.click=()=>{};
    }});
  await new Promise(resolve=>w.addEventListener('load',resolve));
  const d=w.document,$=s=>d.querySelector(s),click=s=>{assert.ok($(s),s);$(s).click();};
  const key=(key,props={})=>d.body.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true,...props}));
  const id=()=>$('#stageWrap .is-active.slide-card').dataset.slideId;
  const count=()=>d.querySelectorAll('#stageWrap .slide-card').length;
  const tool=name=>click('#cwClass [data-tool="'+name+'"]');
  const edit=name=>click('#juniorEditor [data-'+name+']');
  const text=async()=>new Promise((resolve,reject)=>{
    const reader=new w.FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsText(download);
  });
  return {w,d,$,click,key,id,count,tool,edit,text,strokes,errors};
}
(async()=>{
  const a=await open(build());
  const {w,d,$,click,key,id,count,tool,edit,text,strokes,errors}=a;
  let saved;
  try{
    assert.deepEqual(errors,[]);const deck=w.CoursewareDeck;
    key('2');assert.equal(id(),'s1');
    if($('#juniorEditBtn')){
      key('e');edit('sequence');
      assert.equal($('#juniorMeta div button:nth-of-type(2)').disabled,true);
      edit('exit');
    }
    key('1');assert.equal(id(),'s0');
    key('p');const canvas=$('#cwClass canvas');
    assert.equal(canvas.hidden,false);
    const mark=()=>{for(const name of ['pointerdown','pointermove','pointerup'])
      canvas.dispatchEvent(Object.assign(new w.Event(name,{bubbles:true,cancelable:true}),{pointerId:1,button:0,clientX:10,clientY:5}));};
    mark();assert.ok(strokes.includes('source-over'));tool('erase');mark();
    assert.equal(strokes.at(-1),'destination-out');key('z',{ctrlKey:true});assert.equal(strokes.at(-1),'source-over');
    tool('clear');tool('undo');tool('done');assert.equal(canvas.hidden,false);
    key('End');assert.equal(id(),'s2');assert.equal(canvas.hidden,true);key('Home');assert.equal(canvas.hidden,false);
    key('b');key('PageDown');assert.equal(id(),'s0');assert.equal($('#cwClass [data-blank]').hidden,true);
    key('w');click('#cwClass [data-blank]');
    $('#cwClass [data-size]').value='2';key('r');const n=$('[data-result]').textContent;
    key('r');assert.notEqual($('[data-result]').textContent,n);key('r');assert.match($('[data-count]').textContent,/已抽完/);
    key('t');assert.equal($('[data-clock]').hidden,false);tool('timer');tool('zero');assert.ok($('[data-clock]').hidden);
    click('[data-teams] button:nth-of-type(2)');assert.match($('[data-teams]').textContent,/1 分/);
    deck.resetClassroom();assert.equal(canvas.hidden,true);assert.equal($('[data-result]').textContent,'');
    deck.toggleSlideHidden('s1');click('#cwToolsBtn');$('[data-number]').value='2';tool('goto');assert.equal(id(),'s2');
    deck.toggleSlideHidden('s1');key('g');key('ArrowLeft');key('Enter');assert.equal(id(),'s1');
    click('#hudPageCounter');click('#pgDelete');click('#pgUndo');click('#sorterCloseBtn');assert.equal(count(),3);
    key('g');click('#pgDelete');click('#sorterCloseBtn');click('#guardDiscardAndExitBtn');assert.equal(count(),3);
    key('g');click('#pgDelete');click('#sorterCommitSaveBtn');assert.equal(count(),2);assert.equal(id(),'s0');
    click('#sorterCloseBtn');key('g');click('#pgCopy');click('#pgJump');click('#guardSaveAndExitBtn');
    const copy=id();assert.notEqual(copy,'s0');assert.equal(count(),3);
    assert.equal($('#stageWrap .is-active use').getAttribute('href'),'#'+copy+'-shape');
    click('#stageWrap .is-active [data-step]');assert.ok($('#stageWrap .is-active .is-step-shown'));
    key('g');click('#pgNew');click('#pgJump');click('#guardSaveAndExitBtn');
    assert.equal(count(),4);assert.equal($('#stageWrap .is-active p').textContent,'<b>新增</b>');
    if($('#juniorEditBtn')){
      key('e');edit('back');assert.equal(id(),copy);edit('ahead');edit('pos');click('#juniorMeta button');
      assert.equal(id(),'s0');
      edit('sequence');click('#juniorMeta div button:nth-of-type(2)');
      const first=()=>$('#stageWrap .is-active [data-step]').dataset.step;
      assert.equal(first(),'2');edit('undo');assert.equal(first(),'1');edit('redo');assert.equal(first(),'2');
      const file=new w.File(['fixture'],'image.png',{type:'image/png'});
      const loaded=async()=>{
        for(let i=0;i<40&&$('#stageWrap').inert;i++)await new Promise(r=>setTimeout(r,5));
        assert.ok(!$('#stageWrap').inert);
      };
      edit('replace');click('#juniorMeta button');
      const input=$('#juniorEditor [data-file]');
      Object.defineProperty(input,'files',{value:[file]});
      input.dispatchEvent(new w.Event('change'));await loaded();
      assert.ok($('#stageWrap .is-active [data-img-slot]').dataset.cwPicture.startsWith('data:image/png'));
      edit('undo');assert.equal($('#stageWrap .is-active [data-img-slot]').dataset.cwPicture,undefined);
      edit('redo');
      $('#stageWrap').dispatchEvent(Object.assign(new w.Event('drop',{bubbles:true,cancelable:true}),
        {clientX:50,clientY:50,dataTransfer:{files:[file]}}));await loaded();
      assert.ok($('#stageWrap [data-jobject=image] img').src.startsWith('data:image/png'));
      edit('delete');edit('text');edit('sequence');
      const select=$('#juniorMeta select');select.value='1';select.dispatchEvent(new w.Event('change'));
      assert.equal($('#stageWrap [data-jobject]').dataset.cwAt,'1');
      edit('copy');saved=await text();edit('exit');
      assert.equal($('#stageWrap [data-jobject]').classList.contains('cw-shown'),false);
    }else{click('#exportOfflineBtn');saved=await text();}
    assert.deepEqual(errors,[]);
  }finally{w.close();}
  const b=await open(saved);
  try{
    assert.equal(b.count(),4);assert.equal(b.id(),'s0');assert.equal(b.$('#stageWrap .is-step-shown'),null);
    assert.equal(b.d.querySelectorAll('#cwClass').length,1);assert.equal(b.$('#cwClass canvas').hidden,true);
    assert.equal(b.$('#stageWrap [data-title="B"]'),null);
    if(b.$('#juniorEditBtn')){
      assert.ok(b.$('#stageWrap .is-active [data-img-slot]').dataset.cwPicture.startsWith('data:image/png'));
      assert.equal(b.d.querySelectorAll('#stageWrap [data-cw-picture]').length,1);
      assert.equal(b.$('#stageWrap [data-grip]'),null);b.key('ArrowRight');
      assert.equal(b.$('#stageWrap .is-step-shown').textContent,'乙');assert.ok(b.$('#stageWrap [data-jobject].cw-shown'));
      b.key('ArrowLeft');assert.equal(b.$('#stageWrap [data-jobject].cw-shown'),null);
      b.key('e');b.edit('sequence');b.click('#juniorMeta div button:nth-of-type(2)');b.edit('exit');
      assert.equal(b.$('#stageWrap .is-active [data-step]').dataset.step,'2');
      assert.equal(b.$('#stageWrap [data-jobject]').dataset.cwAt,'1');
    }
    assert.deepEqual(b.errors,[]);
  }finally{b.w.close();}
  console.log('OK tools, ink, page transactions, jump, save and reopen');
})().catch(e=>{console.error(e);process.exitCode=1;});
