// Dark Reader repaints a light page by guessing at its colours, and these guesses break ours. When
// it is at work, show the site's own dark theme and ask it to step aside with its documented lock.
// Loaded right after the stylesheet and without defer, so that the first paint is already dark.
'use strict';
(() => {
  const root=document.documentElement;
  function dark() {
    for(const sheet of document.styleSheets) {
      if(!sheet.href?.includes('/wordwisp/assets/style.css')) continue;
      for(const {media} of sheet.cssRules) {
        if(media) media.mediaText=media.mediaText.replace(/\(prefers-color-scheme:\s*dark\)/,'(min-width: 0px)');
      }
    }
    root.style.colorScheme='dark';
    document.querySelector('meta[name="color-scheme"]').content='dark';
    const lock=document.createElement('meta');
    lock.name='darkreader-lock';
    document.head.append(lock);
    // Its filter and static modes ignore the lock, but are a single style element.
    document.getElementById('dark-reader-style')?.remove();
    document.dispatchEvent(new Event('ww-dark'));
  }
  const active=()=>root.hasAttribute('data-darkreader-mode') || root.hasAttribute('data-darkreader-scheme');
  if(active()) { dark(); return; }
  // The extension can also arrive later, or be switched on while the page is open.
  const watch=new MutationObserver(()=>{
    if(!active()) return;
    watch.disconnect();
    dark();
  });
  watch.observe(root,{attributes:true,attributeFilter:['data-darkreader-mode','data-darkreader-scheme']});
})();
