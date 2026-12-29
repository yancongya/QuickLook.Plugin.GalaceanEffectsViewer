// Navigation, reveal groups and tabs adapted from SvgaViewer 2b4018c.
const $=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused=reduced.matches, english=new URLSearchParams(location.search).get('lang')==='en';
// Section entrances and exits share the existing motion preference and pause control.
const revealGroups = [
  ['#top .main-content', '#top .original-hero'],
  ['#format .split>div:first-child','#format .tree'],['#why .reasons','#why .route'],
  ...[...document.querySelectorAll('#features .chapter')].map((_, index) => [
    `#features .chapter:nth-child(${index + 1}) .detail`,
    `#features .chapter:nth-child(${index + 1}) .scene`
  ]),
  ['#demo .demo-copy', '#demo .demo-media'],
  ['#docs .docs-copy', '#docs .docs-panel'],
  ['#install .install-steps', '#install .install-copy'],
  ['#dev .split>div','#dev pre'],
  ['#download .split>div:first-child','#download .package'],
  ['footer .wrap:first-child', 'footer .fine']
];
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const element = entry.target;
      if (entry.isIntersecting) element.dataset.reveal = 'visible';
      else if (!element.contains(document.activeElement)) element.dataset.reveal = 'hidden';
    }
  }, { rootMargin: '0px 0px -7% 0px', threshold: 0.04 });
  for (const group of revealGroups) group.forEach((selector, index) => {
    const element = document.querySelector(selector);
    if (!element) return;
    element.dataset.reveal = 'hidden';
    element.dataset.revealSide = index % 2 ? 'right' : 'left';
    element.style.setProperty('--reveal-delay', `${index * 85}ms`);
    revealObserver.observe(element);
  });
  document.documentElement.classList.add('has-reveals');
  document.addEventListener('focusin', event => {
    event.target.closest('[data-reveal]')?.setAttribute('data-reveal', 'visible');
  });
}
const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const expanded = document.querySelector('.desktop-nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(expanded));
});
document.querySelectorAll('.desktop-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.desktop-nav').classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));

const sectionLinks=[...document.querySelectorAll('.desktop-nav a[href^="#"]')];
const sectionGroups=[['top','top'],['format','format'],['why','why'],['features','features'],['demo','demo'],['docs','docs'],['install','install'],['download','install'],['related','related']];
function activateNavigation(id){
 sectionLinks.forEach(link=>{
  const active=link.hash==='#'+id;link.classList.toggle('active',active);
  if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
 });
}
function updateNavigation(){
 const line=document.querySelector('.site-header').getBoundingClientRect().height+72;
 let active='top';
 for(const [id,group] of sectionGroups){const section=document.getElementById(id);if(section&&section.getBoundingClientRect().top<=line)active=group;}
 activateNavigation(active);
}
let navigationFrame=0;
addEventListener('scroll',()=>{if(!navigationFrame)navigationFrame=requestAnimationFrame(()=>{navigationFrame=0;updateNavigation();});},{passive:true});
addEventListener('resize',updateNavigation);
sectionLinks.forEach(link=>link.addEventListener('click',()=>activateNavigation(link.hash.slice(1))));
updateNavigation();

document.querySelectorAll('.docs-tabs').forEach(group=>{
const docTabs=[...group.querySelectorAll('button')];
function openDocTab(tab){
 docTabs.forEach(button=>{
  const selected=button===tab;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;
  document.getElementById(button.getAttribute('aria-controls')).hidden=!selected;
 });
}
docTabs.forEach((tab,index)=>{
 tab.addEventListener('click',()=>openDocTab(tab));
 tab.addEventListener('keydown',event=>{
  let next=index;
  if(event.key==='ArrowRight')next=(index+1)%docTabs.length;
  else if(event.key==='ArrowLeft')next=(index+docTabs.length-1)%docTabs.length;
  else if(event.key==='Home')next=0;
  else if(event.key==='End')next=docTabs.length-1;
  else return;
  event.preventDefault();openDocTab(docTabs[next]);docTabs[next].focus();
 });
});

 openDocTab(docTabs[0]);
});
const video=$('#player video'), panel=$('#player'), key=$('#space'),hero=$('.original-hero'), range=$('input');
let visible=false, open=true, manualPause=false;
function sync(){
 document.body.dataset.motion=motionPaused?'paused':'playing';
 $('#motion').textContent=motionPaused?'▷':'Ⅱ';
 $('#motion').setAttribute('aria-pressed',motionPaused);
 $('#motion').setAttribute('aria-label',motionPaused?(english?'Resume motion':'播放动效'):(english?'Pause motion':'暂停动效'));
 if(document.hidden||motionPaused) $('.frame-demo video')?.pause();
 if(!video)return;
 if(visible && open && !document.hidden && !motionPaused && !manualPause)video.play().catch(()=>{});
 else video.pause();
}
$('#motion').onclick=()=>{motionPaused=!motionPaused;sync()};
reduced.onchange=()=>{motionPaused=reduced.matches;sync()};
document.addEventListener('visibilitychange',sync);
const translated=document.querySelectorAll('[data-en]');
translated.forEach(e=>e.dataset.zh=e.innerHTML);
function translate(){
 document.documentElement.lang=english?'en':'zh-CN';
 translated.forEach(e=>e.innerHTML=english?e.dataset.en:e.dataset.zh);
 $('#language').textContent=english?'中':'EN';
 $('#menu').ariaLabel=english?'Menu':'菜单';
 document.querySelectorAll('[data-shot]').forEach(e=>e.src='assets/real-'+e.dataset.shot+(english?'.en':'.zh')+'.png');
 document.querySelectorAll('a[href^="./"],a[href^="develop"]').forEach(a=>{
 const url=new URL(a.href);url.search=english?'?lang=en':'';a.href=url;
 });
 if(video){
 document.title=english?'Galacean Effects Viewer for QuickLook':'动效预览 · Galacean Effects Viewer for QuickLook';
 document.querySelectorAll('video').forEach(v=>v.poster=$('#playback img').src);
 
 range.ariaLabel=english?'Timeline':'时间轴';
 playLabel();
 }
 sync();
}
$('#language').onclick=()=>{english=!english;translate()};
function playLabel(){
 $('#play').textContent=video.paused?'▶':'Ⅱ';
 $('#play').ariaLabel=video.paused?(english?'Play':'播放'):(english?'Pause':'暂停');
}
translate();
function closeMenu(){
 $('.desktop-nav').classList.remove('open');menu.setAttribute('aria-expanded','false');
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
if(video){
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.15}).observe(hero);
 function setOpen(value){
 open=value;
 panel.classList.toggle('closed',!open);panel.inert=!open;
 key.setAttribute('aria-expanded',open);
 if(!open)key.focus({preventScroll:true});
 sync();
 }
 key.onclick=()=>setOpen(!open);
 $('#close').onclick=()=>setOpen(false);
 const files=document.querySelectorAll('.files button');
 files.forEach(file=>file.onclick=()=>{
 files.forEach(f=>f.setAttribute('aria-pressed',f===file));
 $('#filename').textContent=file.lastChild.textContent;
 video.currentTime=0;setOpen(true);key.focus({preventScroll:true});
 });
 let held=false;
 document.addEventListener('keydown',e=>{
 if($('dialog').open)return;
 if(e.key==='Escape'&&open&&visible)setOpen(false);
 if(e.code!=='Space'||!visible||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('a,input,button,summary,[contenteditable]')||!(e.target===document.body||hero.contains(e.target)))return;
 e.preventDefault();held=true;key.classList.add('down');
 });
 function release(){held=false;key.classList.remove('down')}
 window.addEventListener('blur',release);
 document.addEventListener('keyup',e=>{if(e.code==='Space'&&held){release();if(visible)setOpen(!open)}});
 $('#play').onclick=()=>{manualPause=!video.paused;if(!manualPause)motionPaused=false;sync()};
 video.onplay=video.onpause=playLabel;
 video.ontimeupdate=()=>{range.value=video.currentTime;$('output').textContent='0:'+String(Math.floor(video.currentTime)).padStart(2,'0')+' / 0:10'};
 range.oninput=()=>video.currentTime=Number(range.value);
 video.onerror=()=>{video.hidden=true;$('.controls').hidden=true;$('.screen').replaceChildren($('#playback img').cloneNode())};
 const modal=$('dialog');
 document.querySelectorAll('img[data-shot]').forEach(img=>{
 img.tabIndex=0;img.setAttribute('role','button');
 img.onclick=()=>{$('dialog img').src=img.src;modal.showModal()};
 img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}};
 });
 modal.onclick=()=>modal.close();
}
const demo=$('.frame-demo video');
if(demo){
 const [play,prev,next,speed]=document.querySelectorAll('.frame-demo button');
 const frame=$('.frame-demo input');
 const seek=n=>{demo.pause();demo.currentTime=Math.max(0,Math.min(239,n))/24};
 prev.onclick=()=>seek(Math.round(demo.currentTime*24)-1);
 next.onclick=()=>seek(Math.round(demo.currentTime*24)+1);
 frame.oninput=()=>seek(+frame.value);
 speed.onclick=()=>{
  const rates=[.5,1,1.5,2];
  demo.playbackRate=rates[(rates.indexOf(demo.playbackRate)+1)%4];
  speed.textContent=demo.playbackRate+'×';
 };
 play.onclick=()=>{if(demo.paused){motionPaused=false;sync();demo.play().catch(()=>{})}else demo.pause()};
 demo.onplay=demo.onpause=()=>play.textContent=demo.paused?'▶':'Ⅱ';
 demo.ontimeupdate=()=>frame.value=Math.round(demo.currentTime*24);
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)demo.pause()}).observe(demo);
 demo.onerror=()=>$('.frame-demo').replaceWith($('#playback img').cloneNode());
}

