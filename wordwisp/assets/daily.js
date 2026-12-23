// The board lives only in memory. Persist player input, never a puzzle or its solution.
'use strict';
WW.daily = (() => {
  const {$,all,motion,t,read,save,animate,hues,beat,Wheel}=WW;
  const base='/wordwisp/assets/daily/';
  const epoch=Date.UTC(2026,10,30);
  function today(now=new Date()) {
    return Math.max(0,(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-epoch)/86400000);
  }
  let prepare, enter;
  function mount(signal) {
    const dialog=$('#daily'), game=$('.game',dialog), grid=$('.grid',game), message=$('.game-message',game);
    const bonus=$('.bonus',game), count=$('.count',game), extras=$('#extras');
    const hint=$('.hint',game), remaining=$('.remaining',game);
    const lang=document.documentElement.lang;
    const buttons=all('.tiers button',dialog);
    const title=$('#daily-title').textContent;
    let worker, sequence=0, version=0, timer, definitions;
    let day, key, words, cells, found, bonuses, hinted, won, picking=false;
    let tier=WW.tier.get();
    const names=buttons.map(b=>b.textContent), bar=$('.loading progress',dialog);
    const onward=$('.onward',game), share=$('.share',game), solved=$('.result h3',game).textContent;
    // The board in words for screen readers, and one line for what has just changed.
    const live=document.createElement('p'), list=document.createElement('ul');
    live.className=list.className='sr';
    live.setAttribute('role','status');
    list.setAttribute('aria-label',t('Слова кроссворда','Crossword words'));
    grid.setAttribute('role','group');
    grid.setAttribute('aria-label',t('Кроссворд','Crossword'));
    grid.after(live,list);
    const queue=new Map();
    function dispose() {
      worker?.terminate();
      worker=null;
      for(const {reject} of queue.values()) reject(new Error('Worker closed'));
      queue.clear();
    }
    signal.addEventListener('abort',()=>{version++;dispose();clearTimeout(timer);});
    function ask(data) {
      return new Promise((resolve,reject)=>{
        if(!worker) {
          worker=new Worker(base+'worker.js?v=2');
          worker.onerror=dispose;
          worker.onmessage=({data:{id,value,error,progress}})=>{
            if(progress!=null) { bar.value=progress; return; }
            const task=queue.get(id);
            if(!task) return;
            queue.delete(id);
            if(error) task.reject(new Error('Generator failed')); else task.resolve(value);
          };
        }
        queue.set(++sequence,{resolve,reject});
        worker.postMessage({id:sequence,lang,...data});
      });
    }
    dialog.addEventListener('close',()=>{ clearTimeout(timer); });
    function failure() {
      game.hidden=true;
      $('.loading',dialog).hidden=true;
      $('.error',dialog).hidden=false;
    }
    async function dictionary() {
      const file=await fetch(base+lang+'-definitions.bin');
      const text=await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).text();
      return new Map(text.trim().split('\n').map(line=>{
        const [word,source,body]=line.split('\t');
        return [word,{source,body}];
      }));
    }
    function details(list,heading) {
      $('h2',extras).textContent=heading;
      const body=$('p',extras);
      body.replaceChildren();
      definitions??=dictionary().catch(()=>new Map());
      for(const word of list) {
        const entry=document.createElement('span'), name=document.createElement('b');
        name.textContent=word;
        entry.append(name);
        body.append(entry);
        definitions.then(dict=>{
          let def=dict.get(word);
          if(def?.source==='=') {
            name.textContent+=' → '+def.body;
            def=dict.get(def.body);
          }
          if(def) entry.append(' '+def.body);
        });
      }
      WW.open(extras);
    }
    bonus.onclick=()=>details([...bonuses],t('Бонусные слова','Bonus words'));
    function makeGrid(entries) {
      cells=new Map();
      const matrix=document.createElement('div');
      matrix.className='matrix';
      matrix.style.setProperty('--cols',tier===3?10:9);
      for(const entry of entries) {
        entry.tiles=[...entry.word].map((letter,i)=>{
          const x=entry.c+(entry.dir?0:i), y=entry.r+(entry.dir?i:0);
          const id=y*10+x;
          if(!cells.has(id)) {
            const node=document.createElement('button');
            node.className='cell';
            node.disabled=true;
            node.style.gridArea=(y+1)+' / '+(x+1);
            matrix.append(node);
            cells.set(id,{id,node,letter,x,y,across:[],delay:(x+y)*21});
            node.onclick=()=>{
              if(picking) {
                if(hinted!=null || node.textContent || wheel.locked) return;
                hinted=id;
                pick(false);
                beat('hint');
                render(null,true);
                animate(node,[{translate:'0 -10px',scale:.65},{translate:'0',scale:1.13},{translate:'0',scale:1}]);
                animate(remaining,[{scale:.68},{scale:1.2},{scale:1}]);
              } else if(node.textContent && !node.classList.contains('hinted')) {
                details(cells.get(id).across.filter(w=>found.has(w)),t('Значение','Definition'));
              }
            };
          }
          const cell=cells.get(id);
          cell.across.push(entry.word);
          return cell;
        });
      }
      grid.replaceChildren(matrix);
      const all=[...cells.values()], left=Math.min(...all.map(c=>c.x)), top=Math.min(...all.map(c=>c.y));
      for(const cell of all) cell.place=t('ряд ','row ')+(cell.y-top+1)+t(', столбец ',', column ')+(cell.x-left+1);
    }
    function describe() {
      const blank=t('пусто','blank');
      for(const {node,place} of cells.values()) {
        const letter=node.textContent;
        node.setAttribute('aria-label',(picking && !letter?t('Открыть букву: ','Reveal letter: '):'')+place+
          (picking && !letter?'':', '+(letter||blank)));
      }
      list.replaceChildren(...words.map(({word,dir,tiles})=>{
        const row=document.createElement('li');
        row.textContent=(dir?t('По вертикали, ','Down, '):t('По горизонтали, ','Across, '))+tiles[0].place+
          t(', букв: ',', letters: ')+tiles.length+'. '+
          (found.has(word)?word:tiles.map(({node})=>node.textContent||blank).join(', '));
        return row;
      }));
    }
    // Give small cells the extra half-cell touch tolerance used by the app.
    grid.onclick=e=>{
      if(!picking || e.target.closest('.cell')) return;
      let nearest, best=Infinity;
      for(const {node} of cells.values()) {
        if(node.textContent) continue;
        const box=node.getBoundingClientRect();
        const d=Math.hypot(e.clientX-box.x-box.width/2,e.clientY-box.y-box.height/2);
        if(d<best && d<Math.min(48,box.width)) { best=d; nearest=node; }
      }
      nearest?.click();
    };
    function pick(active) {
      picking=active;
      hint.setAttribute('aria-pressed',active);
      grid.classList.toggle('picking',active);
      for(const {node} of cells.values()) {
        if(node.textContent) continue;
        node.disabled=!active;
      }
      describe();
      message.disabled=true;
      message.textContent=active?t('Выберите клетку','Choose a cell'):'';
    }
    hint.onclick=e=>{
      if(wheel.locked || hinted!=null) return;
      wheel.reset();
      pick(!picking);
      // From the keyboard, go straight to the cells.
      if(picking && !e.detail) [...cells.values()].find(({node})=>!node.disabled)?.node.focus();
    };
    function render(flight=null,usedHint=false) {
      const open=new Set(words.filter(w=>found.has(w.word)).flatMap(w=>w.tiles));
      const chosen=cells.get(hinted);
      if(chosen) open.add(chosen);
      for(const w of words) if(w.tiles.every(cell=>open.has(cell))) found.add(w.word);
      remaining.textContent=chosen?'0':'1';
      hint.disabled=!!chosen;
      hint.title=t('Осталось подсказок','Hints left')+' · '+remaining.textContent;
      hint.setAttribute('aria-label',hint.title);
      if(chosen) {
        const unsolved=!chosen.across.some(w=>found.has(w));
        chosen.node.classList.toggle('hinted',unsolved);
        chosen.node.disabled=unsolved;
      }
      for(const cell of open) {
        const {node,letter}=cell;
        if(node.textContent) continue;
        node.disabled=node.classList.contains('hinted');
        node.textContent=letter.toUpperCase();
        if(flight&&!motion.matches) {
          const i=flight.tiles.indexOf(cell);
          const src=wheel.nodes[wheel.slots[i]]?.getBoundingClientRect();
          if(!src) continue;
          const dest=node.getBoundingClientRect();
          const x=src.x+src.width/2-dest.x-dest.width/2, y=src.y+src.height/2-dest.y-dest.height/2;
          const dot=document.createElement('span');
          dot.className='flying';
          dot.textContent=node.textContent;
          Object.assign(dot.style,{left:dest.x+'px',top:dest.y+'px',width:dest.width+'px',height:dest.height+'px',fontSize:dest.width*.5+'px'});
          dialog.append(dot);
          const delay=i*32;
          animate(dot,[{transform:`translate(${x}px,${y}px) scale(1.24)`,borderRadius:'50%'},{transform:'none',borderRadius:'24%'}],370,delay)?.finished.finally(()=>dot.remove());
          animate(node,[{opacity:0,scale:.7},{opacity:1,scale:1.12},{opacity:1,scale:1}],220,delay+340);
        }
      }
      count.textContent=found.size+' / '+words.length;
      bonus.disabled=!bonuses.size;
      bonus.textContent=t('Бонусы','Bonus')+' +'+bonuses.size;
      describe();
      const complete=found.size===words.length;
      won||=complete;
      if(found.size || hinted!=null || bonuses.size || read(key)?.day===day)
        save(key,{day,hinted,won,found:[...found],bonuses:[...bonuses]});
      if(usedHint) live.textContent=t('Открыта буква ','Revealed ')+chosen.letter+', '+chosen.place;
      if(complete) {
        wheel.locked=true;
        const show=()=>{
          game.classList.add('won');
          finish();
          $('.result',game).hidden=false;
          if(flight || usedHint) (onward.hidden?share:onward).focus({preventScroll:true});
          animate($('.result',game),[{opacity:0,translate:'0 14px'},{opacity:1,translate:'0'}],420);
          if(flight || usedHint) {
            beat('win');
            for(const {node,delay} of cells.values()) animate(node,[{scale:1},{scale:1.11},{scale:1}],410,delay);
          }
        };
        if((flight || usedHint) && !motion.matches) {
          const exit=$('.play-space',game).animate(
            [{translate:'0'},{translate:'0 65dvh'}],
            {duration:355,delay:245,easing:'cubic-bezier(.58,0,.8,.3)'});
          const current=version;
          exit.finished.then(()=>{if(version===current) show();});
        } else show();
      }
      return complete;
    }
    // Offer the next difficulty that is not solved today, easier ones last.
    function finish() {
      const next=[1,2,3].map(n=>(tier+n)%4).find(i=>{
        const past=read('player.'+lang+'.'+i);
        return past?.day!==day || !past.won;
      });
      onward.hidden=next==null;
      if(next!=null) onward.textContent=t('Дальше: ','Next: ')+names[next];
      onward.onclick=()=>start(next);
      $('.result h3',game).textContent=next==null?t('Все дейлики на сегодня пройдены!','All of today’s Dailies complete!'):solved;
      $('.result .apk',game).classList.toggle('primary',next==null);
      live.textContent=$('.result h3',game).textContent;
    }
    share.onclick=async()=>{
      const chosen=cells.get(hinted);
      const text='Wordwisp · '+$('#daily-title').textContent+' · '+names[tier]+'\n'+
        words.map(w=>w.tiles.includes(chosen)?'🟨':'🟩').join('')+(bonuses.size?'  '+t('Бонусы','Bonus')+' +'+bonuses.size:'')+
        '\n'+location.origin+location.pathname+'#daily';
      try {
        if(navigator.share) { await navigator.share({text}); return; }
        await navigator.clipboard.writeText(text);
        share.textContent=t('Скопировано','Copied');
      } catch(error) {
        if(error.name==='AbortError') return;
        share.textContent=t('Не получилось','Could not share');
      }
      setTimeout(()=>share.textContent=t('Поделиться','Share'),1800);
    };
    function draft(value) {
      if(value && picking) pick(false);
      if(!wheel.locked) clearTimeout(timer);
      message.textContent=value;
      message.disabled=!value;
      $('.clear',game).disabled=!value;
      $('.submit',game).disabled=value.length<2;
      $('.game-foot',game).classList.toggle('draft',!!value);
    }
    function notify(text,bad=false) {
      message.textContent=text;
      if(bad) animate(message,[{translate:'0'},{translate:'-7px'},{translate:'6px'},{translate:'-3px'},{translate:'0'}],290);
      timer=setTimeout(()=>draft(''),1000);
    }
    async function submit(value) {
      const request=version;
      const word=value.toLowerCase();
      wheel.locked=true;
      try {
        const type=await ask({word,found:[...found,...bonuses]});
        if(request!==version) return;
        beat(type==='none'?'miss':type);
        if(type==='grid') {
          found.add(word);
          const win=render(words.find(w=>w.word===word));
          animate(count,[{scale:1.2},{scale:1}]);
          if(!win) live.textContent=word+'. '+t('Найдено слов: ','Words found: ')+found.size+t(' из ',' of ')+words.length;
          wheel.reset();
          if(win) return;
        } else {
          wheel.reset();
          if(type==='bonus') {
            bonuses.add(word);
            render();
            animate(bonus,[{scale:1.22},{scale:1}]);
            notify(value+' +1');
          } else if(type==='found') {
            notify(t('Уже найдено','Already found'));
            const entry=words.find(w=>w.word===word);
            entry?.tiles.forEach(({node},i)=>animate(node,[{scale:1.18},{scale:1}],240,i*30));
          } else notify(value,true);
        }
        wheel.locked=false;
      } catch { if(request===version) failure(); }
    }
    const wheel=new Wheel($('.wheel',game),draft,submit);
    signal.addEventListener('abort',()=>wheel.size.disconnect());
    const playSpace=$('.play-space',game);
    let leaving;
    async function start(next=tier,replay=false) {
      const request=++version;
      // Keep the old wheel until it has left the screen, even for cached boards.
      // Rapid tier taps share the same exit and only the newest request can enter.
      if(dialog.open && !game.hidden && !game.classList.contains('won') && !motion.matches) {
        leaving??=playSpace.animate([{translate:'0'},{translate:'0 75dvh',opacity:0}],
          {duration:255,easing:'cubic-bezier(.58,0,.8,.3)',fill:'forwards'});
      }
      clearTimeout(timer);
      wheel.locked=true;
      tier=next;
      WW.tier.set(tier);
      day=today();
      key='player.'+lang+'.'+tier;
      $('#daily-title').textContent=title+t(' №',' #')+(day+1);
      const date=new Date();
      $('.date',game).textContent=date.toLocaleDateString(lang,{day:'numeric',month:'long'});
      dialog.style.setProperty('--h',hues[tier]);
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===tier));
      $('.error',dialog).hidden=true;
      $('.loading',dialog).hidden=!game.hidden;
      game.inert=true;
      try {
        const [board]=await Promise.all([ask({day,tier}),leaving?.finished]);
        if(request!==version) return;
        leaving?.cancel();
        leaving=null;
        const progress=read(key);
        const resume=!replay && progress?.day===day;
        won=progress?.day===day && !!progress.won;
        live.textContent='';
        words=board.words;
        found=new Set(resume?words.filter(w=>progress.found?.includes(w.word)).map(w=>w.word):[]);
        bonuses=new Set(resume?progress.bonuses:[]);
        $('.loading',dialog).hidden=true;
        $('.result',game).hidden=true;
        game.classList.remove('won');
        game.hidden=false;
        game.inert=false;
        makeGrid(words);
        hinted=progress?.day===day && cells.has(progress.hinted) ? progress.hinted : null;
        pick(false);
        wheel.set(board.wheel);
        wheel.locked=false;
        render();
        if(dialog.open) enter();
      } catch {
        if(request===version) {
          leaving?.cancel();
          leaving=null;
          failure();
        }
      }
    }
    enter=()=>{
      if(game.hidden || !cells) return;
      for(const {node,delay} of cells.values()) animate(node,[{opacity:0,scale:.6},{opacity:1,scale:1}],265,delay);
      animate(playSpace,[{translate:'0 65dvh',opacity:0},{translate:'0',opacity:1}],405);
    };
    prepare=()=>start(WW.tier.get());
    buttons.forEach((b,i)=>b.onclick=()=>{if(i!==tier || today()!==day) start(i);});
    $('.again',game).onclick=()=>start(tier,true);
    $('.retry',dialog).onclick=()=>start();
    $('.submit',game).onclick=message.onclick=()=>wheel.finish();
    $('.clear',game).onclick=()=>wheel.reset();
    dialog.addEventListener('keydown',e=>{
      if(e.key==='Escape' && picking) { e.preventDefault(); pick(false); }
    });
    dialog.onkeydown=e=>{
      if(game.hidden || game.inert || wheel.locked) return;
      if(e.key==='Enter' && wheel.word && !e.target.matches('.glyph,.clear,.submit,.game-message')) {
        e.preventDefault();
        wheel.finish();
      } else wheel.key(e);
    };
  }
  return {mount, prepare:()=>prepare(), enter:()=>enter()};
})();
