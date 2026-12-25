// The page of Crystalraze · GPL-3.0. A chain of rooms and one flight of a camera through them, led by the scroll. The crystals
// and their shards are ray traced by the game's own engine (engine.js); the rooms are drawn round them here.
'use strict';
{
const root=document.documentElement, all=(q,el=document)=>[...el.querySelectorAll(q)], one$=q=>document.querySelector(q);

/* ---------- shaders of the rooms ---------- */
const SPAN=16; // how wide a piece of the wall the light map covers
const VIEW=`uniform mat4 uVP;uniform vec3 uEye;`;
const AIR=`uniform float uFog;
vec3 airy(vec3 c,vec3 w,vec3 eye){vec3 d=w-eye;float l=length(d),y=d.y/l*.5+.5;vec3 far=mix(mix(vec3(.74,.83,.89),vec3(.91,.94,.96),y)*mix(vec3(1),vec3(1.05,.92,.90),uDusk),mix(vec3(.018,.055,.070),vec3(.045,.115,.135),y)+uDusk*vec3(.08,.03,.05),uNight);return mix(c,far,1.-exp(-pow(l*uFog,1.6)));}`;
Object.assign(SRC,{
  // The room of the game is the inside of a huge dodecahedron. Here every crystal has one of its own, and they open into
  // each other. A ray goes from room to room until it meets a wall; the wall is painted by the game itself.
  walls:[`${QUAD}uniform vec3 uRight,uUp,uBack;out vec3 vD;void main(){vD=uRight*aQ.x+uUp*aQ.y-uBack;gl_Position=vec4(aQ,0,1);}`,
    `in vec3 vD;out vec4 o;${VIEW}${AIR}uniform vec3 uRoom[5];uniform float uSize;uniform sampler2D uPool;uniform vec4 uPoolAt;uniform float uPoolK;uniform vec3 uLampAt,uLampC;
    // The two walls of a room nearest to p, seen from its middle: how far along their normals, and the normals. The last three count from the other side.
    void nearest(vec3 p,out float m1,out float m2,out vec3 n1,out vec3 n2){const float a=.5257,b=.8507;p.yz*=rot(.5);vec3 u=vec3(a*p.y+b*p.z,a*p.x+b*p.y,b*p.x+a*p.z),v=vec3(-a*p.y+b*p.z,-a*p.x+b*p.y,b*p.x-a*p.z);m1=m2=0.;n1=n2=vec3(0);
      for(int i=0;i<6;i++){float x=i<3?u[i]:v[i-3],y=i<3?a:-a;int j=i%3;vec3 n=j==0?vec3(0,y,b):j==1?vec3(y,b,0):vec3(b,0,y);if(x<0.){x=-x;n=-n;}if(x>m1){m2=m1;n2=n1;m1=x;n1=n;}else if(x>m2){m2=x;n2=n;}}}
    vec3 face(vec3 w,vec3 at){vec3 c=room(normalize(w-at)),n1,n2,d=normalize(w-uEye),e=d;float m1,m2;nearest(w-at,m1,m2,n1,n2);
      // A wall seen from its edge is but a thin strip: it takes the tone of the walls that face the eye there.
      e.yz*=rot(.5);float k=smoothstep(.50,.24,abs(dot(n1,e)));if(k>0.)c=mix(c,room(d),k);
      // Where two walls meet there is a little less light: so flat colours become a space.
      float gap=(uSize-m2)/uSize;c*=1.-mix(.13,.34,uNight)*exp(-gap*7.)*(1.-k);c*=mix(1.04,1.7,uNight);
      // The light of the crystal at hand lies on the wall behind it, as on the tray of the game, and its shadow too.
      vec3 q=w-uPoolAt.xyz;if(q.z<-1.){float s=uPoolAt.w/-q.z;vec2 p=q.xy*s/${SPAN}.+.5;float on=smoothstep(.5,.30,max(abs(p.x-.5),abs(p.y-.5)));vec4 L=(textureLod(uPool,p,.3)*.72+textureLod(uPool,p,3.)*.28)*on*min(1.,s*1.35)*uPoolK;
        c*=1.-mix(.22,.5,uNight)*(1.-exp(-L.a*2.));vec3 k=L.rgb*mix(2.2,1.7,uNight);float m=max(k.r,max(k.g,k.b));k*=(1.-exp(-m*1.4))/max(m,1e-3);
        // By day colour is taken out of the white, at night it is added to the dark.
        float g=max(k.r,max(k.g,k.b));c=mix(c*mix(vec3(1),(k+.02)/(g+.02),min(1.,g*1.35)*.78)+k*.20,c+k*.95,uNight);}
      vec3 z=uLampAt-w;c+=uLampC*mix(c*.9,vec3(.30),uNight)/(1.+dot(z,z)*mix(.035,.016,uNight));
      return airy(c,w,uEye);}
    uniform vec3 uHere[10];float turn5[5]; // uHere: the eye in each room, measured along its six axes
    vec3 wall(vec3 d){vec3 e=d;e.yz*=rot(.5);const float a=.5257,b=.8507;
      vec3 k0=vec3(a*e.y+b*e.z,a*e.x+b*e.y,b*e.x+a*e.z),k1=vec3(-a*e.y+b*e.z,-a*e.x+b*e.y,b*e.x-a*e.z);k0+=vec3(equal(k0,vec3(0)))*1e-6;k1+=vec3(equal(k1,vec3(0)))*1e-6;
      vec3 i0=1./k0,i1=1./k1,s0=abs(i0)*uSize,s1=abs(i1)*uSize;vec2 in5[5];float on5[5];for(int i=0;i<5;i++){vec3 q0=uHere[2*i],q1=uHere[2*i+1];
        vec3 m0=-q0*i0,m1=-q1*i1,n0=m0-s0,f0=m0+s0,n1=m1-s1,f1=m1+s1;
        in5[i]=vec2(max(max(n0.x,max(n0.y,n0.z)),max(n1.x,max(n1.y,n1.z))),min(min(f0.x,min(f0.y,f0.z)),min(f1.x,min(f1.y,f1.z))));
        float y=in5[i].y;vec3 a0=abs(k0),a1=abs(k1);on5[i]=.02+.98*smoothstep(.02,.45,y==f0.x?a0.x:y==f0.y?a0.y:y==f0.z?a0.z:y==f1.x?a1.x:y==f1.y?a1.y:a1.z);
        // How far behind the wall that is hit the ray would meet the next one: nought where two walls meet.
        f0+=vec3(lessThanEqual(f0,vec3(y)))*1e4;f1+=vec3(lessThanEqual(f1,vec3(y)))*1e4;f0=min(f0,f1);turn5[i]=min(f0.x,min(f0.y,f0.z))-y;}
      // From room to room: each wall gives way to the next room by as much as the ray has of it, and a wall beside an opening
      // to what lies behind; a wall seen from its edge (on5) gives way too. So openings have no hard rim, and never is a thin strip of wall left between two of them.
      float t=0.,w[5],to[5];bool in1=false;for(int i=0;i<5;i++){vec2 q=in5[i];w[i]=0.;to[i]=q.y;if(!in1){if(q.x<=0.&&q.y>0.){in1=true;w[i]=on5[i];t=q.y;}continue;}
        w[i]=smoothstep(8.,0.,q.x-t)*smoothstep(0.,6.,q.y-max(q.x,t))*on5[i];t=mix(t,q.y,w[i]);}
      vec3 c=vec3(0);float rest=1.;for(int i=4;i>=0;i--){if(w[i]>.004){c+=rest*w[i]*face(uEye+d*to[i],uRoom[i]);rest*=1.-w[i];}else turn5[i]=1e4;}
      c/=max(1.-rest,.01);
      return c;}
    // The edges of the walls come from the formula, so nothing else would smooth them: a pixel with an edge in it gets four rays more.
    void main(){vec3 x=dFdx(vD),y=dFdy(vD),c=wall(normalize(vD)),j=fwidth(c);bool on=max(j.r,max(j.g,j.b))>.03;for(int i=0;i<5;i++)if(turn5[i]<fwidth(turn5[i])*.8)on=true;
      int n=on?4:0;vec3 z=vec3(0);for(int i=0;i<n;i++){vec2 h=i==0?vec2(.125,.375):i==1?vec2(-.375,.125):i==2?vec2(.375,-.125):vec2(-.125,-.375);z+=wall(normalize(vD+x*h.x+y*h.y))*.25;}
      o=vec4(on?z:c,1);}`],
  // The finished picture of a crystal, put into the hall as a card that faces the eye: every ray of it is the true one.
  card:[`${QUAD}${VIEW}uniform vec3 uAt,uX,uY;uniform vec2 uUv;out vec2 vU;out vec3 vW;void main(){vU=(aQ*.5+.5)*uUv;vW=uAt+uX*aQ.x+uY*aQ.y;gl_Position=uVP*vec4(vW,1);}`,
    `in vec2 vU;in vec3 vW;out vec4 o;${VIEW}${AIR}uniform float uFade;uniform sampler2D uTex;void main(){vec4 c=textureLod(uTex,vU,0.);if(c.a<.004)discard;vec3 r=c.rgb/c.a;float l=min(r.r,min(r.g,r.b));r*=1.+mix(1.5,.7,uNight)*smoothstep(.82,1.,l);
      o=vec4(airy(r,vW,uEye)*c.a,c.a)*uFade;}`],
  shard:[`${VIEW}in vec3 aP,aN,aI;uniform mat3 uM[32],uCard;uniform vec4 uC[32];uniform vec3 uAt;uniform float uD;out vec3 vX,vW;flat out vec3 vN,vCam;flat out ivec2 vI;
    void main(){vI=ivec2(aI.xy);vX=aP;vN=aN;vec4 C=uC[vI.x];vCam=(vec3(0,0,uD)-C.xyz)*uM[vI.x];vW=uCard*(uM[vI.x]*aP+C.xyz)+uAt;gl_Position=dot(aN,vCam)>aI.z?uVP*vec4(vW,1):vec4(2,2,2,1);}`,
    SRC.shard[1].replaceAll('[16]','[32]').replace('in vec3 vX;','in vec3 vX,vW;').replace('uniform float uD;',`uniform float uD,uFade;${VIEW}${AIR}`)
      // Where the ray of a pixel disagrees with that of the pixel beside it, more of them are sent.
      .replace('for(int i=0;i<uTaps;i++){float h=(float(i)+.5)/float(uTaps);c+=shard(vX+dx*(h-.5)*.9+dy*(fract(float(i)*.618034+.5)-.5)*.9,edge);}','vec3 df;c=shard(vX,edge);df=fwidth(c);float n=1.;if(max(df.r,max(df.g,df.b))>.06){for(int i=0;i<uTaps;i++){float h=(float(i)+.5)/float(uTaps);c+=shard(vX+dx*(h-.5)+dy*(fract(float(i)*.618034+.25)-.5),edge);}n+=float(uTaps);}')
      .replace('o=vec4(c/float(uTaps),1)*clamp(a,0.,1.);','c/=n;c*=1.+mix(1.5,.7,uNight)*smoothstep(.82,1.,min(c.r,min(c.g,c.b)));o=vec4(airy(c,vW,uEye),1)*clamp(a,0.,1.)*uFade;')],
  // Sunlight sent through the glass onto the wall, in nine colours, and where it would have come without the glass: the shadow.
  ...Object.fromEntries([['sun','fan'],['suns','fans']].map(([to,from])=>{
    const vs=SRC[from][0], cut=(s,a,b)=>{ if(s.split(a).length!==2) throw Error('the light of the game has changed: '+a); return s.replace(a,b); };
    let s=cut(vs,'uniform float uGrow,uPx,uLit;','uniform float uGrow,uPx,uLit;uniform vec4 uStand;uniform vec3 uTint;');
    s=cut(s,'if(d.z>-.16)return;gl_Position=proj(q+d*(q.z+2.)/-d.z);','if(d.z>-.16)return;q+=d*(q.z+uStand.w)/-d.z;gl_Position=vec4(q.xy*uStand.z,0,1);');
    s=cut(s,/e=1\.-fr\(-dot\(n,m\),ior\);/.exec(s)[0],'if(gl_InstanceID==9){vec3 z=uR*p;'+(from==='fans'?'z=uR*(uM[a]*p+uC[a].xyz);':'')+'z-=l*(z.z+uStand.w)/l.z;gl_Position=vec4(z.xy*uStand.z,0,1);gl_PointSize=uPx*1.5;vC=vec4(0,0,0,.030*uLit*(.4+.6*uSunC.g));return;}e=1.-fr(-dot(n,m),ior);');
    s=cut(s,'vC=vec4(hue*(1.+.6*uNight),','vC=vec4(hue*uTint*(1.+.6*uNight),');
    s=s.replace(/max\(hue\.r,max\(hue\.g,hue\.b\)\)\*mix\(\.62,\.05,uNight\)/,'0.');
    // Each ray has a shade of its own between two of the nine, so that broad patches run from colour to colour without steps.
    s=cut(s,'float k=float(gl_InstanceID)/8.','float k=(float(gl_InstanceID)+fract(dot(vec2(gl_VertexID%int(uRays),gl_VertexID/int(uRays)),vec2(.7549,.5698))))/9.');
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
    // Sharp from the crystal on; what comes near the eye melts.
    float coc(float l){return clamp(l<uFocus.x?(l-uFocus.x)/l*uOpen:0.,-1.,1.);}
    // What is out of focus is spread over its circle, thinner the wider it is; behind it stays what is seen past its edge.
    void main(){vec2 a=vec2(textureSize(uTex,0));vec2 px=1./a;float c0=max(-coc(dist(vU)),max(max(-coc(dist(vU+vec2(px.x,0)*3.)),-coc(dist(vU-vec2(px.x,0)*3.))),max(-coc(dist(vU+vec2(0,px.y)*3.)),-coc(dist(vU-vec2(0,px.y)*3.)))));vec3 own=textureLod(uTex,vU,0.).rgb;const float R=17.;float wide=log2(max(1.,a.y/420.*R/4.5));
      // Most of a picture has nothing before the crystal: a look round tells.
      float some=c0;for(int i=0;i<8;i++){float t=float(i)*.785+.3;for(int j=1;j<3;j++)some=max(some,-coc(dist(vU+vec2(cos(t),sin(t))*float(j)*.5*R/a*a.y/420.)));}if(some<.02){o=vec4(own,0);return;}
      vec4 f=vec4(0),b=vec4(0);
      for(int i=0;i<56;i++){float r=sqrt((float(i)+.5)/56.),t=float(i)*2.39996;vec2 u=vU+vec2(cos(t),sin(t))*r*R/a*a.y/420.;float c=-coc(dist(u));
        if(c>.02){float q=max(c,.12);f+=vec4(min(textureLod(uTex,u,wide*min(1.,c*2.)).rgb,vec3(6)),1)*smoothstep(q+.06,q-.06,r)/(q*q);}else b+=vec4(textureLod(uTex,u,0.).rgb,1);}
      float A=min(f.a/56.,1.);vec3 near=f.rgb/max(f.a,1e-3);
      if(c0>.02){float k=smoothstep(.02,.14,c0);vec3 past=b.a>0.?b.rgb/b.a:near;o=vec4(mix(own,mix(past,near,b.a>0.?A:1.),k),1);}else o=vec4(near,A);}`],
  spill:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,
    `in vec2 vU;out vec4 o;uniform sampler2D uTex;uniform int uStage;void main(){vec2 p=1./vec2(textureSize(uTex,0));
      if(uStage<2){vec3 c=vec3(0);for(int i=0;i<4;i++){vec3 t=min(textureLod(uTex,vU+(vec2(i%2,i/2)*2.-1.)*p,0.).rgb,vec3(12));if(uStage==0){float l=max(t.r,max(t.g,t.b));t*=smoothstep(mix(1.,.62,uNight),mix(2.,1.6,uNight),l);}c+=t*.25;}o=vec4(c,1);return;}
      vec3 c=textureLod(uTex,vU,0.).rgb*.25;for(int i=0;i<4;i++){c+=textureLod(uTex,vU+(vec2(i%2,i/2)*2.-1.)*p*1.1,0.).rgb*.125;vec2 q=i<2?vec2(i*2-1,0):vec2(0,i*2-5);c+=textureLod(uTex,vU+q*p*1.7,0.).rgb*.0625;}o=vec4(c,1);}`],
  film:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,
    `in vec2 vU;out vec4 o;uniform sampler2D uTex,uLens,uGlow;uniform float uRush,uTime;uniform int uPlain;
    vec3 pick(vec2 u){vec4 l=textureLod(uLens,u,0.);return mix(textureLod(uTex,u,0.).rgb,l.rgb,l.a)+textureLod(uGlow,u,0.).rgb*mix(.55,.60,uNight);}
    // Catmull and Rom's curve: a smaller picture is enlarged without steps and stays crisp.
    vec3 sharp(vec2 u){vec2 n=vec2(textureSize(uTex,0)),q=u*n,i=floor(q-.5)+.5,f=q-i,a=f*(-.5+f*(1.-.5*f)),b=1.+f*f*(-2.5+1.5*f),c=f*(.5+f*(2.-1.5*f)),d=f*f*(-.5+.5*f),m=b+c,x=(i-1.)/n,y=(i+c/m)/n,z=(i+2.)/n;
      vec4 s=vec4(textureLod(uTex,y,0.).rgb,1)*m.x*m.y+vec4(textureLod(uTex,vec2(y.x,x.y),0.).rgb,1)*m.x*a.y+vec4(textureLod(uTex,vec2(x.x,y.y),0.).rgb,1)*a.x*m.y+vec4(textureLod(uTex,vec2(z.x,y.y),0.).rgb,1)*d.x*m.y+vec4(textureLod(uTex,vec2(y.x,z.y),0.).rgb,1)*m.x*d.y;return max(s.rgb/s.a,0.);}
    void main(){vec2 q=vU-.5;float r=dot(q,q);vec2 k=q*(r*.007+uRush*(.004+.05*r));vec3 c=uPlain>0?(uPlain>1?textureLod(uTex,vU,0.).rgb:sharp(vU))+textureLod(uGlow,vU,0.).rgb*mix(.55,.60,uNight):vec3(pick(vU+k).r,pick(vU).g,pick(vU-k).b);
      c*=1.-r*mix(.34,.5,uNight);c=mix(c,vec3(dot(c,vec3(.3,.55,.15))),-.06);float m=max(c.r,max(c.g,c.b));if(m>.88)c*=(.88+(1.-exp(-(m-.88)*3.))*.12)/m;c=mix(c,vec3(1),smoothstep(1.3,5.,m)*.8);
      c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.99,78.23)))*43758.5)-.5)*.008;o=vec4(c,1);}`],
  // A picture enlarged without steps: a cubic curve through its points, in four look-ups.
  half:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,`in vec2 vU;out vec4 o;uniform sampler2D uTex;
    void main(){vec2 n=vec2(textureSize(uTex,0)),q=vU*n-.5,f=fract(q),i=q-f,g=f*f,h=g*f,a=(1.-3.*f+3.*g-h)/6.,b=(4.-6.*g+3.*h)/6.,c=(1.+3.*f+3.*g-3.*h)/6.,e=h/6.,s=a+b,t=c+e,u=(i-.5+b/s+.0)/n,v=(i+1.5+e/t+.0)/n;
      o=(textureLod(uTex,vec2(u.x,u.y),0.)*s.x+textureLod(uTex,vec2(v.x,u.y),0.)*t.x)*s.y+(textureLod(uTex,vec2(u.x,v.y),0.)*s.x+textureLod(uTex,vec2(v.x,v.y),0.)*t.x)*t.y;}`],
  // Steps that are left on an edge are smoothed along it. After FXAA by Timothy Lottes, with a search for the ends of the edge.
  even:[`${QUAD}out vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0,1);}`,`in vec2 vU;out vec4 o;uniform sampler2D uTex;
    float L(vec3 c){c=min(c,vec3(1));return sqrt(dot(c,vec3(.3,.55,.15)));}
    #define AT(x,y) L(textureLodOffset(uTex,vU,0.,ivec2(x,y)).rgb)
    void main(){vec2 p=1./vec2(textureSize(uTex,0));o=textureLod(uTex,vU,0.);float m=L(o.rgb),n=AT(0,1),s=AT(0,-1),e=AT(1,0),w=AT(-1,0),hi=max(m,max(max(n,s),max(e,w))),lo=min(m,min(min(n,s),min(e,w))),d=hi-lo;
      if(d<max(.022,hi*.07))return;
      float ne=AT(1,1),nw=AT(-1,1),se=AT(1,-1),sw=AT(-1,-1),H=abs(nw+sw-2.*w)+2.*abs(n+s-2.*m)+abs(ne+se-2.*e),V=abs(nw+ne-2.*n)+2.*abs(w+e-2.*m)+abs(sw+se-2.*s);
      bool flat_=H>=V;float a=flat_?s:w,b=flat_?n:e,ga=abs(a-m),gb=abs(b-m),k=ga>=gb?-1.:1.,g=max(ga,gb)*.25,mid=.5*(m+(ga>=gb?a:b));
      vec2 across=flat_?vec2(0,p.y*k):vec2(p.x*k,0),along=flat_?vec2(p.x,0):vec2(0,p.y),u=vU+across*.5,A=u,B=u;float ea=0.,eb=0.;bool da=false,db=false;
      for(int i=0;i<9;i++){float r=i<4?1.:i<7?2.:4.;if(!da){A-=along*r;ea=L(textureLod(uTex,A,0.).rgb)-mid;da=abs(ea)>=g;}if(!db){B+=along*r;eb=L(textureLod(uTex,B,0.).rgb)-mid;db=abs(eb)>=g;}if(da&&db)break;}
      float la=flat_?vU.x-A.x:vU.y-A.y,lb=flat_?B.x-vU.x:B.y-vU.y,off=0.;bool near=la<lb;if(((near?ea:eb)<0.)!=(m-mid<0.))off=.5-min(la,lb)/(la+lb);
      float sub=clamp(abs((2.*(n+s+e+w)+ne+nw+se+sw)/12.-m)/d,0.,1.);sub=sub*sub*(3.-2.*sub);off=max(off,sub*sub*.6);
      o=textureLod(uTex,vU+across*off,0.);}`]
});

/* ---------- pictures with light above white ---------- */
const deep=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float');
gl.getExtension('OES_texture_float_linear');
const HDR=deep?gl.RGBA16F:gl.RGBA8, TYPE=deep?gl.HALF_FLOAT:gl.UNSIGNED_BYTE;
// The spilled light is soft and needs no fine steps: it fits into half the memory. The pale walls would show them.
const SLIM=gl.getExtension('EXT_color_buffer_float')?[gl.R11F_G11F_B10F,gl.RGB,gl.HALF_FLOAT]:[HDR,gl.RGBA,TYPE];
function sheet(mips,depth,slim) {
  const o={t:gl.createTexture(),f:gl.createFramebuffer(),z:depth?gl.createTexture():null,w:0,h:0};
  o.size=(w,h)=>{
    if(w===o.w&&h===o.h) return;
    o.w=w; o.h=h;
    gl.activeTexture(gl.TEXTURE0);
    const set=(t,...a)=>{ gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,a[0],w,h,0,a[1],a[2],null); for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,a[3]],[gl.TEXTURE_MAG_FILTER,a[4]],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,k,v); };
    set(o.t,...(slim?SLIM:[HDR,gl.RGBA,TYPE]),mips?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR,gl.LINEAR);
    if(o.z) set(o.z,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST,gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0);
    if(o.z) gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,o.z,0);
  };
  o.tex=(u,z)=>{ gl.activeTexture(gl.TEXTURE0+u); gl.bindTexture(gl.TEXTURE_2D,z?o.z:o.t); };
  // Whether smaller copies are used: without them such a texture must not ask for any, or it reads as black.
  o.smooth=on=>{ o.tex(0); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,on?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR); };
  o.mip=()=>{ o.tex(0); gl.generateMipmap(gl.TEXTURE_2D); };
  return o;
}
// The rooms are drawn with four samples to a pixel, for clean edges.
const many={f:gl.createFramebuffer(),c:gl.createRenderbuffer(),z:gl.createRenderbuffer(),w:0,h:0,n:-1,size(w,h,most) {
  if(w===many.w&&h===many.h&&most===many.n) return;
  many.w=w; many.h=h; many.n=most;
  gl.bindFramebuffer(gl.FRAMEBUFFER,many.f);
  for(const [b,format,at] of [[many.c,HDR,gl.COLOR_ATTACHMENT0],[many.z,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]) {
    const n=Math.min(most,...gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)[0]?[gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)[0]]:[0]);
    gl.bindRenderbuffer(gl.RENDERBUFFER,b);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,format,w,h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,at,gl.RENDERBUFFER,b);
  }
}};
const resolve=(to,z)=>{ gl.bindFramebuffer(gl.READ_FRAMEBUFFER,many.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,to.f); gl.blitFramebuffer(0,0,many.w,many.h,0,0,to.w,to.h,gl.COLOR_BUFFER_BIT|(z?gl.DEPTH_BUFFER_BIT:0),gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT]); };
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

const deg=Math.PI/180;

/* ---------- the way through the rooms ---------- */
// Place, and how the hand breaks a crystal: by a tap, by blows, or by holding. The scroll breaks every one of them before
// the camera moves on; the prism comes together instead.
const VIOLET=3, PRISM=3*NC, GLOSS=3*NC+7, ROOM=12.5, STAND=4;
const plan=[[VIOLET,'tap',0,0,0,0],[0,'tap',5.2,-2.6,-17,.42],[1,'tap',-1.8,.8,-34,-.5],[2,'hold',4.4,-2.2,-51,.38],[4,'blows',-3.4,1.2,-67,-.42],[GLOSS,'tap',2.6,-1.6,-84,.30],[PRISM,'whole',0,.6,-101,0]];
const stones=plan.map(([k,mode,x,y,z,face],i)=>({k,mode,i,face,at:[x,y,z],tip:[0,0,0,0,0],tv:[0,0,0,0,0],crack:0,was:0,t:0,hold:0,turn:{0:4.16,1:1.04,2:.52,3:5.2,4:.45,[GLOSS]:.59}[k]??0,nod:k===GLOSS?.2:0,clock:0,sway:1,spin:[0,0],way:0,own:{crack:0,t:0,to:0,back:0,mend:0,at:0},sim:null,shot:null,pics:null}));
const chapters=all('main > section').map((el,i)=>({id:el.id,el,stone:stones[i],top:0,h:1}));
const chapter=Object.fromEntries(chapters.map(c=>[c.id,c]));
let W=1, H=1, d=1, pos=scrollY, wide=true, anew=true, moved=2;
const at=c=>(pos-c.top)/c.h;
function measureAll() {
  const was=[W,H]+'';
  W=cv.clientWidth; H=cv.clientHeight;
  wide=W>H*1.02;
  d=Math.min(dpr(),2,Math.sqrt((TOUCH?2.2e6:2.6e6)/(W*H)));
  cv.width=Math.round(W*d); cv.height=Math.round(H*d);
  for(const c of chapters) { c.top=c.el.offsetTop; c.h=c.el.offsetHeight; }
  const last=chapters.at(-1);
  last.h=Math.max(1,root.scrollHeight-innerHeight-last.top);
  all('.rail a').forEach(a=>{ a.style.top=clamp(spot(chapter[a.hash.slice(1)])/Math.max(1,root.scrollHeight-innerHeight),0,1)*100+'%'; });
  // Another size of the window is another place on the page.
  if([W,H]+''!==was) { pos=wasAt=scrollY; speed=0; trip=null; }
  anew=true; moved=2;
}
const spot=c=>c.top+c.h*(c===chapters[0]?0:c===chapters.at(-1)?1:.09);
// The eye follows the scroll at a pace of its own: never faster than PACE screens a second, setting off and stopping gently.
// What is scrolled beyond LEAD screens ahead of it is not kept, and whoever turns back is followed at once.
const PACE=1.15, LEAD=.9;
let speed=0, trip=null, wasAt=scrollY, touched=false;
const place=y=>{ scrollTo({top:y,behavior:'instant'}); wasAt=scrollY; };
function follow(dt) {
  // Before the visitor has touched anything it is the browser that scrolls: it brings back the place of the last visit.
  if(still||!touched&&!trip) { trip=null; speed=0; return pos=wasAt=scrollY; }
  let goal=trip?trip.to:scrollY, most=PACE*H;
  if(trip) most=Math.max(most,trip.pace);
  else {
    const step=goal-wasAt;
    if(Math.abs(step)>1&&step*(goal-pos)<0&&Math.abs(goal-pos)>H*.05) place(goal=pos+step);
    else if(Math.abs(goal-pos)>H*LEAD) place(goal=pos+Math.sign(goal-pos)*H*LEAD);
    wasAt=scrollY;
  }
  speed+=(clamp((goal-pos)*6,-most,most)-speed)*(1-Math.exp(-dt*(trip?5:14)));
  pos+=speed*dt;
  if(Math.abs(goal-pos)<.3&&Math.abs(speed)<H*.02) { pos=goal; speed=0; if(trip) { trip=null; place(pos); } }
  if(trip) place(pos);
  return goal;
}
const last_=()=>root.scrollHeight-innerHeight;
// A link leads there along the way, a long one faster.
const travel=y=>{ const to=clamp(Math.round(y),0,last_()); trip={to,pace:Math.abs(to-pos)/6}; moved=2; };
const jump=y=>{ trip=null; place(y); pos=scrollY; speed=0; anew=true; moved=2; };
const go=(id,how=still?'instant':'smooth')=>(how==='instant'?jump:travel)(spot(chapter[id]));
for(const e of ['wheel','touchstart','pointerdown']) addEventListener(e,()=>{ trip=null; touched=true; },{passive:true,capture:true});
addEventListener('keydown',e=>{
  touched=true;
  if(still||e.ctrlKey||e.metaKey||e.altKey||(e.key!=='Home'&&e.key!=='End')) { if(!['Tab','Enter',' ','Shift'].includes(e.key)) trip=null; return; }
  e.preventDefault();
  travel(e.key==='Home'?0:last_());
});
// The crystal hangs low in its room. The places are chosen so that nowhere on the way a wall shows as a thin strip between two
// others. One more room lies behind the visitor.
const rooms=[[0,3.6,20],[1.8,3.29,4.34],[2.67,1.03,-12.29],[-2.53,3.56,-32.21],[6.55,1.57,-46.95],[-4.9,4.33,-64.2],[2.91,2.19,-82.65],[.12,2.91,-98.83]];

/* ---------- crystals ---------- */
const vel=[0,0];
// What the picture costs: `quality` is its sharpness, `fine` is 2 with a lens and all, 1 without the lens, 0 the plainest.
const TOUCH=matchMedia('(pointer:coarse)').matches;
let quality=TOUCH?.9:1, fine=TOUCH?1:2, held$=null, mouse=[-1e4,-1e4], mouseAt=-99, BROKEN=null, active=stones[0];
const cutFor=s=>s.k===PRISM?BROKEN??=vaoOf(breakPrism(0)):cutOf(measure(BODY[s.k]),s.way);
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
// Every crystal has a clock of its own, which stands while it is broken: so it goes on from the very pose in which it stopped.
const turnBy=(i,x)=>{ const s=active; if(s.crack<=0&&s.t<=0) { s.spin[i]+=x; s.spin[1]=clamp(s.spin[1],-1.1,1.1); } };
function lie(s) {
  const b=BODY[s.k], w=look.idle, i=s.i+1, [a,c]=[0,1].map(j=>s.tip[j]+s.spin[1-j]);
  if(s.k===PRISM) return euler(a+Math.sin(s.clock*.7)*.03*w,c+s.face+s.clock*.10*w+s.turn,0);
  // The brilliant hardly sways: its fan of colours must hold together.
  const k=s.k===GLOSS?.2:1;
  return mul(euler(a,c+s.face,0),euler(b.rot[0]+s.nod+Math.sin(i*2.4+s.clock*.55*w)*.10*k,b.rot[1]+Math.sin(i*1.7+s.clock*.42*w)*.30*k+s.turn,b.rot[2]));
}
const bob=s=>add(s.at,[0,Math.sin(s.clock*.8+s.i)*.05*look.idle*s.sway,0]);
// What the eye sees of a crystal: the card stands at its middle, square to the line of sight.
function cardOf(C) { const w=sub(cam.eye,C), l=len(w), z=w.map(x=>x/l), x=nrm(cross([0,1,0],z)); return {Q:[...x,...cross(z,x),...z],l}; }
// By night the glass is lit less; the red of the tetrahedron, the darkest colour here, keeps more of its light.
const inkOf=b=>b===BODY[0]?inks(b.rgb,b.low,mix(.3,1.0,night),night*.62):inks(b.rgb,b.low,mix(.3,.4,night),night);
// So far off a crystal is gone in the haze; it comes out of it little by little.
const GONE=50, seen=s=>1-ss(40,GONE,len(sub(s.at,cam.eye)));
const pics=()=>({one:pic(),atlas:pic(true)});
// A picture takes two passes: a quick one, and one that refines it where facets meet. They fall on two frames,
// and the last finished picture stands in the room meanwhile; it turns so slowly that nobody can tell. On the way, or while
// it cracks, they are made in one frame: else it would go at half the beat of all the rest.
const hurry=s=>s===active&&(Math.abs(speed)>H*.02||s.crack>0||held$!=null);
// The cracked crystal turns into its shards while they have hardly parted: its picture fades over them.
const SWAP=.13;
function shoot(s) {
  if(s.t>=SWAP) { s.shot=s.half=null; return; }
  if(s.half) { const h=s.half; s.half=null; if(!anew&&!hurry(s)) { pass(s,h,1); return; } }
  const b=ready3(BODY[s.k]), glassy=s.k===PRISM, C=bob(s), {Q,l}=cardOf(C), u=cam.u/l, x=s.crack, B=x>0?cutFor(s):null, crack=!!B&&!intact(B,x)&&built_(['crack']);
  if(l<1.7 || l>GONE || dot(sub(C,cam.eye),cam.R.slice(6))>-.5) { s.shot=null; return; }
  // One that is not at hand is painted anew only when it is seen from another side than before, or now and then.
  const R=mul(trans(Q),s.R);
  if(s!==active&&s.shot&&!anew&&(frames+s.i*2)%12&&Math.abs(s.shot.l/l-1)<.02&&R.every((v,i)=>Math.abs(v-s.shot.R[i])<.006)) return;
  // The card is as wide as the crystal looks from here, whichever way it is turned.
  const r=glassy?1.31:1.08, reach=1.02*r/Math.sqrt(1-(r/l)**2), n=8*Math.round(clamp(reach*2*u*quality,24,Math.min(1500,cv.height*1.5))/8);
  const h={b,glassy,C,Q,l,x,B,crack,reach,n,T,step:still||n<(fine>1?300:120)?1:2,taps:still?8:(fine>1?5:fine?4:3)+(crack&&fine?2:0),R};
  pass(s,h,0);
  if(s.shot&&!anew&&!still&&!hurry(s)) s.half=h; else pass(s,h,1);
}
function pass(s,h,second) {
  const {b,glassy,B,crack,reach,n}=h, z=glassy?1:b.z, c1=crack?z:1, P=s.pics??=pics(), size=128*Math.ceil(n/128), o=second?P.atlas:P.one, c=second?1:h.step, A=size>o.w||size<o.w*.4?size:o.w;
  const glass=glassy?[.86,.95,.98].map((c,i)=>mix(c,[.16,.38,.44][i],night)):0, ink=glassy?inks(glass,lowOf(glass),mix(.5,.35,night),0):inkOf(b);
  o.size(A,A);
  into(o);
  lights[glassy?1:0].tex(1);
  gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.viewport(0,0,n/c,n/c);
  use(crack?'crack':b.part.length>1?'gem':'stone',{...ink,uD:h.l/z*c1,uOne:0,uLight:1,uGap:6,uLamps:7,uSheet:[n/c,n/c],uHalf:[reach/z*c1,reach/z*c1],uMid:[0,0,0],uStep:h.step,uTaps:second?h.taps:0,
    uReal:glassy?.5:0,uRim:b.rim,uDen:glassy?.5:b.den/c1,uClear:look.clear*(b.calm||1),uIn:B?0:.025,uEdge:B||b.one?0:1,uFuse:1,uSee:0});
  set(crack?breakAt(B,Math.min(1,h.x),h.T):body3(b,0));
  if(second) P.one.tex(0);
  set({uPut:[0,0,n/c,n/c],uTurn:h.R,uDisc:2});
  discs();
  if(second) { P.atlas.mip(); s.shot={C:h.C,Q:h.Q,R:h.R,l:h.l,reach,uv:n/A}; }
}
// In a flight the shards part before the eye, so that none of them ever covers the screen.
function aside(s,o,i) {
  if(parting<=0) return [0,0,0];
  const v=cam.R.slice(6).map(x=>-x), to=sub(add(s.at,o),cam.eye), l=dot(to,v), side=add(to,v,-l), L=Math.max(len(side),.05), room=(s.sim.radii[i]*1.25+1.5)*Math.exp(-((l/5)**2))*parting;
  return side.map(x=>x/L*(Math.hypot(L,room)-L));
}
function drawCrystal(s) {
  if(s.t>0 && built_(['shard']) && dot(sub(s.at,cam.eye),cam.R.slice(6))<2.5) {
    const b=BODY[s.k], glassy=s.k===PRISM, B=cutFor(s), {Q,l}=cardOf(s.at), Qt=trans(Q), F=s.sim.pose(s.t), M=F.map(f=>mul(Qt,f.R)), at=F.map((f,i)=>app(Qt,add(f.o,aside(s,f.o,i)))), z=glassy?1:b.z;
    const glass=glassy?[.86,.95,.98].map((c,i)=>mix(c,[.16,.38,.44][i],night)):0, ink=glassy?inks(glass,lowOf(glass),mix(.5,.35,night),0):inkOf(b);
    lights[glassy?1:0].tex(1);
    use('shard',{...air(),...ink,...cellsOf(B),uLight:1,uGap:6,uLamps:7,uTaps:fine>1?6:fine?3:1,uM:M.flat(),uC:at.flatMap((o,i)=>[...sub(o,app(M[i],B.cells[i].c)),1]),uCard:Q,uAt:s.at,uD:l,uDen:glassy?.5:b.den/z,uClear:look.clear*(b.calm||1),uReal:0,uFade:seen(s)});
    lights[2].tex(7);
    gl.bindVertexArray(B.vao);
    for(const i of at.map((_,i)=>i).sort((i,j)=>at[i][2]-at[j][2])) gl.drawArrays(gl.TRIANGLES,...B.run[i]);
    gl.bindVertexArray(null);
  }
  if(s.shot) {
    const {C,Q,reach,uv}=s.shot;
    if(s.t>0) gl.disable(gl.DEPTH_TEST);
    s.pics.atlas.tex(0);
    use('card',{...air(),uTex:0,uAt:C,uX:Q.slice(0,3).map(x=>x*reach),uY:Q.slice(3,6).map(x=>x*reach),uUv:[uv,uv],uFade:seen(s)*(1-ss(0,SWAP,s.t))});
    rect();
    gl.enable(gl.DEPTH_TEST);
  }
}
const air=()=>({uVP:cam.VP,uEye:cam.eye,uFog:.0125});

/* ---------- shards adrift ---------- */
// A break is worked out once, from the blow until the shards hang still, and kept as a film: so the scroll can run it
// both ways. Nothing falls: the shards push off from each other, turn, touch, and lose their speed little by little.
const RATE=60, LASTS=3.6;
const films=new Map(), tumble=s=>({...filmOf(s),R0:s.R});
function filmOf(s) {
  const B=cutFor(s);
  if(films.has(B)) return films.get(B);
  const rnd=random(s.i*97+s.way*13+5), hit=B.hit, n=B.n, bodies=B.cells.slice(0,n).map(c=>{
    const o=c.c, out=nrm(add(sub(o,hit.map(x=>x*.5)),[0,1,2].map(()=>(rnd()-.5)*.3))), small=1/(.35+c.r), v=2.5*(.45+.75*rnd())*small**.8;
    return {p:o,q:[0,0,0,1],v:out.map(x=>x*v),w:[0,1,2].map(()=>(rnd()-.5)*3.6*small**.7),r:c.r};
  });
  const film=[], h=1/RATE, keep=()=>film.push(Float32Array.from(bodies.flatMap(b=>[...b.p,...b.q])));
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
    }
    keep();
  }
  const made={radii:bodies.map(b=>b.r),pose(t) {
    const R0=this.R0;
    const x=clamp(t*RATE,0,film.length-1.001), i=x|0, f=x-i, A=film[i], C=film[i+1];
    return bodies.map((_,k)=>{ const o=k*7, q=[3,4,5,6].map(j=>A[o+j]*(1-f)+C[o+j]*f), l=Math.hypot(...q); return {o:app(R0,[0,1,2].map(j=>A[o+j]*(1-f)+C[o+j]*f)),R:mul(R0,matOf(q.map(x=>x/l)))}; });
  }};
  films.set(B,made);
  return made;
}

/* ---------- breaking ---------- */
// Every face that cracks is felt in the hand when it happens.
function touch(s) {
  if(s.crack===s.was) return;
  const B=cutFor(s), a=Math.min(1,s.was)*B.end, b=Math.min(1,s.crack)*B.end, passed=B.faces.filter(f=>f.t>a&&f.t<=b);
  if(passed.length) feel([['tick',.25+.1*Math.min(5,passed.length)]]);
  s.was=s.crack;
}
const built_=names=>built(names), hittable=s=>s.t<=0&&s.shot&&!s.own.mend&&built(['crack','shard']);
// What the hand has done to a crystal. Its shards hang for a while; then time runs back, and it is whole again.
function handed(s,dt) {
  const o=s.own;
  if(o.t>0) {
    if(o.back) { o.t=Math.max(0,o.t-dt*mix(1.1,4.2,ss(0,.9,o.t))); if(o.t<=0) { o.back=o.to=0; o.mend=1; } }
    else { o.t=still?LASTS:Math.min(LASTS+1.8,o.t+dt*mix(.42,1,ss(.02,.42,o.t))); if(o.t>=LASTS+1.8) { o.t=LASTS; o.back=1; } }
  } else if(o.mend) { o.crack=Math.max(0,o.crack-dt/.7); if(!o.crack) { o.mend=0; o.next=1; } }
  else {
    if(s.hold) { o.to=Math.min(1,o.to+dt/1.5); o.at=T; }
    // Left alone, the cracks close again.
    else if(T-o.at>(s.mode==='hold'?.5:6)) o.to=Math.max(0,o.to-dt/.9);
    const gap=o.to-o.crack;
    o.crack=still?o.to:o.crack+clamp(gap,-dt/.9,dt*1.9);
    if(o.crack>=1&&built(['shard'])) { o.t=.004; s.hold=0; }
  }
}
function live(s,dt,scrub) {
  ready3(BODY[s.k]); // here, not while the picture is being drawn: it draws charts of its own
  const whole=s.crack<=0&&s.t<=0;
  if(whole) s.clock+=dt;
  s.sway=ease(s.sway,whole?1:0,dt*(whole?1.5:7));
  const p=project(s.at), r=cam.u/d/Math.max(.5,len(sub(cam.eye,s.at))), x=(mouse[0]-p[0])/r, y=(p[1]-mouse[1])/r, f=Math.exp(-(x*x+y*y)*.5)*(T-mouseAt<3);
  s.on=[p[0],p[1],r];
  if(s.crack<=0) spring(s,[-y*f*.3-(s.jolt?.[1]||0),x*f*.3+(s.jolt?.[0]||0),0,0,0],dt);
  if(s.jolt) { s.jolt=s.jolt.map(v=>v*Math.exp(-dt*9)); if(Math.abs(s.jolt[0])+Math.abs(s.jolt[1])<.01) s.jolt=null; }
  // From the first crack on the crystal hangs still: its shards must fly out of the very place where it was.
  if(whole||!s.R) s.R=lie(s);
  handed(s,dt);
  const o=s.own, before=s.t;
  s.crack=Math.max(o.crack,scrub[0]);
  s.t=Math.max(o.t,scrub[1]);
  if(s.t>0&&!s.sim) { if(built(['shard'])) s.sim=tumble(s); else s.t=0; }
  if(s.t>0&&before<=0&&s.t<1) feel([['thud',1],['click',.8,12],['tick',.6,45],['tick',.45,60],['low',.4,80],['low',.25,110]],4);
  if(s.crack<=0) { s.sim=null; if(o.next) { o.next=0; s.way=(s.way+1)%WAYS; } }
  if(s.t<=LASTS) touch(s);
}
function strike(s,x,y) {
  if(!hittable(s)) return;
  s.jolt=[(x-s.on[0])/s.on[2]*1.4,(s.on[1]-y)/s.on[2]*1.4];
  const o=s.own;
  o.at=T;
  o.to=s.mode==='tap'||s.mode==='whole'?1:s.mode==='hold'?Math.min(1,o.crack+.45):o.to>.6?1:o.to+.34;
}

/* ---------- one ray, split by the glass ---------- */
// Left alone, the ray comes from where all its colours leave the stone side by side, as one fan.
const rest={off:.3,a:null,to:2.3,next:0,worth:[]}, FIRST_=1.7, STEP_=.045, TRIES=31;
function resting(s,P) {
  // The stone turns slowly, so two directions are tried in a frame, one after another.
  {
    const bend=(m,n,q)=>{ const c=-dot(m,n), k=1-q*q*(1-c*c); return k<0?null:m.map((x,i)=>q*x+(q*c-Math.sqrt(k))*n[i]); };
    const fan=a=>{
      const far=[Math.cos(a)*9,Math.sin(a)*9,0], v=nrm(sub([-Math.sin(a)*rest.off,Math.cos(a)*rest.off,.04],far)), out=[];
      let t0=-1e9, n=null;
      for(const p of P) { const k=dot(p,v); if(k<-1e-9) { const t=(p[3]-dot(p,far))/k; if(t>t0) { t0=t; n=p; } } }
      for(let i=0;i<9;i++) {
        const ior=look.ior+look.disp*(i/4-1)*3.2;
        let p=add(far,v,t0), m=bend(v,n,1/ior), e=1, best=[0,0];
        for(let j=0;j<7&&m&&e>.03;j++) {
          let t=1e9, q=null;
          for(const l of P) { const c=dot(l,m); if(c>1e-6) { const x=(l[3]-dot(l,p))/c; if(x>1e-5&&x<t) { t=x; q=l; } } }
          if(!q) break;
          const o=bend(m,q.slice(0,3).map(x=>-x),ior), r0=((ior-1)/(ior+1))**2, g=o?r0+(1-r0)*(1-clamp(dot(o,q),0,1))**5:1;
          if(o&&e*(1-g)>best[0]) best=[e*(1-g),Math.atan2(o[1],o[0])];
          e*=g; const c=dot(m,q); p=add(p,m,t); m=m.map((x,k)=>x-2*c*q[k]);
        }
        out.push(best);
      }
      const turn=out.slice(1).map((o,i)=>Math.atan2(Math.sin(o[1]-out[i][1]),Math.cos(o[1]-out[i][1]))), sum=turn.reduce((a,b)=>a+b,0), jump=Math.max(...turn.map(Math.abs)), one=turn.every(x=>x*sum>=0);
      return Math.min(...out.map(o=>o[0]))*(one&&jump<.16?1:.1)*Math.min(1,Math.abs(sum)/.22)*(out.every(o=>Math.sin(o[1])<-.05)?1:.1);
    };
    for(let i=rest.a===null?TRIES:2;i--;) { rest.next=(rest.next+1)%TRIES; rest.worth[rest.next]=fan(FIRST_+rest.next*STEP_); }
    let best=-1;
    if(rest.a===null||!rest.next) for(let i=1;i<TRIES-1;i++) {
      const a=FIRST_+i*STEP_, w=(rest.worth[i]+rest.worth[i-1]+rest.worth[i+1])*(rest.a===null?1:1.25-.5*Math.min(1,Math.abs(a-rest.to)));
      if(w>best) { best=w; rest.to=a; }
    }
    rest.a??=rest.to;
  }
  return rest.a+=clamp(rest.to-rest.a,-.006,.006);
}
// The planes of the brilliant and nine colours on their way through them: the law of refraction and Fresnel's share, as in the tracer.
function rayThrough(s) {
  const b=BODY[s.k], {Q}=cardOf(s.at), R=mul(trans(Q),s.R), P=b.p.map(p=>[...app(R,p),p[3]*b.big*b.z]), seg=[], tone=[], w=Math.max(1.2,cv.height/700);
  const flat=p=>{ const q=add(s.at,app(Q,p)), c=[0,1,2,3].map(i=>cam.VP[i]*q[0]+cam.VP[4+i]*q[1]+cam.VP[8+i]*q[2]+cam.VP[12+i]), k=Math.max(c[3],.2); return [(c[0]/k*.5+.5)*cv.width,(c[1]/k*.5+.5)*cv.height]; };
  const put=(a,b,c,k,wd=w)=>{ if(k>.004) { seg.push(...flat(a),...flat(b)); tone.push(...c.map(x=>x*k),wd); } };
  const idle=T-mouseAt>5||mouse[0]<0||held$!=null, a=idle?resting(s,P)+Math.sin(T*.23)*.04:Math.atan2(s.on[1]-mouse[1],mouse[0]-s.on[0]), far=[Math.cos(a)*9,Math.sin(a)*9,0], off=idle?rest.off:.24*Math.sin(T*.31*look.idle+1), v=nrm(sub([-Math.sin(a)*off,Math.cos(a)*off,.04],far));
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
let parting=0; // how far a flight has begun
const lean=[0,0], leanTo=[0,0], hand=[0,0];
// A phone is a window: turn it, and the eye looks round the crystal. Gravity tells how it is held; it knows no jumps where
// the angles of the sensor have them. The rest position gives way only when the phone is turned farther than the window goes.
{
  const REACHES=.42; let rest=null;
  addEventListener('deviceorientation',e=>{
    if(e.beta===null||e.gamma===null||still) return;
    const b=e.beta*Math.PI/180, g=e.gamma*Math.PI/180, x=Math.cos(b)*Math.sin(g), y=Math.sin(b), z=Math.cos(b)*Math.cos(g), now=[Math.asin(clamp(x,-1,1)),Math.atan2(y,Math.hypot(x*.5,z)*Math.sign(z||1))];
    const turn=(screen.orientation?.angle??window.orientation??0)*Math.PI/180, c=Math.cos(turn), s=Math.sin(turn);
    if(!rest||rest.turn!==turn) rest=Object.assign([...now],{turn});
    const off=now.map((v,i)=>{ let k=v-rest[i]; if(k>Math.PI) k-=2*Math.PI; if(k<-Math.PI) k+=2*Math.PI; const over=k-clamp(k,-REACHES,REACHES); rest[i]+=over; return (k-over)/REACHES; });
    hand[0]=-(off[0]*c+off[1]*s); hand[1]=-(off[1]*c-off[0]*s);
    moved=2;
  });
}
const project=p=>{ const c=[0,1,3].map(i=>cam.VP[i]*p[0]+cam.VP[4+i]*p[1]+cam.VP[8+i]*p[2]+cam.VP[12+i]); return c[2]<.1?[-1e4,-1e4]:[(c[0]/c[2]*.5+.5)*W,(.5-c[1]/c[2]*.5)*H]; };
// Where the eye stands in a chapter: round the crystal by `a`, `e` above its middle, at distance D. It stands so near that the
// crystal fills the narrower side of the screen, and steps back before the shards.
const TURNS=[[-.30,.20],[.70,.30],[-.35,-.80],[.80,.30],[-.34,.34],[-.10,.30]]; // chosen so that the crystals beyond keep clear of the controls
function stand(i,q) {
  const s=stones[i], x=clamp(q,0,1), A=W/H, fill=mix(.86,.74,ss(.5,.95,A)), high=Math.tan((wide?33:45)*deg/2), near=1.08/(fill*high*Math.min(1,A));
  const way=(a,e,k)=>{
    const z=[Math.sin(s.face+a)*Math.cos(e),Math.sin(e),Math.cos(s.face+a)*Math.cos(e)], right=nrm(cross([0,1,0],z)), up=cross(z,right);
    let D=near*k, m=s.at;
    if(s.t>0&&s.sim) {
      // Shards: aim at the middle of what is seen of them, and stand as far off as it takes to see them all, within reason.
      const P=s.sim.pose(s.t).map((f,i)=>[dot(f.o,right),dot(f.o,up),dot(f.o,z),s.sim.radii[i]*.85]), soft=ss(0,.45,s.t);
      let c=[0,0], far=D;
      for(let n=0;n<3;n++) {
        const side=j=>{ let lo=9, hi=-9; for(const p of P) { const l=Math.max(1.5,far-p[2]); lo=Math.min(lo,(p[j]-c[j]-p[3])/l); hi=Math.max(hi,(p[j]-c[j]+p[3])/l); } return [(hi+lo)/2,(hi-lo)/2]; }, X=side(0), Y=side(1);
        c=[c[0]+X[0]*far,c[1]+Y[0]*far];
        far=clamp(far*Math.max(X[1]/(high*A*.95),Y[1]/(high*.92)),D,D*2.1);
      }
      D=mix(D,far,soft); m=add(add(s.at,right,c[0]*soft),up,c[1]*soft);
    }
    return {eye:add(m,z,D),look:m};
  };
  if(s.mode==='whole') return way(mix(-1.15,.42,ss(0,.92,x)),mix(.46,.32,ss(.1,.9,x)),1.12);
  return way(mix(...TURNS[i],ss(0,1,x)),mix(.13,.33,x),s.k===GLOSS?1.1:1);
}
function fly() {
  let i=clamp(chapters.findLastIndex(c=>pos>=c.top),0,6), q=at(chapters[i]);
  const c=chapters[i], n=chapters[i+1], room=1.25*H/c.h; // the flight to the next one takes a little more than a screen
  const A=stand(i,n?q/(1-room*.55):q), t=n?ss(1-room*.8,1,q):0;
  let eye=A.eye, eyeTo=A.look;
  if(t>0) {
    const B=stand(i+1,0), S=stones[i], broken=S.t>0, side=B.look[0]>=S.at[0]?1:-1, near=ss(0,.30,t)*Math.exp(-(((mix(A.eye[2],B.eye[2],t)-S.at[2])/3.6)**2));
    // Past a whole crystal on the side of the next one, but right through the cloud of a broken one.
    eye=blend(A.eye,B.eye,t);
    const off=eye[0]-S.at[0], want=side*(broken?.35:2.5);
    eye=add(eye,[(want-off)*near,(S.at[1]+(broken?.15:.7)-eye[1])*near,0]);
    eyeTo=blend(A.look,B.look,ss(.0,.40,t));
  }
  // The page opens with a flight up to the first crystal.
  if(opening<1) eye=blend([.6,2.6,17],eye,1-(1-opening)**4);
  active=stones[t>.24?i+1:i]; // the next one lights the way
  cam.eye=add(eye,cam.R.slice(0,3),lean[0]*.55+tilt[0]*1.5);
  cam.eye[1]-=lean[1]*.30+tilt[1]*1.0;
  cam.look=eyeTo;
  cam.fov=(wide?33:45)*deg;
  aimCamera(cv.width/cv.height);
  const f=len(sub(cam.eye,active.at));
  parting=ss(0,.12,t);
  cam.focus=mix(cam.focus,f,anew?1:.14);
  cam.u=cam.f*cv.height*quality/2;
  return t;
}
// How far the scroll has cracked a crystal, and how long its shards have been on their way: whole for half a screen, broken
// within the next half, and well apart before the camera sets off.
function scrub(s) {
  const c=chapters[s.i];
  if(s.mode==='whole') { const q=at(c), t=1-clamp((q-.06)/.52,0,1); return q<-.45?[1,1.21]:[t>0?1:1-ss(0,1,clamp((q-.58)/.26,0,1)),t>0?.01+1.2*t**1.5:0]; }
  const x=(pos-c.top)/H-(s.i?0:.05), u=clamp((x-.95)/.95,0,1);
  return [clamp((x-.42)/.5,0,1),u>0?.02+2.5*u**1.35:0];
}

/* ---------- the frame ---------- */
const scene=sheet(false,true), clean=sheet(true), behind=sheet(), lens=sheet(), glow=[...Array(5)].map(()=>sheet(false,false,true)), mist=pic(true), poolMap=sheet(true);
let opening=1, prepared=false, lit=null, baking=3, frames=0, rush=0, poolKey='', focusStone=null, glowing=1;
const dark=()=>root.dataset.night!==undefined, now$=()=>dark()?22.5:clock();
// The light is that of the visitor's own hour; for the ray night falls, and the prism has a sunrise.
function hourNow() { const h=now$(), ray=chapters.at(-2), end=chapters.at(-1); return h+((23-h)%24+24)%24*ss(-.35,.06,at(ray))+8.3*ss(.0,.72,at(end)); }
// The light of the active crystal on the wall behind it.
function castLight(s) {
  const whole=s.k===GLOSS&&s.crack<=0, B=whole?GLOW??=breakUpBrilliant():cutFor(s);
  if(!built([s.t>0&&s.sim?'suns':'sun'])) return false;
  const side=fine>1?512:256;
  poolMap.size(side,side);
  into(poolMap,true);
  gl.clearColor(0,0,0,0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  const b=BODY[s.k], glassy=s.k>=PRISM, n=fine>1?(glassy?112:96):(glassy?56:48), over=fine>1?1.6:1.5, tint=glassy?[1,1,1]:b.rgb.map(c=>.12+c/Math.max(...b.rgb)*1.05), F=s.t>0&&s.sim?s.sim.pose(s.t):null, C=B.cells.slice(0,B.n);
  gl.blendFunc(gl.ONE,gl.ONE);
  gl.bindVertexArray(bare);
  use(F?'suns':'sun',{...cellsOf(B),...(F?{uBall:F.flatMap((f,i)=>[...f.o,C[i].r]),uM:F.flatMap(f=>f.R),uC:F.flatMap((f,i)=>[...sub(f.o,app(f.R,C[i].c)),0]),uWhole:0}:breakAt(B,Math.min(1,s.crack))),
    uR:F?I3:s.R,uRays:n,uLit:(glassy?1.8:2.0)/over**2,uPx:side/SPAN*17.6*over/n,uTint:tint,uSunC:sky.col,uStand:[0,0,2/SPAN,STAND]});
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
  use('walls',{...air(),uRight:cam.R.slice(0,3).map(x=>x*k*cv.width/cv.height),uUp:cam.R.slice(3,6).map(x=>x*k),uBack:cam.R.slice(6),uRoom:near.flat(),uHere:near.flatMap(r=>{ const a=.5257, b=.8507, [x,y0,z0]=sub(cam.eye,r), c=Math.cos(.5), n=Math.sin(.5), y=y0*c+z0*n, z=z0*c-y0*n; return [a*y+b*z,a*x+b*y,b*x+a*z,-a*y+b*z,-a*x+b*y,b*x-a*z]; }),uSize:ROOM,uPool:10,uPoolAt:[...s.at,STAND],uPoolK:glowing,uLampAt:s.at,uLampC:c.map(x=>x*glowing*mix(.10,.72,night))});
  rect();
}
function paint(dt) {
  T+=dt; frames++;
  // It waits, still far off, until the rest of the work is done: whatever stumbles then, nobody sees.
  if(opening<1&&(prepared||scrollY>H*.2)) opening=scrollY>H*.5?1:Math.min(1,opening+dt/3.0);
  const goal=follow(dt);
  rush=mix(rush,still?0:clamp(Math.abs(speed)/H*.4,0,1),1-Math.exp(-dt*6));
  for(const i of [0,1]) { lean[i]=ease(lean[i],still?0:leanTo[i],dt*2.4); tilt[i]+=(hand[i]-tilt[i])*(1-Math.exp(-dt*14)); if(held$==null) { turnBy(i,vel[i]*dt*60); vel[i]*=Math.exp(-dt*2.4); if(Math.abs(vel[i])<2e-4) vel[i]=0; } }
  if(held$==null) for(const s of stones) if(s.crack<=0&&s.t<=0) s.spin[1]*=Math.exp(-dt*.8);
  const h=hourNow()%24;
  if(Math.abs(h-sky.hour)>1/60) setSky(h);
  shared={uNight:night,uDusk:sky.dusk,uSun:sky.dir,uWin:sky.win,uSunC:sky.col,uLook:[look.ior,look.disp,look.dens],uR0:((look.ior-1)/(look.ior+1))**2,uN2:look.ior**2,uW0:Math.sqrt(look.ior**2-1),uTime:T,uVn:4};
  // The light the glass gathers is painted anew when the hour has moved on: one of its three pictures in a frame, or all of them while the hour runs with the scroll.
  const bake=i=>{ use('light',{uStars:look.stars,uReal:[0,.45,-1][i]}); lights[i].draw(); };
  if(lit===null) { gaps.size(256,256); into(gaps); use('thin'); rect(); [0,1,2].forEach(bake); lit=sky.hour; }
  else {
    if(baking>=3&&Math.abs(lit-sky.hour)>1/60) { lit=sky.hour; baking=0; }
    for(let n=pos===goal?1:3;n--&&baking<3;) bake(baking++);
  }
  gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_3D,vnTex);
  lights[2].tex(7); gaps.tex(6);
  panels();
  fly();
  const near=stones.filter(s=>s===active||s===focusStone||len(sub(s.at,cam.eye))<GONE);
  for(const s of near) live(s,dt,scrub(s));
  gl.disable(gl.DEPTH_TEST);
  for(const s of near) shoot(s);
  // Which wall is lit: the one behind the active crystal. From crystal to crystal the light goes out and comes up again.
  const leaves=focusStone&&focusStone!==active;
  glowing=anew||still?1:clamp(glowing+dt*(leaves?-4.5:3),0,1);
  const lamp=leaves&&glowing>0&&!anew&&!still?focusStone:active, key=[lamp.i,sky.hour,lamp.crack.toFixed(4),lamp.t.toFixed(4),lamp.R?.map(x=>x.toFixed(4))]+'';
  if(key!==poolKey&&(anew||focusStone!==lamp||lamp.crack>0||pos!==goal||frames%2===0)) { if(castLight(lamp)) poolKey=key; }
  poolMap.w&&poolMap.tex(10);

  const w=Math.round(cv.width*quality), v=Math.round(cv.height*quality), order=near.sort((a,b)=>len(sub(b.at,cam.eye))-len(sub(a.at,cam.eye)));
  gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.BLEND);
  // The far walls are a little out of focus: half the size is enough for them.
  behind.size(w+1>>1,v+1>>1); into(behind); depth(false,false); walls();
  scene.size(w,v); clean.size(w,v);
  many.size(w,v,4);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,null);
  gl.bindFramebuffer(gl.FRAMEBUFFER,many.f);
  gl.viewport(0,0,w,v);
  depth(true,true);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  depth(false,false); behind.tex(0); use('half',{uTex:0}); rect(); depth(true,true);
  gl.enable(gl.BLEND);
  for(const s of order) drawCrystal(s);
  depth(true,false);
  gl.blendFunc(gl.ONE,gl.ONE);
  use('dust',{...air(),uPxH:v,uFocus:cam.focus,uBox:[22,14,30]});
  rect(160);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  resolve(scene,fine>1);
  depth(false,false);
  gl.disable(gl.BLEND);
  into(clean); scene.tex(0); use('even',{uTex:0}); rect();
  clean.smooth(fine>1);

  if(fine>1) {
    lens.size(Math.ceil(w/2),Math.ceil(v/2));
    into(lens);
    clean.mip(); clean.tex(0); scene.tex(3,true);
    use('lens',{uTex:0,uDepth:3,uNear:[NEAR,FAR],uFocus:[Math.min(cam.focus-1.8,3.4),cam.focus+1.6],uOpen:1.5});
    rect();
  }
  let from=clean;
  const spill=glow.slice(0,fine>1?5:4), k0=fine>1?1:2;
  spill.forEach((g,i)=>{ g.size(Math.max(2,w>>i+k0),Math.max(2,v>>i+k0)); into(g); from.tex(0); use('spill',{uTex:0,uStage:i?1:0}); rect(); from=g; });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE);
  for(let i=spill.length-1;i>0;i--) { into(spill[i-1],true); spill[i].tex(0); use('spill',{uTex:0,uStage:2}); rect(); }
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  // The finished picture goes to the screen, and small and coarse to the plates, which are frosted.
  const develop=o=>{ into(o); clean.tex(0); if(fine>1) lens.tex(2); glow[0].tex(3); use('film',{uTex:0,uLens:2,uGlow:3,uRush:rush,uPlain:o||w===cv.width&&fine<2?2:fine<2?1:0}); rect(); };
  mist.size(cv.width>>2,cv.height>>2);
  develop(mist);
  mist.mip();
  develop(null);
  // The ray is drawn over the finished picture, sharp as light is, and only once nothing hangs before the crystal.
  const ray=active.k===GLOSS&&active.shot?night*(1-ss(.1,.8,active.crack))*(1-ss(8.5,11,len(sub(cam.eye,active.at)))):0;
  if(ray>.02&&built(['beam'])) {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE,gl.ONE);
    const {seg,tone}=rayThrough(active), n=seg.length/4;
    use('beam',{uRes:[cv.width,cv.height]});
    for(let i=0;i<n;i+=64) { set({uSeg:seg.slice(i*4,(i+64)*4),uTone:tone.slice(i*4,(i+64)*4).map((x,j)=>j%4<3?x*ray:x)}); rect(Math.min(64,n-i)); }
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  }
  drawPlates(dt);
  anew=false;
}
function panels() {
  const id=chapters[Math.max(0,chapters.findLastIndex(c=>at(c)>-.06))].id;
  if(root.dataset.at!==id) {
    root.dataset.at=id;
    all('.rail a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  }
  one$('.rail i').style.top=clamp(pos/Math.max(1,root.scrollHeight-innerHeight),0,1)*100+'%';
}
function drawPlates(dt) {
  const list=[];
  for(const p of plates) {
    const diamond=p.el.matches('.gem'), b=p.el.getBoundingClientRect();
    if(!b.width) continue;
    if(p.hold?.[2]&&T>p.until) p.hold=null;
    const [x,y]=p.hold||[0,0];
    spring(p,p.hold?[-y*.34,x*.26,12]:[0,0,0],dt);
    list.push([p,b,diamond]);
  }
  into(null,true);
  mist.tex(0);
  lights[0].tex(1);
  use('glass',{uTex:0,uLight:1,uLamps:7,uLean:lean,uRes:[W,H],uPx:d,uText:2});
  for(const [p,b,diamond] of list) {
    const small=Math.min(b.width,b.height)/2;
    p.pic.tex(2);
    set({uUi:[look.lens,look.frost-1.4,diamond?small:Math.min(look.cut,small),Math.min(look.rim,small*(diamond?.62:.48))],uBox:[b.x+b.width/2,b.y+b.height/2,b.width/2,b.height/2],uR:euler(p.tip[0],p.tip[1],0),uSink:p.tip[2],uCut:p.cut,uShow:1});
    rect();
  }
}

/* ---------- hands ---------- */
const area=$('stage'), swipe={from:null,last:null}, under=(x,y)=>active.on&&Math.hypot(active.on[0]-x,active.on[1]-y)<active.on[2]*1.15?active:null;
addEventListener('pointermove',e=>{
  mouse=[e.clientX,e.clientY]; mouseAt=T; moved=2;
  // A finger scrolls, it does not look round: only a mouse moves the eye.
  if(e.pointerType==='mouse') { leanTo[0]=(e.clientX/W-.5)*2; leanTo[1]=(e.clientY/H-.5)*2; }
  if(held$===null) area.style.cursor=under(...mouse)?'grab':'';
  if(held$!==e.pointerId||stones.some(s=>s.hold)) return;
  const k=e.pointerType==='mouse'?[1,1]:[1,0];
  [0,1].forEach(i=>{ vel[i]=(mouse[i]-swipe.last[i])/Math.min(W,H)*2.6*k[i]; turnBy(i,vel[i]); });
  swipe.last=mouse;
},{passive:true});
area.addEventListener('pointerdown',e=>{
  mouse=[e.clientX,e.clientY]; mouseAt=T; moved=2;
  swipe.from=[...mouse,e.timeStamp];
  swipe.last=[...mouse];
  held$=e.pointerId;
  vel.fill(0);
  const s=under(...mouse);
  if(s?.mode==='hold'&&hittable(s)) s.hold=1;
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
  b.addEventListener('keydown',e=>{ if(s.mode==='hold'&&(e.key===' '||e.key==='Enter')) { e.preventDefault(); if(hittable(s)) s.hold=1; } });
  b.addEventListener('keyup',release);
});

/* ---------- the address, the rail ---------- */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||!chapter[a.hash.slice(1)]) return;
  e.preventDefault();
  go(a.hash.slice(1));
  history.replaceState(history.state,'',a.hash==='#top'?location.pathname:a.hash);
});
document.addEventListener('focusin',e=>{ const c=e.target.closest('main > section'); if(c&&root.dataset.at!==c.id&&e.target.matches(':focus-visible')) go(c.id,'instant'); });
{
  const rail=one$('.rail'), slide=e=>(still?jump:travel)(clamp((e.clientY-rail.getBoundingClientRect().y)/rail.clientHeight,0,1)*last_());
  let on=false;
  rail.onpointerdown=e=>{ if(e.target.closest('a')) return; on=true; rail.setPointerCapture(e.pointerId); slide(e); };
  rail.onpointermove=e=>{ if(on) slide(e); };
  rail.onpointerup=rail.onpointercancel=()=>{ on=false; };
}

/* ---------- start ---------- */
const FIRST=['chart','scar','light','thin','walls','card','stone','copy','half','even','lens','spill','film','dust','glass','sun'], REST=['crack','shard','suns','beam'], jobs=[];
let last=0, calm=0, before=null, stuck=false, roof=9, roofAt=-99, patience=15, hush=0;
const times=[], began=performance.now();
let warm=false;
// Work that can wait is done when the page rests, one piece at a time.
function work(raw) {
  // All of it is done before the first flight, while the eye still hovers far off: later every piece of it would be a stumble.
  if(!prepared) {
    const ready=built([...FIRST,...REST]), t=performance.now();
    if(ready&&!warm) { REST.forEach(program); warm=true; }
    while(jobs.length&&performance.now()-t<30) jobs.shift()();
    if(ready&&!jobs.length||t-began>5000) prepared=true;
    return true;
  }
  if(!jobs.length||rush>.03||raw>.05||frames%30||stones.some(s=>s.hold||s.own.to&&s.own.t<=0)) return false;
  jobs.shift()();
  return true;
}
// The usual time of a frame decides how fine the picture is: the middle one of forty, so that a hitch of the browser does not
// pass for a slow device. If a coarser picture is not faster, the device keeps a slower beat of its own (a power saver does),
// and nothing is taken away for nothing.
const grade=()=>fine+quality, LEAST=.62;
function govern(raw) {
  if(raw>.4||hush>0||opening<1) { hush--; return; }
  if(times.push(raw*1000)<40) return;
  const ms=times.sort((a,b)=>a-b)[20];
  times.length=0;
  if(T-roofAt>patience) roof=9;
  if(ms>20.5) {
    calm=0;
    if(before&&ms>before.ms*.95) { [fine,quality]=before.was; before=null; stuck=true; anew=true; }
    if(stuck) return;
    before={ms,was:[fine,quality]}; roof=grade(); if(T-roofAt<patience+9) patience=Math.min(600,patience*4); roofAt=T;
    if(fine>1) fine=1; else if(quality>LEAST) quality=Math.max(LEAST,quality*clamp(Math.sqrt(16/ms),.72,.93)); else if(fine) fine=0; else return;
    hush=8;
  } else {
    before=null; stuck=false;
    // Smooth for two seconds: a finer picture, but for a while not one that was too slow, and after every try for longer.
    if((calm+=ms*40)>1800) { const up=Math.min(1,quality*1.15), next=quality<1?[fine,up]:fine<1?[1,1]:[fine,1]; calm=0; if(next[0]+next[1]<roof-.01&&next[0]+next[1]>grade()) { [fine,quality]=next; hush=8; } }
  }
}
function frame(t) {
  requestAnimationFrame(frame);
  const raw=(t-last)/1000||.016;
  last=t;
  if(still&&!anew&&moved<=0&&scrollY===pos&&stones.every(s=>!s.hold&&!s.own.to&&!s.own.mend&&s.own.t<=0)) return;
  moved--;
  paint(Math.min(raw,.05));
  if(work(raw)) hush=2; else govern(raw);
}
let started=false;
function begin() {
  if(!built(FIRST)) { requestAnimationFrame(begin); return; }
  measureAll();
  start();
}
function start() {
  if(started) return;
  started=true;
  const id=location.hash.slice(1);
  if(chapter[id]&&!scrollY) go(id,'instant');
  pos=wasAt=scrollY;
  if(!still&&scrollY<H*.2) opening=0;
  aimCamera(1);
  load(REST);
  cutFor(stones[0]);
  jobs.push(...stones.flatMap(s=>[()=>{ ready3(BODY[s.k]); cutFor(s); if(s.k===GLOSS) GLOW??=breakUpBrilliant(); },()=>filmOf(s)]),...stones.filter(s=>s.k!==PRISM).flatMap(s=>[1,2,3].map(w=>()=>cutOf(measure(BODY[s.k]),w))));
  requestAnimationFrame(t=>{ last=t; frame(t); root.classList.add('lit'); });
  new ResizeObserver(measureAll).observe(cv);
  new ResizeObserver(measureAll).observe(one$('main'));
}
load(FIRST);
setSky(now$());
begin();
}
