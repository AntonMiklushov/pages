// The sound of breaking glass, worked out from how glass behaves · GPL-3.0. No recordings.
//   A crack does not run evenly but in jumps: a handful of sharp clicks a few thousandths of a second apart.
//   A shard rings: a few tones that are not in harmony, the small ones higher and shorter.
//   Edges that rub stick and slip a few hundred times a second, and the glass answers in its own tones: that is the screech.
// Each sound is written out once in several versions, and every play picks one at a slightly different speed.
'use strict';
const Sound=(()=>{
  const TAU=2*Math.PI, R=Math.random, lerp=(a,b,t)=>a+(b-a)*t, pick=a=>a[R()*a.length|0];
  const RATIOS=[1,1.47,2.09,2.56,3.39,4.08,5.2,6.6];
  let ctx, out, room, bank, rub, rubGain, rubTone, rubTill=0, asked=-1e9, on=true;
  try { on=localStorage.getItem('cr.sound')!=='off'; } catch {}

  /* ---------- writing the sounds ---------- */
  // One tone that dies away, added to x from sample `from`; a turning pointer is cheaper than a sine for each sample.
  function tone(x,sr,from,f,amp,tau,phase=R()*TAU) {
    if(f>sr*.44) return;
    const c=Math.cos(TAU*f/sr), s=Math.sin(TAU*f/sr), k=Math.exp(-1/(tau*sr)), n=Math.min(x.length,from+tau*sr*7|0);
    let a=amp*Math.cos(phase), b=amp*Math.sin(phase);
    for(let i=from;i<n;i++) { x[i]+=b; const t=(a*c-b*s)*k; b=(a*s+b*c)*k; a=t; }
  }
  // A burst of noise without its low part.
  function hiss(x,sr,from,amp,tau,bright=.75) {
    const n=Math.min(x.length,from+tau*sr*7|0), k=Math.exp(-1/(tau*sr));
    let last=0, low=0;
    for(let i=from;i<n;i++) { const w=(R()*2-1)*amp; low+=(w-low)*(1-bright*.5); x[i]+=(w-last)*bright*.7+low*(1-bright); last=w; amp*=k; }
  }
  // Glass struck once. size 0 to 1, damp: how soon it falls silent, below 1 while it is still held in the stone.
  function glass(x,sr,from,size,amp,damp) {
    const f=lerp(5600,1250,size**.7)*(.82+.4*R());
    // No shard is even, so every tone is a pair, a little apart: the two beat, and that is what tells glass from a whistle.
    RATIOS.forEach((r,i)=>{
      const g=f*r*(1+(R()-.5)*.12), a=amp*(.35+.65*R())/(1+i*.3), tau=damp*lerp(.06,.21,size)/(1+g/5600);
      tone(x,sr,from,g,a,tau);
      tone(x,sr,from,g*(1.004+.02*R()),a*(.4+.5*R()),tau*(.6+.5*R()));
    });
  }
  const level=(x,peak)=>{ let m=1e-6; for(const v of x) m=Math.max(m,Math.abs(v)); for(let i=0;i<x.length;i++) x[i]*=peak/m; return x; };
  const RECIPES={
    // A crack jumps on by one face.
    crack(sr) {
      const x=new Float32Array(sr*.3|0), jumps=3+R()*7|0, size=.25+.7*R();
      let t=.001;
      for(let i=0;i<jumps;i++) {
        const a=(i?.25+.6*R():1)*Math.exp(-i*.16), at=t*sr|0;
        hiss(x,sr,at,a*.9,.0007+.0016*R(),.9);
        hiss(x,sr,at,a*.22,.007+.008*R(),.5);
        glass(x,sr,at,size*(.7+.5*R()),a*.3,.2+.2*R());
        tone(x,sr,at,520+700*R(),a*.2,.006);
        t+=.0016+R()**2*.021;
      }
      return level(x,.9);
    },
    // A loose shard touches another.
    ring(sr) {
      const x=new Float32Array(sr*.75|0), size=R()**1.4*.8, hops=1+R()*2.6|0;
      let t=.001, a=1;
      for(let i=0;i<hops;i++) { const at=t*sr|0; hiss(x,sr,at,a*.4,.0006,.95); glass(x,sr,at,size,a*.42,1.1); t+=.03+.08*R(); a*=.3+.3*R(); }
      return level(x,.8);
    },
    // The stone gives way: the snap, a dense run of cracks that thins out, then the shards among themselves.
    burst(sr) {
      const x=new Float32Array(sr*2.1|0);
      hiss(x,sr,20,1.5,.0014,.9);
      hiss(x,sr,20,.6,.022,.55);
      hiss(x,sr,60,.2,.09,.8);
      tone(x,sr,20,118,.55,.035,0);
      tone(x,sr,20,236,.35,.022,0);
      for(let i=0;i<46;i++) { const t=-Math.log(1-R()*.985)*.034, at=30+t*sr|0, a=Math.exp(-t*9)*(.2+.6*R()); hiss(x,sr,at,a,.0009,.9); glass(x,sr,at,R(),a*.26,.3+.5*R()); }
      for(let i=0;i<34;i++) { const t=.03-Math.log(1-R()*.97)*.24, at=t*sr|0, a=Math.exp(-t*2.6)*(.08+.3*R()**2); hiss(x,sr,at,a*.5,.0006,.95); glass(x,sr,at,R()**1.5*.75,a*.5,.8+.6*R()); }
      return level(x,.95);
    },
    // Two broken faces grate on each other, without an end: what runs over the edge goes on at the beginning.
    rub(sr) {
      const n=sr*3|0, long=new Float32Array(n+sr), modes=[870,1310,1960,2440,2870,3520,4310,5260,6700].map(f=>[f*(.96+.08*R()),(.4+.6*R())*(f>1900&&f<4400?1.3:.6)]);
      let t=0, slow=.5, aim=.5, bend=0, to=0;
      while(t<n) {
        if(R()<.03) aim=R();
        // The squeal slides as the pressure changes, and now and then leaps.
        if(R()<.035) to=(R()-.5)*(R()<.3?.6:.25);
        bend+=(to-bend)*.07;
        slow+=(aim-slow)*.05;
        // Slips come in uneven runs; now and then the edge catches and lets go with a jerk.
        const catches=R()<.025, a=(catches?1:.14+.34*R())*(.35+.65*slow);
        hiss(long,sr,t|0,a*(catches?.5:.09),catches?.003:.0007,.35);
        for(const [f,g] of modes) if(R()<.75) tone(long,sr,t|0,f*(1+bend),a*g*.3,.005+.011*R(),0);
        t+=sr*lerp(.0085,.0024,slow)*(.7+.6*R())*(catches?4:1);
      }
      const x=long.slice(0,n);
      for(let i=n;i<long.length;i++) x[i-n]+=long[i];
      return level(x,.8);
    }
  };
  // The echo of a room with hard walls: noise that dies away, its highs first.
  function echo(sr) {
    const n=sr*1.3|0, b=ctx.createBuffer(2,n,sr);
    for(let c=0;c<2;c++) { const x=b.getChannelData(c); let low=0; for(let i=0;i<n;i++) { const t=i/n; low+=((R()*2-1)-low)*lerp(.9,.2,t); x[i]=low*Math.exp(-t*7.5)*(i<sr*.004?0:1); } }
    return b;
  }
  const VERSIONS={crack:12,ring:14,burst:4,rub:1};
  const RATE=48000, done={}, todo=Object.entries(VERSIONS).flatMap(([k,n])=>Array.from({length:n},()=>()=>(done[k]??=[]).push(RECIPES[k](RATE))));
  // Written in quiet moments, one sound to a call, so that the first blow does not make the picture stumble.
  const next=()=>{ todo.shift()?.(); };
  const prepare=()=>todo.map(()=>next);
  const write=()=>{ while(todo.length) next(); return done; };

  /* ---------- playing ---------- */
  function wake() {
    if(!on) return;
    asked=performance.now();
    if(ctx) { if(ctx.state!=='running') ctx.resume(); return; }
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio) return;
    ctx=new Audio({latencyHint:'interactive'});
    wire(ctx);
    ctx.resume?.();
  }
  function wire(c) {
    ctx=c;
    const limit=c.createDynamicsCompressor(), sr=c.sampleRate;
    Object.entries({threshold:-10,knee:8,ratio:8,attack:.001,release:.12}).forEach(([k,v])=>limit[k].value=v);
    out=c.createGain();
    out.gain.value=1.15;
    room=c.createConvolver();
    room.buffer=echo(sr);
    const wet=c.createGain();
    wet.gain.value=.5;
    out.connect(limit);
    room.connect(wet).connect(limit);
    limit.connect(c.destination);
    bank=Object.fromEntries(Object.entries(write()).map(([k,l])=>[k,l.map(x=>{ const b=c.createBuffer(1,x.length,RATE); b.getChannelData(0).set(x); return b; })]));
    rub=c.createBufferSource();
    rub.buffer=bank.rub[0];
    rub.loop=true;
    rubGain=c.createGain();
    rubGain.gain.value=0;
    rubTone=c.createBiquadFilter();
    rubTone.type='highpass';
    rubTone.frequency.value=700;
    rub.connect(rubTone).connect(rubGain);
    rubGain.connect(out);
    rubGain.connect(room);
    rub.start();
  }
  // Right after the first tap the device is still waking up: what is played then is heard as soon as it has.
  const ready=()=>on&&ctx&&(ctx.state==='running'||performance.now()-asked<500||ctx instanceof OfflineAudioContext);
  let voices=0;
  function play(name,gain,{delay=0,rate=1,pan=0,wet=.25}={}) {
    if(!ready() || voices>44) return;
    const t=ctx.currentTime+delay, s=ctx.createBufferSource(), g=ctx.createGain(), p=ctx.createStereoPanner?.();
    s.buffer=pick(bank[name]);
    s.playbackRate.value=rate*(.9+.22*R());
    g.gain.value=gain;
    let end=s.connect(g);
    if(p) { p.pan.value=pan; end=end.connect(p); }
    end.connect(out);
    const w=ctx.createGain();
    w.gain.value=wet;
    end.connect(w).connect(room);
    voices++;
    s.onended=()=>{ voices--; };
    s.start(t);
  }
  const wide=()=>(R()-.5)*1.1;
  const api={
    get on() { return on; },
    turn(v) { on=v; try { localStorage.setItem('cr.sound',v?'on':'off'); } catch {} if(v) wake(); else ctx?.suspend(); },
    // A face has cracked: size 0 to 1. Running backwards the glass only creaks shut.
    crack(size,delay=0,forward=true) { play('crack',.16+.5*size,{delay,rate:forward?1.25-.45*size:.72,pan:wide()*.6}); },
    // Faces move against each other, so fast; without a new call it stops by itself.
    grind(speed) {
      if(!ready()) return;
      const t=ctx.currentTime, a=Math.min(1,speed*.75);
      rubTill=t+.09;
      for(const [q,v,k] of [[rubGain.gain,a**.8*.3,.03],[rub.playbackRate,.72+.5*a,.08]]) { q.cancelScheduledValues(t); q.setTargetAtTime(v,t,k); }
      rubGain.gain.setTargetAtTime(0,rubTill,.06);
    },
    // The stone comes apart. Its shards are heard one by one as they land: see hit.
    shatter(force) {
      play('burst',.95*force,{wet:.4});
      play('burst',.35*force,{delay:.018,rate:.7,wet:.3,pan:wide()});
    },
    // A shard strikes the floor: how hard, how large it is, and where it lies between left and right.
    hit(force,size,pan=0) { play('ring',Math.min(.6,.07+force*.4),{rate:1.5-.75*size,pan,wet:.7}); if(force>.35) play('crack',force*.22,{rate:1.1,pan}); },
    knock() { play('ring',.3,{rate:.62,wet:.3}); play('crack',.14,{rate:.8}); },
    // The prism is whole: the glass rings on, undamped.
    chime() { for(let i=0;i<4;i++) play('ring',.2-.03*i,{delay:i*.07,rate:.5+.17*i,wet:1.2,pan:wide()}); },
    write, wire, prepare
  };
  // A browser lets a page be heard only after a tap or a key; scrolling does not count.
  for(const e of ['pointerdown','pointerup','keydown','touchend']) addEventListener(e,wake,{passive:true});
  document.addEventListener('visibilitychange',()=>{ if(ctx&&on) document.hidden?ctx.suspend():ctx.resume(); });
  return api;
})();
