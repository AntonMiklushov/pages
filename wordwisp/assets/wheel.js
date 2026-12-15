// Adapted from Wordwisp v0.7.2, ui/Wheel.kt and ui/Feedback.kt (GPL-3.0).
'use strict';
const WW = (() => {
  const $ = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => Array.from(root.querySelectorAll(s));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const read = key => { try { return JSON.parse(localStorage.getItem('ww.' + key)); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem('ww.' + key, JSON.stringify(value)); } catch {} };
  const t = (ru, en) => document.documentElement.lang === 'ru' ? ru : en;
  const animate = (el, frames, duration = 320, delay = 0) => {
    if (!motion.matches) return el.animate(frames, {duration, delay, easing:'cubic-bezier(.22,.82,.22,1)', fill:'backwards'});
  };
  const hues = [165, 250, 315, 405];
  let ctx, sound = read('sound') !== false;
  function enableSound(value) {
    sound = value;
    save('sound', value);
    $('.sound').setAttribute('aria-pressed', value);
  }
  // 15 ms filtered impulse and sine, generated on demand, with the game's pitch steps.
  const clips = new Map();
  function tick(pitch, gain, delay = 0, snap = .30) {
    const rate = 48000;
    const key = pitch + '/' + snap;
    if (!clips.has(key)) {
      const buf = ctx.createBuffer(1, rate * .015, rate);
      const pcm = buf.getChannelData(0);
      function filter(freq, q, band) {
        const w = 2 * Math.PI * freq / rate, a = Math.sin(w) / q;
        const b = (band ? a : (1 - Math.cos(w)) / 2) / (1 + a);
        const c = 2 * Math.cos(w) / (1 + a), d = (1 - a) / (1 + a);
        let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
        return x => {
          const y = b * (band ? x - x2 : x + 2*x1 + x2) + c*y1 - d*y2;
          x2=x1; x1=x; y2=y1; y1=y;
          return y;
        };
      }
      const band = filter(3000*pitch, 3, true), lowpass = filter(10000, Math.SQRT2, false);
      let low = 0, noise = 29;
      for (let i=0; i<pcm.length; i++) {
        const time = i/rate;
        noise = Math.imul(noise, 1664525) + 1013904223 | 0;
        const transient = snap * band(noise / 2147483648) * Math.exp(-time/.0018);
        const body = .11 * Math.sin(2*Math.PI*1450*pitch*time) * Math.exp(-time/.003);
        const sample = (transient+body) * Math.min(1,time/.0003,(.015-time)/.002);
        low += (1-Math.exp(-2*Math.PI*350/rate))*(sample-low);
        pcm[i] = lowpass(sample-low);
      }
      clips.set(key, buf);
    }
    const source = ctx.createBufferSource(), volume = ctx.createGain();
    source.buffer = clips.get(key);
    volume.gain.value = gain;
    source.connect(volume).connect(ctx.destination);
    source.start(ctx.currentTime + delay/1000);
  }
  function beat(kind = 'select', index = 0) {
    if (!sound || !window.AudioContext || !navigator.userActivation?.hasBeenActive) return;
    try {
      ctx ??= new AudioContext();
      if (ctx.state === 'suspended') ctx.resume().catch(()=>{});
      const step = 1.04 ** index;
      switch(kind) {
        case 'win': for(let i=0;i<6;i++) tick(.91*1.08**i,.91,i*70); break;
        case 'grid': tick(.94,1); tick(1.12,.95,70); break;
        case 'bonus': tick(1,.71); tick(1.08,.64,60); break;
        case 'miss': tick(.85,.78,0,.19); break;
        case 'found': tick(.96,.72); break;
        case 'shuffle': tick(1.05,.63); break;
        case 'back': tick(.92*step,.7); break;
        default: tick(step,1);
      }
    } catch { /* Audio may be disabled by the embedding browser. */ }
  }

  const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  function circle(n, radius=96) {
    return Array.from({length:n}, (_,i) => {
      const angle = 2*Math.PI*i/n;
      return {x:150+radius*Math.sin(angle), y:150-radius*Math.cos(angle)};
    });
  }
  // Each half of a strand is tangent to its disc, then flattens at the waist.
  function strand(from, a, to, b, scale, stretch) {
    const d = distance(from,to);
    if (d <= Math.abs(a-b) || !scale) return '';
    const narrow = scale*(.62-.345*clamp(stretch));
    const flare = Math.max(a===b && d>a+b ? .04 : 0, clamp(((d-a-b)/scale-1.9)/.65));
    const tangent = (a-b)/d, common = tangent*(.96+.04*Math.abs(tangent));
    const ca = common+(Math.min(.30,.85*(1-narrow/a))-common)*flare;
    const cb = -common+(Math.min(.30,.85*(1-narrow/b))+common)*flare;
    const sa = Math.sqrt(1-ca*ca), sb = Math.sqrt(1-cb*cb);
    const left = a*ca, right = d-b*cb, span = right-left;
    if (span<=.001*Math.max(a,b)) return '';
    const mid = clamp((d+a-b)/2,left+.3*span,right-.3*span);
    const ya = a*sa, yb = b*sb, slope = (yb-ya)/span;
    const shoulder = ya+slope*(mid-left);
    const neck = shoulder+(narrow-shoulder)*flare;
    function half(x,y,rimSlope) {
      let handle = (mid-x)/3, back = handle, rim = y+(neck-y)/3, flat = neck+(y-neck)/3;
      if (flare) {
        handle = (mid-x)*.34;
        back = handle*1.4;
        const drop = -handle*rimSlope;
        if(flare===1 && drop>0) handle *= Math.min(1,.75*(y-neck)/drop);
        rim = y+handle*rimSlope;
        flat = clamp(neck-back*slope*(1-flare),Math.min(neck,rim),Math.max(neck,rim));
      }
      return [[x,y],[x+handle,rim],[mid-back,flat],[mid,neck]];
    }
    const l=half(left,ya,-ca/sa), r=half(right,yb,cb/sb);
    const path = (pts,sign) => pts.map(([x,y])=>x+','+y*sign).join(' ');
    const angle = Math.atan2(to.y-from.y,to.x-from.x)*180/Math.PI;
    return `<path transform="translate(${from.x} ${from.y}) rotate(${angle})" d="M${path([l[0]],1)} C${path(l.slice(1),1)} C${path(r.slice(0,3).reverse(),1)} L${path([r[0]],-1)} C${path(r.slice(1),-1)} C${path(l.slice(0,3).reverse(),-1)}Z"/>`;
  }
  function goo(points, slots, tip = null, scale = 1) {
    if (!slots.length) return '';
    const spacing = distance(points[0], points[1]);
    const chain = slots.map(i=>points[i]);
    if (tip) chain.push(tip);
    const cap = 20.4*scale;
    let last, r, svg = '';
    chain.forEach((p,i)=>{
      const radius = !i ? 31.875*scale : p===tip ? cap : 25.5*scale;
      if (last) svg += strand(last,r,p,radius,cap,(distance(last,p)-spacing)/Math.max(1,192-spacing));
      svg += `<circle cx="${p.x}" cy="${p.y}" r="${radius}"/>`;
      last=p; r=radius;
    });
    return svg;
  }
  class Wheel {
    constructor(el, change, submit) {
      this.el=el; this.change=change; this.submit=submit;
      this.svg=$('svg.liquid',el);
      this.svg.setAttribute('viewBox','0 0 300 300');
      this.slots=[];
      this.letters=[];
      this.nodes=[];
      this.points=[];
      this.locked=false;
      $('.shuffle',el).onclick = () => this.shuffle();
      el.onpointerdown = e => this.start(e);
      el.onpointermove = e => this.move(e);
      el.onpointerup = e => this.end(e);
      el.onpointercancel = () => this.reset();
      el.oncontextmenu = e => e.preventDefault();
    }
    set(word) {
      this.shuffling=null;
      this.reset();
      this.letters = [...word.toUpperCase()];
      this.points = circle(this.letters.length);
      this.nodes.forEach(n=>n.remove());
      this.nodes = this.letters.map((letter,i)=>{
        const node = document.createElement('button');
        node.className = 'glyph';
        node.textContent = letter;
        node.type='button';
        node.setAttribute('aria-pressed','false');
        node.onclick = e => { if (!e.detail) this.select(this.nodes.indexOf(node),true); };
        this.el.append(node);
        this.position(node,i);
        animate(node,[{opacity:0,transform:'scale(.64)'},{opacity:1,transform:'scale(1)'}],260,25*i);
        return node;
      });
    }
    position(node,i) {
      node.style.left = this.points[i].x/3+'%';
      node.style.top = this.points[i].y/3+'%';
    }
    shuffle() {
      if (this.locked || this.shuffling || !this.nodes.length || this.pointer != null) return;
      this.reset();
      beat('shuffle');
      const old = [...this.nodes];
      for (let i=old.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1));
        [this.nodes[i],this.nodes[j]] = [this.nodes[j],this.nodes[i]];
      }
      if(this.nodes.every((node,i)=>node.textContent===this.letters[i])) {
        const other=this.nodes.findIndex(n=>n.textContent!==this.letters[0]);
        if(other>0) [this.nodes[0],this.nodes[other]]=[this.nodes[other],this.nodes[0]];
      }
      this.letters = this.nodes.map(n=>n.textContent);
      const n=this.nodes.length;
      this.nodes.forEach((node,i)=>{
        const start=old.indexOf(node)/n, change=i/n-start;
        const arc=change-Math.round(change);
        this.position(node,i);
        if(motion.matches) return;
        if(i) setTimeout(()=>{if(node.isConnected) beat('shuffle');},35*i);
        const frames=Array.from({length:31},(_,k)=>{
          // Slot travel follows the shortest angular route with the wheel spring.
          const time=k/60, f=k===30?1:1-Math.exp(-12*time)*(Math.cos(9*time)+4/3*Math.sin(9*time));
          const angle=2*Math.PI*(start+arc*f);
          return {left:50+32*Math.sin(angle)+'%',top:50-32*Math.cos(angle)+'%'};
        });
        this.shuffling=node.animate(frames,{duration:500});
      });
      const current=this.shuffling;
      current?.finished.finally(()=>{if(this.shuffling===current) this.shuffling=null;});
      animate($('.shuffle',this.el),[{transform:'rotate(-180deg)'},{transform:'rotate(0)'}],420);
    }
    get word() { return this.slots.map(i=>this.letters[i]).join(''); }
    draw(tip) {
      this.svg.innerHTML = goo(this.points,this.slots,tip);
      this.nodes.forEach((node,i)=>node.setAttribute('aria-pressed',this.slots.includes(i)));
    }
    reset() {
      if(this.slots.length && !motion.matches) {
        const trail=this.svg.cloneNode(true);
        trail.classList.add('release');
        this.svg.after(trail);
        animate(trail,[{opacity:.9,scale:1},{opacity:0,scale:.88}],185)?.finished.finally(()=>trail.remove());
      }
      this.pointer=null;
      this.drag=false;
      this.slots=[];
      this.draw();
      this.change('');
    }
    select(i,tap) {
      if (this.locked || i<0) return;
      if (i===this.slots.at(tap?-1:-2)) {
        this.slots.pop();
        beat('back',Math.max(0,this.slots.length-1));
      } else if (!this.slots.includes(i)) {
        this.slots.push(i);
        beat('select',this.slots.length-1);
        animate(this.nodes[i],[{transform:'scale(.9)'},{transform:'scale(1.09)'},{transform:'none'}],200);
      } else return;
      this.draw();
      this.change(this.word);
    }
    point(e) {
      const box = this.el.getBoundingClientRect();
      return {x:(e.clientX-box.x)*300/box.width,y:(e.clientY-box.y)*300/box.height};
    }
    start(e) {
      if(this.locked || this.shuffling || this.pointer!=null || e.button!==0 || e.target.closest('.shuffle')) return;
      const p=this.point(e), i=this.points.findIndex(q=>distance(p,q)<=Math.min(44,96*Math.sin(Math.PI/this.points.length)));
      if(i<0) return;
      e.preventDefault();
      this.el.setPointerCapture(e.pointerId);
      this.pointer=e.pointerId;
      this.last=this.origin=p;
      this.drag=false;
      this.select(i,true);
    }
    move(e) {
      if(e.pointerId!==this.pointer || this.locked) return;
      const p=this.point(e);
      if(!this.drag && distance(p,this.origin)<9) return;
      this.drag=true;
      // Sweep the whole path, including fast swipes between pointer events.
      const dx=p.x-this.last.x,dy=p.y-this.last.y;
      const count=Math.ceil(Math.hypot(dx,dy)/7);
      for(let j=1;j<=count;j++) {
        const q={x:this.last.x+dx*j/count,y:this.last.y+dy*j/count};
        this.select(this.points.findIndex((v,i)=>distance(v,q)<(i===this.slots[0]?31.875:25.5)),false);
      }
      this.last=p;
      this.draw(p);
    }
    end(e) {
      if(e.pointerId!==this.pointer) return;
      this.move(e);
      this.pointer=null;
      this.draw();
      if(this.drag && this.slots.length>1) this.finish();
      else if(this.drag) this.reset();
    }
    finish() { if(this.word && !this.locked) this.submit(this.word); }
    key(e) {
      if (this.locked || e.ctrlKey || e.metaKey || e.altKey) return;
      const k=e.key.toUpperCase().replace('Ё','Е');
      if(k==='BACKSPACE' && this.slots.length) this.select(this.slots.at(-1),true);
      else if(k==='ENTER' && this.word && !e.target.closest('button:focus-visible')) this.finish();
      else if(/^[A-ZА-Я]$/.test(k)) this.select(this.letters.findIndex((l,i)=>l===k&&!this.slots.includes(i)),true);
      else return;
      e.preventDefault();
    }
  }
  return {$,all,motion,clamp,t,read,save,animate,hues,beat,enableSound,goo,circle,Wheel};
})();
