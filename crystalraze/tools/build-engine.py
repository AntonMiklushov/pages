#!/usr/bin/env python3
"""Take the tracer of Crystalraze out of the game's index.html for its page.

    python3 crystalraze/tools/build-engine.py ../games/Crystalraze

The game is one file with one scope. The page needs its bodies, shaders, solids, cracks and sky
as they are, but has scenes and a frame of its own (assets/page.js). Every cut and every change is
checked, so a new version of the game either builds or says what has moved.
"""
import re
import subprocess
import sys
from pathlib import Path

game = Path(sys.argv[1])
src = (game / 'index.html').read_text(encoding='utf-8')
version = re.search(r'versionName="([\d.]+)"', (game / 'android/AndroidManifest.xml').read_text())[1]
commit = subprocess.check_output(['git', '-C', str(game), 'rev-parse', '--short', 'HEAD'], text=True).strip()


def cut(start, end):
    assert src.count(start) == 1 and src.count(end) == 1, (start, end)
    a, b = src.index(start), src.index(end)
    assert a < b, start
    return src[a:b]


def swap(text, *pairs):
    for old, new in pairs:
        assert text.count(old) == 1, (text.count(old), old)
        text = text.replace(old, new)
    return text


bodies = swap(cut("const $=i=>document.getElementById(i)", "/* ---------- shaders:"),
    ("const bench=location.hash==='#bench',concepts=location.hash==='#concepts';", ''),
    ('if(concepts){\n', '{\n'),
    ('const inUse=BODY.filter((b,i)=>bench||i<NC||i>=3*NC);', ''))
shaders = swap(cut('/* ---------- shaders:', '/* ---------- GL setup'),
    # The plates of the page fade with their chapter.
    ('float c0=min(uUi.z,uBox.w*.7),w=uUi.w', 'float c0=min(uUi.z,uBox.w),w=uUi.w'), # a whole corner may go: that makes a diamond
    ('uniform float uPx,uSink,uCut;uniform mat3 uR;${CUT}', 'uniform float uPx,uSink,uCut,uShow;uniform mat3 uR;${CUT}'),
    ('o=vec4((max(c,0.)+GRAIN)*a,a+(1.-a)*shd);}`]};', 'o=vec4((max(c,0.)+GRAIN)*a,a+(1.-a)*shd)*uShow;}`]};'))
setup = swap(cut('/* ---------- GL setup', '/* ---------- solids'),
    ("if(!gl){document.body.textContent='This prototype needs WebGL 2. Open it in a current Chrome, Safari or Firefox.';throw Error('no webgl2')}",
     "if(!gl){document.documentElement.classList.remove('live');throw Error('no webgl2')}"),
    ('cur=PR[n];gl.useProgram', 'cur=program(n);gl.useProgram'),
    ('case gl.FLOAT_MAT3:', 'case gl.FLOAT_MAT4:gl.uniformMatrix4fv(l,false,v);break;case gl.FLOAT_MAT3:'))
a, b = setup.index('// All programs are handed over first'), setup.index('gl.bindBuffer(gl.ARRAY_BUFFER')
setup = setup[:a] + '''// Programs are handed over to the driver as soon as the page knows it will need them, and asked about
// only when they are used, so that it can build them side by side while the page goes on.
const PR={},later=gl.getExtension('KHR_parallel_shader_compile');
const load=names=>{for(const name of names){if(PR[name])continue;const[vs,fs]=SRC[name];
  const p=gl.createProgram(),H=[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].map(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,HEAD+`const float REACH=${REACH.toFixed(4)};\\n`+s);gl.compileShader(h);gl.attachShader(p,h);return h});
  ['aQ','aP','aN','aI'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);PR[name]={p,H,u:null}}};
const built=names=>{load(names);return!later||names.every(n=>gl.getProgramParameter(PR[n].p,later.COMPLETION_STATUS_KHR))};
const program=name=>{load([name]);const o=PR[name];if(o.u)return o;const{p,H}=o,u=o.u={};
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(name+': '+[...H.map(h=>gl.getShaderInfoLog(h)),gl.getProgramInfoLog(p)].join(' '));
''' + re.search(r"  \['Body','Cut'\].*?// whole numbers and samplers\n", setup, re.S)[0] + '  return o};\n' + setup[b:]
solids = swap(cut('/* ---------- solids', '/* ---------- breaking'),
    # Bodies are measured and charted when a chapter first needs them.
    ('for(const b of inUse){b.low??=lowOf(b.rgb);', 'const measure=b=>{if(b.part)return b;b.low??=lowOf(b.rgb);'),
    ('b.seen=seen(b)[0];b.reach=far(b)}', 'b.seen=seen(b)[0];b.reach=far(b);return b};BODY.slice(0,NC).forEach(measure);'),
    ('for(const b of inUse){const i=BODY.indexOf(b);b.den??=1;', 'const ready3=b=>{if(b.buf)return b;measure(b);const i=BODY.indexOf(b);b.den??=1;'),
    ('b.rim=b.rgb.map(x=>(x+.02)**1.8*.42)}', 'b.rim=b.rgb.map(x=>(x+.02)**1.8*.42);'))
a, b = solids.index('// One chart for a convex piece'), solids.index('// The body for the tracer: its block')
charts = solids[a:b]
helpers = charts[:charts.index('// The charts of all bodies')]
charts = swap(charts[charts.index('// The charts of all bodies'):],
    ('const maps=pic(false,true);{const all=inUse.flatMap(b=>b.part.length<2?[]:b.part.filter(q=>q.to-q.from>12&&(!b.make||q.stiff)).map(q=>[b,q]));maps.size(16*CHART,CHART*Math.max(1,Math.ceil(all.length/16)));into(maps);\n',
     '  if(b.part.length>1){const all=b.part.filter(q=>q.to-q.from>12&&(!b.make||q.stiff));b.sheet=pic(false,true);b.sheet.size(16*CHART,CHART*Math.max(1,Math.ceil(all.length/16)));into(b.sheet);\n'),
    ('  all.forEach(([b,q],i)=>', '  all.forEach((q,i)=>'),
    ('maps.tex(5);\n', '}\n'),
    ('  for(const b of inUse){b.centre=[0,0,0]', '  b.centre=[0,0,0]'),
    ('b.make?gl.DYNAMIC_DRAW:gl.STATIC_DRAW)}}', 'b.make?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);return b};'))
solids = helpers + solids[:a] + charts + swap(solids[b:], ('b.map?.tex(5);', '(b.map||b.sheet).tex(5);'))
# The helpers of the charts read nothing of the solids, but the solids start with the vector functions they use.
breaking = cut('/* ---------- breaking', '/* ---------- the sky')
sky = cut('/* ---------- the sky', '/* ---------- scenes')

look = re.search(r'^const LOOK=\{.*?\};$', src, re.M)[0]
glue = f'''/* ---------- what the page sets in place of the game's own scenes ---------- */
{look}
const look=Object.fromEntries(Object.entries(LOOK).map(([k,v])=>[k,v[3]]));
let T=0;
const dpr=()=>Math.min(devicePixelRatio||1,3);
'''
touch = cut('/* ---------- touch: what the hand feels', '/* ---------- the table ---------- */')
tilt = cut('// A phone in the hand: tilting it', '// Interface glass. A button gives way')
plates = swap(cut('// Interface glass. A button gives way', '/* ---------- frame: trace what turned'),
    ("if(el.tagName!=='BUTTON')return p;", "p.label=el.matches('a,button');if(!p.label)return p;"))
ease = re.search(r'^const ease=.*$', src, re.M)[0]
spring = cut('function spring(s,t,dt){', 'for(const o of[home,menu])o.low=1;')

out = '\n'.join([f'''// Crystalraze {version} ({commit}) · GPL-3.0 · the tracer of the game, for its page.
// Generated by ../tools/build-engine.py from https://github.com/AntonMiklushov/crystalraze: do not edit.
'use strict';''', bodies, shaders, setup, solids, breaking, sky, glue, touch, tilt, plates, ease, spring])
dest = Path(__file__).resolve().parents[1] / 'assets/engine.js'
dest.write_text(re.sub(r'\n{3,}', '\n\n', out), encoding='utf-8')
print(dest, len(out), version, commit)
