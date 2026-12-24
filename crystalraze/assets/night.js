// Dark Reader repaints a light page by guessing at its colours. This page has a night of its own: when the extension
// is at work, night falls, and its documented lock asks it to step aside. Loaded without defer, before the first paint.
'use strict';
document.documentElement.classList.add('live');
(() => {
  const root=document.documentElement, marks=['data-darkreader-mode','data-darkreader-scheme'];
  const active=()=>marks.some(m=>root.hasAttribute(m));
  function night() {
    root.dataset.night='';
    const lock=document.createElement('meta');
    lock.name='darkreader-lock';
    document.head.append(lock);
    document.getElementById('dark-reader-style')?.remove();
  }
  if(active()) { night(); return; }
  const watch=new MutationObserver(()=>{ if(active()) { watch.disconnect(); night(); } });
  watch.observe(root,{attributes:true,attributeFilter:marks});
})();
