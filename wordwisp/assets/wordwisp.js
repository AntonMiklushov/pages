'use strict';
(() => {
  const {$,all,motion,clamp,t,read,save,animate,hues,beat,enableSound,goo,paintGoo,circle,Wheel}=WW;
  const root=document.documentElement;
  root.classList.add('js');
  const pages = new Map([[location.pathname,document.cloneNode(true)]]);
  const wait = ms=>new Promise(resolve=>setTimeout(resolve,ms));
  let busy=false, hero, observer, mounted, activePath=location.pathname;
  history.scrollRestoration='manual';

  // Every route uses each slot once, even for repeated letters. Avoid chords
  // grazing a third letter or hiding beneath the central shuffle button.
  let previousRoute='';
  function route(count, demo=false) {
    const gap=(a,b)=>Math.min(Math.abs(a-b),count-Math.abs(a-b));
    const valid=(a,b)=>{
      const step=gap(a,b);
      if(demo && step===Math.floor(count/2)) return false;
      if(step===1) return true;
      const clearance=2*96*Math.sin(Math.PI/count)*Math.sin(Math.PI*(step-1)/count);
      return clearance>35*Math.min(1,9/count);
    };
    // Grow one contiguous arc from either end. Every new chord stays on
    // the unvisited side of its predecessor, so the trace cannot cross itself.
    const target=demo ? 1+Math.floor(Math.random()*2) : Math.ceil(count/4);
    let best, score=Infinity;
    for(let n=0;n<24;n++) {
      const first=Math.floor(Math.random()*count), path=[first];
      let left=first, right=first, diagonals=0, run=0;
      while(path.length<count) {
        const a=(left+count-1)%count, b=(right+1)%count;
        const last=path.at(-1), adjacent=last===left?a:b;
        const opposite=adjacent===a?b:a;
        const cross=valid(last,opposite) && Math.random()<(run? .62:.16);
        const next=cross?opposite:adjacent;
        if(next===a) left=a; else right=b;
        if(gap(last,next)>1 && (!demo || path.length<5)) {
          diagonals++;
          run=0;
        } else run++;
        path.push(next);
      }
      if(Math.random()<.5) {
        for(let i=0;i<path.length;i++) path[i]=count-1-path[i];
      }
      if(path.join()===previousRoute) continue;
      const cost=Math.abs(diagonals-target);
      if(cost<score) { score=cost; best=path; }
      if(!cost) break;
    }
    best??=Array.from({length:count},(_,i)=>i);
    previousRoute=best.join();
    return best;
  }

  // Keep the letters upright while moving their actual centres around the rim.
  // Choose a different start and a visibly different angle even after a reload.
  const layouts=new Map();
  function layout(count, demo=false) {
    const key=demo?'sample':'navigation';
    let previous=layouts.get(key);
    try { previous??=JSON.parse(sessionStorage.getItem('ww.'+key)); } catch {}
    const order=route(count,demo);
    const turn=previous ? ((previous.turn*count+.32+.36*Math.random())%1)/count : Math.random()/count;
    if(previous) {
      const first=turn+order[0]/count;
      if(Math.cos(2*Math.PI*(first-previous.first))>.45) {
        const shift=Math.floor(count/2);
        for(let i=0;i<order.length;i++) order[i]=(order[i]+shift)%count;
      }
    }
    const last={turn,first:turn+order[0]/count,count};
    layouts.set(key,last);
    try { sessionStorage.setItem('ww.'+key,JSON.stringify(last)); } catch {}
    return {turn,order};
  }

  let patterns=[];
  function wallpaper() {
    const wall=$('#wallpaper'), points=circle(5,103);
    const words=t(['ВЕСНА','ИСКРА','ОКЕАН','ВОЛНА'],['BLOOM','LIGHT','WATER','CLOUD']);
    const defs=words.map((word,i)=>{
      const order=route(5);
      const glyphs=points.map((p,j)=>`<text style="font:500 45px Golos,sans-serif;opacity:.19" x="${p.x}" y="${p.y+14}" text-anchor="middle">${word[order.indexOf(j)]}</text>`).join('');
      return {order,html:`<symbol id="motif${i}" viewBox="0 0 300 300"><path opacity=".095" d="${goo(points,order.slice(0,3))}"/>${glyphs}</symbol>`};
    });
    const ornaments=[[84,37,77,0,-18],[318,100,88,1,16],[142,246,69,2,-9],[401,294,84,3,23]];
    const letters=[[173,90,'И','W'],[353,45,'Я','G'],[45,181,'Р','R'],[280,260,'А','A'],[211,332,'Л','L'],[393,176,'С','S'],[65,315,'О','O']];
    const uses=ornaments.map(([x,y,d,i,angle])=>`<use href="#motif${i}" x="${x-d/2}" y="${y-d/2}" width="${d}" height="${d}" transform="rotate(${angle} ${x} ${y})"/>`).join('');
    const loose=letters.map(([x,y,ru,en],i)=>`<text x="${x}" y="${y}" transform="rotate(${i%2?21:-26} ${x} ${y})">${t(ru,en)}</text>`).join('');
    wall.innerHTML=`<svg width="100%" height="100%"><defs>${defs.map(d=>d.html).join('')}<pattern id="paper" width="460" height="364" patternTransform="rotate(-8)" patternUnits="userSpaceOnUse">${uses}${loose}</pattern></defs><rect width="100%" height="100%" fill="url(#paper)"/></svg>`;
    patterns=defs.map(({order},i)=>({order,points,path:$('#motif'+i+' path'),last:-1}));
  }
  function scroll() {
    $('.top').classList.toggle('scrolled',scrollY>14);
    if(!motion.matches) {
      $('#wallpaper').style.setProperty('--shift',-scrollY*.09+'px');
      // Extend the small trails as the page moves. One shared pattern per motif.
      const offset=scrollY/270;
      for(const item of patterns) {
        const {points,order,path}=item;
        const phase=Math.round(36*(1-Math.cos(offset)))/36;
        if(phase===item.last) continue;
        item.last=phase;
        const i=2+Math.floor(phase), f=phase%1, a=points[order[i]], b=points[order[i+1]];
        const tip=b && f>.02 ? {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f} : null;
        path.setAttribute('d',goo(points,order.slice(0,i+1),tip));
      }
    }
    if (!hero) return;
    let active='';
    for(const id of ['modes','shots','facts']) {
      if($('#'+id).getBoundingClientRect().top<innerHeight*.44) active='#'+id;
    }
    all('nav a').forEach(a=>{if(a.hash===active) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current');});
  }
  let scrollFrame;
  window.addEventListener('scroll',()=>{
    scrollFrame??=requestAnimationFrame(()=>{scrollFrame=null;scroll();});
  },{passive:true});
  // DifficultySlider.kt. Form a tangent bridge between the fill and thumb.
  // At the left stop the thumb contains the end of the fill, so there is no bridge.
  function sliderBridge(x) {
    const rail=15, knob=27, c=Math.max(16,x-30), d=x-c;
    if(d<=knob-rail) return '';
    const q=Math.PI/2, spread=Math.acos((rail-knob)/d);
    const angle=(a,b)=>Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1));
    const a=Math.max(q,(angle(rail,knob)+spread)/2);
    const b=(Math.PI-angle(knob,rail)+spread)/2;
    const point=(x,y,r,t)=>[x+r*Math.cos(t),y+r*Math.sin(t)];
    const p=point(c,0,rail,a), r=point(x,0,knob,b);
    const scale=Math.min(1.2,Math.hypot(p[0]-r[0],p[1]-r[1])/(rail+knob))*Math.min(1,2*d/(rail+knob));
    const h=point(...p,rail*scale,a-q), k=point(...r,knob*scale,b+q);
    const side=([x,y],sign)=>x+','+(28+sign*y);
    return `M${side(p,1)} C${side(h,1)} ${side(k,1)} ${side(r,1)} L${side(r,-1)} C${side(k,-1)} ${side(h,-1)} ${side(p,-1)}Z`;
  }
  function sliderGraphic(wrap) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','rail');
    svg.setAttribute('aria-hidden','true');
    svg.innerHTML='<rect class="base" x="1" y="13" height="30" rx="15"/>'+
      '<rect class="fill" x="1" y="13" height="30" rx="15"/><path class="join"/>'+
      '<circle class="stop" cy="28" r="4"/>'.repeat(4)+
      '<circle class="knob" cy="28" r="27"/><circle class="core" cy="28" r="12"/>';
    $('.rail',wrap).replaceWith(svg);
    const base=$('.base',svg), fill=$('.fill',svg), join=$('.join',svg);
    const stops=all('.stop',svg), thumb=all('.knob,.core',svg);
    // Match the native range's 56px hit target. Both ends of the painted knob
    // stay a full pixel inside this viewport, including during spring overshoot.
    let step, value=0;
    function draw(v) {
      value=v;
      if(step<=0) return;
      const x=28+step*v;
      const i=Math.min(2,Math.floor(v));
      svg.style.setProperty('--h',hues[i]+(hues[i+1]-hues[i])*(v-i));
      fill.setAttribute('width',Math.max(30,x-1));
      join.setAttribute('d',sliderBridge(x));
      stops.forEach((dot,i)=>dot.classList.toggle('past',i<v));
      thumb.forEach(circle=>circle.setAttribute('cx',x));
    }
    function resize(width) {
      step=(width-56)/3;
      if(step<=0) return;
      base.setAttribute('width',width-2);
      stops.forEach((dot,i)=>dot.setAttribute('cx',28+i*step));
      draw(value);
    }
    resize(svg.getBoundingClientRect().width);
    const size=new ResizeObserver(([entry])=>resize(entry.contentRect.width));
    size.observe(svg);
    mounted.signal.addEventListener('abort',()=>size.disconnect());
    return draw;
  }
  function themeSlider() {
    const input=$('#tier'), stops=all('.stops button'), wrap=$('.difficulty');
    let pos=clamp(Math.round(Number(read('colour')??1)),0,3), goal=pos, stop, frame, quiet=false;
    if(!input) { root.style.setProperty('--h',hues[pos]); return; }
    const draw=sliderGraphic(wrap), label=$('output',wrap);
    function paint(value) {
      pos=clamp(value,0,3);
      draw(pos);
      // The rail interpolates continuously. Only a new tier needs a page-wide
      // palette, an announcement and a sound.
      const next=Math.round(pos);
      if(next===stop) return;
      if(stop!=null && !quiet) beat('select',next);
      stop=next;
      root.style.setProperty('--h',hues[stop]);
      stops.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===stop));
      label.textContent=stops[stop].textContent;
      input.setAttribute('aria-valuetext',label.textContent);
    }
    function settle(next) {
      cancelAnimationFrame(frame);
      frame=null;
      const start=performance.now(), from=pos;
      goal=next;
      save('colour',next);
      input.value=next;
      if(motion.matches || from===next) { paint(next); return; }
      // Damping ratio .62, stiffness 420, as in DifficultySlider.kt.
      const k=Math.sqrt(420), w=k*Math.sqrt(1-.62**2);
      function spring(now) {
        const sec=Math.max(0,now-start)/1000;
        const amplitude=(from-next)*Math.exp(-.62*k*sec);
        if(Math.abs(amplitude)<.001) { frame=null;paint(next);return; }
        paint(next+amplitude*(Math.cos(w*sec)+.62*k/w*Math.sin(w*sec)));
        frame=requestAnimationFrame(spring);
      }
      frame=requestAnimationFrame(spring);
    }
    input.value=pos;
    paint(pos);
    // The slider and the Daily share one difficulty. A tier picked in the Daily lands here silently.
    WW.tier={get:()=>goal,set(next) {
      if(next===goal && next===pos) return;
      cancelAnimationFrame(frame);
      frame=null;
      goal=next;
      save('colour',next);
      input.value=next;
      quiet=true;
      paint(next);
      quiet=false;
    }};
    // A second drag can catch the spring before it reaches its stop.
    // Align the native hit target once, then let the range own the drag.
    input.onpointerdown=e=>{
      if(frame==null || e.button!==0) return;
      cancelAnimationFrame(frame);
      frame=null;
      input.value=pos;
      input.setPointerCapture(e.pointerId);
    };
    input.onlostpointercapture=()=>{
      if(frame==null && !Number.isInteger(pos)) settle(Math.round(pos));
    };
    input.oninput=()=>{
      cancelAnimationFrame(frame);
      frame=null;
      goal=Math.round(input.valueAsNumber);
      paint(input.valueAsNumber);
    };
    input.onchange=()=>settle(Math.round(input.valueAsNumber));
    input.onkeydown=e=>{
      const current=Math.round(input.valueAsNumber);
      const next={ArrowLeft:current-1,ArrowDown:current-1,ArrowRight:current+1,ArrowUp:current+1,Home:0,End:3}[e.key];
      if(next!==undefined){e.preventDefault();settle(clamp(next,0,3));}
    };
    stops.forEach((b,i)=>b.onclick=()=>settle(i));
    mounted.signal.addEventListener('abort',()=>cancelAnimationFrame(frame));
  }
  // Draw a trace continuously from disc to disc. Used for the hero and navigation.
  function trace(svg,getPoints,order,duration,progress,scale=1) {
    const start=performance.now();
    let frame;
    function paint(now) {
      if(!svg.isConnected) return;
      const points=getPoints();
      const n=motion.matches ? 1 : clamp((now-start)/duration);
      const pos=n*(order.length-1), i=Math.floor(pos);
      const a=points[order[i]],b=points[order[i+1]], f=pos-i;
      const tip=b && f>.02 ? {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f} : null;
      // Long names keep a moving tail. Slide the oldest disc into the next
      // while the head reaches its new letter, keeping the ring readable.
      const first=order.length>8 ? Math.max(0,i-5) : 0;
      const active=order.slice(first,i+1);
      let positions=points;
      if(order.length>8 && i>=5 && b) {
        const [u,v]=active.map(slot=>points[slot]);
        positions=points.slice();
        positions[active[0]]={x:u.x+(v.x-u.x)*f,y:u.y+(v.y-u.y)*f};
      }
      paintGoo(svg,positions,active,tip,scale,1,null,points);
      const covered=(p,q,r)=>Math.hypot(p.x-q.x,p.y-q.y)<r*scale;
      const tailLeft=positions!==points && !covered(points[active[0]],positions[active[0]],31.875);
      progress(i+1,first+Number(tailLeft),tip && covered(tip,b,20.4));
      if(n<1) frame=requestAnimationFrame(paint);
    }
    paint(start);
    return ()=>cancelAnimationFrame(frame);
  }
  function sample() {
    const answer=$('.answer'), prompt=$('.prompt span'), initial=prompt.textContent;
    const words=t(['СЛОВО','ВЕСНА','ИСКРА','ВОЛНА'],['BLOOM','LIGHT','DREAM','CLOUD']);
    let index=Math.floor(Math.random()*words.length), stopTrace, timer, feedbackTimer;
    function replayGuide() {
      if(!answer.isConnected || hero.slots.length || hero.pointer!=null || hero.shuffling) return;
      const remaining=hero.letters.slice();
      const order=[...words[index]].map(c=>{
        const i=remaining.indexOf(c);
        remaining[i]=null;
        return i;
      });
      guide(order);
    }
    function guide(order) {
      stopTrace=trace(hero.svg,()=>hero.points,order,1100,n=>{
        hero.preview=()=>paintGoo(hero.svg,hero.points,order.slice(0,n));
        [...answer.children].forEach((el,i)=>{
          el.classList.toggle('lit',i<n);
          hero.nodes[order[i]].classList.toggle('traced',i<n);
        });
      });
    }
    function render() {
      const word=words[index];
      const last=layouts.get('sample');
      const count=last ? (last.count===6?7:6) : 6+Math.floor(Math.random()*2);
      const {turn,order}=layout(count,true);
      const spare=[...t('КЛТИДУЗМ','STANERYK')].filter(c=>!word.includes(c));
      const letters=Array(count);
      order.forEach((slot,i)=>{
        letters[slot]=word[i]??spare.splice(Math.floor(Math.random()*spare.length),1)[0];
      });
      hero.set(letters.join(''),turn);
      clearTimeout(timer);
      answer.replaceChildren(...[...word].map(c=>{
        const tile=document.createElement('span');tile.textContent=c;return tile;
      }));
      prompt.textContent=initial;
      guide(order.slice(0,word.length));
    }
    function change(value) {
      stopTrace?.();
      hero.preview=null;
      hero.nodes.forEach(el=>el.classList.remove('traced'));
      clearTimeout(timer);
      prompt.textContent=initial;
      [...answer.children].forEach((el,i)=>el.classList.toggle('lit',value[i]===el.textContent));
      if(!value) timer=setTimeout(replayGuide,2200);
      if(value.length===words[index].length && !hero.drag) timer=setTimeout(()=>hero.finish(),240);
    }
    function submit(word) {
      clearTimeout(timer);
      const correct=word===words[index];
      beat(correct?'grid':'miss');
      hero.locked=true;
      prompt.textContent=correct?t('Получилось!','Nice work!'):t('Попробуйте ещё раз','Try again');
      animate(answer,correct?[{scale:1},{scale:1.07},{scale:1}]:[{translate:'-6px'},{translate:'6px'},{translate:'-4px'},{translate:'0'}]);
      feedbackTimer=setTimeout(()=>{
        if(!answer.isConnected) return;
        hero.locked=false;
        if(correct) {index=(index+1)%words.length; render();}
        else hero.reset();
      },620);
    }
    hero=new Wheel($('.demo .wheel'),change,submit);
    const wheel=hero;
    mounted.signal.addEventListener('abort',()=>{
      stopTrace?.();
      clearTimeout(timer);
      clearTimeout(feedbackTimer);
      wheel.size.disconnect();
    });
    render();
    animate($('.demo .wheel'),[{translate:'0 62svh',opacity:0},{translate:'0',opacity:1}],565);
    animate(answer,[{translate:'0 28px',opacity:0},{translate:'0',opacity:1}],440);
    animate($('.demo .prompt'),[{translate:'0 32px',opacity:0},{translate:'0',opacity:1}],435,135);
    $('.help').onclick=()=>openDialog($('#guide'));
    $('.try').onclick=()=>{ dismiss($('#guide')); if(!hero.locked) hero.reset(); };
  }
  // Every overlay has a history entry, so that Back closes it instead of leaving the page.
  // The Daily has its own address and gets its entry in navigate().
  function openDialog(dialog) {
    dialog.showModal();
    if(dialog.id!=='daily' && history.state?.overlay!==dialog.id)
      history.pushState({...history.state,overlay:dialog.id},'');
    animate(dialog,[{opacity:0,translate:'0 14px',scale:.97},{opacity:1,translate:'0',scale:1}],300);
  }
  async function closeDialog(dialog) {
    if(!dialog?.open || dialog.classList.contains('closing')) return;
    dialog.classList.add('closing');
    await animate(dialog,[{opacity:1,translate:'0'},{opacity:0,translate:'0 10px'}],175)?.finished.catch(()=>{});
    dialog.close();
    dialog.classList.remove('closing');
  }
  function gallery() {
    const strip=$('.strip'), shots=all('a',strip), viewer=$('#viewer'), photo=$('img',viewer);
    let at=0, origin;
    function step() {
      return shots[1].offsetLeft-shots[0].offsetLeft;
    }
    function paging() {
      $('.paging .prev').disabled=strip.scrollLeft<2;
      $('.paging .next').disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2;
    }
    const size=new ResizeObserver(paging);
    size.observe(strip);
    mounted.signal.addEventListener('abort',()=>size.disconnect());
    strip.onscroll=paging;
    function show(i,dir=0) {
      at=(i+shots.length)%shots.length;
      const src=$('img',shots[at]), name=$('span',shots[at]).textContent;
      photo.alt=name;
      photo.src=src.currentSrc || src.src;
      $('figcaption',viewer).textContent=name+' · '+(at+1)+' / '+shots.length;
      if(dir) animate($('figure',viewer),[{opacity:.25,translate:dir*26+'px 0'},{opacity:1,translate:'0'}],240);
    }
    for(const dir of [-1,1]) {
      const button=dir<0?'.prev':'.next';
      $(button,viewer).onclick=()=>show(at+dir,dir);
      $(button,$('.paging')).onclick=()=>strip.scrollBy({left:step()*dir,behavior:motion.matches?'instant':'smooth'});
    }
    viewer.onkeydown=e=>{
      if(e.key==='ArrowRight') show(at+1,1);
      if(e.key==='ArrowLeft') show(at-1,-1);
    };
    viewer.ontouchstart=e=>origin=e.touches[0].clientX;
    viewer.ontouchend=e=>{
      const dx=origin-e.changedTouches[0].clientX;
      if(Math.abs(dx)>44) show(at+Math.sign(dx),Math.sign(dx));
    };
    return i=>{show(i);openDialog(viewer);};
  }
  let showShot;
  function mount() {
    mounted?.abort();
    observer?.disconnect();
    mounted=new AbortController();
    hero=null;
    themeSlider();
    wallpaper();
    $('.sound').setAttribute('aria-pressed',read('sound')!==false);
    $('.sound').onclick=e=>{
      enableSound(e.currentTarget.getAttribute('aria-pressed')!=='true');
      beat();
    };
    if($('.landing')) {
      $('.menu').onclick=()=>menu($('.menu').getAttribute('aria-expanded')!=='true');
      sample();
      showShot=gallery();
      WW.daily.mount(mounted.signal);
      WW.preview.mount(mounted.signal);
      all('dialog').forEach(d=>{
        d.oncancel=e=>{e.preventDefault();dismiss(d);};
        d.onclick=e=>{if(e.target===d && (d.id==='viewer'||!inside(d,e))) dismiss(d);};
        $('.close',d).onclick=()=>dismiss(d);
      });
      if(!motion.matches) {
        observer=new IntersectionObserver(entries=>{
          for(const row of entries) if(row.isIntersecting) {
            animate(row.target,[{opacity:0,translate:'0 24px'},{opacity:1,translate:'0'}],540);
            observer.unobserve(row.target);
          }
        });
        all('.reveal').forEach(el=>observer.observe(el));
      }
    }
    scroll();
  }
  function inside(d,e) {
    const r=d.getBoundingClientRect();
    return e.clientX>=r.left && e.clientX<=r.right && e.clientY>=r.top && e.clientY<=r.bottom;
  }
  function menu(open) {
    $('.menu')?.setAttribute('aria-expanded',open);
    $('nav')?.classList.toggle('open',open);
  }
  function dismiss(dialog) {
    if(dialog.id==='daily' && location.hash==='#daily') {
      if(history.state?.daily) history.back();
      else {
        history.replaceState({},'',location.pathname);
        shown=address();
        leaveDaily();
      }
    } else if(history.state?.overlay===dialog.id) history.back();
    else closeDialog(dialog);
  }
  const address=()=>location.pathname+location.hash;
  let shown=address();
  function leaveDaily() {
    animate($('#daily .play-space'),[{translate:'0'},{translate:'0 65dvh'}],230);
    return closeDialog($('#daily'));
  }
  // The place being read, as a section and a share of its height: translations differ in length.
  function place() {
    const line=innerHeight*.3, sections=all('main > section');
    const i=sections.findLastIndex(s=>s.getBoundingClientRect().top<=line);
    if(i<0) return {f:scrollY/root.scrollHeight};
    const box=sections[i].getBoundingClientRect();
    return {i,f:(line-box.top)/box.height};
  }
  function restore({i,f}) {
    if(i==null) { scrollTo(0,f*root.scrollHeight); return; }
    const box=all('main > section')[i].getBoundingClientRect();
    scrollTo(0,scrollY+box.top+f*box.height-innerHeight*.3);
  }
  // Animate above dialogs as well as pages. Keep the current screen visible until ready.
  async function transition(word, swap) {
    if(busy) return;
    busy=true;
    const layer=document.createElement('div');
    try {
      if(motion.matches) return await swap();
      layer.className='curtain';
      layer.setAttribute('aria-hidden','true');
      layer.setAttribute('popover','manual');
      layer.innerHTML='<div class="travel"><div class="trail-title"></div><div class="ring"><svg class="liquid" viewBox="0 0 300 300"></svg></div></div>';
      document.body.append(layer);
      layer.showPopover?.();
      const ring=$('.ring',layer), label=$('.trail-title',layer);
      const letters=[...word.toUpperCase()].filter(c=>c!==' ');
      const {turn,order}=layout(letters.length);
      const points=circle(letters.length,letters.length>9?110:96,turn);
      order.forEach((slot,i)=>{
        const el=document.createElement('span');
        el.textContent=letters[i];
        el.style.left=points[slot].x/3+'%';
        el.style.top=points[slot].y/3+'%';
        ring.append(el);
      });
      ring.style.setProperty('--count',letters.length);
      const travel=$('.travel',layer), bottom='translateY(calc(50dvh + 55%))';
      const appear={duration:390,easing:'cubic-bezier(.18,.8,.24,1)',fill:'both'};
      const leave={duration:330,easing:'cubic-bezier(.6,0,.8,.3)',fill:'both'};
      const titleParts=word.match(/\s*\S/g);
      const glyphs=all('span',ring);
      label.textContent=titleParts[0];
      layer.animate([{opacity:0},{opacity:1}],{...appear,duration:265});
      const entrance=travel.animate([{transform:bottom},{transform:'translateY(0)'}],appear);
      await entrance.finished;
      const duration=clamp(letters.length*68,370,870);
      let prev=0;
      await new Promise(resolve=>trace($('svg',ring),()=>points,order,duration,(n,first,atNext)=>{
        glyphs.forEach((g,i)=>g.classList.toggle('traced',i>=first && (i<n || (atNext && i===n))));
        if(prev===n) return;
        prev=n;
        label.textContent=titleParts.slice(0,n).join('');
        if(n<=8) beat('select',n-1);
        if(n===letters.length) resolve();
      },Math.min(1,9/letters.length)));
      await wait(95);
      await swap();
      // A newly opened modal is above the previous popover in the top layer.
      // Restore the curtain in this frame, before the browser paints the modal.
      if(layer.showPopover) {
        layer.hidePopover();
        layer.showPopover();
      }
      const departure=travel.animate([{transform:'translateY(0)'},{transform:bottom}],leave);
      layer.animate([{opacity:1},{opacity:0}],{...leave,delay:125,duration:250,easing:'ease-in-out'});
      await departure.finished;
      await wait(45);
    } finally {layer.remove();busy=false;}
  }
  async function loadPage(path) {
    if(!pages.has(path)) {
      const response=await fetch(path);
      if(!response.ok) throw Error('Page unavailable');
      const doc=new DOMParser().parseFromString(await response.text(),'text/html');
      if(!doc.querySelector('#wallpaper')) throw Error('Wrong page');
      pages.set(path,doc);
    }
    return pages.get(path);
  }
  async function navigate(url,word,push=true,keep=null) {
    const daily=url.hash==='#daily', changed=url.pathname!==activePath;
    const ready=changed?loadPage(url.pathname).catch(()=>null):null;
    const puzzle=daily&&!changed ? WW.daily.prepare() : null;
    const oldY=scrollY;
    if(!daily && $('#daily')?.open) {
      animate($('#daily .play-space'),[{translate:'0'},{translate:'0 65dvh'}],385);
    }
    if(push && !daily && !changed && !motion.matches && url.hash) {
      // Start moving as the ring forms. The final alignment also handles fonts settling.
      document.getElementById(url.hash.slice(1))?.scrollIntoView({behavior:'smooth'});
    }
    if(push) history.replaceState({...history.state,y:oldY},'',location.href);
    await transition(word,async()=>{
      if(changed) {
        const doc=await ready;
        if(!doc) { location.assign(url.href); return; }
        // Retain the active transition and styles during a language or policy change.
        root.lang=doc.documentElement.lang;
        document.title=doc.title;
        all('head meta[name=description],head meta[property],head link[rel=canonical],head link[rel=alternate]').forEach(n=>n.remove());
        all('head meta[name=description],head meta[property],head link[rel=canonical],head link[rel=alternate]',doc).forEach(n=>document.head.append(document.importNode(n,true)));
        document.body.className=doc.body.className;
        all('body > :not(.curtain)').forEach(n=>n.remove());
        for(const node of doc.body.children) document.body.append(document.importNode(node,true));
        activePath=url.pathname;
        mount();
      }
      if(push && location.href!==url.href) history.pushState({daily},'',url);
      shown=address();
      const dialog=$('#daily');
      if(daily && dialog) {
        await Promise.race([puzzle || WW.daily.prepare(), wait(1200)]);
        if(!dialog.open) {
          openDialog(dialog);
          WW.daily.enter();
        }
      } else {
        if(dialog?.open) dialog.close();
        const target=document.getElementById(url.hash.slice(1)||'main')||$('main');
        target.tabIndex=-1;
        target.focus({preventScroll:true});
        if(!push && history.state?.y!=null) scrollTo(0,history.state.y);
        else if(keep) restore(keep);
        else if(target.id==='main') scrollTo(0,0);
        else target.scrollIntoView({block:'start',behavior:'instant'});
        if(!keep) animate(target.closest('section')||target,[{translate:'0 18px',opacity:.25},{translate:'0',opacity:1}],460);
      }
    });
  }
  WW.open=openDialog;
  document.addEventListener('click',e=>{
    if(!e.target.closest('.menu')) menu(false);
    const a=e.target.closest('a,button');
    if(!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if(!a.matches('.sound,.glyph,.shuffle,.submit,.game-message,.stops button')) beat(a.matches('.close')?'close':'tap');
    if(a.dataset.preview) {
      e.preventDefault();
      if(!busy) transition(a.dataset.word,()=>{
        openDialog($('#preview'));
        WW.preview.start(a.dataset.preview,a.dataset.word,Math.round(Number($('#tier').value)));
      });
    } else if(a.hasAttribute('data-shot')) {
      e.preventDefault();
      showShot(+a.dataset.shot);
    } else if(a.dataset.word) {
      e.preventDefault();
      if(!busy) navigate(new URL(a.href),a.dataset.word,true,a.matches('.locale')&&scrollY>0?place():null);
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') menu(false);
    if(!busy && hero && !$('dialog[open]') && $('.demo').getBoundingClientRect().bottom>90) hero.key(e);
  });
  window.addEventListener('popstate',async()=>{
    while(busy) await wait(25);
    for(const dialog of all('dialog[open]:not(#daily)')) if(dialog.id!==history.state?.overlay) closeDialog(dialog);
    if(address()===shown) return;
    if(location.pathname===activePath && location.hash!=='#daily' && $('#daily')?.open) {
      shown=address();
      leaveDaily();
      return;
    }
    const target=all('nav a').find(a=>a.hash===location.hash);
    navigate(new URL(location.href),target?.dataset.word || (location.pathname.includes('/privacy/')?t('Приватность','Privacy'):'wordwisp'),false);
  });
  // Scroll restoration is manual for the page transitions, so a reload has to be handled here.
  window.addEventListener('pagehide',()=>{
    try { sessionStorage.setItem('ww.place',JSON.stringify([location.pathname,scrollY])); } catch {}
  });
  document.addEventListener('DOMContentLoaded',()=>{
    mount();
    const type=performance.getEntriesByType('navigation')[0]?.type;
    let last;
    try { last=JSON.parse(sessionStorage.getItem('ww.place')); } catch {}
    if((type==='reload' || type==='back_forward') && last?.[0]===location.pathname) scrollTo(0,last[1]);
    if(location.hash==='#daily' && $('#daily')) {
      WW.daily.prepare();
      openDialog($('#daily'));
    }
  });
})();
