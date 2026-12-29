// Local examples use the bundled scene and a recorded Edge profiling sample.
(() => {
 const {items,times}=JSON.parse($('#samples').textContent);
 const all=s=>[...document.querySelectorAll(s)];
 const tr=(zh,en)=>english?en:zh;
 const select=(list,i)=>list.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
 const formats=all('.chooser button');
 let format=0,step=0;
 function tree(i){
  format=i;select(formats,i);
  $('.tree pre').textContent=(i?'find-flower.zip':'find-flower/')+'\n'+
   [' ├─ flower.json',' ├─ images/',' ├─ downgrade/',' └─ bins/'].join('\n');
  $('.tree p').textContent=i?tr('Web 导出包可直接预览，插件在压缩包内读取场景及其资源。','Preview the Web export ZIP directly. The viewer reads assets inside the archive.'):tr('选中 flower.json，保留旁边的资源文件夹。单独复制 JSON 可能导致资源缺失。','Select flower.json and keep the asset folders beside it. Copying just the JSON can break references.');
 }
 formats.forEach((b,i)=>b.onclick=()=>tree(i));
 const steps=all('.install-steps li');
 function walk(i){
  step=(i+4)%4;
  steps.forEach((s,k)=>s.classList.toggle('current',k===step));
  $('.wizard output').textContent=(step+1)+' / 4';
  $('.back').ariaLabel=tr('上一步','Previous');
  $('.next span').textContent=step===3?tr('重新演示 ↻','Replay ↻'):tr('下一步 →','Next →');
 }
 $('.back').onclick=()=>walk(step-1);
 $('.next').onclick=()=>walk(step+1);
 const bg=all('[data-bg]'),zoom=$('.swatches input');
 function color(i){
  select(bg,i);
  $('#canvasView').style.background=i?bg[i].dataset.bg:'';
 }
 bg.forEach((b,i)=>{if(i)b.style.background=b.dataset.bg;b.onclick=()=>color(i)});
 zoom.oninput=()=>{
  zoom.style.setProperty('--played',(zoom.value-50)/1.5+'%');
  $('#canvasView img').style.scale=zoom.value/100;
  $('.swatches output').textContent=zoom.value+'%';
 };
 $('#canvasView').ondblclick=()=>{zoom.value=100;zoom.oninput()};
 const search=$('.inspect').previousElementSibling.querySelector('input');
 function inspect(i){
  const rows=all('.rows button');
  select(rows,i);
  $('.inspect pre').textContent=rows.length?JSON.stringify(items[rows[i].dataset.row],null,2):tr('没有匹配的元素','No matching items');
 }
 search.oninput=()=>{
  $('.rows').replaceChildren();
  items.forEach((item,i)=>{
   const label=item.name||item.id;
   if(!String(label).toLowerCase().includes(search.value.toLowerCase()))return;
   const b=document.createElement('button');b.textContent=label;b.dataset.row=i;
   b.onclick=()=>inspect(all('.rows button').indexOf(b));
   $('.rows').append(b);
  });inspect(0);
 };
 const plot=$('.bars'),slider=plot.nextElementSibling.querySelector('input');
 slider.max=times.length-1;
 const peak=times.indexOf(Math.max(...times));
 function measure(i){
  slider.value=i;
  slider.style.setProperty('--played',i*100/(times.length-1)+'%');
  plot.previousElementSibling.querySelector('output').textContent='#'+(i+1)+' · '+times[i]+' μs';
  select([...plot.children],i);
 }
 times.forEach((v,i)=>{
  const b=document.createElement('button');
  b.style.setProperty('--h',Math.max(2,100*v/times[peak])+'%');
  b.ariaLabel='#'+(i+1)+' · '+v+' μs';b.tabIndex=-1;
  b.onpointerenter=b.onclick=()=>measure(i);plot.append(b);
 });
 slider.oninput=()=>measure(+slider.value);
 $('.peak').onclick=()=>measure(peak);
 const frames=all('.frames button'),save=$('.widget a[download]');
 function choose(i){
  select(frames,i);
  save.href=frames[i].querySelector('img').src;
  save.previousElementSibling.textContent=save.href.split('/').pop();
 }
 frames.forEach((b,i)=>b.onclick=()=>choose(i));
 const examples=all('[data-example]');
 const actions=[()=>{},i=>{color(i%4);zoom.value=[100,125,150,100][i%4];zoom.oninput()},i=>inspect(i%Math.min(4,items.length)),i=>measure([0,7,15,peak,27,35][i%6]),i=>choose(i%3)];
 const states=examples.map((el,i)=>{
  const pause=el.querySelector('.pause'),replay=el.querySelector('.replay');
  let tick=0,auto=true,onScreen=false,timer,returnTimer;
  const refresh=()=>{
   clearInterval(timer);
   const running=auto&&!motionPaused;
   pause.textContent=running?'Ⅱ':'▶';
   pause.ariaLabel=running?tr('暂停演示','Pause demo'):tr('播放演示','Play demo');
   replay.ariaLabel=tr('重播','Replay');
   if(!running||!onScreen||document.hidden){if(!i&&(!onScreen||motionPaused||document.hidden))demo.pause();return}
   if(!i){demo.loop=true;demo.play().catch(()=>{});return}
   timer=setInterval(()=>actions[i](++tick),2100);
  };
  function resumeLater(){
   clearTimeout(returnTimer);
   returnTimer=setTimeout(()=>{
    if(el.matches(':active')||el.querySelector('input:active')||
       (i===2&&(search.value||document.activeElement===search))||
       (i===4&&save.matches(':hover'))){resumeLater();return}
    auto=true;refresh();
   },5000);
  }
  function takeOver(e){
   if(e.target.closest('figcaption'))return;
   auto=false;refresh();resumeLater();
  }
  for(const type of ['pointerdown','focusin','input'])el.addEventListener(type,takeOver);
  if(i===3)plot.addEventListener('pointerover',takeOver);
  if(i===4)save.addEventListener('pointerenter',takeOver);
  function start(){
   auto=true;
   if(motionPaused){motionPaused=false;syncMotion()}
   if(i===2){search.value='';search.oninput()}
   refresh();
  }
  pause.onclick=()=>{
   clearTimeout(returnTimer);
   if(!i&&!demo.paused){demo.pause();auto=false;refresh();return}
   if(motionPaused||!auto||!i)start();else{auto=false;refresh()}
  };
  replay.onclick=()=>{
   tick=0;
   if(!i)demo.currentTime=0;
   start();actions[i](0);
  };
  new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting&&entry.intersectionRatio>=.3;refresh()},{threshold:[0,.3]}).observe(el);
  return refresh;
 });
 const tabs=all('.demo-media [role=tab]');
 const instructions=[
  ['按空格预览，拖动时间轴找到目标帧。','Press Space and scrub to the frame you need.'],
  ['按 F 打开文件结构，搜索元素。','Press F and find an element in the scene.'],
  ['按 L 检查渲染耗时，悬停查看单帧。','Press L and hover over a bar for timing details.'],
  ['打开设置，调整填充模式和帧率上限。','Open settings to adjust fit and the frame rate cap.']
 ];
 let tour=true,inView=false,tourTimer,advancing=false;
 function refreshTour(){
  clearInterval(tourTimer);
  const active=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true');
  $('.tour output').textContent=(active+1)+'/4　'+tr(...instructions[active]);
  $('#tourToggle').textContent=tour&&!motionPaused?tr('Ⅱ 暂停','Ⅱ Pause'):tr('▶ 自动讲解','▶ Auto tour');
  if(!tour||motionPaused||document.hidden||!inView)return;
  tourTimer=setInterval(()=>{
   advancing=true;
   tabs[(active+1)%tabs.length].click();
   advancing=false;
  },4500);
 }
 $('#tourToggle').onclick=()=>{
  tour=motionPaused||!tour;
  if(tour&&motionPaused){motionPaused=false;syncMotion();update()}
  refreshTour();
 };
 for(const type of ['click','keydown'])$('.demo-media').addEventListener(type,e=>{
  if(!e.target.closest('[role=tab],img'))return;
  if(!advancing)tour=!$('dialog').open;
  refreshTour();
 });
 $('dialog').addEventListener('close',()=>{tour=true;refreshTour()});
 new IntersectionObserver(([e])=>{inView=e.isIntersecting;refreshTour()}).observe($('.demo-media'));
 let walking=false,walkTimer;
 function animateInstall(){
  clearInterval(walkTimer);
  if(!walking||motionPaused||document.hidden)return;
  walkTimer=setInterval(()=>walk(step+1),3500);
 }
 new IntersectionObserver(([entry])=>{
  walking=entry.isIntersecting;animateInstall();
 }).observe($('.install-copy'));
 $('.wizard').addEventListener('click',animateInstall);
 function update(){states.forEach(f=>f());refreshTour();animateInstall()}
 function localize(){
  tree(format);walk(step);
  search.placeholder=tr('搜索元素…','Find item…');
  if(!$('.rows button'))inspect(0);
  update();
 }
 search.oninput();zoom.oninput();color(0);choose(0);measure(0);localize();
 $('#language').addEventListener('click',localize);
 $('#motion').addEventListener('click',update);
 reduced.addEventListener('change',update);
 document.addEventListener('visibilitychange',update);
})();

