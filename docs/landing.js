const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.getElementById('motion');
const $=s=>document.querySelector(s);
const hero = document.querySelector('.original-hero');
let motionPaused = reduced.matches;
function syncMotion(){
  document.body.dataset.motion=motionPaused?'paused':'playing';
  motionButton.setAttribute('aria-pressed',String(motionPaused));
  motionButton.setAttribute('aria-label',motionPaused?'播放页面动效':'暂停页面动效');
  motionButton.textContent=motionPaused?'▷':'Ⅱ';
  
  syncFlow();
  if(motionPaused||document.hidden) document.querySelectorAll('video').forEach(video=>video.pause());
  hero.contentWindow?.postMessage({type:'motion',paused:motionPaused||document.hidden},location.origin);
}
hero.addEventListener('load',syncMotion);
motionButton.addEventListener('click',()=>{motionPaused=!motionPaused;syncMotion()});
reduced.addEventListener('change',()=>{motionPaused=reduced.matches;syncMotion()});
document.addEventListener('visibilitychange',syncMotion);
syncMotion();

// Section entrances and exits share the existing motion preference and pause control.
const revealGroups = [
  ['#top .main-content', '#top .original-hero'],
  ['#why .why-copy', '#why .pain-list', '#why .pain-turn'],
  ...[...document.querySelectorAll('#features .chapter')].map((_, index) => [
    `#features .chapter:nth-child(${index + 1}) .detail`,
    `#features .chapter:nth-child(${index + 1}) .scene`
  ]),
  ['#demo .demo-copy', '#demo .demo-media'],
  ['#docs .docs-copy', '#docs .docs-panel'],
  ['#install .install-steps', '#install .install-copy'],
  ['#dev .story-heading', '#dev .developer-workspace'],
  ['#download h2', '#download p', '#download .download-buttons', '#download .download-note'],
  ['.page-footer .wrap:first-child', '.page-footer .footer-fine']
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
const helpToggle = document.getElementById('help-toggle');
const helpPanel = document.getElementById('help-panel');
helpToggle.addEventListener('click', () => {
  helpPanel.hidden = !helpPanel.hidden;
  helpToggle.setAttribute('aria-expanded', String(!helpPanel.hidden));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    helpPanel.hidden = true;
    helpToggle.setAttribute('aria-expanded', 'false');
    document.querySelector('.desktop-nav').classList.remove('open');
    document.getElementById('menu').setAttribute('aria-expanded', 'false');
  }
});
const menu = document.getElementById('menu');
menu.addEventListener('click', () => {
  const expanded = document.querySelector('.desktop-nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', String(expanded));
});
document.querySelectorAll('.desktop-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.desktop-nav').classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));

const language = document.getElementById('language');
let english = false;
document.querySelectorAll('[data-en]').forEach(element => { element.dataset.zh = element.innerHTML; });
language.addEventListener('click', () => {
  english = !english;
  document.documentElement.lang = english ? 'en' : 'zh-CN';
  document.querySelectorAll('[data-en]').forEach(element => { element.innerHTML = english ? element.dataset.en : element.dataset.zh; });
  language.textContent=english?'中':'EN';
 document.querySelectorAll('[data-shot]').forEach(img=>img.src='assets/real-'+img.dataset.shot+(english?'.en':'.zh')+'.png');
 document.querySelectorAll('a[href*="develop.html"]').forEach(a=>{const u=new URL(a.href);u.search=english?'?lang=en':'';a.href=u.href});
  language.setAttribute('aria-label', english ? '切换到中文' : 'Switch to English');
  sendHeroLanguage();
  updateNavigation();
});

// Preserve the live component's page-level Space gesture across its CSS isolation frame.
let heroInView=false, heroKeyHeld=false;
new IntersectionObserver(entries=>{heroInView=entries[0].isIntersecting},{threshold:.2}).observe(hero);
window.addEventListener('keydown',event=>{
 if(event.code!=='Space'||event.altKey||event.ctrlKey||event.metaKey||(!heroInView&&!heroKeyHeld))return;
 const active=document.activeElement;
 if(active?.matches('input,textarea,select,button,a,[contenteditable="true"]'))return;
 event.preventDefault();
 if(event.repeat||heroKeyHeld)return;
 heroKeyHeld=true;
 hero.contentWindow?.postMessage({type:'hero-key',phase:'down'},location.origin);
});
window.addEventListener('keyup',event=>{
 if(event.code!=='Space'||!heroKeyHeld)return;
 event.preventDefault();heroKeyHeld=false;
 hero.contentWindow?.postMessage({type:'hero-key',phase:'up'},location.origin);
});
window.addEventListener('blur',()=>{
 if(!heroKeyHeld)return;heroKeyHeld=false;
 hero.contentWindow?.postMessage({type:'hero-key',phase:'cancel'},location.origin);
});

function sendHeroLanguage(){hero.contentWindow?.postMessage({type:'language',english:document.documentElement.lang==='en'},location.origin);}
hero.addEventListener('load',sendHeroLanguage);
sendHeroLanguage();
function syncFlow(){
 document.querySelectorAll('.workflow-graphic,.story-motion').forEach(graphic=>{
  graphic.setAttribute('data-paused',String(motionPaused||document.hidden||graphic.dataset.visible!=='true'));
 });
}
const storyObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{entry.target.dataset.visible=String(entry.isIntersecting)});
 syncFlow();
},{threshold:.15});
document.querySelectorAll('.workflow-graphic,.story-motion').forEach(graphic=>storyObserver.observe(graphic));

const sectionLinks=[...document.querySelectorAll('.desktop-nav a[href^="#"]')];
const sectionGroups=[['top','top'],['why','why'],['features','features'],['demo','features'],['docs','docs'],['install','install'],['dev','dev'],['download','install']];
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
 const modal=$('dialog');
 document.querySelectorAll('img[data-shot]').forEach(img=>{
 img.tabIndex=0;img.setAttribute('role','button');
 img.onclick=()=>{$('dialog img').src=img.src;modal.showModal()};
 img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}};
 });
 modal.onclick=()=>modal.close();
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
 play.onclick=()=>{if(demo.paused){motionPaused=false;syncMotion();demo.play().catch(()=>{})}else demo.pause()};
 demo.onplay=demo.onpause=()=>play.textContent=demo.paused?'▶':'Ⅱ';
 demo.ontimeupdate=()=>frame.value=Math.round(demo.currentTime*24);
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)demo.pause()}).observe(demo);
 demo.onerror=()=>$('.frame-demo').replaceWith($('#playback img').cloneNode());
}


document.querySelectorAll('[data-files]').forEach((a,i)=>a.onclick=()=>{
 document.querySelector('[aria-controls=files]').click();
 document.querySelectorAll('.chooser button')[i].click();
});
window.addEventListener('keydown',e=>{
 if(e.key==='Escape')hero.contentWindow.postMessage({type:'escape'},location.origin);
});
if(new URLSearchParams(location.search).get('lang')==='en')language.click();

demo.addEventListener('playing',()=>demo.dataset.ready='true');
demo.addEventListener('seeked',()=>demo.dataset.ready='true');
$('#canvas .btn').addEventListener('click',()=>$('[aria-controls=keys]').click());
$('#performance .btn').addEventListener('click',()=>$('[aria-controls=info]').click());
$('#structure-demo .btn').addEventListener('click',()=>$('[aria-controls=structure]').click());
