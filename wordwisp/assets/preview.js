// Read-only recordings reconstructed from the Android engine's moves.
// No input or saved state is shared with the playable daily.
'use strict';
WW.preview=(()=>{
  const {$,all,clamp,t,hues,circle,goo,beat,motion}=WW;
  const mix=(a,b,f)=>a+(b-a)*f;
  const ease=f=>1-(1-clamp(f))**3;
  const smooth=f=>clamp(f)**2*(3-2*clamp(f));
  const between=(a,b,f)=>({x:mix(a.x,b.x,f),y:mix(a.y,b.y,f)});
  const flight=385, stagger=34;
  // All poses derive from one clock, so seeking, pausing and rotating never
  // leave a delayed tile or a trail from the previous scene on the screen.
  function timeline(mode,tier,lang) {
    const boards=WW.examples[lang][tier][mode];
    let time=0, previous=null, score=0;
    const scenes=[];
    for(const [index,board] of boards.entries()) {
      const grow=mode==='bloom' && previous!==null;
      const cells=new Map(), slots=[...board.wheel];
      const words=board.words.map(([word,r,c,down])=>{
        const used=new Set();
        const letters=[...word].map((letter,i)=>{
          const x=c+(down?0:i), y=r+(down?i:0), id=x+','+y;
          if(!cells.has(id)) {
            const old=grow && previous.cells.get(id);
            cells.set(id,{x,y,id,letter,old,at:old?0:Infinity,seq:cells.size});
          }
          const slot=slots.findIndex((l,k)=>l===letter && !used.has(k));
          used.add(slot);
          return {slot,cell:cells.get(id)};
        });
        return {word,letters};
      });
      const tiles=[...cells.values()], points=circle(slots.length);
      const oldLetters=grow?[...previous.slots]:[];
      const from=slots.map(letter=>{
        const k=oldLetters.indexOf(letter);
        if(k<0) return null;
        oldLetters[k]=null;
        return previous.points[k];
      });
      const draw=mode==='custom'?Math.min(2300,tiles.length*125+500):0;
      const scene={index,slots,points,from,cells,tiles,words,draw,start:time,baseScore:score,
        previous:grow?previous:null,moves:[],hint:null};
      // Enter Endless near the end of one board, then show the next opening.
      if(mode==='endless' && index===0) {
        for(const entry of words.slice(2)) for(const {cell} of entry.letters) cell.at=0;
      }
      if(mode==='daily') {
        scene.hint=words[0].letters[1].cell;
        scene.hint.hintAt=730;
      }
      let clock=draw+ (scene.hint?1380:790);
      const moves=mode==='endless' && index===0?words.slice(0,2).reverse():words;
      for(const {word,letters} of moves) {
        if(letters.every(({cell})=>cell.at!==Infinity)) continue;
        const order=letters.map(x=>x.slot);
        const step=mode==='bloom'?215:235;
        const end=clock+(order.length-1)*step+175;
        const move={order,word,start:clock,end,step,points:0};
        if(mode==='bloom') {
          move.points=5*Math.round([10,25,40,55,75,95][word.length-3]*(1+.1*index)/5);
          score+=move.points;
        }
        letters.forEach(({cell,slot},i)=>{
          if(cell.at!==Infinity) return;
          cell.at=end+flight+i*stagger;
          cell.source=slot;
        });
        scene.moves.push(move);
        clock=end+flight+order.length*stagger+335;
      }
      scene.finish=clock-300;
      scene.end=time+clock+(mode==='bloom'?260:960);
      scenes.push(scene);
      previous=scene;
      time=scene.end;
    }
    return {scenes,duration:time};
  }

  function mount(signal) {
    const dialog=$('#preview'), stage=$('.preview-stage',dialog);
    const title=$('#preview-title',dialog), label=$('.scene-label span',stage);
    const name=$('.scene-name',stage), count=$('.scene-score',stage), life=$('.life i',stage);
    const controls=$('.playback',dialog), seek=$('input',controls), toggle=$('.toggle',controls);
    const tiers=$('#daily .tiers').cloneNode(true);
    tiers.className='preview-tiers';
    tiers.setAttribute('aria-label',t('Сложность примера','Preview difficulty'));
    $('.preview-head',dialog).append(tiers);
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    stage.append(canvas);
    let movie,mode,tier,frame,clock=0,playing=false,stamp,lastBeat;
    let grid,wheel,colors,width,height,scrubId=null;
    const setText=(el,value)=>{ if(el.textContent!==value) el.textContent=value; };
    const dimensions=el=>({x:el.offsetLeft+el.offsetWidth/2,y:el.offsetTop+el.offsetHeight/2,w:el.offsetWidth,h:el.offsetHeight});
    function measure() {
      if(!dialog.open || !movie) return;
      grid=dimensions($('.scene-board',stage));
      wheel=dimensions($('.scene-play',stage));
      wheel.size=Math.min(wheel.w,wheel.h);
      const ratio=Math.min(3,devicePixelRatio||1);
      width=stage.clientWidth;
      height=stage.clientHeight;
      canvas.width=Math.round(width*ratio);
      canvas.height=Math.round(height*ratio);
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.textAlign='center';
      ctx.lineJoin='round';
      const style=getComputedStyle(dialog);
      colors=Object.fromEntries(['ink','accent','on','surface','outline','strong','wash','bg','rim'].map(k=>[k,style.getPropertyValue('--'+k)]));
      for(const scene of movie.scenes) {
        const xs=scene.tiles.map(c=>c.x),ys=scene.tiles.map(c=>c.y);
        const x0=Math.min(...xs),y0=Math.min(...ys);
        const cols=Math.max(...xs)-x0+1,rows=Math.max(...ys)-y0+1;
        const step=Math.max(1,Math.min(76,(grid.w-8)/Math.max(5,cols),(grid.h-8)/Math.max(4,rows)));
        scene.side=step*.865;
        for(const cell of scene.tiles) {
          cell.dest={x:grid.x+step*(cell.x-x0-(cols-1)/2),y:grid.y+step*(cell.y-y0-(rows-1)/2)};
        }
      }
      render(false);
    }
    const observer=new ResizeObserver(measure);
    observer.observe(stage);
    const theme=matchMedia('(prefers-color-scheme:dark)');
    theme.addEventListener('change',measure,{signal});
    document.addEventListener('ww-dark',measure,{signal});
    function disc(x,y,r,color) {
      ctx.fillStyle=color;
      ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
    }
    function glyph(c,x,y,size,color) {
      ctx.font='400 '+size+'px Golos,sans-serif';
      ctx.fillStyle=color;
      ctx.fillText(c.toUpperCase(),x,y+size*.35);
    }
    function tile(p,size,letter,round=.24,hint=false,sketch=false) {
      if(size<.2) return;
      ctx.beginPath();
      ctx.roundRect(p.x-size/2,p.y-size/2,size,size,size*round);
      if(letter || sketch) {
        ctx.fillStyle=hint?colors.wash:colors.accent;
        ctx.fill();
      }
      if(!letter && !sketch || hint) {
        ctx.lineWidth=hint?2:1.35;
        ctx.strokeStyle=hint?colors.strong:colors.outline;
        if(hint) ctx.setLineDash([4,3]);
        ctx.stroke();ctx.setLineDash([]);
      }
      if(letter) glyph(letter,p.x,p.y,size*.51,hint?colors.ink:colors.on);
    }
    function center(point) {
      return {x:wheel.x+(point.x-150)*wheel.size/300,y:wheel.y+(point.y-150)*wheel.size/300};
    }
    function drawGrid(scene,ms) {
      const {draw,tiles,side}=scene;
      const drawing=draw && ms<draw;
      if(draw) {
        // Make room for the wheel as the sketch becomes a playable shape.
        const offset=1-smooth((ms-draw+190)/480);
        ctx.translate((width/2-grid.x)*offset,(height/2-grid.y)*offset);
      }
      ctx.save();
      if(drawing && side>=3) {
        const step=side/.865;
        const across=Math.floor(grid.w/step),down=Math.floor(grid.h/step);
        const origin=tiles[0].dest;
        ctx.globalAlpha*=.5*(1-smooth((ms-draw+350)/350));
        for(let i=-across;i<=across;i++) for(let j=-down;j<=down;j++) {
          const x=origin.x+i*step,y=origin.y+j*step;
          if(Math.abs(x-grid.x)<grid.w/2-5 && Math.abs(y-grid.y)<grid.h/2-5) disc(x,y,2,colors.outline);
        }
      }
      ctx.restore();
      for(const cell of tiles) {
        const travel=ease(ms/690);
        const pos=cell.old?between(cell.old.dest,cell.dest,travel):cell.dest;
        const enter=draw ? 165+cell.seq*(draw-450)/tiles.length : 30+cell.seq*11;
        const appear=cell.old?1:ease((ms-enter)/270);
        const length=cell.old?mix(scene.previous.side,side,travel):side*appear;
        const filled=ms>=cell.at, hint=!filled && ms>=cell.hintAt;
        const pop=cell.at>0 && filled?clamp((ms-cell.at)/290):1;
        const size=length*(1+.1*Math.sin(Math.PI*pop));
        tile(pos,size,filled||hint?cell.letter:'',.24,hint,drawing);
        if(drawing && ms>=enter && ms<enter+140) disc(pos.x,pos.y,side*.18,colors.on);
      }
    }
    function drawWheel(scene,ms,move,sound) {
      const {points,slots}=scene;
      const enter=scene.previous?1:ease((ms-scene.draw)/515);
      const exit=mode==='endless'?smooth((ms+scene.start-scene.end+410)/410):0;
      const u=wheel.size/300;
      ctx.save();
      ctx.translate(wheel.x,wheel.y+(1-enter+exit)*(height-wheel.y+wheel.size/2));
      ctx.scale(u,u);ctx.translate(-150,-150);
      disc(150,150,146,colors.surface);
      let active=[],text='';
      if(move) {
        const progress=clamp((ms-move.start)/move.step,0,move.order.length-1);
        const i=Math.floor(progress), f=smooth(progress-i);
        const a=points[move.order[i]],b=points[move.order[i+1]];
        const tip=b && f>0?between(a,b,f):null;
        active=move.order.slice(0,i+1);
        const reach=1-smooth((ms-move.end)/280);
        if(reach>0) {
          ctx.fillStyle=colors.accent;
          const trail=new Path2D(goo(points,active,tip,1,reach));
          ctx.strokeStyle=colors.rim;
          ctx.lineWidth=3;
          ctx.stroke(trail);
          ctx.fill(trail);
        }
        if(tip && Math.hypot(tip.x-b.x,tip.y-b.y)<20) active.push(move.order[i+1]);
        if(reach<.6) active=[];
        text=move.word.slice(0,i+1).toUpperCase();
        const key=scene.index+'/'+move.start+'/'+(ms>=move.end?'word':i);
        if(sound && key!==lastBeat) beat(ms>=move.end?'grid':'select',i);
        lastBeat=key;
      }
      if(ms>=scene.finish) {
        text=mode==='endless'?t('Дальше!','Next!'):mode==='bloom'?t('Расцвет!','Bloom!'):t('Готово!','Solved!');
      }
      setText(label,text);
      label.style.opacity=move?1-smooth((ms-move.end-90)/220):text?1:0;
      slots.forEach((c,i)=>{
        const from=scene.from[i], f=ease(ms/615);
        const p=from?between(from,points[i],f):points[i];
        const radius=scene.previous && !from?f:1;
        if(radius>.01) glyph(c,p.x,p.y,Math.min(34,36/u)*radius,active.includes(i)?colors.on:colors.ink);
      });
      ctx.restore();
    }
    function render(sound) {
      if(!grid || !movie || !wheel.size || !canvas.width || !canvas.height) return;
      const scene=movie.scenes.find(s=>clock<s.end) || movie.scenes.at(-1);
      // Scrubbing to either edge should show the board, never a blank fade.
      const pose=playing && scrubId===null?clock:clamp(clock,scene.start+420,scene.end-420);
      const ms=pose-scene.start, remaining=scene.end-pose;
      const move=scene.moves.find(m=>ms>=m.start && ms<m.end+320);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.save();
      const fade=scene.previous?1:ease(ms/350);
      const out=remaining<380 && (mode!=='bloom' || scene===movie.scenes.at(-1));
      ctx.globalAlpha=fade*(out?smooth(remaining/380):1);
      ctx.save();drawGrid(scene,ms);ctx.restore();
      drawWheel(scene,ms,move,sound);
      for(const cell of scene.tiles) {
        const f=(ms-cell.at+flight)/flight;
        if(cell.at===0 || f<0 || f>=1) continue;
        const k=smooth(f), pos=between(center(scene.points[cell.source]),cell.dest,k);
        pos.y-=Math.sin(Math.PI*f)*Math.min(42,wheel.size*.13);
        tile(pos,mix(wheel.size*.17,scene.side,k),cell.letter,mix(.5,.24,k));
      }
      ctx.restore();
      const solved=scene.words.filter(w=>w.letters.every(l=>l.cell.at<=ms)).length;
      const completed=solved===scene.words.length;
      let scoreText=solved+' / '+scene.words.length;
      if(mode==='bloom') {
        const scored=scene.moves.filter(m=>ms>=m.end+flight);
        const score=scene.baseScore+scored.reduce((sum,m)=>sum+m.points,0);
        const since=ms-(scored.at(-1)?.end??-1000)-flight;
        const gain=scored.length?1-ease(since/320):0;
        scoreText=Math.round(score-(scored.at(-1)?.points||0)*gain)+' '+t('очк.','pts');
        setText(name,t('Этап ','Stage ')+(scene.index+1));
        const health=(scene.index||scored.length?1:.5)-since/300000*(1+2.5*Math.log(scene.index+1))*[.7,1,1.25,1.5][tier];
        life.style.transform='scaleX('+clamp(health-.35*gain)+')';
      } else if(mode==='endless') {
        setText(name,t('Уровень ','Level ')+(scene.index+1));
      } else if(mode==='daily') {
        setText(name,completed?t('Дейлик пройден','Daily complete'):t('Подсказки · ','Hints · ')+(ms<scene.hint.hintAt?1:0));
      } else {
        setText(name,ms<scene.draw?t('Рисуем сетку','Drawing the grid'):completed?t('Сетка решена','Grid solved'):t('Ищем слова','Finding words'));
      }
      setText(count,scoreText);
      if(scrubId===null) seek.value=clock/movie.duration;
      seek.style.setProperty('--played',(100*clock/movie.duration)+'%');
    }
    function frameAt(now) {
      if(!playing || scrubId!==null || !dialog.open || document.hidden) return;
      if(stamp!=null) clock=(clock+now-stamp)%movie.duration;
      stamp=now;render(true);
      frame=requestAnimationFrame(frameAt);
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame=null;
      stamp=null;
      toggle.setAttribute('aria-label',playing?t('Пауза','Pause'):t('Продолжить','Resume'));
      toggle.classList.toggle('running',playing);
      if(playing && scrubId===null && dialog.open && !document.hidden) frame=requestAnimationFrame(frameAt);
    }
    function select(i) {
      tier=i;
      dialog.style.setProperty('--h',hues[i]);
      all('button',tiers).forEach((el,k)=>el.setAttribute('aria-pressed',k===i));
      movie=timeline(mode,tier,document.documentElement.lang);
      clock=motion.matches && !playing?movie.scenes[0].moves[0].end-90:0;
      lastBeat=null;
      measure();sync();
    }
    start=(key,word,i)=>{
      mode=key;
      dialog.dataset.mode=key;
      title.textContent=word;
      playing=!motion.matches;
      select(i);
    };
    all('button',tiers).forEach((el,i)=>el.onclick=()=>{if(i!==tier) select(i);});
    toggle.onclick=()=>{ playing=!playing;render(false);sync(); };
    // Give the native range exclusive control until the finger lifts. Keep
    // the pre-drag play/pause state and draw only the latest requested pose.
    seek.onpointerdown=e=>{
      if(scrubId!==null || e.button!==0) return;
      scrubId=e.pointerId;
      seek.setPointerCapture(scrubId);
      cancelAnimationFrame(frame);
      frame=null;
      stamp=null;
    };
    seek.oninput=()=>{
      clock=seek.valueAsNumber*movie.duration;
      stamp=null;
      if(scrubId===null) { render(false); return; }
      frame??=requestAnimationFrame(()=>{frame=null;render(false);});
    };
    seek.onpointerup=seek.onpointercancel=seek.onlostpointercapture=e=>{
      if(e.pointerId!==scrubId) return;
      if(frame!=null) render(false);
      scrubId=null;
      sync();
    };
    $('.rewind',controls).onclick=()=>{ clock=0;playing=true;sync(); };
    dialog.onkeydown=e=>{
      if(e.code==='Space' && !e.target.closest('button,input')) {e.preventDefault();toggle.click();}
    };
    document.addEventListener('visibilitychange',sync,{signal});
    const stop=()=>{playing=false;scrubId=null;cancelAnimationFrame(frame);movie=null;};
    dialog.onclose=stop;
    signal.addEventListener('abort',()=>{stop();observer.disconnect();});
  }
  let start;
  return {mount,start:(...args)=>start(...args)};
})();
