// The page background: letter wheels and crosswords from real puzzles, at every size, on three
// depths. The composition fills the window once instead of repeating a tile. The puzzles come from
// the chosen difficulty: short words and small grids on Easy, long words and big grids on Expert.
// GPL-3.0
'use strict';
WW.backdrop=(() => {
  const {$,all,motion,clamp,animate,goo,circle}=WW;
  // The farther a layer, the larger, fainter and slower it is. `span` is the diameter in pixels
  // on a large screen, `share` the part of the area that the layer may take.
  const depths=[
    {speed:.05,span:[430,640],share:.44},
    {speed:.085,span:[170,290],share:.2},
    {speed:.13,span:[80,124],share:.045}
  ];
  const step=430; // Page travel for one section.
  let items=[], layers=[], built=null, at=0, stage=0, level=1, order;

  // The same window always gets the same composition, so a reload does not reshuffle it.
  function random(seed) {
    return ()=>{
      seed=seed+0x6D2B79F5|0;
      let x=Math.imul(seed^seed>>>15,1|seed);
      x=x+Math.imul(x^x>>>7,61|x)^x;
      return ((x^x>>>14)>>>0)/4294967296;
    };
  }
  const mix=(list,rnd)=>{
    const a=[...list];
    for(let i=a.length-1;i>0;i--) { const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    return a;
  };
  function puzzles() {
    const {daily,endless,custom,bloom}=WW.examples[document.documentElement.lang==='ru'?'ru':'en'][level];
    return [...daily,...endless,...custom,...bloom.slice(-1)];
  }
  // One value for each stop of the page, never the same twice in a row.
  function stops(low,high,rnd) {
    const list=[];
    while(list.length<6) {
      const next=low+Math.floor(rnd()*(high-low+1));
      if(high<=low || next!==list.at(-1)) list.push(next);
    }
    return n=>list[n%10<6?n%10:10-n%10];
  }

  function wheel({wheel:letters,words},size,rnd) {
    const n=letters.length, points=circle(n,103), path=order(n);
    const long=words.map(w=>w[0]).filter(w=>w.length>=(n<6?Math.min(4,n-1):Math.max(4,n-3)));
    const word=long[Math.floor(rnd()*long.length)] ?? words[0][0];
    const rest=[...letters];
    for(const c of word) rest.splice(rest.indexOf(c),1);
    const spelled=[...word,...rest], font=n>7?38:45;
    const text=path.map((slot,i)=>`<text x="${points[slot].x}" y="${points[slot].y+font*.34}" font-size="${font}">${spelled[i].toUpperCase()}</text>`).join('');
    return {
      html:`<g transform="scale(${size/300}) translate(-150 -150)"><circle class="disc" cx="150" cy="150" r="149"/><path class="trail"/>${text}</g>`,
      start(el) {
        // A trail always comes to rest on a letter. Between two stops it grows or shrinks.
        const trail=$('.trail',el), letters=stops(2,word.length,rnd);
        let length=0, from, to;
        return {
          aim(stop) { from=length; to=letters(stop); },
          draw(part) {
            const next=part<1 ? from+(to-from)*part : to;
            if(next===length) return;
            length=next;
            const i=Math.floor(length), f=length-i, a=points[path[i-1]], b=points[path[i]];
            const tip=f>.02 ? {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f} : null;
            trail.setAttribute('d',goo(points,path.slice(0,Math.max(1,i)),tip,n>7?.86:1));
          }
        };
      }
    };
  }

  function crossword({words},size,rnd) {
    const cells=new Map();
    mix(words,rnd).forEach(([word,row,col,down],i)=>[...word].forEach((c,j)=>{
      const x=col+(down?0:j), y=row+(down?j:0), key=x+','+y;
      if(!cells.has(key)) cells.set(key,{x,y,c:c.toUpperCase(),i});
    }));
    const list=[...cells.values()], xs=list.map(c=>c.x), ys=list.map(c=>c.y);
    const left=Math.min(...xs), top=Math.min(...ys), w=Math.max(...xs)-left+1, h=Math.max(...ys)-top+1;
    const pitch=size/Math.hypot(w,h), box=pitch*.88, r=box*.24;
    const place=c=>[(c.x-left-w/2+.06)*pitch,(c.y-top-h/2+.06)*pitch];
    const square=c=>{
      const [x,y]=place(c), s=box-2*r;
      return `M${(x+r).toFixed(1)} ${y.toFixed(1)}h${s}a${r} ${r} 0 0 1 ${r} ${r}v${s}a${r} ${r} 0 0 1 ${-r} ${r}h${-s}a${r} ${r} 0 0 1 ${-r} ${-r}v${-s}a${r} ${r} 0 0 1 ${r} ${-r}z`;
    };
    const groups=words.map((_,i)=>list.filter(c=>c.i===i)).map(own=>`<g class="word"><path d="${own.map(square).join('')}"/>${own.map(c=>{
      const [x,y]=place(c);
      // Letters too small to read are only noise.
      return box<15 ? '' : `<text x="${x+box/2}" y="${y+box*.69}" font-size="${box*.56}">${c.c}</text>`;
    }).join('')}</g>`).join('');
    return {
      html:`<path class="cells" stroke-width="${clamp(box*.045,1,2.6)}" d="${list.map(square).join('')}"/>${groups}`,
      start(el) {
        const solved=all('.word',el), n=words.length, counts=stops(1,Math.max(1,Math.ceil(n*.7)),rnd);
        return {
          aim(stop) { solved.forEach((g,i)=>g.classList.toggle('on',i<counts(stop))); },
          draw() {}
        };
      }
    };
  }

  // Largest first, each in the roomiest of many random places. Large shapes keep to the edges,
  // which crop them, and leave the middle to the page.
  function compose(width,height,rnd) {
    const unit=clamp(Math.sqrt(width*Math.min(height,width*1.4))/1150,.5,1.25), placed=[];
    let turn=rnd()<.5;
    depths.forEach(({span,share},depth)=>{
      let room=width*height*share;
      for(let n=0;n<40 && room>0;n++) {
        // A crossword is mostly gaps, so it gets more room than a wheel, and shows more of itself.
        const cross=turn=!turn;
        const size=(span[0]+(span[1]-span[0])*rnd())*unit*(cross?1.4:1), r=size*(cross?.42:.5);
        const out=cross?-.45:.3;
        let best, top=0;
        for(let k=0;k<160;k++) {
          const x=rnd()*(width+2*r*out)-r*out, y=rnd()*(height+2*r*out)-r*out;
          let gap=1e4;
          for(const p of placed) gap=Math.min(gap,Math.hypot(p.x-x,p.y-y)-p.r-r);
          if(gap<(depth?16:40)*unit) continue;
          const edge=Math.abs(x/width-.5)*2;
          const score=Math.min(gap,220*unit)*(depth===2?1:.35+edge)+1;
          if(score>top) { top=score; best={x,y,r,depth,size}; }
        }
        if(!best) break;
        best.cross=cross;
        best.tilt=(rnd()<.5?-1:1)*(4+rnd()*(cross?8:14));
        placed.push(best);
        room-=Math.PI*r*r;
      }
    });
    return placed;
  }

  // `fade` swaps the puzzles in their places, for a new difficulty.
  function build(fade=false) {
    const wall=$('#wallpaper');
    clearTimeout(pending);
    if(!wall) return;
    const width=wall.clientWidth, view=wall.clientHeight;
    const travel=$('.landing')?step*4:Math.max(0,document.documentElement.scrollHeight-innerHeight);
    const slow=Math.min(1,420/(travel*depths[2].speed+1)), height=view+travel*slow*depths[2].speed;
    // The places depend only on the window, the puzzles in them also on the difficulty.
    const seed=Math.round(width/40)*7+11, rnd=random(seed*5+level);
    const boards=puzzles(), decks=[mix(boards,rnd),mix(boards,rnd)], dealt=[0,0];
    const shapes=compose(width,height,random(seed)).map(p=>{
      const kind=p.cross?1:0, board=decks[kind][dealt[kind]++%boards.length];
      // The middle, where the text is, stays quieter than the margins. Large shapes reach into it.
      const side=(Math.abs(p.x-width/2)-p.r*.4)*2/width;
      const quiet=width>700 ? .42+.58*clamp((side-.5)/.4) : 1;
      return {...p,quiet,...(p.cross?crossword:wheel)(board,p.size,rnd)};
    });
    const old=fade && !motion.matches ? layers.map(l=>l.el) : [];
    if(old.length) all('.old',wall).forEach(el=>el.remove());
    else wall.replaceChildren();
    wall.insertAdjacentHTML('beforeend',depths.map((_,d)=>`<svg class="depth${d}" style="height:${Math.ceil(height)}px">${shapes.filter(s=>s.depth===d).map(s=>`<g class="shape" opacity="${s.quiet.toFixed(2)}" transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.tilt.toFixed(1)})">${s.html}</g>`).join('')}</svg>`).join(''));
    for(const el of old) {
      el.classList.add('old');
      el.animate({opacity:0},{duration:420,easing:'ease-out',fill:'forwards'}).finished.then(()=>el.remove(),()=>{});
    }
    layers=all('svg:not(.old)',wall).map((el,d)=>({el,speed:depths[d].speed*slow}));
    const ordered=depths.flatMap((_,d)=>shapes.filter(s=>s.depth===d));
    items=layers.flatMap(l=>all('.shape',l.el)).map((el,i)=>({depth:ordered[i].depth,...ordered[i].start(el)}));
    built={width,view,spare:height-view};
    if(old.length) for(const {el} of layers) animate(el,[{opacity:0},{}],520);
    slide();
    cancelAnimationFrame(frame);
    for(const item of items) { item.aim(stage); item.draw(1); }
  }
  function slide() {
    for(const {el,speed} of layers) el.style.translate='0 '+(-Math.min(at*speed,built.spare)).toFixed(1)+'px';
  }
  // All layers slide with the page. Halfway to the next section the shapes set off for their next
  // state, by the clock, so that they never stop between two letters. One layer redraws a frame.
  let frame;
  function move(y) {
    if(motion.matches || !built) return;
    at=y;
    slide();
    const next=Math.round(y/step);
    if(next===stage) return;
    stage=next;
    for(const item of items) item.aim(stage);
    cancelAnimationFrame(frame);
    const start=performance.now();
    let turn=0;
    frame=requestAnimationFrame(function run(now) {
      const f=clamp((now-start)/700), part=1-(1-f)**3;
      turn=(turn+1)%depths.length;
      for(const item of items) if(f===1 || item.depth===turn) item.draw(part);
      if(f<1) frame=requestAnimationFrame(run);
    });
  }

  let timer, pending;
  window.addEventListener('resize',()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{
      const wall=$('#wallpaper');
      // A phone's address bar changes the height all the time: not a reason to redraw.
      if(wall && built && (wall.clientWidth!==built.width || Math.abs(wall.clientHeight-built.view)>140)) build();
    },160);
  });
  return {
    // `route(n)` gives an order of n wheel slots whose trail never crosses itself.
    mount(route) { order=route; at=stage=0; build(); },
    // Wait until the slider rests on a tier for a moment.
    tier(next) {
      if(next===level) return;
      level=next;
      clearTimeout(pending);
      if(built) pending=setTimeout(()=>build(true),140);
    },
    move
  };
})();
