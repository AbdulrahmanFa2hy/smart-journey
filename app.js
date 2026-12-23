'use strict';
const $ = (s, root=document) => root.querySelector(s);
const all = (s, root=document) => [...root.querySelectorAll(s)];
const sheet = document.body.classList.contains('sheet');
const base = sheet ? '../assets/' : 'assets/';
const ar = n => n.toLocaleString('ar-EG');
const paths = {
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 9a3 3 0 1 1 5 2.2c-1 .8-2 1-2 2.8 M12 17h.01',
  pause:'M9 5v14M15 5v14', play:'M6 4v16l13-8z',
  full:'M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5',
  exit:'M3 8h5V3M21 8h-5V3M8 21v-5H3M16 21v-5h5',
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  book:'M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14',
  route:'M8 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0H17a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9m6 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  sheet:'M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1M8 7h8M8 12h8M8 17h4',
  star:'m12 2 3.1 6.5 7 1-5 5 1.2 7-6.3-3.4-6.3 3.4 1.2-7-5-5 7-1Z',
  rocket:'M9 15 6 12Q11 2 22 2q0 11-10 16l-3-3ZM10 6H6l-4 5 5 1M18 14v4l-5 4-1-5M6 16q-3 0-4 6 6-1 6-4M17.5 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  left:'M21 12H3m7 7-7-7 7-7',right:'M3 12h18m-7-7 7 7-7 7',
  audio:'M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6M19 5q6 7 0 14',
  mute:'M3 9v6h4l5 4V5L7 9ZM16 9l6 6M16 15l6-6',
  check:'m4 12 5 5L20 6',cross:'M6 6l12 12M18 6 6 18',
  undo:'M3 10h12a6 6 0 0 1 0 12h-5M9 4l-6 6 6 6',
  save:'M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5'
};
const icon = k => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
all('[data-icon]').forEach(b => b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
function make(tag, cls, html='', parent) {
  const e = document.createElement(tag);
  e.className=cls;
  e.innerHTML=html;
  parent?.append(e);
  return e;
}
function button(parent, cls, label, action) {
  const b=make('button',cls,label,parent);
  b.onclick=action;
  return b;
}
function control(b, k, label) {
  b.innerHTML=icon(k);
  b.title=label;
  b.setAttribute('aria-label',label);
}
function motion(off) {
  document.body.classList.toggle('still',off);
  control($('#motion'),off?'play':'pause',off?'تشغيل الحركة':'إيقاف الحركة');
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
motion(reduced.matches);
reduced.onchange=()=>motion(reduced.matches);
$('#motion').onclick=()=>motion(!document.body.classList.contains('still'));
if(!document.fullscreenEnabled) $('#screen').hidden=true;
$('#screen').onclick=async()=>{
  try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen() }
  catch { notice('يتعذّر فتح ملء الشاشة على هذا الجهاز.') }
};
document.onfullscreenchange=()=>document.fullscreenElement?control($('#screen'),'exit','تصغير الشاشة'):control($('#screen'),'full','ملء الشاشة');
if (!sheet) {
  for(let i=0;i<46;i++) {
    const s=make('i','glint','',$('.sky'));
    s.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*6+'s';
  }
  make('i','comet','',$('.sky'));
}
let timer;
function notice(text) {
  clearTimeout(timer);
  $('#notice').textContent=text;
  timer=setTimeout(()=>$('#notice').textContent='',3500);
}
const dialog=$('dialog');
$('#close').onclick=()=>dialog.close();
function ask(title, message, options) {
  $('#heading').textContent=title;
  $('#message').textContent=message;
  $('.choices').replaceChildren();
  options.forEach(([label,fn],i)=>button($('.choices'),i?'':'primary',label,()=>{dialog.close();fn?.()}));
  dialog.showModal();
}
$('#help').onclick=()=>ask('كيف أشارك في الرحلة؟',
  (sheet?'مرّر لأسفل أو اختر رقم النشاط. ':'اضغط على «ابدأ الرحلة»، ثم تنقّل بين المحطات بالأسهم أو الأرقام. ')+
  'اضغط على صورة في نشاط القراءة لسماع الكلمة. اختر إجاباتك، واكتب الكلمات، ورتّب الحروف. الأنشطة من ٢ إلى ٦ عليها ١٦ درجة، والبقية للتدريب. يمكنك مراجعة إجاباتك قبل عرض النتيجة.',[['فهمت']]);

const descriptions=['','','عين','','يد','','سهيل','حمدة','الأب','الأم','صاروخ','نظارة','قلب','ماء','جبل','قبعة','آثار أقدام'];
const img = k => '<img class="pic" src="'+base+k+'.png" alt="'+(descriptions[k]||'')+'">';
// Each word or instruction has a single reusable, on-demand audio element.
const sounds=$('#sounds'), effects=$('#effects');
const clips=new Map();
let playing=null, activeEffect=null, effectsOn=true;
const soundKey='smart-journey-effects';
function stopEffect() {
  activeEffect?.pause();
  activeEffect=null;
}
function effect(id) {
  if(!effectsOn || playing) return;
  stopEffect();
  const player=$('#'+id,sounds);
  activeEffect=player;
  player.currentTime=0;
  player.play().catch(()=>{ /* Optional cues never interrupt the activity. */ });
}
function setEffects(on) {
  effectsOn=on;
  if(!on) stopEffect();
  effects.setAttribute('aria-pressed',on);
  effects.innerHTML=icon(on?'audio':'mute');
  effects.title=on?'كتم المؤثرات الصوتية':'تشغيل المؤثرات الصوتية';
}
try { effectsOn=localStorage.getItem(soundKey)!=='off' } catch {}
setEffects(effectsOn);
effects.onclick=()=>{
  setEffects(!effectsOn);
  try { localStorage.setItem(soundKey,effectsOn?'on':'off') } catch {}
  effect('tap');
};
window.addEventListener('storage',e=>{if(e.key===soundKey)setEffects(e.newValue!=='off')});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stopSound();stopEffect()}
});
function stopSound() {
  if(playing) {
    playing.player.pause();
    playing.b.classList.remove('playing');
    playing.b.setAttribute('aria-pressed','false');
    playing=null;
  }
}
function voice(b,key,label) {
  if(!clips.has(key)){
    const player=make('audio','','',sounds);
    player.preload='none';
    player.src=base+'audio/'+key+'.mp3';
    clips.set(key,player);
  }
  const player=clips.get(key);
  b.setAttribute('aria-label',label);
  b.setAttribute('aria-pressed','false');
  b.title=label;
  b.onclick=()=>listen(b,player);
}
function listen(b,player) {
  const sameButton=playing?.b===b;
  stopEffect();
  stopSound();
  if(sameButton)return;
  player.currentTime=0;
  const attempt=playing={player,b};
  b.classList.add('playing');
  b.setAttribute('aria-pressed','true');
  player.onended=()=>{if(playing===attempt)stopSound()};
  player.play().catch(e=>{
    if(playing===attempt) {
      stopSound();
      if(e.name!=='AbortError')notice('تعذّر تشغيل الصوت. جرّب مرة أخرى.');
    }
  });
}

const sections=[], marks=[], steps=[];
let current=0, done=false;
function section(title,points=0,hint='') {
  const i=sections.length;
  const s=make('section','activity','<div class="heading"><h2 tabindex="-1"><span>'+ar(i+1)+'</span>'+title+'</h2><small>'+ (points?(points===2?'درجتان':ar(points)+' درجات'):'تدريب')+'</small></div>',$('#activities'));
  voice(button($('.heading',s),'speak',icon('audio')),'guide-'+(i+1),'استمع إلى تعليمات النشاط '+ar(i+1));
  if(hint) make('p','hint',hint,s);
  sections.push(s);
  const b=button($('#steps'),'',ar(i+1),()=>go(i));
  b.title=title;
  b.setAttribute('aria-label',ar(i+1)+'، '+title);
  steps.push(b);
  return s;
}
function select(group, items, callback) {
  const buttons=items.map(([value,label],i)=>{
    const b=button(group,'option',label,()=>{
      buttons.forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
      callback(value);
      effect('tap');
    });
    b.setAttribute('aria-pressed','false');
    return b;
  });
  return buttons;
}
function question(row,correct) {
  const mark={row,correct,idx:sections.length-1,value:'',complete:false};
  marks.push(mark);
  return (value,complete=!!value)=>{
    mark.value=value;
    mark.complete=complete;
    update();
  };
}
function options(row,items,correct) {
  const record=question(row,correct);
  const buttons=select(make('div','options','',row),items,record);
  buttons[items.findIndex(a=>a[0]===correct)].dataset.correct='true';
}
const words=section('أنظر وأقرأ مع المعلمة',0,'اضغط على كل صورة لتسمع الكلمة.');
const vocab=make('div','gallery','',words);
for(const k of [6,7,8,9,10,11]) {
  const b=button(vocab,'listen',img(k)+'<span>'+descriptions[k]+icon('audio')+'</span>');
  voice(b,k,'استمع إلى كلمة '+descriptions[k]);
}
const match=section('أصل الصورة بالكلمة المناسبة',5);
for(const k of [6,10,12,11,8]) {
  const row=make('div','row match',img(k),match);
  options(row,['قلب','سهيل','نظارة','صاروخ','الأب'].map(w=>[w,w]),descriptions[k]);
}
const choose=section('أختار الصورة الصحيحة',3);
for(const [q,list,k] of [['أين الصاروخ؟',[13,10,14],10],['أين النظارة؟',[15,16,11],11],['من سهيل؟',[7,6,8],6]]) {
  const row=make('div','row choose','<strong>'+q+'</strong>',choose);
  voice(button($('strong',row),'speak',icon('audio')),'question-'+k,'استمع إلى السؤال '+q);
  options(row,list.map(n=>[n,img(n)]),k);
}
const write=section('أتتبّع الكلمة ثم أكتبها',3);
for(const word of ['سهيل','صاروخ','نظارة']) {
  const row=make('div','row write','<span>'+Array(3).fill(word).join(' ')+'</span><input aria-label="اكتب '+word+'" autocomplete="off" placeholder="اكتب الكلمة">',write);
  const record=question(row,word);
  $('input',row).oninput=e=>record(e.target.value.normalize().replace(/[\u064B-\u0652\u0640\s]/g,''));
}
const arrange=section('أرتّب الحروف وأكتب الكلمة',2,'اضغط على الحروف بالترتيب لتكوّن كلمة.');
for(const [k,letters,word] of [[12,'بقل','قلب'],[8,'بأ','أب']]) {
  const row=make('div','row arrange',img(k)+'<div class="letters"></div><output></output>',arrange);
  const output=$('output',row), record=question(row,word);
  for(const l of letters) {
    const b=button($('.letters',row),'letter',l,()=>{
      b.disabled=true;
      output.textContent+=l;
      record(output.textContent,output.textContent.length===letters.length);
      effect(output.textContent.length===letters.length?'complete':'tap');
    });
  }
  button(row,'clear','مسح',()=>{
    output.textContent='';
    all('.letter',row).forEach(b=>b.disabled=false);
    record('');
    effect('tap');
  });
}
const tf=section('صح أم خطأ؟ أختار الإجابة',3);
for(const [k,s,correct] of [[10,'هذا صاروخ.','صح'],[12,'هذه نظارة.','خطأ'],[2,'هذه عين.','صح']]) {
  const row=make('div','row tf',img(k)+'<strong>'+s+'</strong>',tf);
  voice(button($('strong',row),'speak',icon('audio')),'phrase-'+k,'استمع إلى الجملة '+s);
  options(row,[['صح',icon('check')+'صح'],['خطأ',icon('cross')+'خطأ']],correct);
}
const commands=section('أسمع وأنفّذ مع المعلمة',0,'استمع إلى كل أمر، ثم ضع علامة صح بعد تنفيذه.');
const tasks=make('div','gallery commands','',commands);
for(const [k,t] of [[4,'ارفعْ يدك'],[19,'قِفْ'],[20,'اجلسْ'],[21,'افتحْ الكتاب']]) {
  const card=make('div','task','',tasks);
  const b=button(card,'listen',img(k)+'<span>'+t+icon('audio')+'</span>');
  voice(b,k,'استمع إلى الأمر '+t);
  make('label','','<input type="checkbox" aria-label="نفّذت أمر '+t+'"> نفّذتُ الأمر',card);
}
tasks.onchange=e=>effect(e.target.checked?'complete':'tap');
const drawing=section('أرسم سهيل في الفضاء');
const tools=make('div','tools','<label>اللون <input type="color" value="#325aed"></label>',drawing);
const cv=make('canvas','','',drawing);
cv.width=1200; cv.height=650;
cv.setAttribute('aria-label','مساحة الرسم');
const ctx=cv.getContext('2d');
const strokes=[];
let pointer=null;
function paint(points,color) {
  ctx.lineCap=ctx.lineJoin='round';
  ctx.lineWidth=8;
  ctx.strokeStyle=color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for(const p of points)ctx.lineTo(...p);
  ctx.stroke();
}
function redraw() {
  ctx.clearRect(0,0,cv.width,cv.height);
  for(const s of strokes)paint(s.points,s.color);
}
function point(e) {
  const r=cv.getBoundingClientRect();
  return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height];
}
cv.onpointerdown=e=>{
  if(pointer!==null || e.button!==0)return;
  pointer=e.pointerId;
  cv.setPointerCapture(pointer);
  const p=point(e),color=$('input',tools).value;
  strokes.push({points:[p],color});
  paint([p],color);
};
cv.onpointermove=e=>{
  if(e.pointerId!==pointer)return;
  const s=strokes.at(-1),p=point(e);
  paint([s.points.at(-1),p],s.color);
  s.points.push(p);
};
cv.onlostpointercapture=()=>{pointer=null};
button(tools,'',icon('undo')+'تراجع',()=>{strokes.pop();redraw()});
button(tools,'','مسح الرسم',()=>{
  if(strokes.length) ask('مسح الرسم؟','سيتم حذف كل ما رسمته.',[['رجوع'],['مسح',()=>{strokes.length=0;redraw()}]]);
});
button(tools,'',icon('save')+'حفظ الرسم',()=>{
  const a=make('a','');
  const output=cv.cloneNode(),g=output.getContext('2d');
  g.fillStyle='white';g.fillRect(0,0,cv.width,cv.height);g.drawImage(cv,0,0);
  a.href=output.toDataURL();a.download='سهيل.png';a.click();
});
const who=section('من هذه؟');
make('div','who',img(7)+'<input placeholder="اكتب إجابتك هنا" aria-label="الإجابة" autocomplete="off">',who);
const assess=section('أقيّم نفسي');
select(make('div','gallery feelings','',assess),['أتقنته','أحتاج تدريبًا','صعب عليّ'].map((t,i)=>[t,img(22+i)+t]),()=>{});

const intro=$('#intro'),work=$('#work'),result=$('#result'),next=$('#next'),prev=$('#prev');
function update() {
  const answered=marks.filter(m=>m.complete).length;
  $('progress').value=answered;
  $('#progress').textContent='أجبت عن '+ar(answered)+' من ١٦';
  steps.forEach((b,i)=>{
    const part=marks.filter(m=>m.idx===i);
    b.classList.toggle('filled',!!part.length && part.every(m=>m.complete));
    b.setAttribute('aria-current',i===current?'step':'false');
  });
  next.innerHTML=!sheet && current<9?'المحطة التالية'+icon('left'):done?'العودة إلى النتيجة':'إنهاء وعرض النتيجة'+icon('star');
  prev.hidden=sheet;
  prev.innerHTML=icon('right')+(current?'السابق':'البداية');
}
function go(i,row,cue='step') {
  stopSound();
  effect(cue);
  current=i;
  if(!sheet) {
    intro.hidden=true;
    work.hidden=false;
    result.hidden=true;
    sections.forEach((s,n)=>s.hidden=i!==n);
    window.scrollTo(0,0);
  }
  update();
  $('h2',sections[i]).focus({preventScroll:true});
  if(sheet||row)(row||sections[i]).scrollIntoView({block:row?'center':'start',behavior:document.body.classList.contains('still')?'instant':'smooth'});
}
$('form').onsubmit=e=>{
  e.preventDefault();
  go(0,null,sheet?'step':'launch');
};
prev.onclick=()=>{
  if(current)return go(current-1);
  stopSound();
  effect('step');
  work.hidden=true;
  intro.hidden=false;
  window.scrollTo(0,0);
};
next.onclick=()=>{
  if(!sheet && current<9)return go(current+1);
  if(done)return showResult();
  const missing=marks.filter(m=>!m.complete);
  if(missing.length) {
    const first=missing[0];
    ask('بقيت أسئلة بلا إجابة','عدد الإجابات غير المكتملة هو '+ar(missing.length)+' من ١٦. هل تريد إكمالها قبل عرض النتيجة؟',
      [['إكمال الإجابات',()=>go(first.idx,first.row)],['عرض النتيجة الآن',grade]]);
  } else ask('جاهز لمعرفة نتيجتك؟','بعد التصحيح يمكنك مراجعة إجاباتك أو بدء محاولة جديدة.',[['عرض النتيجة',grade],['مراجعة']]);
};
function grade() {
  done=true;
  let score=0;
  for(const m of marks) {
    const ok=m.value===m.correct;
    if(ok) score++;
    m.row.classList.add('marked',ok?'right':'wrong');
    all('button:not(.speak),input',m.row).forEach(b=>b.disabled=true);
    const answer=typeof m.correct==='number'?descriptions[m.correct]:m.correct;
    make('small','feedback',ok?icon('check')+'صحيح':icon('cross')+'الصواب '+answer,m.row);
  }
  all('.fields input').forEach(input=>input.readOnly=true);
  const percent=Math.round(score/marks.length*100);
  const praise=percent>=85?'ممتاز، أحسنت!':percent>=60?'جيد جدًا، واصل التقدّم!':'حاول مرة أخرى وستتحسّن!';
  make('img','medal','',result).src=base+'planet.svg';
  make('h2','','',result).textContent='نتيجة الرحلة'+($('#name').value.trim()?'، '+$('#name').value.trim():'');
  make('div','score',ar(score)+' من ١٦',result);
  make('strong','',ar(percent)+'٪ · '+praise,result);
  make('p','hint','تُحتسب درجات الأنشطة من ٢ إلى ٦ فقط. عند المراجعة، تظهر الإجابات الصحيحة بالأخضر والخاطئة بالأحمر.',result);
  const actions=make('div','choices','',result);
  const first=marks.find(m=>m.value!==m.correct);
  button(actions,'primary','مراجعة الإجابات',()=>go(first?.idx??1,first?.row));
  button(actions,'',icon('undo')+'إعادة المحاولة',()=>ask('بدء رحلة جديدة؟','سيتم مسح جميع الإجابات والرسم الحالي.',[['رجوع'],['ابدأ من جديد',()=>location.reload()]]));
  update();
  showResult();
  effect(percent>=60?'finish':'complete');
  if(!document.body.classList.contains('still') && percent>=60) {
    for(let i=0;i<55;i++) {
      const bit=make('i','confetti','',document.body);
      bit.style.cssText='left:'+Math.random()*99+'%;background:'+['#ffbe27','#1fd9c0','#fc7091','#856bff'][i%4]+';animation-delay:'+Math.random()*.7+'s';
      setTimeout(()=>bit.remove(),3200);
    }
  }
}
function showResult(){
  stopSound();
  if(!sheet)work.hidden=true;
  result.hidden=false;
  result.focus({preventScroll:true});
  result.scrollIntoView({block:'center'});
}
if(sheet){
  let pending=false;
  window.addEventListener('scroll',()=>{
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{
      pending=false;
      const idx=Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<=window.innerHeight*.4));
      if(idx!==current){current=idx;update()}
    });
  },{passive:true});
}
update();


if(sheet && 'IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
  sections.forEach(s=>observer.observe(s));
}
