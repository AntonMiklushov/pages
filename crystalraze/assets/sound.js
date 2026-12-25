// The sound of breaking crystal, worked out from how a brittle thing breaks · GPL-3.0. No recordings.
//   It breaks in grains: hundreds of tiny snaps, a few loud, most faint, in uneven bunches. That is what crackles.
//   Pieces that press on each other crush their edges: grains so dense that they run together. That is what crunches.
//   A grain is a knock that dies within thousandths of a second. Nothing here rings on: what rings on sounds like steel.
// Each sound is written out once in several versions, and every play picks one at a slightly different speed.
'use strict';
const Sound=(()=>{
  const TAU=2*Math.PI, R=Math.random, lerp=(a,b,t)=>a+(b-a)*t, pick=a=>a[R()*a.length|0];
  let ctx, out, room, bank, crushed=0, asked=-1e9, on=true;
  try { on=localStorage.getItem('cr.sound')!=='off'; } catch {}

  /* ---------- writing the sounds ---------- */
  // One tone that dies away, added to x from sample `from`; a turning pointer is cheaper than a sine for each sample.
  function tone(x,sr,from,f,amp,tau,phase=R()*TAU) {
    if(f>sr*.44) return;
    const c=Math.cos(TAU*f/sr), s=Math.sin(TAU*f/sr), k=Math.exp(-1/(tau*sr)), n=Math.min(x.length,from+tau*sr*7|0);
    let a=amp*Math.cos(phase), b=amp*Math.sin(phase);
    for(let i=from;i<n;i++) { x[i]+=b; const t=(a*c-b*s)*k; b=(a*s+b*c)*k; a=t; }
  }
  // One grain: a speck of noise heard through a small piece of matter that answers at about f and is still at once.
  function grain(x,sr,from,f,amp,tau) {
    const k=Math.exp(-1/(tau*sr)), c=2*k*Math.cos(TAU*Math.min(f,sr*.42)/sr), n=Math.min(x.length,from+tau*sr*7|0), push=Math.max(3,sr*.00025|0), g=amp*Math.sqrt(Math.min(1,f/sr*5));
    let a=0, b=0;
    for(let i=from;i<n;i++) { const y=(i-from<push?(R()*2-1)*g:0)+c*a-k*k*b; b=a; a=y; x[i]+=y; }
  }
  // Loud ones are rare, faint ones are many.
  const force=()=>Math.min(1,.07/(.05+R()));
  // A snap: the sharp edge, and the body of the crystal that gives a short dry knock.
  function snap(x,sr,from,amp,size) {
    grain(x,sr,from,3200+3800*R(),amp,.0008);
    grain(x,sr,from,1500+1500*R(),amp*.9,.0016);
    grain(x,sr,from,lerp(1100,480,size)*(.85+.3*R()),amp*.5,.0035);
    tone(x,sr,from,lerp(460,190,size)*(.9+.2*R()),amp*.2,.008,0);
  }
  const level=(x,peak)=>{ let m=1e-6; for(const v of x) m=Math.max(m,Math.abs(v)); for(let i=0;i<x.length;i++) x[i]*=peak/m; return x; };
  const RECIPES={
    // A crack jumps on by one face: a snap, and a crackle that runs after it.
    crack(sr) {
      const x=new Float32Array(sr*.3|0), n=10+R()*16|0;
      snap(x,sr,sr*.001|0,1,R());
      let t=.002;
      for(let i=0;i<n;i++) { t+=.0012-Math.log(1-R())*.0075*(1+i*.09); const a=force()*Math.exp(-t*11); grain(x,sr,t*sr|0,1300*4.2**R(),a,.0006+.0016*R()); if(a>.35) snap(x,sr,t*sr|0,a*.6,R()*.6); }
      return level(x,.9);
    },
    // Edges crushed against each other: a few bites, each a dense run of grains.
    crunch(sr) {
      const x=new Float32Array(sr*.42|0), bites=2+R()*3|0;
      for(let b=0;b<bites;b++) {
        const from=.004+b*(.07+.03*R()), long=.045+.05*R(), a=b?.45+.5*R():1, dull=.8+.45*R();
        for(let i=0,n=70+R()*60|0;i<n;i++) { const u=R()**1.5, t=from+u*long; grain(x,sr,t*sr|0,1250*5.2**R()*dull,a*force()*(1-u*.75),.0007+.0022*R()); }
        grain(x,sr,from*sr|0,380+260*R(),a*.35,.005);
      }
      return level(x,.8);
    },
    // Two shards touch: a dry tick of glass, over at once.
    tick(sr) {
      const x=new Float32Array(sr*.14|0), size=R(), at=sr*.001|0, f=lerp(5200,2300,size)*(.9+.2*R());
      grain(x,sr,at,4200+2500*R(),.9,.0005);
      [1,1.63,2.41].forEach((q,i)=>tone(x,sr,at,f*q*(.97+.06*R()),.34/(1+i),lerp(.004,.010,size)));
      grain(x,sr,at,700+500*R(),.5,.003);
      if(R()<.6) grain(x,sr,at+sr*(.006+.02*R())|0,2500+2500*R(),.35,.0008);
      return level(x,.8);
    },
    // The crystal gives way: a heavy snap, a crunch that fills the ear, and a crackle that thins out as the pieces part.
    burst(sr) {
      const x=new Float32Array(sr*1.5|0);
      snap(x,sr,20,1.5,1); snap(x,sr,sr*.007|0,1.1,.6); snap(x,sr,sr*.019|0,.9,.9);
      tone(x,sr,20,92,.6,.04,0);
      tone(x,sr,20,164,.4,.025,0);
      for(let i=0;i<620;i++) { const t=.003-Math.log(1-R()*.995)*.062; grain(x,sr,t*sr|0,900*7**R(),force()*1.35*Math.exp(-t*4.5),.0007+.0025*R()); }
      for(let i=0;i<120;i++) { const t=.08-Math.log(1-R()*.98)*.26; grain(x,sr,t*sr|0,1500*3.6**R(),force()*.75*Math.exp(-t*2.2),.0006+.0014*R()); }
      for(let i=0;i<9;i++) { const t=.05+.5*R()**1.6; snap(x,sr,t*sr|0,.55*Math.exp(-t*2.5)*(.4+.6*R()),R()); }
      return level(x,.95);
    }
  };
  // A small dry room: a breath of an echo, dull, so that nothing shimmers.
  function echo(sr) {
    const n=sr*.38|0, b=ctx.createBuffer(2,n,sr);
    for(let c=0;c<2;c++) { const x=b.getChannelData(c); let low=0; for(let i=0;i<n;i++) { const t=i/n; low+=((R()*2-1)-low)*lerp(.5,.10,t); x[i]=low*Math.exp(-t*6.5)*(i<sr*.004?0:1); } }
    return b;
  }
  const VERSIONS={crack:10,crunch:9,tick:10,burst:3};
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
    Object.entries({threshold:-9,knee:8,ratio:6,attack:.002,release:.09}).forEach(([k,v])=>limit[k].value=v);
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
    // A face has cracked: size 0 to 1. Running backwards the crystal only creaks shut.
    crack(size,delay=0,forward=true) { play('crack',(.2+.55*size)*(forward?1:.45),{delay,rate:forward?1.3-.5*size:.8,pan:wide()*.6}); },
    // Faces are pressed against each other: a crunch for every bit of the way, not for the time, so a still finger is silent.
    crush(way,forward=true) {
      crushed+=way;
      if(crushed<.1||!ready()) return;
      const a=Math.min(1,.45+crushed*2.2);
      crushed=0;
      play('crunch',.42*a*(forward?1:.45),{rate:.78+.4*R(),pan:wide()*.5,wet:.15});
    },
    // The crystal comes apart. Its shards are heard one by one as they touch: see hit.
    shatter(force) {
      play('burst',.95*force,{wet:.3});
      play('crunch',.5*force,{delay:.03,rate:.7,pan:wide()});
      play('crunch',.3*force,{delay:.17,rate:.95,pan:wide()});
    },
    // A shard strikes another: how hard, how large they are, and where between left and right.
    hit(force,size,pan=0) { play('tick',Math.min(.5,.05+force*.38),{rate:1.35-.65*size,pan,wet:.3}); if(force>.5) play('crack',force*.16,{rate:1.15,pan}); },
    knock() { play('tick',.3,{rate:.6,wet:.2}); play('crack',.2,{rate:.85}); },
    // The prism is whole: the last edges bite into place.
    close() { play('crunch',.4,{rate:.7}); play('crack',.45,{delay:.09,rate:.62,wet:.4}); },
    write, wire, prepare
  };
  // A browser lets a page be heard only after a tap or a key; scrolling does not count.
  for(const e of ['pointerdown','pointerup','keydown','touchend']) addEventListener(e,wake,{passive:true});
  document.addEventListener('visibilitychange',()=>{ if(ctx&&on) document.hidden?ctx.suspend():ctx.resume(); });
  return api;
})();
