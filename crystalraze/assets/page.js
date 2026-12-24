// The page of Crystalraze · GPL-3.0. A chain of rooms and one flight of a camera through them, led by the scroll. The crystals
// and their shards are ray traced by the game's own engine (engine.js); the rooms and the signs are drawn round them here.
'use strict';
{
const root=document.documentElement, all=(q,el=document)=>[...el.querySelectorAll(q)], one$=q=>document.querySelector(q);

/* ---------- shaders of the rooms ---------- */
const MAXP=34, SPAN=16; // planes of a glass body; how wide a piece of the wall the light map covers
const VIEW=`uniform mat4 uVP;uniform vec3 uEye;`;
const AIR=`uniform samplerCube uHall;uniform float uFog;
vec3 hall(vec3 d){vec3 c=textureLod(uHall,d,0.).rgb;return c*c*4.;}
vec3 airy(vec3 c,vec3 w,vec3 eye){vec3 d=w-eye;float l=length(d),y=d.y/l*.5+.5;vec3 far=mix(mix(vec3(.74,.83,.89),vec3(.91,.94,.96),y)*mix(vec3(1),vec3(1.05,.92,.90),uDusk),mix(vec3(.018,.055,.070),vec3(.045,.115,.135),y)+uDusk*vec3(.08,.03,.05),uNight);return mix(c,far,1.-exp(-pow(l*uFog,1.6)));}`;
Object.assign(SRC,{
  // What the glass of the signs mirrors: the room of the game and its lamps.
  hall:[`${QUAD}out vec2 vP;void main(){vP=aQ;gl_Position=vec4(aQ,0,1);}`,
    `in vec2 vP;out vec4 o;uniform int uSide;${SIDE}void main(){vec3 d=normalize(side(uSide,vP));o=vec4(sqrt(min(room(d)*mix(1.,1.5,uNight)+lamps(d)*mix(.6,.4,uNight),4.)/4.),1);}`],
  // The room of the game is the inside of a huge dodecahedron. Here every crystal has one of its own, and they open into
  // each other. A ray goes from room to room until it meets a wall; the wall is painted by the game itself.
  walls:[`${QUAD}uniform vec3 uRight,uUp,uBack;out vec3 vD;void main(){vD=uRight*aQ.x+uUp*aQ.y-uBack;gl_Position=vec4(aQ,0,1);}`,
    `in vec3 vD;out vec4 o;${VIEW}${AIR}uniform vec3 uRoom[5];uniform float uSize;uniform sampler2D uPool;uniform vec4 uPoolAt;uniform vec3 uLampAt,uLampC;
    void main(){vec3 d=normalize(vD),e=d,at=uRoom[0];e.yz*=rot(.5);const float a=.5257,b=.8507;
      vec3 k0=vec3(a*e.y+b*e.z,a*e.x+b*e.y,b*e.x+a*e.z),k1=vec3(-a*e.y+b*e.z,-a*e.x+b*e.y,b*e.x-a*e.z);k0+=vec3(equal(k0,vec3(0)))*1e-6;k1+=vec3(equal(k1,vec3(0)))*1e-6;
      vec2 in5[5];for(int i=0;i<5;i++){vec3 p=uEye-uRoom[i];p.yz*=rot(.5);vec3 q0=vec3(a*p.y+b*p.z,a*p.x+b*p.y,b*p.x+a*p.z),q1=vec3(-a*p.y+b*p.z,-a*p.x+b*p.y,b*p.x-a*p.z);
        vec3 n0=(-q0-sign(k0)*uSize)/k0,f0=(-q0+sign(k0)*uSize)/k0,n1=(-q1-sign(k1)*uSize)/k1,f1=(-q1+sign(k1)*uSize)/k1;
        in5[i]=vec2(max(max(n0.x,max(n0.y,n0.z)),max(n1.x,max(n1.y,n1.z))),min(min(f0.x,min(f0.y,f0.z)),min(f1.x,min(f1.y,f1.z))));}
      float t=0.;for(int j=0;j<5;j++)for(int i=0;i<5;i++)if(in5[i].x<=t+1e-3&&in5[i].y>t){t=in5[i].y;at=uRoom[i];}
      vec3 w=uEye+d*t,c=room(normalize(w-at));
      // Where two walls meet there is a little less light: so flat colours become a space.
      vec3 p=w-at;p.yz*=rot(.5);vec3 u=abs(vec3(a*p.y+b*p.z,a*p.x+b*p.y,b*p.x+a*p.z)),v=abs(vec3(-a*p.y+b*p.z,-a*p.x+b*p.y,b*p.x-a*p.z));float m1=0.,m2=0.;for(int i=0;i<6;i++){float x=i<3?u[i]:v[i-3];if(x>m1){m2=m1;m1=x;}else m2=max(m2,x);}
      float gap=(uSize-m2)/uSize;c*=1.-mix(.13,.34,uNight)*exp(-gap*7.);c*=mix(1.04,1.12,uNight);
      // The light of the crystal at hand lies on the wall behind it, as on the tray of the game, and its shadow too.
      vec3 q=w-uPoolAt.xyz;if(q.z<-1.){float s=uPoolAt.w/-q.z;vec2 p=q.xy*s/${SPAN}.+.5;float on=smoothstep(.5,.30,max(abs(p.x-.5),abs(p.y-.5)));vec4 L=(textureLod(uPool,p,2.2)*.5+textureLod(uPool,p,4.2)*.5)*on*min(1.,s*1.35);
        c*=1.-mix(.22,.5,uNight)*(1.-exp(-L.a*2.));vec3 k=L.rgb*mix(2.2,1.7,uNight);float m=max(k.r,max(k.g,k.b));k*=(1.-exp(-m*1.4))/max(m,1e-3);
        // By day colour is taken out of the white, at night it is added to the dark.
        float g=max(k.r,max(k.g,k.b));c=mix(c*mix(vec3(1),(k+.02)/(g+.02),min(1.,g*1.35)*.78)+k*.20,c+k*.95,uNight);}
      vec3 z=uLampAt-w;c+=uLampC*mix(c*.9,vec3(.30),uNight)/(1.+dot(z,z)*.035);
      vec4 s=uVP*vec4(w,1);gl_FragDepth=s.z/s.w*.5+.5;o=vec4(airy(c,w,uEye),1);}`],
  // The signs: slabs of clear glass. A body is its planes, and a ray goes through them as in the game.
  ice:[`${VIEW}layout(location=1) in vec3 aP;layout(location=2) in vec3 aN;layout(location=4) in vec4 aT;layout(location=5) in vec4 aR;out vec3 vX,vW;flat out vec3 vN,vE;flat out vec4 vR;flat out float vS;
    vec3 turn(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
    void main(){vX=aP;vN=aN;vR=aR;vS=aT.w;vW=turn(aR,aP)*aT.w+aT.xyz;vE=turn(vec4(-aR.xyz,aR.w),uEye-aT.xyz)/aT.w;gl_Position=dot(aN,vE-aP)>0.?uVP*vec4(vW,1):vec4(2,2,2,1);}`,
    `in vec3 vX,vW;flat in vec3 vN,vE;flat in vec4 vR;flat in float vS;out vec4 o;${VIEW}${AIR}${CUT}
    uniform vec4 uPl[${MAXP}];uniform int uN,uBounce;uniform float uFrost;uniform vec3 uText;uniform sampler2D uBehind,uSign;
    vec3 turn(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
    float fr(float c){c=1.-clamp(c,0.,1.);float d=c*c;return .045+.955*d*d*c;}
    void main(){
      vec3 v=normalize(vX-vE),n=vN,c=vec3(0);float e=1e3,cutIn=0.;
      for(int i=0;i<uN;i++){vec4 P=uPl[i];float k=dot(P.xyz,n);if(k<.9995)e=min(e,(P.w-dot(P.xyz,vX))/sqrt(1.-k*k));}
      vec3 wN=turn(vR,n);
      // The signs are V-shaped cuts in the table of a slab, as on the buttons of the game.
      if(uText.z>0.&&n.z>.99){vec2 u=vX.xy/uText.xy*.5+.5;vec3 m=vec3(texture(uSign,u).r,texture(uSign,u,.7).gb);float d=(m.r-.5)*2.*uText.z,w=max(fwidth(d),1e-4);cutIn=smoothstep(-w*.7,w*.7,d);if(cutIn>0.)n=normalize(mix(n,vec3((m.gb*2.-1.)*1.25,1),cutIn));}
      float f=fr(-dot(v,n)),thr=1.-f,len=0.;vec3 m=refract(v,n,.6667),p=vX-n*1e-3,first=p,out1=v;
      for(int j=0;j<uBounce;j++){float t=1e3;vec3 w=n;for(int i=0;i<uN;i++){vec4 P=uPl[i];float k=dot(P.xyz,m);if(k>1e-4){float q=(P.w-dot(P.xyz,p))/k;if(q<t){t=q;w=P.xyz;}}}
        t=max(t,0.);p+=m*t;len+=t*vS;vec3 x=refract(m,-w,1.5);float g=1.;if(dot(x,x)>.01){g=fr(dot(x,w));vec3 a=turn(vR,x),q=turn(vR,w)*.05;c+=thr*(1.-g)*vec3(hall(a+q).r,hall(a).g,hall(a-q).b);if(j==0){first=p;out1=x;}}
        else if(j==0){first=p;out1=reflect(m,w);}thr*=g;m=reflect(m,w);p-=w*1e-3;if(thr<.03)break;}
      c+=thr*hall(turn(vR,m))*.8;
      float day=1.-uNight;vec3 cold=exp(-len*mix(vec3(.30,.115,.070),vec3(.42,.16,.12),uNight));
      vec3 body=clear(c*mix(.88,2.4,uNight),vec2(.5))*mix(1.,.9,uNight);body=mix(body,c,.2)*cold;
      if(uFrost>=0.){vec3 w=turn(vR,first)*vS+turn(vR,out1)*1.6*vS+vW-turn(vR,vX)*vS;vec4 s=uVP*vec4(w,1);vec2 u=clamp(s.xy/max(s.w,.1)*.5+.5,.003,.997);body=mix(body,textureLod(uBehind,u,uFrost).rgb*cold*mix(1.02,1.25,uNight)+mix(.05,.012,uNight),n.z>.99?.66:.22);body=mix(body,mix(vec3(1),vec3(.10,.20,.24),uNight),n.z>.99?.40:.0);}
      vec3 rf=hall(turn(vR,reflect(v,n)));
      if(cutIn>0.){float lit=dot(turn(vR,n),normalize(vec3(uSun.x*.7-.25,.85,.45)));float dk=smoothstep(.12,.34,uNight);vec3 wall=mix(mix(vec3(.03,.10,.16),vec3(.13,.25,.31)+.22*(1.-uNight),dk),mix(vec3(.24,.40,.51),vec3(.95,1.15,1.25),dk),smoothstep(-.1,mix(1.,.6,dk),lit));body=mix(body,wall+(rf-.5*day)*.10,cutIn*.94);}
      float w=max(fwidth(e*vS),1e-4),r=.012,edge=smoothstep(r+w*.6,r-w*.6,e*vS)*min(1.,r/w)*(1.-cutIn);
      vec3 bev=hall(turn(vR,reflect(v,normalize(n+cross(n,v)*.55))));float glint=pow(max(dot(normalize(wN+vec3(.0,.55,.0)),normalize(vec3(uSun.x*.7,.8,.5))),0.),3.);
      c=mix(body*(1.-f)+rf*f*1.15,bev*mix(.95,1.5,uNight)+uSunC*glint*mix(.38,.16,uNight),edge*.5);
      o=vec4(airy(c,vW,uEye),1);}`],
  // The finished picture of a crystal, put into the hall as a card that faces the eye: every ray of it is the true one.
  card:[`${QUAD}${VIEW}uniform vec3 uAt,uX,uY;uniform vec2 uUv;out vec2 vU;out vec3 vW;void main(){vU=(aQ*.5+.5)*uUv;vW=uAt+uX*aQ.x+uY*aQ.y;gl_Position=uVP*vec4(vW,1);}`,
    `in vec2 vU;in vec3 vW;out vec4 o;${VIEW}${AIR}uniform float uFade;uniform sampler2D uTex;void main(){vec4 c=textureLod(uTex,vU,0.);if(c.a<.004)discard;vec3 r=c.rgb/c.a;float l=min(r.r,min(r.g,r.b));r*=1.+mix(1.5,.7,uNight)*smoothstep(.82,1.,l);
      o=vec4(airy(r,vW,uEye)*c.a,c.a)*uFade;}`],
  shard:[`${VIEW}in vec3 aP,aN,aI;uniform mat3 uM[32],uCard;uniform vec4 uC[32];uniform vec3 uAt;uniform float uD;out vec3 vX,vW;flat out vec3 vN,vCam;flat out ivec2 vI;
    void main(){vI=ivec2(aI.xy);vX=aP;vN=aN;vec4 C=uC[vI.x];vCam=(vec3(0,0,uD)-C.xyz)*uM[vI.x];vW=uCard*(uM[vI.x]*aP+C.xyz)+uAt;gl_Position=dot(aN,vCam)>aI.z?uVP*vec4(vW,1):vec4(2,2,2,1);}`,
    SRC.shard[1].replaceAll('[16]','[32]').replace('in vec3 vX;','in vec3 vX,vW;').replace('uniform float uD;',`uniform float uD;${VIEW}${AIR}`)
      .replace('o=vec4(c/float(uTaps),1)*clamp(a,0.,1.);','c/=float(uTaps);c*=1.+mix(1.5,.7,uNight)*smoothstep(.82,1.,min(c.r,min(c.g,c.b)));o=vec4(airy(c,vW,uEye),1)*clamp(a,0.,1.);')],
  // Sunlight sent through the glass onto the wall, in nine colours, and where it would have come without the glass: the shadow.
  ...Object.fromEntries([['sun','fan'],['suns','fans']].map(([to,from])=>{
    const vs=SRC[from][0], cut=(s,a,b)=>{ if(s.split(a).length!==2) throw Error('the light of the game has changed: '+a); return s.replace(a,b); };
    let s=cut(vs,'uniform float uGrow,uPx,uLit;','uniform float uGrow,uPx,uLit;uniform vec4 uStand;uniform vec3 uTint;');
    s=cut(s,'if(d.z>-.16)return;gl_Position=proj(q+d*(q.z+2.)/-d.z);','if(d.z>-.16)return;q+=d*(q.z+uStand.w)/-d.z;gl_Position=vec4(q.xy*uStand.z,0,1);');
    s=cut(s,/e=1\.-fr\(-dot\(n,m\),ior\);/.exec(s)[0],'if(gl_InstanceID==9){vec3 z=uR*p;'+(from==='fans'?'z=uR*(uM[a]*p+uC[a].xyz);':'')+'z-=l*(z.z+uStand.w)/l.z;gl_Position=vec4(z.xy*uStand.z,0,1);gl_PointSize=uPx*1.5;vC=vec4(0,0,0,.030*uLit*(.4+.6*uSunC.g));return;}e=1.-fr(-dot(n,m),ior);');
    s=cut(s,'vC=vec4(hue*(1.+.6*uNight),','vC=vec4(hue*uTint*(1.+.6*uNight),');
    s=s.replace(/max\(hue\.r,max\(hue\.g,hue\.b\)\)\*mix\(\.62,\.05,uNight\)/,'0.');
    return [to,[s,SRC[from][1]]];
  })),
  // Fine dust in the light: it shows how the eye moves.
  dust:[`${VIEW}uniform float uTime,uPxH,uFocus;uniform vec3 uBox;out vec2 vP;flat out float vA;in vec2 aQ;
    vec3 h3(float n){return fract(sin(vec3(n*12.9898,n*78.233,n*39.425))*43758.5453);}
    void main(){vec3 h=h3(float(gl_InstanceID)+1.),g=h3(float(gl_InstanceID)+77.);vec3 p=h*uBox+vec3(sin(uTime*.11+g.x*6.3),-uTime*.05*(.4+g.y),cos(uTime*.09+g.z*6.3))*.6;
      p=mod(p-uEye+uBox*.5,uBox)-uBox*.5+uEye;vec4 c=uVP*vec4(p,1);float l=max(c.w,.05),blur=abs(l-uFocus)/l*.0055,r=(.0011+.0016*g.x*g.x)/l*3.+blur*(.35+g.x);
      float spark=pow(.5+.5*sin(uTime*(.6+g.y*1.9)+g.z*40.),14.);vA=(.10+.8*spark)*smoothstep(.15,.8,l)*smoothstep(17.,7.,l)*min(1.,(.0022/l*3.)/r*1.4);vP=aQ;r=max(r,1.1/uPxH);gl_Position=c+vec4(aQ*r*vec2(uVP[0][0]/uVP[1][1]*1.,1.)*uVP[1][1]*l*.5,0,0);if(c.w<.1)gl_Position=vec4(2,2,2,1);}`,
    `in vec2 vP;flat in float vA;out vec4 o;void main(){float r=length(vP);o=vec4(mix(vec3(1),uSunC,.5)*smoothstep(1.,.55,r)*vA*mix(.75,.6,uNight),0);}`],
  // One ray of light on its way through the brilliant.
  beam:[`${QUAD}uniform vec4 uSeg[64],uTone[64];uniform vec2 uRes;out vec2 vP;flat out float vL;flat out vec4 vC;
    void main(){vec4 s=uSeg[gl_InstanceID];vC=uTone[gl_InstanceID];vec2 d=s.zw-s.xy;float r=vC.a*9.;vL=length(d);d=vL>1e-3?d/vL:vec2(1,0);
      vP=vec2(mix(-r,vL+r,aQ.x*.5+.5),aQ.y*r);vec2 p=s.xy+d*vP.x+vec2(-d.y,d.x)*vP.y;gl_Position=vec4(p/uRes*2.-1.,0,1);}`,
    `in vec2 vP;flat in float vL;flat in vec4 vC;out vec4 o;void main(){float x=vP.x<0.?vP.x:max(vP.x-vL,0.),r=length(vec2(x,vP.y))/vC.a,k=max(1.-r/9.,0.);o=vec4(vC.rgb*(2.2*exp(-r*r*1.4)+.22*k*k*k),0);}`],
  // The lens: what is not in focus melts, what is bright spills over.
  lens:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,
    `in vec2 vU;out vec4 o;uniform sampler2D uTex,uDepth;uniform vec2 uNear,uFocus;uniform float uOpen;
    float dist(vec2 u){float z=textureLod(uDepth,u,0.).r;return uNear.x*uNear.y/(uNear.y-z*(uNear.y-uNear.x));}
    // Sharp from the sign to the crystal; softer before and behind.
    float coc(float l){return clamp(l<uFocus.x?(l-uFocus.x)/l*uOpen:l>uFocus.y?(l-uFocus.y)/l*uOpen*.15:0.,-1.,1.);}
    void main(){vec2 a=vec2(textureSize(uTex,0));float c0=coc(dist(vU)),r0=abs(c0);vec4 s=vec4(textureLod(uTex,vU,0.).rgb,1);const float R=17.;float wide=log2(max(1.,a.y/420.*R/3.4));
      for(int i=1;i<30;i++){float r=sqrt(float(i)/30.),t=float(i)*2.39996;vec2 u=vU+vec2(cos(t),sin(t))*r*R/a*a.y/420.;float c=coc(dist(u)),w=smoothstep(r-.18,r+.05,c>c0+.02?min(abs(c),r0+.02):abs(c));s+=vec4(min(textureLod(uTex,u,wide*min(1.,abs(c)*2.)).rgb,vec3(6)),1)*w;}
      o=vec4(s.rgb/s.a,smoothstep(.05,.22,max(r0,1.-1./(1.+(s.a-1.)*.12)*1.)));}`],
  spill:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,
    `in vec2 vU;out vec4 o;uniform sampler2D uTex;uniform int uStage;void main(){vec2 p=1./vec2(textureSize(uTex,0));
      if(uStage<2){vec3 c=vec3(0);for(int i=0;i<4;i++){vec3 t=min(textureLod(uTex,vU+(vec2(i%2,i/2)*2.-1.)*p,0.).rgb,vec3(12));if(uStage==0){float l=max(t.r,max(t.g,t.b));t*=smoothstep(mix(1.,.62,uNight),mix(2.,1.6,uNight),l);}c+=t*.25;}o=vec4(c,1);return;}
      vec3 c=textureLod(uTex,vU,0.).rgb*.25;for(int i=0;i<4;i++){c+=textureLod(uTex,vU+(vec2(i%2,i/2)*2.-1.)*p*1.1,0.).rgb*.125;vec2 q=i<2?vec2(i*2-1,0):vec2(0,i*2-5);c+=textureLod(uTex,vU+q*p*1.7,0.).rgb*.0625;}o=vec4(c,1);}`],
  film:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,
    `in vec2 vU;out vec4 o;uniform sampler2D uTex,uLens,uGlow;uniform float uRush,uTime;
    vec3 pick(vec2 u){vec4 l=textureLod(uLens,u,0.);return mix(textureLod(uTex,u,0.).rgb,l.rgb,l.a)+textureLod(uGlow,u,0.).rgb*mix(.55,.60,uNight);}
    void main(){vec2 q=vU-.5;float r=dot(q,q);vec2 k=q*(r*.007+uRush*(.004+.05*r));vec3 c=vec3(pick(vU+k).r,pick(vU).g,pick(vU-k).b);
      c*=1.-r*mix(.12,.4,uNight);c=mix(c,vec3(dot(c,vec3(.3,.55,.15))),-.06);float m=max(c.r,max(c.g,c.b));if(m>.88)c*=(.88+(1.-exp(-(m-.88)*3.))*.12)/m;c=mix(c,vec3(1),smoothstep(1.3,5.,m)*.8);
      c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.99,78.23)))*43758.5)-.5)*.008;o=vec4(c,1);}`],
  half:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,`in vec2 vU;out vec4 o;uniform sampler2D uTex;void main(){o=textureLod(uTex,vU,0.);}`]
});

// At dusk the glass is neither light nor dark: the words on the plates turn light early, so that they can be read.
{
  const a='mix(mix(vec3(.05,.15,.22),vec3(.16,.30,.36),uNight),mix(vec3(.42,.60,.70),vec3(.80,.94,.98),uNight)';
  if(!SRC.glass[1].includes(a)) throw Error('the plates of the game have changed');
  SRC.glass[1]=SRC.glass[1].replace(a,a.replace('vec3(.16,.30,.36)','vec3(.16,.30,.36)+.42*(1.-uNight)').replaceAll('uNight),mix','DK),mix').replace('vec3(.80,.94,.98),uNight)','vec3(.80,.94,.98),DK)').replaceAll('DK','smoothstep(.12,.34,uNight)'));
}

/* ---------- pictures with light above white ---------- */
const deep=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float');
gl.getExtension('OES_texture_float_linear');
const HDR=deep?gl.RGBA16F:gl.RGBA8, TYPE=deep?gl.HALF_FLOAT:gl.UNSIGNED_BYTE;
function sheet(mips,depth) {
  const o={t:gl.createTexture(),f:gl.createFramebuffer(),z:depth?gl.createTexture():null,w:0,h:0};
  o.size=(w,h)=>{
    if(w===o.w&&h===o.h) return;
    o.w=w; o.h=h;
    gl.activeTexture(gl.TEXTURE0);
    const set=(t,...a)=>{ gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,a[0],w,h,0,a[1],a[2],null); for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,a[3]],[gl.TEXTURE_MAG_FILTER,a[4]],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,k,v); };
    set(o.t,HDR,gl.RGBA,TYPE,mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR,gl.LINEAR);
    if(o.z) set(o.z,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST,gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0);
    if(o.z) gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,o.z,0);
  };
  o.tex=(u,z)=>{ gl.activeTexture(gl.TEXTURE0+u); gl.bindTexture(gl.TEXTURE_2D,z?o.z:o.t); };
  o.mip=()=>{ o.tex(0); gl.generateMipmap(gl.TEXTURE_2D); };
  return o;
}
// The rooms are drawn with four samples to a pixel, for clean edges.
const many={f:gl.createFramebuffer(),c:gl.createRenderbuffer(),z:gl.createRenderbuffer(),w:0,h:0,size(w,h) {
  if(w===many.w&&h===many.h) return;
  many.w=w; many.h=h;
  gl.bindFramebuffer(gl.FRAMEBUFFER,many.f);
  for(const [b,format,at] of [[many.c,HDR,gl.COLOR_ATTACHMENT0],[many.z,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]) {
    const n=Math.min(4,...gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)[0]?[gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)[0]]:[0]);
    gl.bindRenderbuffer(gl.RENDERBUFFER,b);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,format,w,h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,at,gl.RENDERBUFFER,b);
  }
}};
const resolve=(to,z)=>{ gl.bindFramebuffer(gl.READ_FRAMEBUFFER,many.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,to.f); gl.blitFramebuffer(0,0,many.w,many.h,0,0,to.w,to.h,gl.COLOR_BUFFER_BIT|(z?gl.DEPTH_BUFFER_BIT:0),gl.NEAREST); };
const depth=(test,write)=>{ gl[test?'enable':'disable'](gl.DEPTH_TEST); gl.depthMask(write); };

/* ---------- numbers ---------- */
const add=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k), trans=R=>[R[0],R[3],R[6],R[1],R[4],R[7],R[2],R[5],R[8]], blend=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
const quat=(ax,a)=>[...ax.map(x=>x*Math.sin(a/2)),Math.cos(a/2)], qmul=([a,b,c,d],[e,f,g,h])=>[d*e+a*h+b*g-c*f,d*f-a*g+b*h+c*e,d*g+a*f-b*e+c*h,d*h-a*e-b*f-c*g];
const matOf=([x,y,z,w])=>[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)];
const NEAR=.12, FAR=160;
const cam={eye:[0,2,9],look:[0,2,0],R:I3,VP:null,fov:.6,focus:8,u:1};
function aimCamera(A) {
  const b=nrm(sub(cam.eye,cam.look)), r=nrm(cross([0,1,0],b)), u=cross(b,r), f=1/Math.tan(cam.fov/2), e=cam.eye, z=(FAR+NEAR)/(NEAR-FAR), w=2*FAR*NEAR/(NEAR-FAR);
  cam.R=[...r,...u,...b];
  const rows=[[...r,-dot(r,e)].map(x=>x*f/A),[...u,-dot(u,e)].map(x=>x*f),[...b,-dot(b,e)].map((x,i)=>x*z+(i===3?w:0)),[...b.map(x=>-x),dot(b,e)]];
  cam.VP=[0,1,2,3].flatMap(c=>rows.map(q=>q[c]));
  cam.f=f;
}

/* ---------- glass bodies ---------- */
// A body: planes and triangles, and where its copies stand, each a place, a size and a turn.
function build(P,copies) {
  const T=solidOf(P).flatMap(([n,,V])=>V.slice(2).flatMap((_,i)=>[V[0],V[i+1],V[i+2]].flatMap(v=>[...v,n[0],n[1],n[2]]))), o={P,n:copies.length,count:T.length/6,vao:gl.createVertexArray()};
  gl.bindVertexArray(o.vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(T),gl.STATIC_DRAW);
  for(const i of [0,1]) { gl.enableVertexAttribArray(1+i); gl.vertexAttribPointer(1+i,3,gl.FLOAT,false,24,i*12); }
  o.at=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,o.at);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(copies.flat()),gl.DYNAMIC_DRAW);
  for(const i of [0,1]) { gl.enableVertexAttribArray(4+i); gl.vertexAttribPointer(4+i,4,gl.FLOAT,false,32,i*16); gl.vertexAttribDivisor(4+i,1); }
  gl.bindVertexArray(null);
  return o;
}
const move=(o,copies)=>{ gl.bindBuffer(gl.ARRAY_BUFFER,o.at); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(copies.flat()),gl.DYNAMIC_DRAW); };
const drawIce=(o,u)=>{ set({uPl:o.flat??=o.P.flat(),uN:o.P.length,...u}); gl.bindVertexArray(o.vao); gl.drawArraysInstanced(gl.TRIANGLES,0,o.count,o.n); gl.bindVertexArray(null); };
const deg=Math.PI/180, ringed=(n,f,o=0)=>[...Array(n)].map((_,i)=>f((i+o)*TAU/n));
// The emerald cut of the buttons as a slab.
const slabOf=(x,y,t,c,w)=>{ const P=[[0,0,1,t],[0,0,-1,t]], D=[[1,0,x],[-1,0,x],[0,1,y],[0,-1,y],...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>[a*Math.SQRT1_2,b*Math.SQRT1_2,(x+y-c)*Math.SQRT1_2])];
  for(const [a,b,h] of D) for(const [e,q] of [[12,0],[50,w]]) { const C=Math.cos(e*deg), S=Math.sin(e*deg); P.push([a*C,b*C,S,(h-q)*C+(e>20?t*S:t*.2*S)]); } for(const [a,b,h] of D) P.push([a*.8,b*.8,-.6,h*.8+t*.1]); return P; };

/* ---------- the way through the rooms ---------- */
// Place, and how a crystal breaks: by the scroll, by a tap, by holding, by blows, or not at all.
const VIOLET=3, PRISM=3*NC, GLOSS=3*NC+7, ROOM=12.5, STAND=4;
const plan=[[VIOLET,'scroll',0,0,0,0],[0,'tap',5.2,-2.6,-17,.42],[1,'scroll',-1.8,.8,-34,-.5],[2,'hold',4.4,-2.2,-51,.38],[4,'blows',-3.4,1.2,-67,-.42],[GLOSS,'ray',2.6,-1.6,-84,.30],[PRISM,'whole',0,.6,-101,0]];
const stones=plan.map(([k,mode,x,y,z,face],i)=>({k,mode,i,face,at:[x,y,z],tip:[0,0,0,0,0],tv:[0,0,0,0,0],crack:0,was:0,to:0,hold:0,turn:0,way:0,t:0,heard:0,back:0,sim:null,shot:null,pics:null}));
const chapters=all('main > section').map((el,i)=>({id:el.id,el,panel:one$('#'+el.id+' .panel'),stone:stones[i],top:0,h:1,on:null}));
const chapter=Object.fromEntries(chapters.map(c=>[c.id,c]));
let W=1, H=1, d=1, pos=scrollY, wide=true, shape=null, anew=true, moved=2;
const at=c=>(pos-c.top)/c.h;
function measureAll() {
  W=cv.clientWidth; H=cv.clientHeight;
  wide=W>H*1.02;
  // The first sign has a shape of its own for a tall screen.
  if(shape!==null&&shape!==wide) { shape=wide; engraveSlab(0); }
  d=Math.min(dpr(),2,Math.sqrt(3.7e6/(W*H)));
  cv.width=Math.round(W*d); cv.height=Math.round(H*d);
  for(const c of chapters) { c.top=c.el.offsetTop; c.h=c.el.offsetHeight; }
  const last=chapters.at(-1);
  last.h=Math.max(1,root.scrollHeight-innerHeight-last.top);
  all('.rail a').forEach(a=>{ a.style.top=clamp(spot(chapter[a.hash.slice(1)])/Math.max(1,root.scrollHeight-innerHeight),0,1)*100+'%'; });
  anew=true; moved=2;
}
const spot=c=>c.top+c.h*(c===chapters[0]?0:c===chapters.at(-1)?1:c.stone.mode==='scroll'?.12:.4);
const go=(id,how=still?'instant':'smooth')=>scrollTo({top:spot(chapter[id]),behavior:how});
// The crystal hangs low in its room, nearer to the back wall. One more room lies behind the visitor.
const rooms=[[0,3.6,20],...stones.map(s=>add(s.at,[0,3.6,2.6]))];

/* ---------- signs cut in glass ---------- */
// The text as the distance to the edge of its signs and the way into them. The exact distance of Felzenszwalb and Huttenlocher, line by line.
const REACH_=.055; // the widest distance kept, in units of the room
const signs=[];
// A sign hangs before its crystal and gives way a little to the hand.
function hang(g) {
  const q=stones[g.i], a=q.face, out=g.big?3.0:2.75, k=wide?1:.9, w=look.idle;
  move(g.body,[[q.at[0]+Math.sin(a)*out,q.at[1]-(g.big?2.2:2.02)+g.Y*.94*k+Math.sin(T*.6+g.i)*.025*w,q.at[2]+Math.cos(a)*out,k,...qmul(quat([0,1,0],a+lean[0]*.10+Math.sin(T*.37+g.i)*.02*w),quat([1,0,0],-.30+lean[1]*.07))]]);
}
function engraveSlab(i) {
  const c=chapters[i], h=c.panel.querySelector('h1,h2').textContent, p=c.panel.querySelector('p').textContent.replace(/\u00a0/g,' '), big=!i&&wide, tall=!i&&!wide, X=big?2.75:1.75, Y=big?.64:tall?.60:.50, w=1600, s=w/2/X, hh=Math.round(Y*2*s), cv2=document.createElement('canvas'), x=cv2.getContext('2d',{willReadFrequently:true});
  cv2.width=w; cv2.height=hh;
  x.textAlign='center';
  const fit=(t,size,weight,room)=>{ x.font=`${weight} ${size}px Manrope,system-ui,sans-serif`; x.letterSpacing=-size*.03+'px'; const m=x.measureText(t).width; if(m>room) x.font=`${weight} ${size*room/m}px Manrope,system-ui,sans-serif`; };
  fit(h,hh*(big?.52:.36),700,w*(tall?.78:.80));
  x.fillText(h,w/2,hh*(big?.575:.515));
  fit(p,hh*(big?.105:.135),700,w*.74);
  x.letterSpacing='0px';
  x.fillText(p,w/2,hh*(big?.775:.725));
  const ink=x.getImageData(0,0,w,hh).data, INF=1e9, n=Math.max(w,hh), z=new Float64Array(n+1), v=new Int32Array(n), f=new Float64Array(n), out=new Uint8Array(w*hh*4);
  const line=(g,from,step,len)=>{ let k=0; for(let q=0;q<len;q++) f[q]=g[from+q*step]; v[0]=0; z[0]=-INF; z[1]=INF; for(let q=1;q<len;q++) { let t; do t=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]); while(t<=z[k]&&--k>-1); v[++k]=q; z[k]=t; z[k+1]=INF; } for(let q=0,j=0;q<len;q++) { while(z[j+1]<q) j++; g[from+q*step]=(q-v[j])**2+f[v[j]]; } };
  const [A,B]=[0,1].map(side=>{ const g=new Float64Array(w*hh); for(let j=0;j<w*hh;j++) { const a=ink[j*4+3]/255, b=side?1-a:a; g[j]=b===1?0:b===0?INF:Math.max(0,.5-b)**2; } for(let j=0;j<w;j++) line(g,j,w,hh); for(let j=0;j<hh;j++) line(g,j*w,1,w); return g; });
  const D=new Float32Array(w*hh); for(let j=0;j<D.length;j++) D[j]=Math.sqrt(B[j])-Math.sqrt(A[j]);
  const g=(a,b)=>D[clamp(b,0,hh-1)*w+clamp(a,0,w-1)];
  for(let b=0;b<hh;b++) for(let a=0;a<w;a++) { const gx=2*(g(a+1,b)-g(a-1,b))+g(a+2,b)-g(a-2,b), gy=2*(g(a,b-1)-g(a,b+1))+g(a,b-2)-g(a,b+2), l=Math.hypot(gx,gy)||1, o=((hh-1-b)*w+a)*4; out[o]=clamp(D[b*w+a]/s/REACH_*.5+.5,0,1)*255; out[o+1]=(gx/l*.5+.5)*255; out[o+2]=(gy/l*.5+.5)*255; out[o+3]=255; }
  const t=pic(true);
  t.size(w,hh); t.tex(0);
  gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,w,hh,gl.RGBA,gl.UNSIGNED_BYTE,out);
  t.mip();
  signs[i]={body:build(slabOf(X,Y,.17,.38,.15),[[0,0,0,1,0,0,0,1]]),t,X,Y,i,big};
}

/* ---------- crystals ---------- */
const spin=[0,0], vel=[0,0];
let quality=1, held$=null, mouse=[-1e4,-1e4], mouseAt=-99, BROKEN=null, active=stones[0];
const cutFor=s=>s.k===PRISM?BROKEN??=vaoOf(breakPrism(0)):s.k<NC?cutOf(BODY[s.k],s.way):null;
// The shards of the prism as triangles, as the game has them for its stones.
function vaoOf(B) {
  const T=[];
  B.run=B.cells.slice(0,-1).map((c,i)=>{ const from=T.length/9; c.L.forEach(([P,j,V,f])=>{ for(let q=2;q<V.length;q++) for(const x of [V[0],V[q-1],V[q]]) T.push(...x,P[0],P[1],P[2],i,j<0?-1:2*f+(j<i),P[3]); }); return [from,T.length/9-from]; });
  B.vao=gl.createVertexArray();
  gl.bindVertexArray(B.vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(T),gl.STATIC_DRAW);
  for(let i=0;i<3;i++) { gl.enableVertexAttribArray(i+1); gl.vertexAttribPointer(i+1,3,gl.FLOAT,false,36,i*12); }
  gl.bindVertexArray(null);
  return B;
}
function lie(s) {
  const b=BODY[s.k], w=look.idle, i=s.i+1, [a,c]=[0,1].map(j=>s.tip[j]+tilt[j]*.34+(s===active?spin[1-j]:0));
  if(s.k===PRISM) return euler(a+Math.sin(T*.7)*.03*w,c+s.face+T*.10*w+s.turn,0);
  return mul(euler(a,c+s.face,0),euler(b.rot[0]+Math.sin(i*2.4+T*.55*w)*.10,b.rot[1]+Math.sin(i*1.7+T*.42*w)*.30+s.turn,b.rot[2]));
}
const bob=s=>add(s.at,[0,Math.sin(T*.8+s.i)*.05*look.idle*(s.t>0||s.crack>0?0:1),0]);
// What the eye sees of a crystal: the card stands at its middle, square to the line of sight.
function cardOf(C) { const w=sub(cam.eye,C), l=len(w), z=w.map(x=>x/l), x=nrm(cross([0,1,0],z)); return {Q:[...x,...cross(z,x),...z],l}; }
const pics=()=>({one:pic(),atlas:pic(true)});
function shoot(s) {
  s.shot=null;
  if(s.t>0) return;
  const b=ready3(BODY[s.k]), glassy=s.k===PRISM, C=bob(s), {Q,l}=cardOf(C), u=cam.u/l, x=s.crack, B=x>0?cutFor(s):null, crack=!!B&&!intact(B,x)&&built_(['crack']);
  if(l<1.7 || l>46 || dot(sub(C,cam.eye),cam.R.slice(6))>-.5) return;
  const z=glassy?1:b.z, c1=crack?z:1, reach=1.17*(glassy?1.12:1), n=8*Math.round(clamp(reach*2*u*quality,24,Math.min(1500,cv.height*1.5))/8), step=n>620&&!still?2:1, taps=still?8:3;
  const R=mul(trans(Q),s.R), P=s.pics??=pics(), size=128*Math.ceil(n/128), grow=o=>size>o||size<o*.4?size:o, A=grow(P.atlas.w);
  P.one.size(A,A); P.atlas.size(A,A);
  const glass=glassy?[.86,.95,.98].map((c,i)=>mix(c,[.16,.38,.44][i],night)):0, ink=glassy?inks(glass,lowOf(glass),mix(.5,.35,night),0):inks(b.rgb,b.low,mix(.3,.4,night),night);
  lights[glassy?1:0].tex(1);
  gl.clearColor(0,0,0,0);
  for(const o of [P.one,P.atlas]) {
    const c=o===P.one?step:1;
    into(o);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.viewport(0,0,n/c,n/c);
    use(crack?'crack':b.part.length>1?'gem':'stone',{...ink,uD:l/z*c1,uOne:0,uLight:1,uGap:6,uLamps:7,uSheet:[n/c,n/c],uHalf:[reach/z*c1,reach/z*c1],uMid:[0,0,0],uStep:step,uTaps:o===P.one?0:taps,
      uReal:glassy?.5:0,uRim:b.rim,uDen:glassy?.5:b.den/c1,uClear:look.clear*(b.calm||1),uIn:B?0:.025,uEdge:B||b.one?0:1,uFuse:1,uSee:0});
    set(crack?breakAt(B,Math.min(1,x),T):body3(b,0));
    if(o===P.atlas) P.one.tex(0);
    set({uPut:[0,0,n/c,n/c],uTurn:R,uDisc:2});
    discs();
  }
  P.atlas.mip();
  s.shot={C,Q,reach,uv:n/A};
}
function drawCrystal(s) {
  if(s.shot) {
    const {C,Q,reach,uv}=s.shot;
    s.pics.atlas.tex(0);
    use('card',{...air(),uTex:0,uAt:C,uX:Q.slice(0,3).map(x=>x*reach),uY:Q.slice(3,6).map(x=>x*reach),uUv:[uv,uv],uFade:1});
    rect();
  } else if(s.t>0 && built_(['shard'])) {
    const b=BODY[s.k], glassy=s.k===PRISM, B=cutFor(s), {Q,l}=cardOf(s.at), Qt=trans(Q), F=s.sim.pose(s.t), M=F.map(f=>mul(Qt,f.R)), at=F.map(f=>app(Qt,f.o)), z=glassy?1:b.z;
    const glass=glassy?[.86,.95,.98].map((c,i)=>mix(c,[.16,.38,.44][i],night)):0, ink=glassy?inks(glass,lowOf(glass),mix(.5,.35,night),0):inks(b.rgb,b.low,mix(.3,.4,night),night);
    lights[glassy?1:0].tex(1);
    use('shard',{...air(),...ink,...cellsOf(B),uLight:1,uGap:6,uLamps:7,uTaps:quality<.75?1:2,uM:M.flat(),uC:at.flatMap((o,i)=>[...sub(o,app(M[i],B.cells[i].c)),1]),uCard:Q,uAt:s.at,uD:l,uDen:glassy?.5:b.den/z,uClear:look.clear*(b.calm||1),uReal:0});
    lights[2].tex(7);
    gl.bindVertexArray(B.vao);
    for(const i of at.map((_,i)=>i).sort((i,j)=>at[i][2]-at[j][2])) gl.drawArrays(gl.TRIANGLES,...B.run[i]);
    gl.bindVertexArray(null);
  }
}
const air=()=>({uVP:cam.VP,uEye:cam.eye,uHall:9,uFog:.0125});

/* ---------- shards adrift ---------- */
// A break is worked out once, from the blow until the shards hang still, and kept as a film: so the scroll can run it
// both ways. Nothing falls: the shards push off from each other, turn, touch, and lose their speed little by little.
const RATE=60, LASTS=3.6;
function tumble(s) {
  const B=cutFor(s), rnd=random(s.i*97+s.way*13+5), R0=s.R, hit=app(R0,B.hit), n=B.n, bodies=B.cells.slice(0,n).map(c=>{
    const o=app(R0,c.c), out=nrm(add(sub(o,hit.map(x=>x*.5)),[0,1,2].map(()=>(rnd()-.5)*.3))), small=1/(.35+c.r), v=2.5*(.45+.75*rnd())*small**.8;
    return {p:o,q:[0,0,0,1],v:out.map(x=>x*v),w:[0,1,2].map(()=>(rnd()-.5)*3.6*small**.7),r:c.r};
  });
  const film=[], hits=[], heard={}, h=1/RATE, keep=()=>film.push(Float32Array.from(bodies.flatMap(b=>[...b.p,...b.q])));
  keep();
  for(let f=1;f<=LASTS*RATE;f++) {
    // The first moment is slow, as if the crystal thought it over; then the shards fly and tire.
    const drag=Math.exp(-h*1.05), turn=Math.exp(-h*.55);
    for(const b of bodies) {
      b.p=add(b.p,b.v,h);
      b.v=b.v.map(x=>x*drag); b.w=b.w.map(x=>x*turn);
      const a=len(b.w)*h;
      if(a>1e-7) { b.q=qmul(quat(nrm(b.w),a),b.q); const l=Math.hypot(...b.q); b.q=b.q.map(x=>x/l); }
    }
    // Shards do not pass through each other: as balls a little smaller than they are.
    if(f>8) for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) {
      const a=bodies[i], b=bodies[j], D=sub(a.p,b.p), l=len(D), m=(a.r+b.r)*.56;
      if(l>=m||l<1e-6) continue;
      const nv=D.map(x=>x/l), A=a.r**3, C=b.r**3, vr=dot(sub(a.v,b.v),nv), k=(m-l)*.06;
      a.p=add(a.p,nv,k*C/(A+C)); b.p=add(b.p,nv,-k*A/(A+C));
      if(vr>=0) continue;
      a.v=add(a.v,nv,-1.5*vr*C/(A+C)); b.v=add(b.v,nv,1.5*vr*A/(A+C));
      const rub=cross(nv,sub(a.v,b.v));
      a.w=add(a.w,rub,.5/a.r*C/(A+C)); b.w=add(b.w,rub,.5/b.r*A/(A+C));
      const id=i*99+j;
      if(f-(heard[id]??-99)>14) hits.push([f/RATE,clamp(-vr/2.2,.10,1),Math.min(1,(a.r+b.r)/2),clamp((a.p[0]+b.p[0])/6,-1,1)]);
      heard[id]=f;
    }
    keep();
  }
  // Shards ring as they part as well: each once, the small ones later.
  bodies.forEach((b,i)=>hits.push([.03+.5*rnd()**1.5,.12+.35*rnd()*Math.min(1,b.r*1.5),Math.min(1,b.r),clamp(b.p[0]/4,-1,1)]));
  return {R0,hits:hits.sort((a,b)=>a[0]-b[0]),pose(t) {
    const x=clamp(t*RATE,0,film.length-1.001), i=x|0, f=x-i, A=film[i], C=film[i+1];
    return bodies.map((_,k)=>{ const o=k*7, q=[3,4,5,6].map(j=>A[o+j]*(1-f)+C[o+j]*f), l=Math.hypot(...q); return {o:[0,1,2].map(j=>A[o+j]*(1-f)+C[o+j]*f),R:mul(matOf(q.map(x=>x/l)),R0)}; });
  }};
}

/* ---------- breaking ---------- */
function burstOpen(s) { s.sim=tumble(s); s.heard=0; Sound.shatter(1); feel([['thud',1],['click',.8,12],['tick',.6,45],['tick',.45,60],['low',.4,80],['low',.25,110]],4); }
// Every face that cracks and every shard that touches another is heard and felt when it happens, in either direction of time.
function listen(s,dt) {
  if(s.crack!==s.was) {
    const B=cutFor(s), a=Math.min(1,s.was)*B.end, b=Math.min(1,s.crack)*B.end, on=s.crack>s.was, passed=B.faces.filter(f=>on?f.t>a&&f.t<=b:f.t<=a&&f.t>b);
    passed.slice(0,7).forEach((f,i)=>Sound.crack(clamp(f.r/1.1,.15,1)*(on?1:.4),i*.011+Math.random()*.012,on));
    if(on&&passed.length) feel([['tick',.25+.1*Math.min(5,passed.length)]]);
    Sound.grind(Math.abs(s.crack-s.was)/Math.max(dt,.004));
    if(s.k===PRISM&&s.was>=.02&&s.crack<.02) Sound.chime();
    s.was=s.crack;
  }
  if(s.sim&&s.t!==s.heard) {
    const [a,b]=[s.heard,s.t].sort((x,y)=>x-y), on=s.t>s.heard;
    s.sim.hits.filter(h=>h[0]>a&&h[0]<=b).slice(0,8).forEach(([,f,r,p])=>Sound.hit(f*(on?1:.3),r,p));
    if(a<.25) Sound.grind(Math.min(1,(b-a)/Math.max(dt,.004))*.8);
    s.heard=s.t;
  }
}
const built_=names=>built(names), hittable=s=>s.k<NC&&s.t<=0&&s.mode!=='scroll'&&s.shot&&built(['crack','shard']);
function live(s,dt,scrub) {
  const p=project(s.at), r=cam.u/d/Math.max(.5,len(sub(cam.eye,s.at))), x=(mouse[0]-p[0])/r, y=(p[1]-mouse[1])/r, f=Math.exp(-(x*x+y*y)*.5)*(T-mouseAt<3);
  s.on=[p[0],p[1],r];
  if(s.crack<=0) spring(s,[-y*f*.3-(s.jolt?.[1]||0),x*f*.3+(s.jolt?.[0]||0),0,0,0],dt);
  if(s.jolt) { s.jolt=s.jolt.map(v=>v*Math.exp(-dt*9)); if(Math.abs(s.jolt[0])+Math.abs(s.jolt[1])<.01) s.jolt=null; }
  // From the first crack on the crystal hangs still: its shards must fly out of the very place where it was.
  if(s.crack<=0&&s.t<=0||!s.R) s.R=lie(s);
  if(s.mode==='scroll'||s.mode==='whole') {
    if(scrub[0]!==s.crack&&s.crack<=0) s.R=lie(s);
    s.crack=scrub[0];
    if(scrub[1]>0&&!s.sim) { if(!built(['shard'])) return; s.sim=tumble(s); s.heard=s.mode==='whole'?scrub[1]:0; }
    if(scrub[1]>0&&s.t<=0&&s.mode==='scroll') { Sound.shatter(.8); feel([['thud',.8],['click',.6,12],['tick',.5,45]],3); }
    s.t=scrub[1];
    if(s.crack<=0) s.sim=null;
  } else {
    if(s.t>0) {
      // The shards hang for a while; then time runs back.
      if(s.back) { s.t=Math.max(0,s.t-dt*mix(1.1,4.2,ss(0,.9,s.t))); if(s.t<=0) { s.back=0; s.to=0; s.mend=1; } }
      else { s.t=still?LASTS:Math.min(LASTS+1.8,s.t+dt*mix(.42,1,ss(.02,.42,s.t))); if(s.t>=LASTS+1.8) { s.t=LASTS; s.back=1; } }
    } else if(s.mend) { s.crack=Math.max(0,s.crack-dt/.7); if(!s.crack) { s.mend=0; s.sim=null; s.way=(s.way+1)%WAYS; } }
    else {
      if(s.mode==='tap'&&s.to) s.crack=Math.min(1,s.crack+(still?1:dt/.55));
      if(s.mode==='blows') s.crack=still?s.to:s.crack+Math.min(s.to-s.crack,dt*1.9);
      if(s.mode==='hold') s.crack=clamp(s.crack+(s.hold?dt/1.7:-dt/.9),0,1);
      if(s.crack>=1&&built(['shard'])) { burstOpen(s); s.t=.004; s.hold=0; }
    }
  }
  if(s.t<=LASTS) listen(s,dt);
}
function strike(s,x,y) {
  if(!hittable(s)||s.mend) return;
  s.jolt=[(x-s.on[0])/s.on[2]*1.4,(s.on[1]-y)/s.on[2]*1.4];
  Sound.knock();
  if(s.mode==='tap') s.to=1;
  if(s.mode==='blows') s.to=s.to>.6?1:s.to+.34;
}

/* ---------- one ray, split by the glass ---------- */
// The planes of the brilliant and nine colours on their way through them: the law of refraction and Fresnel's share, as in the tracer.
function rayThrough(s) {
  const b=BODY[s.k], {Q}=cardOf(s.at), R=mul(trans(Q),s.R), P=b.p.map(p=>[...app(R,p),p[3]*b.big*b.z]), seg=[], tone=[], w=Math.max(1.2,cv.height/700);
  const flat=p=>{ const q=add(s.at,app(Q,p)), c=[0,1,2,3].map(i=>cam.VP[i]*q[0]+cam.VP[4+i]*q[1]+cam.VP[8+i]*q[2]+cam.VP[12+i]), k=Math.max(c[3],.2); return [(c[0]/k*.5+.5)*cv.width,(c[1]/k*.5+.5)*cv.height]; };
  const put=(a,b,c,k,wd=w)=>{ if(k>.004) { seg.push(...flat(a),...flat(b)); tone.push(...c.map(x=>x*k),wd); } };
  const idle=T-mouseAt>5||mouse[0]<0||held$!=null, a=idle?2.2+Math.sin(T*.23)*.45:Math.atan2(s.on[1]-mouse[1],mouse[0]-s.on[0]), far=[Math.cos(a)*9,Math.sin(a)*9,0], off=.24*Math.sin(T*.31*look.idle+1), v=nrm(sub([-Math.sin(a)*off,Math.cos(a)*off,.04],far));
  let t0=-1e9, t1=1e9, n=null;
  for(const p of P) { const k=dot(p,v), e=p[3]-dot(p,far); if(k<-1e-9) { if(e/k>t0) { t0=e/k; n=p; } } else if(k>1e-9) t1=Math.min(t1,e/k); else if(e<0) t1=-1e9; }
  if(t0>=t1) { put(far,add(far,v,18),[1,1,1],.9); return {seg,tone}; }
  const hit=add(far,v,t0), bend=(m,n,q)=>{ const c=-dot(m,n), k=1-q*q*(1-c*c); return k<0?null:m.map((x,i)=>q*x+(q*c-Math.sqrt(k))*n[i]); };
  const share=(c,i)=>{ const r=((i-1)/(i+1))**2, k=1-clamp(c,0,1); return r+(1-r)*k**5; }, back=(m,n)=>{ const c=dot(m,n); return m.map((x,i)=>x-2*c*n[i]); };
  put(far,hit,[1,1,1],.95,w*1.25);
  const f0=share(-dot(v,n),look.ior), r0=back(v,n);
  put(hit,add(hit,r0,11),[1,1,1],f0*.8);
  put(hit,hit,[1,1,1],.6,w*3);
  for(let i=0;i<9;i++) {
    const k=i/8, ior=look.ior+look.disp*(k*2-1)*3.2, hue=[Math.max(1-Math.abs(k*2-.1),0)*1.5+(k>.8?(k-.8)*1.75:0),Math.max(1-Math.abs(k*2-1),0),Math.max(1-Math.abs(k*2-1.9),0)*1.6].map(x=>x*.5);
    let p=hit, m=bend(v,n,1/ior), e=1-f0;
    for(let j=0;j<7&&e>.03&&m;j++) {
      let t=1e9, q=null;
      for(const l of P) { const c=dot(l,m); if(c>1e-6) { const x=(l[3]-dot(l,p))/c; if(x>1e-5&&x<t) { t=x; q=l; } } }
      if(!q) break;
      const to=add(p,m,t), out=bend(m,q.slice(0,3).map(x=>-x),ior), g=out?share(dot(out,q),ior):1;
      put(p,to,hue,e*.6,w*.9);
      if(out) { const s=e*(1-g); put(to,add(to,out,11),hue,s*1.3,w*1.15); put(to,to,hue,s*.7,w*2.6); }
      e*=g; m=back(m,q); p=to;
    }
  }
  return {seg,tone};
}

/* ---------- the camera ---------- */
const lean=[0,0], leanTo=[0,0], project=p=>{ const c=[0,1,3].map(i=>cam.VP[i]*p[0]+cam.VP[4+i]*p[1]+cam.VP[8+i]*p[2]+cam.VP[12+i]); return c[2]<.1?[-1e4,-1e4]:[(c[0]/c[2]*.5+.5)*W,(.5-c[1]/c[2]*.5)*H]; };
// Where the eye stands in a chapter: round the crystal by `a`, `e` above the level, at distance D, looking so high.
function stand(i,q) {
  const s=stones[i], far=wide?1:1.36, x=clamp(q,0,1), way=(a,e,D,y,side=0)=>({eye:[s.at[0]+Math.sin(s.face+a)*Math.cos(e)*D*far,s.at[1]+y+Math.sin(e)*D*far,s.at[2]+Math.cos(s.face+a)*Math.cos(e)*D*far],look:[s.at[0]+side,s.at[1]+y-.28,s.at[2]]});
  if(s.mode==='scroll') { const t=ss(.10,.95,x), open=ss(.30,.70,x); return way(mix(i?.35:0,i?-.95:1.05,t),mix(.16,i?.42:.26,open),mix(i?8.5:9.1,i?7.0:7.2,ss(.0,.5,x)),mix(i?-.62:-.66,-.35,open)); }
  if(s.mode==='whole') return way(mix(-1.25,0,ss(0,.92,x)),mix(.42,.16,ss(.1,.9,x)),mix(7.2,wide?10.4:9.6,ss(.3,1,x)),mix(-.5,wide?-.98:-1.1,ss(.2,.95,x)));
  if(s.mode==='ray') return way(mix(.32,-.28,x),mix(.24,.15,x),8.5,-.66);
  return way(mix(.26,-.22,x),mix(.17,.25,x),8.7,-.68);
}
function fly() {
  let i=clamp(chapters.findLastIndex(c=>pos>=c.top),0,6), q=at(chapters[i]);
  const c=chapters[i], n=chapters[i+1], room=1.25*H/c.h; // the flight to the next one takes a little more than a screen
  const A=stand(i,n?q/(1-room*.55):q), t=n?ss(1-room*.8,1,q):0;
  let eye=A.eye, eyeTo=A.look;
  if(t>0) {
    const B=stand(i+1,0), S=stones[i], broken=S.t>0, side=B.look[0]>=S.at[0]?1:-1, near=Math.exp(-(((mix(A.eye[2],B.eye[2],t)-S.at[2])/3.6)**2));
    // Past a whole crystal on the side of the next one, but right through the cloud of a broken one.
    eye=blend(A.eye,B.eye,t);
    const off=eye[0]-S.at[0], want=side*(broken?.35:2.5);
    eye=add(eye,[(want-off)*near,(S.at[1]+(broken?.15:.7)-eye[1])*near,0]);
    eyeTo=blend(A.look,B.look,ss(.0,.40,t));
  }
  active=stones[t>.5?i+1:i];
  cam.eye=add(eye,cam.R.slice(0,3),lean[0]*.55);
  cam.eye[1]-=lean[1]*.30;
  cam.look=eyeTo;
  cam.fov=(wide?33:45)*deg;
  aimCamera(cv.width/cv.height);
  const f=len(sub(cam.eye,active.at));
  cam.focus=mix(cam.focus,f,anew?1:.14);
  cam.u=cam.f*cv.height*quality/2;
  return t;
}
// How far a crystal that belongs to the scroll has cracked, and how long its shards have been on their way.
function scrub(s) {
  const q=at(chapters[s.i]);
  if(s.mode==='scroll') { const x=clamp((q-(s.i?.18:.15))/.20,0,1), t=clamp((q-(s.i?.40:.37))/.44,0,1); return [x,t>0?.02+2.55*t**1.65:0]; }
  if(s.mode==='whole') { const t=1-clamp((q-.06)/.52,0,1); return q<-.45?[1,2.5]:[t>0?1:1-ss(0,1,clamp((q-.58)/.26,0,1)),t>0?.01+2.45*t**1.5:0]; }
  return [0,0];
}

/* ---------- the frame ---------- */
const scene=sheet(true,true), behind=sheet(true), lens=sheet(), glow=[...Array(5)].map(()=>sheet()), pane=pic(), mist=pic(true), poolMap=sheet(true), hallCube=dome(128);
let lit='', rush=0, lastPos=pos, poolKey='', focusStone=null;
const dark=()=>root.dataset.night!==undefined, now$=()=>dark()?22.5:clock();
// The light is that of the visitor's own hour; for the ray night falls, and the prism has a sunrise.
function hourNow() { const h=now$(), ray=chapters.at(-2), end=chapters.at(-1); return h+((23-h)%24+24)%24*ss(-.35,.06,at(ray))+8.3*ss(.0,.72,at(end)); }
// The light of the active crystal on the wall behind it.
function castLight(s) {
  const B=cutFor(s)||(s.k===GLOSS?GLOW??=breakUpBrilliant():null);
  if(!B||!built([s.t>0&&s.sim?'suns':'sun'])) return false;
  poolMap.size(768,768);
  into(poolMap,true);
  gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  const b=BODY[s.k], glassy=s.k>=PRISM, n=glassy?104:88, tint=glassy?[1,1,1]:b.rgb.map(c=>.12+c/Math.max(...b.rgb)*1.05), F=s.t>0&&s.sim?s.sim.pose(s.t):null, C=B.cells.slice(0,B.n);
  gl.blendFunc(gl.ONE,gl.ONE);
  gl.bindVertexArray(bare);
  use(F?'suns':'sun',{...cellsOf(B),...(F?{uBall:F.flatMap((f,i)=>[...f.o,C[i].r]),uM:F.flatMap(f=>f.R),uC:F.flatMap((f,i)=>[...sub(f.o,app(f.R,C[i].c)),0]),uWhole:0}:breakAt(B,Math.min(1,s.crack))),
    uR:F?I3:s.R,uRays:n,uLit:(96/n)**2*(glassy?2.1:1.7),uPx:768/SPAN*(glassy?.17:.20),uTint:tint,uSunC:sky.col,uStand:[0,0,2/SPAN,STAND]});
  gl.drawArraysInstanced(gl.POINTS,0,n*n,10);
  gl.bindVertexArray(null);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  poolMap.mip();
  focusStone=s;
  return true;
}
let GLOW=null;
// The brilliant does not break, but its light is worked out from a cut of one cell and a sliver.
const breakUpBrilliant=()=>{ const b=ready3(BODY[GLOSS]), k=b.z*b.big; return breakUp(b.p.map(([x,y,z,h])=>[x,y,z,h*k]),[0,1,0],[[0,.1,0],[.3,-.4,.2]],random(3),false,.02); };
function walls() {
  const s=focusStone||active, c=s.k>=PRISM?[.75,.9,1]:BODY[s.k].rgb, k=1/cam.f, i=clamp(rooms.findLastIndex(r=>cam.eye[2]<r[2]+ROOM),1,rooms.length-1), near=[-1,0,1,2,3].map(j=>rooms[clamp(i-1+j,0,rooms.length-1)]);
  gl.depthFunc(gl.ALWAYS);
  use('walls',{...air(),uRight:cam.R.slice(0,3).map(x=>x*k*cv.width/cv.height),uUp:cam.R.slice(3,6).map(x=>x*k),uBack:cam.R.slice(6),uRoom:near.flat(),uSize:ROOM,uPool:10,uPoolAt:[...s.at,STAND],uLampAt:s.at,uLampC:c.map(x=>x*mix(.10,.55,night))});
  rect();
  gl.depthFunc(gl.LEQUAL);
}
function paint(dt) {
  T+=dt;
  const goal=scrollY;
  pos=still||Math.abs(goal-pos)>H*7?goal:Math.abs(goal-pos)<.3?goal:mix(pos,goal,1-Math.exp(-dt*5.5));
  rush=mix(rush,still?0:clamp(Math.abs(pos-lastPos)/H/Math.max(dt,.004)*.75,0,1),1-Math.exp(-dt*6));
  lastPos=pos;
  for(const i of [0,1]) { lean[i]=ease(lean[i],still?0:leanTo[i],dt*2.4); tilt[i]=ease(tilt[i],tiltTo[i],dt*9); if(held$==null) { spin[i]+=vel[i]*dt*60; vel[i]*=Math.exp(-dt*2.4); if(Math.abs(vel[i])<2e-4) vel[i]=0; } }
  if(held$==null) spin[1]*=Math.exp(-dt*.8);
  const h=hourNow()%24;
  if(Math.abs(h-sky.hour)>1/60) setSky(h);
  shared={uNight:night,uDusk:sky.dusk,uSun:sky.dir,uWin:sky.win,uSunC:sky.col,uLook:[look.ior,look.disp,look.dens],uR0:((look.ior-1)/(look.ior+1))**2,uN2:look.ior**2,uW0:Math.sqrt(look.ior**2-1),uTime:T,uVn:4};
  if(lit!==sky.hour) {
    if(!lit) { gaps.size(256,256); into(gaps); use('thin'); rect(); }
    lit=sky.hour;
    lights.forEach((l,i)=>{ use('light',{uStars:look.stars,uReal:[0,.45,-1][i]}); l.draw(); });
    use('hall'); hallCube.draw();
  }
  gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_3D,vnTex);
  lights[2].tex(7); gaps.tex(6); hallCube.tex(9);
  panels();
  fly();
  const near=stones.filter(s=>Math.abs(s.at[2]-active.at[2])<37);
  for(const s of near) live(s,dt,scrub(s));
  gl.disable(gl.DEPTH_TEST);
  for(const s of near) shoot(s);
  // Which wall is lit: the one behind the active crystal, and only when it has moved.
  const key=[active.i,sky.hour,active.crack.toFixed(3),active.t.toFixed(3),active.R?.map(x=>x.toFixed(2))]+'';
  if(key!==poolKey) { if(castLight(active)) poolKey=key; }
  poolMap.w&&poolMap.tex(10);

  const w=Math.round(cv.width*quality), v=Math.round(cv.height*quality), order=near.sort((a,b)=>len(sub(b.at,cam.eye))-len(sub(a.at,cam.eye)));
  gl.depthFunc(gl.LEQUAL);
  many.size(w,v);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,null);
  gl.bindFramebuffer(gl.FRAMEBUFFER,many.f);
  gl.viewport(0,0,w,v);
  gl.disable(gl.BLEND);
  depth(true,true);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  walls();
  // The glass of a sign shows what is behind it.
  behind.size(Math.ceil(w/2),Math.ceil(v/2));
  scene.size(w,v);
  resolve(scene);
  into(behind); scene.tex(0); depth(false,false); use('half',{uTex:0}); rect(); behind.mip(); behind.tex(2);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,null);
  gl.bindFramebuffer(gl.FRAMEBUFFER,many.f);
  gl.viewport(0,0,w,v);
  depth(true,true);
  use('ice',{...air(),uBehind:2,uSign:3,uBounce:3});
  for(const g of signs) if(g&&Math.abs(stones[g.i].at[2]-active.at[2])<20) { hang(g); g.t.tex(3); drawIce(g.body,{uFrost:1.6,uText:[g.X,g.Y,REACH_]}); }
  gl.enable(gl.BLEND);
  for(const s of order) drawCrystal(s);
  depth(true,false);
  gl.blendFunc(gl.ONE,gl.ONE);
  use('dust',{...air(),uPxH:v,uFocus:cam.focus,uBox:[22,14,30]});
  rect(160);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  resolve(scene,true);
  depth(false,false);
  gl.disable(gl.BLEND);

  lens.size(Math.ceil(w/2),Math.ceil(v/2));
  into(lens);
  scene.mip(); scene.tex(0); scene.tex(3,true);
  use('lens',{uTex:0,uDepth:3,uNear:[NEAR,FAR],uFocus:[cam.focus-3.6,cam.focus+2.2],uOpen:1.5});
  rect();
  let from=scene;
  glow.forEach((g,i)=>{ g.size(Math.max(2,w>>i+1),Math.max(2,v>>i+1)); into(g); from.tex(0); use('spill',{uTex:0,uStage:i?1:0}); rect(); from=g; });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE);
  for(let i=glow.length-1;i>0;i--) { into(glow[i-1],true); glow[i].tex(0); use('spill',{uTex:0,uStage:2}); rect(); }
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  pane.size(cv.width,cv.height);
  into(pane);
  scene.tex(0); lens.tex(2); glow[0].tex(3);
  use('film',{uTex:0,uLens:2,uGlow:3,uRush:rush});
  rect();
  // The ray is drawn over the finished picture, sharp as light is.
  if(active.k===GLOSS&&night>.02&&active.shot&&built(['beam'])) {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE);
    const {seg,tone}=rayThrough(active), n=seg.length/4;
    use('beam',{uRes:[cv.width,cv.height]});
    for(let i=0;i<n;i+=64) { set({uSeg:seg.slice(i*4,(i+64)*4),uTone:tone.slice(i*4,(i+64)*4).map((x,j)=>j%4<3?x*night:x)}); rect(Math.min(64,n-i)); }
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  }
  into(null);
  pane.tex(0);
  use('copy',{uTex:0});
  rect();
  drawPlates(dt);
  anew=false;
}
function panels() {
  const last=chapters.at(-1), a=Math.round(ss(.72,.9,at(last))*50)/50;
  if(a!==last.on) { last.on=a; last.panel.style.opacity=a; last.panel.classList.toggle('sharp',a>.4); }
  const id=chapters[Math.max(0,chapters.findLastIndex(c=>at(c)>-.06))].id;
  if(root.dataset.at!==id) {
    root.dataset.at=id;
    all('.rail a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    const lang=$('lang');
    lang.href=lang.href.split('#')[0]+(id==='top'?'':'#'+id);
  }
  one$('.rail i').style.top=clamp(pos/Math.max(1,root.scrollHeight-innerHeight),0,1)*100+'%';
}
function drawPlates(dt) {
  const list=[];
  for(const p of plates) {
    const diamond=p.el.matches('.gem'), panel=p.el.closest('.panel'), a=panel?+panel.style.opacity:1;
    if(!a) { p.hold=null; continue; }
    const b=p.el.getBoundingClientRect();
    if(!b.width) continue;
    if(p.hold?.[2]&&T>p.until) p.hold=null;
    const [x,y]=p.hold||[0,0];
    spring(p,p.hold?[-y*.34,x*.26,12]:[0,0,0],dt);
    if(p.label&&!diamond) {
      const t=[p.el.textContent.trim(),b.width,b.height,fonts]+'';
      p.cut=still?+(t===p.text):clamp(p.cut+(t===p.text?dt:-dt)*5,0,1);
      if(t!==p.text&&!p.cut) { engrave(p,b.width,b.height); p.text=t; }
    }
    list.push([p,b,a,diamond]);
  }
  // The plates are frosted: they see a coarse copy of the finished picture.
  mist.size(cv.width>>1,cv.height>>1);
  into(mist); pane.tex(0); use('half',{uTex:0}); rect(); mist.mip();
  into(null,true);
  mist.tex(0);
  lights[0].tex(1);
  use('glass',{uTex:0,uLight:1,uLamps:7,uLean:lean,uRes:[W,H],uPx:d,uText:2});
  for(const [p,b,a,diamond] of list) {
    const small=Math.min(b.width,b.height)/2;
    p.pic.tex(2);
    set({uUi:[look.lens,look.frost-.4,diamond?small:Math.min(look.cut,small),Math.min(look.rim,small*(diamond?.62:.48))],uBox:[b.x+b.width/2,b.y+b.height/2,b.width/2,b.height/2],uR:euler(p.tip[0],p.tip[1],0),uSink:p.tip[2],uCut:p.cut,uShow:a});
    rect();
  }
}

/* ---------- hands ---------- */
const area=$('stage'), swipe={from:null,last:null}, under=(x,y)=>active.on&&Math.hypot(active.on[0]-x,active.on[1]-y)<active.on[2]*1.15?active:null;
addEventListener('pointermove',e=>{
  mouse=[e.clientX,e.clientY]; mouseAt=T; moved=2;
  leanTo[0]=(e.clientX/W-.5)*2;
  leanTo[1]=(e.clientY/H-.5)*2;
  if(held$===null) area.style.cursor=under(...mouse)?'grab':'';
  if(held$!==e.pointerId||stones.some(s=>s.hold)) return;
  const k=e.pointerType==='mouse'?[1,1]:[1,0];
  [0,1].forEach(i=>{ vel[i]=(mouse[i]-swipe.last[i])/Math.min(W,H)*2.6*k[i]; spin[i]+=vel[i]; });
  spin[1]=clamp(spin[1],-1.1,1.1);
  swipe.last=mouse;
},{passive:true});
area.addEventListener('pointerdown',e=>{
  mouse=[e.clientX,e.clientY]; mouseAt=T; moved=2;
  swipe.from=[...mouse,e.timeStamp];
  swipe.last=[...mouse];
  held$=e.pointerId;
  vel.fill(0);
  const s=under(...mouse);
  if(s?.mode==='hold'&&hittable(s)&&!s.mend) { s.hold=1; Sound.knock(); }
});
const release=()=>{ held$=null; for(const s of stones) s.hold=0; };
addEventListener('pointerup',e=>{
  if(held$!==e.pointerId) return;
  release();
  const [x,y,t]=swipe.from, s=under(x,y);
  if(s&&e.timeStamp-t<450&&Math.hypot(e.clientX-x,e.clientY-y)<10) strike(s,x,y);
});
addEventListener('pointercancel',release);
addEventListener('blur',release);
area.addEventListener('contextmenu',e=>{ if(e.pointerType!=='mouse') e.preventDefault(); });
// The same for the keyboard: a button over the crystal, seen only while it has the focus.
all('.hit').forEach(b=>{
  const s=chapter[b.closest('section').id].stone;
  b.addEventListener('click',()=>{ if(s.mode!=='hold'&&s.on) strike(s,s.on[0]+s.on[2]*.3,s.on[1]-s.on[2]*.3); });
  b.addEventListener('keydown',e=>{ if(s.mode==='hold'&&(e.key===' '||e.key==='Enter')) { e.preventDefault(); if(hittable(s)&&!s.mend) s.hold=1; } });
  b.addEventListener('keyup',release);
});

/* ---------- the address, the rail, the sound ---------- */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!chapter[a.hash.slice(1)]) return;
  e.preventDefault();
  go(a.hash.slice(1));
  history.replaceState(history.state,'',a.hash==='#top'?location.pathname:a.hash);
});
document.addEventListener('focusin',e=>{ const c=e.target.closest('main > section'); if(c&&root.dataset.at!==c.id&&e.target.matches(':focus-visible')) go(c.id,'instant'); });
{
  const rail=one$('.rail'), slide=e=>scrollTo({top:clamp((e.clientY-rail.getBoundingClientRect().y)/rail.clientHeight,0,1)*(root.scrollHeight-innerHeight),behavior:'instant'});
  let on=false;
  rail.onpointerdown=e=>{ if(e.target.closest('a')) return; on=true; rail.setPointerCapture(e.pointerId); slide(e); };
  rail.onpointermove=e=>{ if(on) slide(e); };
  rail.onpointerup=rail.onpointercancel=()=>{ on=false; };
}
{
  const b=$('sound'), tell=()=>{ b.setAttribute('aria-pressed',Sound.on); b.textContent=Sound.on?b.dataset.on:b.dataset.off; moved=2; };
  b.addEventListener('click',()=>{ Sound.turn(!Sound.on); tell(); if(Sound.on) Sound.knock(); });
  tell();
}

/* ---------- start ---------- */
const FIRST=['chart','scar','light','thin','hall','walls','ice','card','stone','copy','half','lens','spill','film','dust','glass','sun'], REST=['crack','shard','suns','beam'], jobs=[];
let last=0, slow=0, easy=0, warm=0;
function frame(t) {
  requestAnimationFrame(frame);
  const raw=(t-last)/1000||.016;
  last=t;
  if(still&&!anew&&moved<=0&&scrollY===pos&&stones.every(s=>!s.hold&&!s.to&&!s.mend&&s.t<=0)) return;
  moved--;
  paint(Math.min(raw,.05));
  if(jobs.length&&raw<.05) jobs.shift()();
  // Keep the frame rate: the picture gives up sharpness first.
  warm+=raw;
  slow=warm>2&&raw>.022&&raw<1?slow+1:Math.max(0,slow-.5);
  easy=slow?Math.min(0,easy):easy+raw;
  if(slow>20) { quality=Math.max(.5,quality*.86); slow=0; easy=-6; }
  else if(easy>2.5) { easy=0; quality=Math.min(1,quality*1.07); }
}
function begin() {
  if(!built(FIRST)) { requestAnimationFrame(begin); return; }
  measureAll();
  shape=wide;
  engraveSlab(0);
  const id=location.hash.slice(1);
  if(chapter[id]&&!scrollY) go(id,'instant');
  pos=lastPos=scrollY;
  aimCamera(1);
  load(REST);
  jobs.push(...[1,2,3,4,5,6].map(i=>()=>engraveSlab(i)),...stones.map(s=>()=>{ ready3(BODY[s.k]); cutFor(s); }),...stones.filter(s=>s.k<NC&&s.mode!=='scroll').flatMap(s=>[1,2,3].map(w=>()=>cutOf(BODY[s.k],w))),...Sound.prepare());
  requestAnimationFrame(t=>{ last=t; frame(t); root.classList.add('lit'); });
  new ResizeObserver(measureAll).observe(cv);
  new ResizeObserver(measureAll).observe(one$('main'));
}
load(FIRST);
setSky(now$());
Promise.race([Promise.all([document.fonts.load('700 20px Manrope','aя')]),new Promise(r=>setTimeout(r,2500))]).then(begin,begin);
}
