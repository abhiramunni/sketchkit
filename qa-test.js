/* SketchKit QA — headless jsdom.
   Seeds: log -5..-1 days = 10+15+10+20+10=65 min, streak 5 (today empty),
   gallery 3 (2 starred), donePrompts 2, drills 2/6, lessons 2/8, week 65/5days. */
const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|toDataURL|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,name){if(c)pass++;else{fail++;fails.push(name)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/sketchkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document;
const $=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
function click(el){el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))}
setTimeout(()=>{
 try{
  ok($('#stStreak').textContent==='5','streak 5 got '+$('#stStreak').textContent);
  ok($('#stSaved').textContent==='3','saved 3');
  ok($('#stMins').textContent==='65','mins 65 got '+$('#stMins').textContent);
  ok($('#stPrompts').textContent==='2','prompts 2');
  ok($('#promptText').textContent.length>10,'prompt shown');
  ok($$('#deck .promptCard').length===9,'deck 9 got '+$$('#deck .promptCard').length);
  ok($$('#catChips .chip').length===6,'cat chips 6');
  click($$('[data-cat]')[2]); // People
  ok($$('#deck .promptCard').length===6,'people deck 6 got '+$$('#deck .promptCard').length);
  const firstPrompt=$$('#deck .promptCard')[0];
  click(firstPrompt);
  ok($('#promptCat').textContent==='People','prompt set to People');
  const before=$('#promptText').textContent;
  click($('#shuffleBtn'));
  ok($('#promptText').textContent!==before,'shuffle changes');
  ok($('#drillCount').textContent==='2 of 6','drills 2/6');
  ok($$('#drillGrid .drill').length===6,'6 drills');
  ok(Math.abs(parseFloat($('#drillRing').style.strokeDashoffset)-130)<1,'ring offset 130 got '+$('#drillRing').style.strokeDashoffset);
  click($$('[data-drill]')[1]);
  ok($('#drillCount').textContent==='3 of 6','drill toggle 3/6');
  click($$('[data-drill]')[1]);
  ok($('#drillCount').textContent==='2 of 6','drill undo');
  ok($$('#lessonGrid .lesson').length===8,'8 lessons');
  ok($('#lessonNote').textContent.indexOf('2 of 8')===0,'lessons 2/8');
  click($$('[data-lhead]')[2]);
  ok($$('#lessonGrid .lesson')[2].classList.contains('open'),'lesson opens');
  click($$('[data-ldone]')[2]);
  ok($('#lessonNote').textContent.indexOf('3 of 8')===0,'lesson done 3/8');
  ok($$('#galleryGrid .gItem').length===3,'gallery 3');
  click($$('[data-gfilter]')[1]);
  ok($$('#galleryGrid .gItem').length===2,'starred 2');
  click($$('[data-gfilter]')[0]);
  ok($$('#galleryGrid .gItem').length===3,'all again 3');
  // tools
  click($$('[data-tool]')[1]);
  ok($$('[data-tool]')[1].classList.contains('on'),'ink tool on');
  ok($$('#swatches .swatch').length===8,'8 swatches');
  click($$('#swatches .swatch')[2]);
  ok($$('#swatches .swatch')[2].classList.contains('on'),'swatch on');
  // save with no strokes -> toast, no gallery change
  click($('#saveSketchBtn'));
  ok($$('#galleryGrid .gItem').length===3,'empty save blocked');
  // draw a stroke via pointer events (jsdom rect is 0 -> guard NaN? positions become Infinity?)
  const pad=$('#pad');
  pad.getBoundingClientRect=()=>({left:0,top:0,width:1000,height:750});
  const pe=(type,x,y)=>{const e=new w.MouseEvent(type,{bubbles:true});Object.defineProperty(e,'clientX',{value:x});Object.defineProperty(e,'clientY',{value:y});pad.dispatchEvent(e)};
  pe('pointerdown',100,100);pe('pointermove',200,180);pe('pointerup',200,180);
  ok($('#strokeNote').textContent.indexOf('1 stroke')===0,'1 stroke got '+$('#strokeNote').textContent);
  $('#padTitle').value='Test <b>sketch</b>';
  click($('#saveSketchBtn'));
  ok($$('#galleryGrid .gItem').length===4,'saved to gallery 4');
  ok($('#stSaved').textContent==='4','stat saved 4');
  ok(d.body.innerHTML.indexOf('Test &lt;b&gt;')>=0,'title escaped');
  ok($('#stMins').textContent==='70','mins 65+5 timer default got '+$('#stMins').textContent);
  click($('#undoBtn'));
  ok($('#strokeNote').textContent.indexOf('0 strokes')===0,'undo stroke');
  // timer chips
  click($$('[data-mins]')[0]);
  ok($('#timerFace').textContent==='02:00','timer 2min');
  click($$('[data-mins]')[2]);
  ok($('#timerFace').textContent==='10:00','timer 10min');
  click($('#timerReset'));
  ok($('#timerFace').textContent==='10:00','timer reset');
  // log
  ok($('#weekNote').textContent.indexOf('70 minutes')>=0,'week 70 got '+$('#weekNote').textContent);
  click($('#minPlus'));click($('#minPlus'));
  ok($('#minVal').textContent==='20','draft 20');
  click($('#logBtn'));
  ok($('#stMins').textContent==='85','mins 65+20 got '+$('#stMins').textContent);
  ok($('#stStreak').textContent==='6','streak 6 after today log');
  // guides
  ok($$('#guideGrid .guide').length===6,'6 guides');
  // grid toggle
  click($('#gridBtn'));
  ok($('#gridBtn').textContent==='Grid: on','grid on');
  // remove samples: seed gallery gone, own kept; log today kept
  click($('#samplesBtn'));
  ok($$('#galleryGrid .gItem').length===1,'samples removed own kept got '+$$('#galleryGrid .gItem').length);
  ok($('#stMins').textContent==='20','mins today only 20 got '+$('#stMins').textContent);
  ok($('#lessonNote').textContent.indexOf('0 of 8')===0,'lessons reset by samples');
  // erase two-tap
  click($('#eraseBtn'));
  ok($$('#galleryGrid .gItem').length===1,'erase needs 2 taps');
  click($('#eraseBtn'));
  ok($$('#galleryGrid .gItem').length===0,'erased gallery');
  ok($('#galleryEmpty').style.display==='block','empty state shown');
  ok($('#stMins').textContent==='0','mins 0 after erase');
  // coach exists
  ok(!!$('#coachTitle'),'coach present');
  ok(errors.length===0,'zero uncaught errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION '+e.stack)}
 console.log('QA: '+pass+' passed, '+fail+' failed');
 fails.forEach(f=>console.log('FAIL: '+f));
 process.exit(fail?1:0);
},600);
