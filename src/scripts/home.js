(()=>{
const root=document.getElementById('mp-motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
root.querySelectorAll('.directory details').forEach(item=>{
 const panel=item.querySelector('.ministry-panel');
 if(!panel.animate)return;
 let motion;
 item.querySelector('summary').addEventListener('click',event=>{
  if(reduced.matches && !motion)return;
  event.preventDefault();
  const expand=!item.open || item.classList.contains('closing');
  // Capture the current frame before reversing an unfinished glide.
  const from=item.open ? panel.getBoundingClientRect().height : 0;
  motion?.cancel();
  item.open=true;
  item.classList.toggle('closing',!expand);
  const to=expand ? panel.getBoundingClientRect().height : 0;
  const settle=()=>{
   item.open=expand;
   item.classList.remove('closing');
   motion=null;
  };
  if(reduced.matches || from===to){settle();return;}
  motion=panel.animate([{height:from+'px'},{height:to+'px'}],{
   duration:420,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'
  });
  motion.onfinish=({target})=>{
   if(target!==motion)return;
   settle();
   target.cancel();
  };
 });
});
root.querySelector('#mp-form')?.addEventListener('submit',e=>{e.preventDefault();root.querySelector('#mp-form-status').textContent='Preview only — no email has been submitted.';});
})();
