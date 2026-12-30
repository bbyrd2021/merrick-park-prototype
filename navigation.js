(()=>{
const root=document.getElementById('mp-motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const groups=[...document.querySelectorAll('.directory details')];
let currentHash=location.hash;

// Remember where a cross-page link was used, even after scrolling past the URL's anchor.
function rememberVisit(link){
 const section=link.closest('main > .section');
 if(!section||link.target==='_blank'||link.origin!==location.origin)return;
 const visit={section:section.id,open:groups.map(group=>group.open)};
 history.replaceState({...history.state,mpVisit:visit},'');
}
function markArrival(id){
 const section=document.getElementById(id);
 document.querySelector('.page-arrival')?.classList.remove('page-arrival');
 if(!section?.matches('main > .section'))return false;
 section.classList.add('page-arrival');
 section.querySelectorAll('img[loading="lazy"]').forEach(image=>{image.loading='eager';});
 return true;
}
// A cached document keeps completed animations. Restart just the entrance,
// without moving focus or competing with the browser's scroll restoration.
function replayEntrance(){
 if(reduced.matches)return;
 const page=document.documentElement;
 page.classList.add('reset-entrance');
 markArrival(history.state?.mpVisit?.section||location.hash.slice(1));
 void page.offsetWidth;
 page.classList.remove('reset-entrance');
}
window.addEventListener('pageshow',event=>{
 if(!event.persisted)return;
 currentHash=location.hash;
 replayEntrance();
});
if(!root)return;

// Restore the directory height before Back/Forward restores the scroll position.
const navigationType=performance.getEntriesByType('navigation')[0]?.type;
const visit=(!navigationType||navigationType==='back_forward')&&history.state?.mpVisit;
if(visit)groups.forEach((group,i)=>{group.open=visit.open[i]});
const sectionArrival=markArrival(visit?.section||currentHash.slice(1));
window.addEventListener('popstate',()=>{
 if(currentHash===location.hash)return;
 currentHash=location.hash;
 requestAnimationFrame(replayEntrance);
});
const menu=root.querySelector('#mp-menu'),nav=root.querySelector('#mp-nav');
const header=root.querySelector('header');
// A new document can paint before the browser scrolls to the fragment.
header.classList.toggle('is-scrolled',sectionArrival||window.scrollY>24);
const syncScrolled=()=>header.classList.toggle('is-scrolled',window.scrollY>24);
window.addEventListener('scroll',syncScrolled,{passive:true});
const syncHeaderHeight=()=>root.style.setProperty('--nav-height',header.getBoundingClientRect().height+'px');
new ResizeObserver(syncHeaderHeight).observe(header);syncHeaderHeight();
root.querySelector('#mp-year').textContent=new Date().getFullYear();
// Scroll reveals should never run over the initial entrance.
if(!reduced.matches&&'IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   entry.target.classList.add('is-visible');
   observer.unobserve(entry.target);
  }
 },{threshold:.08});
 root.querySelectorAll('.section:not(.page-arrival) :is(h2,.photo,blockquote)').forEach(el=>{
  el.classList.add('reveal-ready');
  observer.observe(el);
 });
}
const mobile=matchMedia('(max-width:850px)');
function setMenu(open){
 nav.classList.toggle('open',open);
 nav.inert=mobile.matches&&!open;
 if(open){
  nav.classList.add('menu-motion');
  nav.scrollTop=0;
 }
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
function closeMenu(){setMenu(false)}
closeMenu();
// Crossing the breakpoint is a layout change, not a menu dismissal.
mobile.addEventListener('change',()=>{
 nav.classList.remove('menu-motion');
 closeMenu();
});
window.addEventListener('pagehide',closeMenu);
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
// Keep the next keyboard target visible when focus leaves the dropdown.
function closeOutsideHeader(event){
 if(nav.classList.contains('open')&&!header.contains(event.target))closeMenu();
}
document.addEventListener('focusin',closeOutsideHeader);
document.addEventListener('click',closeOutsideHeader);
root.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const link=e.target.closest('a[href]');if(!link)return;
 if(!link.matches('[href^="#mp-"]')){
  rememberVisit(link);
  if(nav.contains(link))closeMenu();
  return;
 }
 const target=document.getElementById(link.hash.slice(1));if(!target)return;
 e.preventDefault();closeMenu();
 if(location.hash!==link.hash)history.pushState(null,'',link.hash);
 currentHash=location.hash;
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
 requestAnimationFrame(()=>target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'}));
});
})();
