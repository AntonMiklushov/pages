'use strict';
(() => {
  const {$,all,motion,clamp,t,read,save,animate,hues,beat,enableSound,goo,paintGoo,circle,Wheel}=WW;
  const root=document.documentElement;
  root.classList.add('js');
  const pages = new Map([[location.pathname,document.cloneNode(true)]]);
  const wait = ms=>new Promise(resolve=>setTimeout(resolve,ms));
  let busy=false, hero, mounted, activePath=location.pathname;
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
  // Extend the small trails as the page moves. One shared pattern per motif.
  function paper(y) {
    $('#wallpaper').style.setProperty('--shift',-y*.09+'px');
    const offset=y/270;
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
  function scroll() {
    if(deck) return;
    $('.top').classList.toggle('scrolled',scrollY>14);
    if(!motion.matches) paper(scrollY);
  }
  // The landing page is a deck: one section fills the screen, and a scroll, a swipe or a key swaps
  // it for the next. A section too tall for the window scrolls inside first. Without scripts the
  // sections stay one ordinary page.
  let deck=null;
  const split=matchMedia('(max-width:1024px) and (orientation:portrait),(max-width:700px),(max-height:620px)');
  function makeDeck(signal) {
    const main=$('main'), footer=$('footer'), sections=all('main > section');
    const dots=document.createElement('div');
    dots.className='dots';
    dots.setAttribute('aria-hidden','true');
    main.after(dots);
    let steps, at=0, turning=false, drift=0, driftFrame;
    const find=id=>{
      const i=steps.findIndex(s=>s.id===id);
      return i>=0?i:id==='download'?steps.length-1:0;
    };
    function paint(dir=1) {
      const {id,section,part}=steps[at];
      sections.forEach(s=>{
        s.classList.toggle('on',s===section);
        delete s.dataset.part;
      });
      if(part) section.dataset.part=part;
      root.classList.toggle('last',at===steps.length-1);
      section.scrollTop=dir<0?section.scrollHeight:0;
      const link='#'+(id==='download'?'facts':id);
      all('nav a').forEach(a=>{if(a.hash===link) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current');});
      [...dots.children].forEach((dot,i)=>dot.classList.toggle('on',i===at));
    }
    // Small screens give the text and the download card of the last section a screen each.
    function arrange() {
      const id=steps?.[at].id;
      steps=sections.flatMap(section=>{
        if(section.matches('.hero')) return [{id:'main',section}];
        const own={id:$('h2',section).id,section};
        return section.matches('.about') && split.matches ? [{...own,part:'text'},{id:'download',section,part:'card'}] : [own];
      });
      at=find(id);
      dots.replaceChildren(...steps.map((step,i)=>{
        const dot=document.createElement('button');
        dot.type='button';
        dot.tabIndex=-1;
        dot.onclick=()=>go(i);
        return dot;
      }));
      paint();
    }
    function glide(to) {
      cancelAnimationFrame(driftFrame);
      if(motion.matches) return;
      const from=drift, start=performance.now();
      driftFrame=requestAnimationFrame(function frame(now) {
        const f=1-(1-clamp((now-start)/750))**3;
        drift=from+(to-from)*f;
        paper(drift);
        if(f<1 && !signal.aborted) driftFrame=requestAnimationFrame(frame);
      });
    }
    async function go(i,focus=false) {
      if(turning || busy || i===at || !steps[i]) return;
      turning=true;
      menu(false);
      const dir=Math.sign(i-at);
      const leaving=motion.matches?[]:[main,footer].map(el=>el.animate([{opacity:1,scale:1},{opacity:0,scale:.95}],{duration:170,easing:'ease-in',fill:'forwards'}));
      await Promise.all(leaving.map(a=>a.finished));
      if(!signal.aborted) {
        at=i;
        paint(dir);
        const {id}=steps[at];
        // Scrolling does not fill the history, but the address follows for reloads and links.
        history.replaceState(history.state,'',location.pathname+(id==='main'?'':'#'+id));
        shown=address();
        glide(at*430);
        for(const el of [main,footer]) animate(el,[{opacity:0,scale:1.035},{opacity:1,scale:1}],380);
        if(focus) api.focus();
      }
      leaving.forEach(a=>a.cancel());
      if(!motion.matches) await wait(260);
      turning=false;
    }
    const room=dir=>{
      const s=steps[at].section, left=s.scrollHeight-s.clientHeight;
      return left>1 && (dir>0?s.scrollTop<left-1:s.scrollTop>1);
    };
    const still=()=>busy || $('dialog[open]') || (window.visualViewport?.scale??1)>1.01;

    // One gesture turns one section. The tail of a trackpad fling only fades, so it cannot turn
    // another; a pause, or a wheel that keeps its strength, can.
    let armed=true, sum=0, lastWheel=0, lastSize=0, turned=0;
    window.addEventListener('wheel',e=>{
      if(e.ctrlKey || still() || Math.abs(e.deltaX)>Math.abs(e.deltaY)) return;
      const delta=e.deltaY*[1,32,innerHeight][e.deltaMode], size=Math.abs(delta), dir=Math.sign(delta);
      const now=performance.now(), pause=now-lastWheel>170;
      if(pause || (now-turned>700 && size>=50 && size>=lastSize)) { armed=true; if(pause) sum=0; }
      lastWheel=now;
      lastSize=size;
      if(room(dir)) { armed=false; turned=now; return; }
      e.preventDefault();
      if(!armed || turning) return;
      if(Math.sign(sum)!==dir) sum=0;
      sum+=delta;
      if(Math.abs(sum)<28) return;
      sum=0;
      armed=false;
      turned=now;
      go(at+dir);
    },{passive:false,signal});

    let origin=null;
    window.addEventListener('touchstart',e=>{
      origin=e.touches.length===1 && !still() && !e.target.closest('.wheel,.track,.top') ?
        {x:e.touches[0].clientX,y:e.touches[0].clientY,up:!room(-1),down:!room(1)} : null;
    },{passive:true,signal});
    window.addEventListener('touchmove',e=>{
      if(!origin || e.touches.length!==1) { origin=null; return; }
      const dx=e.touches[0].clientX-origin.x, dy=origin.y-e.touches[0].clientY;
      if(Math.abs(dx)>24 && Math.abs(dx)>Math.abs(dy)) { origin=null; return; }
      if(Math.abs(dy)<44) return;
      // A tall section turns only when the swipe began at its edge.
      const free=dy>0?origin.down:origin.up;
      origin=null;
      if(free) go(at+Math.sign(dy));
    },{passive:true,signal});

    split.addEventListener('change',arrange,{signal});
    signal.addEventListener('abort',()=>cancelAnimationFrame(driftFrame));
    const api={
      get id() { return steps[at].id; },
      show(id) {
        at=find(id);
        paint();
        drift=at*430;
        if(!motion.matches) paper(drift);
      },
      focus() {
        const {section,part}=steps[at], heading=$(part==='card'?'.download h3':'h1,h2',section);
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
      },
      key(e) {
        if(e.target.matches('input') || (e.key===' ' && e.target.closest('a,button')) || e.ctrlKey || e.metaKey || e.altKey) return false;
        const dir={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,' ':e.shiftKey?-1:1}[e.key];
        const edge={Home:0,End:steps.length-1}[e.key];
        if(dir===undefined && edge===undefined) return false;
        e.preventDefault();
        if(edge!==undefined) go(edge,true);
        else if(room(dir)) steps[at].section.scrollBy({top:dir*(e.key.startsWith('Arrow')?90:innerHeight*.7),behavior:motion.matches?'instant':'smooth'});
        else if(!e.repeat) go(at+dir,true);
        return true;
      }
    };
    arrange();
    return api;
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
    }
    deck=$('.landing')?makeDeck(mounted.signal):null;
    root.classList.toggle('deck',!!deck);
    if(!deck) root.classList.remove('last');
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
        if(deck) {
          deck.show(url.hash.slice(1));
          deck.focus();
          return;
        }
        const target=document.getElementById(url.hash.slice(1)||'main')||$('main');
        target.tabIndex=-1;
        target.focus({preventScroll:true});
        if(!push && history.state?.y!=null) scrollTo(0,history.state.y);
        else if(keep) scrollTo(0,keep*root.scrollHeight);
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
    } else if(deck && a.matches('.skip')) {
      e.preventDefault();
      deck.focus();
    } else if(a.hasAttribute('data-shot')) {
      e.preventDefault();
      showShot(+a.dataset.shot);
    } else if(a.dataset.word) {
      e.preventDefault();
      const url=new URL(a.href), locale=a.matches('.locale');
      // Another language opens at the same section, or at the same share of the policy.
      if(locale && deck && deck.id!=='main') url.hash=deck.id;
      if(!busy) navigate(url,a.dataset.word,true,locale&&!deck?scrollY/root.scrollHeight:null);
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') menu(false);
    if(busy || !deck || $('dialog[open]') || deck.key(e)) return;
    if(deck.id==='main') hero.key(e);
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
    if(deck && location.hash!=='#daily') deck.show(location.hash.slice(1));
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
