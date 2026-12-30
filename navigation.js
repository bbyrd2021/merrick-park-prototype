(()=>{
const root=document.getElementById('mp-motion');
const menu=root.querySelector('#mp-menu'),nav=root.querySelector('#mp-nav');
const header=root.querySelector('header');
// Keep the anchor stationary. Only its contents enter, once per page load.
const arrival=document.getElementById(location.hash.slice(1));
const sectionArrival=arrival?.matches('main > .section');
if(sectionArrival){
 arrival.classList.add('page-arrival');
 arrival.querySelectorAll('img[loading="lazy"]').forEach(image=>{image.loading='eager';});
}
// A new document can paint before the browser scrolls to the fragment.
header.classList.toggle('is-scrolled',sectionArrival||window.scrollY>24);
const syncScrolled=()=>header.classList.toggle('is-scrolled',window.scrollY>24);
window.addEventListener('scroll',syncScrolled,{passive:true});
const syncHeaderHeight=()=>root.style.setProperty('--nav-height',header.getBoundingClientRect().height+'px');
new ResizeObserver(syncHeaderHeight).observe(header);syncHeaderHeight();
root.querySelector('#mp-year').textContent=new Date().getFullYear();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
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
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}
window.addEventListener('pagehide',closeMenu);
menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');};
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
// Keep the next keyboard target visible when focus leaves the dropdown.
function closeOutsideHeader(event){
 if(nav.classList.contains('open')&&!header.contains(event.target))closeMenu();
}
document.addEventListener('focusin',closeOutsideHeader);
document.addEventListener('click',closeOutsideHeader);
const mobile=matchMedia('(max-width:850px)');mobile.addEventListener('change',closeMenu);
root.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const link=e.target.closest('a[href^="#mp-"]');if(!link)return;
 const target=document.getElementById(link.hash.slice(1));if(!target)return;
 e.preventDefault();closeMenu();
 if(location.hash!==link.hash)history.pushState(null,'',link.hash);
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
 requestAnimationFrame(()=>target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'}));
});
})();
