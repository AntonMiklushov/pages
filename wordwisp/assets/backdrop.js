// The page background: letter wheels and crosswords from real puzzles, at every size, on three
// depths. The composition fills the window once instead of repeating a tile. GPL-3.0
'use strict';
WW.backdrop=(() => {
  const {$,all,motion,clamp,goo,circle}=WW;
  // The farther a layer, the larger, fainter and slower it is. `span` is the diameter in pixels
  // on a large screen, `share` the part of the area that the layer may take.
  const depths=[
    {speed:.05,span:[430,640],share:.44},
    {speed:.085,span:[170,290],share:.2},
    {speed:.13,span:[80,124],share:.045}
  ];
  const step=430; // Page travel for one section.
  let items=[], layers=[], built=null, at=0, order;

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
    const seen=new Set();
    return WW.examples[document.documentElement.lang==='ru'?'ru':'en']
      .flatMap(tier=>[tier.daily,tier.endless,tier.custom,tier.bloom.slice(-1)].flat())
      .filter(b=>!seen.has(b.wheel) && seen.add(b.wheel));
  }

  function wheel({wheel:letters,words},size,rnd) {
    const n=letters.length, points=circle(n,103), path=order(n);
    const long=words.map(w=>w[0]).filter(w=>w.length>=Math.min(4,n-1));
    const word=long[Math.floor(rnd()*long.length)] ?? words[0][0];
    const rest=[...letters];
    for(const c of word) rest.splice(rest.indexOf(c),1);
    const spelled=[...word,...rest], font=n>7?38:45;
    const text=path.map((slot,i)=>`<text x="${points[slot].x}" y="${points[slot].y+font*.34}" font-size="${font}">${spelled[i].toUpperCase()}</text>`).join('');
    return {
      html:`<g transform="scale(${size/300}) translate(-150 -150)"><circle class="disc" cx="150" cy="150" r="149"/><path class="trail"/>${text}</g>`,
      start(el) {
        const trail=$('.trail',el), phase=rnd()*6.3, pace=.75+rnd()*.5, most=word.length-1;
        let last=-1;
        return y=>{
          const length=Math.round(36*(1+(most-1)*(.5-.5*Math.cos(phase+pace*y/270))))/36;
          if(length===last) return;
          last=length;
          const i=Math.floor(length), f=length-i, a=points[path[i]], b=points[path[i+1]];
          const tip=f>.02 ? {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f} : null;
          trail.setAttribute('d',goo(points,path.slice(0,i+1),tip,n>7?.86:1));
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
        const solved=all('.word',el), phase=rnd()*6.3, n=words.length;
        return y=>{
          const count=Math.round(n*(.42-.3*Math.cos(phase+y/330)));
          solved.forEach((g,i)=>g.classList.toggle('on',i<count));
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

  function build() {
    const wall=$('#wallpaper');
    if(!wall) return;
    const width=wall.clientWidth, view=wall.clientHeight;
    const travel=$('.landing')?step*4:Math.max(0,document.documentElement.scrollHeight-innerHeight);
    const slow=Math.min(1,420/(travel*depths[2].speed+1)), height=view+travel*slow*depths[2].speed;
    const rnd=random(Math.round(width/40)*7+11);
    const boards=puzzles(), few=mix(boards.filter(b=>b.words.length<7),rnd), many=mix(boards.filter(b=>b.words.length>=7),rnd);
    let a=0, b=0;
    items=[];
    const shapes=compose(width,height,rnd).map(p=>{
      // Small crosswords stay simple; the others take turns between short and long puzzles.
      const board=p.depth===2 || (a+b)%2 ? few[a++%few.length] : many[b++%many.length];
      // The middle, where the text is, stays quieter than the margins.
      const quiet=width>700 ? .45+.55*clamp((Math.abs(p.x/width-.5)*2-.55)/.4) : 1;
      return {...p,quiet,...(p.cross?crossword:wheel)(board,p.size,rnd)};
    });
    wall.innerHTML=depths.map((_,d)=>`<svg class="depth${d}" style="height:${Math.ceil(height)}px">${shapes.filter(s=>s.depth===d).map(s=>`<g class="shape" opacity="${s.quiet.toFixed(2)}" transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.tilt.toFixed(1)})">${s.html}</g>`).join('')}</svg>`).join('');
    layers=all('svg',wall).map((el,d)=>({el,speed:depths[d].speed*slow}));
    const ordered=depths.flatMap((_,d)=>shapes.filter(s=>s.depth===d));
    items=all('.shape',wall).map((el,i)=>({depth:ordered[i].depth,draw:ordered[i].start(el)}));
    built={width,view,spare:height-view};
    paint(at);
  }
  function slide() {
    for(const {el,speed} of layers) el.style.translate='0 '+(-Math.min(at*speed,built.spare)).toFixed(1)+'px';
  }
  function paint(y) {
    at=y;
    slide();
    for(const {draw} of items) draw(y);
  }
  // While the page moves, all layers slide in every frame, but only one of them redraws its shapes.
  let turn=0, settle;
  function move(y) {
    if(motion.matches || !built || y===at) return;
    at=y;
    slide();
    turn=(turn+1)%layers.length;
    for(const {depth,draw} of items) if(depth===turn) draw(y);
    clearTimeout(settle);
    settle=setTimeout(()=>paint(at),60);
  }

  let timer;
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
    mount(route) { order=route; at=0; build(); },
    move
  };
})();
