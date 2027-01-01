// A linguist at work, set in abalone-shell pieces: a figure at a desk between an English and a Korean sentence tree.
// Plain WebGL2, no library. Scene units are pixels at full size; the origin is the middle of the desk's back edge, y down.
window.Nacre=(()=>{const cv=document.getElementById('nacre'),gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
if(!gl){document.documentElement.classList.add('noGl');return null}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---------- the drawing: [group, colour or [top,bottom], path]. Groups: 0 desk, 1 body, 2 head, 3 left hand, 4 writing hand
const P=s=>new Path2D(s),E=(x,y,a,b,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
const FIG=[
[0,['#2f2a63','#4a3f9a'],P('M-352-158L-206-142L-192 10L-330 10Z')],[0,['#8fd6f2','#b7a3f0'],P('M-341-147L-216-133L-204-2L-322-2Z')],[0,'#2a2455',P('M-345 4L-180 4L-168 18L-352 18Z')],
[0,'#e2588c',P('M196-22H352V8H196Z')],[0,'#f0b53a',P('M208-50H338V-22H208Z')],[0,'#7a54d8',P('M200-80H346V-50H200Z')],[0,'#10a39b',P('M214-106H330V-80H214Z')],[0,['#ff9f8d','#ef6f86'],P('M244-158H296V-106H244Z')],
[1,['#3a78e6','#6a49d2'],P('M-34-250C-80-240-128-226-146-196C-166-150-186-90-196-34C-198-6-176 8-150 8L150 8C176 8 198-6 196-34C186-90 166-150 146-196C128-226 80-240 34-250Z')],
[1,['#2c5cc4','#4f35ac'],P('M-112-150C-124-110-128-80-122-44L-58-10L-70 8L-150 8C-176 8-198-6-196-34C-192-60-186-86-178-112Z')],[1,['#2c5cc4','#4f35ac'],P('M112-150C124-110 128-80 122-44L58-10L70 8L150 8C176 8 198-6 196-34C192-60 186-86 178-112Z')],
[1,'#ffffff',P('M-36-252L0-150L36-252Z')],[1,'#e2487f',P('M-11-226L11-226L15-206L9-194L20-120L0-96L-20-120L-9-194L-15-206Z')],
[2,'#eeaa92',P('M-27-296H27V-246L0-222L-27-246Z')],
[2,'#f3b59e',E(-66,-334,12,20)],[2,'#f3b59e',E(66,-334,12,20)],[2,['#ffdcc8','#fcc5ae'],P('M-63-372C-65-320-58-284-32-264C-14-252 14-252 32-264C58-284 65-320 63-372C50-418-50-418-63-372Z')],
[2,['#1c1838','#3a3178'],P('M-73-334C-96-400-70-450-10-456C58-462 98-416 73-334C69-346 66-356 61-364C44-352 10-356-14-382C-20-364-40-352-58-352C-65-348-70-342-73-334Z')],
[0,['#37b9c4','#3d86e2'],P('M-420 8H420L482 62H-482Z')],[0,['#2b62c8','#5a3fbe'],P('M-482 62H482V86H-482Z')],
[0,'#ffffff',P('M-104 16H104L132 54H-132Z')],
[3,'#ffd0bb',E(-62,14,31,17,.2)],[4,'#ffd0bb',E(56,12,31,18,-.35)]];
// strokes: [group, colour, width, height above the surface, points]
const arc=(x,y,a,b,f,t,n=10)=>Array.from({length:n+1},(_,i)=>{const k=f+(t-f)*i/n;return[x+Math.cos(k)*a,y+Math.sin(k)*b]});
const INK='#1c1630',LINE=[
[2,INK,6,3,arc(-29,-328,22,18,0,6.2832,18)],[2,INK,6,3,arc(29,-328,22,18,0,6.2832,18)],[2,INK,6,3,[[-8,-331],[8,-331]]],[2,INK,5,3,[[-51,-332],[-64,-338]]],[2,INK,5,3,[[51,-332],[64,-338]]],
[2,INK,6,2,arc(-29,-331,10,8,.25,2.9,5)],[2,INK,6,2,arc(29,-331,10,8,.25,2.9,5)],[2,'#2a2350',6,2,arc(-29,-348,21,9,3.7,5.7,5)],[2,'#2a2350',6,2,arc(29,-348,21,9,3.7,5.7,5)],
[2,'#e0957e',5,2,[[2,-318],[6,-303],[-3,-301]]],[2,'#c8506a',6,2,arc(0,-290,16,9,.35,2.8,6)],
[1,'#cfe0ff',5,2,[[-38,-248],[-54,-206],[-4,-96]]],[1,'#cfe0ff',5,2,[[38,-248],[54,-206],[4,-96]]],
[1,'#272a78',4,3,[[-112,-158],[-122,-60],[-60,-14]]],[1,'#272a78',4,3,[[112,-158],[122,-60],[60,-14]]],[0,'#b9aee0',4,2,[[0,16],[0,54]]],...[24,33,42].flatMap(y=>[[0,'#a99fd0',3,2,[[-88-(y-16)*.6,y],[-16,y]]]]),[0,'#e2487f',3,2,[[18,24],[40,24]]],
[4,INK,7,9,[[66,20],[98,-58]]],[4,'#e2487f',8,9,[[92,-44],[101,-66]]],
...Array.from({length:15},(_,i)=>{const x=-322+i*7.2,h=6+34*Math.abs(Math.sin(i*1.9)*Math.sin(i*.55+.4)),y=-72+i*.8;return[0,'#ffffff',4,2,[[x,y-h],[x,y+h]]]})];
// trees: label, x, y, parent index. Categories carry white letters, words dark ones.
const EN=[['S',-470,-424,-1],['NP',-588,-346,0],['VP',-400,-346,0],['V',-470,-268,2],['NP',-338,-268,2],['Linguists',-588,-186,1],['study',-470,-186,3],['language',-346,-186,4]];
const KO=[['S',462,-424,-1],['NP',336,-346,0],['VP',542,-346,0],['NP',470,-268,2],['V',602,-268,2],['언어학자가',336,-186,1],['언어를',470,-186,3],['연구한다',598,-186,4]];
const LV={S:3,NP:2,VP:2,V:1},HUE={S:'#d23f7c',NP:'#2a6fdc',VP:'#7a48d0',V:'#0c8f8d'};
// ---------- shaders
const VS=`#version 300 es
layout(location=0) in vec2 q;layout(location=1) in vec3 a;layout(location=2) in vec4 b;layout(location=3) in vec4 s;layout(location=4) in vec4 cell;layout(location=5) in vec4 g;layout(location=6) in vec3 col;
uniform float t,m,asp,press,ex,shade,unit;uniform vec2 mouse,tilt,org;out vec3 nrm,wp,base;out vec2 uv,tx;out float sd,nr,kind,lv,wide;
mat3 rot(vec3 k,float g){float c=cos(g),z=sin(g),o=1.-c;return mat3(k.x*k.x*o+c,k.x*k.y*o+k.z*z,k.x*k.z*o-k.y*z,k.x*k.y*o-k.z*z,k.y*k.y*o+c,k.y*k.z*o+k.x*z,k.x*k.z*o+k.y*z,k.y*k.z*o-k.x*z,k.z*k.z*o+c);}
// g: aspect, angle, group (0-4, or 5+level in a tree), kind (0 piece, 1 stroke, 2 label)
void main(){kind=g.w;wide=g.x;float tree=step(4.5,g.z);lv=g.z-5.;
 float d=tree>.5?.46+lv*.11+s.x*.05:s.x*.36,e=clamp((m-d)/(tree>.5?.2:.5),0.,1.);e=1.-pow(1.-e,3.);float fl=sin(e*3.14159)*(1.-e*.3);
 vec3 p=vec3(mix(a.xy,b.xy,e),b.z*e);float size=mix(a.z,b.w,e);
 // small living motion: breathing, a slight nod, the writing hand
 if(g.z>.5&&g.z<4.5)p.y+=sin(t*1.5)*.9*unit*smoothstep(0.,250.*unit,p.y-org.y);
 if(g.z>1.5&&g.z<2.5){vec2 o=org+vec2(0.,262.)*unit,r=p.xy-o;float k=sin(t*.55)*.030;p.xy=o+mat2(cos(k),sin(k),-sin(k),cos(k))*r;p.y-=(.5+.5*sin(t*.8))*3.*unit;}
 if(g.z>3.5&&g.z<4.5){float w=smoothstep(-.3,.3,sin(t*.7));p.x+=(sin(t*.7)*9.+sin(t*7.)*2.2*w)*unit;p.y+=(sin(t*9.)*2.4*w+1.5)*unit;}
 if(tree>.5)p.y+=sin(t*.9+p.x*2.)*2.*unit;
 vec2 dir=normalize(vec2(sin(s.y*40.),cos(s.z*31.)))*(.3+s.x);p.xy+=vec2(sin(s.y*40.+e*4.),cos(s.z*31.+e*3.))*fl*.26;p.z+=fl*(s.w*1.4-.3);
 float x=ex*ex*(3.-2.*ex);p.xy+=dir*x*vec2(asp,1.)*.8+vec2(0.,x*.35);p.z+=x*(s.w*2.-.6);
 mat3 W=rot(vec3(0.,1.,0.),tilt.x)*rot(vec3(1.,0.,0.),tilt.y);p=W*p;
 vec2 dm=p.xy-mouse;float near=exp(-dot(dm,dm)*26.)*press*(tree>.5?0.:g.z>1.5?.28:1.);p.xy+=normalize(dm+1e-4)*near*.02;p.z+=near*(kind>.5?.22:.16);size*=1.+near*(kind>.5?.12:.5);nr=g.z>1.5?0.:near;
 vec3 ax=normalize(vec3(s.y-.5,s.z-.5,.25*(s.x-.5)));float calm=kind>.5?.18:1.;float an=((s.x-.5)*.42+sin(t*.6+s.y*20.+p.x*1.6)*.12)*(1.-near)*calm+fl*(3.+s.z*5.)*(kind>1.5?.35:1.)+x*(4.+s.y*6.);
 mat3 R=W*rot(ax,an);vec2 c=kind>.5?q*vec2(g.x,1.)*.5:q*(vec2(1.07)+.24*vec2(sin(s.y*57.+q.x*2.+q.y*5.),sin(s.z*71.+q.y*3.-q.x*4.)))*.5;
 float z0=kind>.5?g.y:(s.z-.5)*.45*(1.-near);c=mat2(cos(z0),sin(z0),-sin(z0),cos(z0))*c;
 vec3 w=p+R*vec3(c*size,0.);if(shade>0.)w+=vec3(.45,-1.,0.)*(.012+.016*shade+max(w.z,0.)*.14)*(1.+x);
 nrm=R*vec3(0.,0.,1.);uv=q;tx=cell.xy+cell.zw*vec2(q.x*.5+.5,.5-q.y*.5);wp=p;sd=s.y;base=col;
 float k=1./(1.-w.z*.34);gl_Position=vec4(w.x/asp*k,w.y*k,clamp(-w.z*.2,-.99,.99),1.);}`;
const FS=`#version 300 es
precision highp float;uniform sampler2D atlas;in vec3 nrm,wp,base;in vec2 uv,tx;in float sd,nr,kind,lv,wide;uniform float t,shade,ex,m;uniform vec2 light;out vec4 o;
vec3 shell(float x){x=fract(x)*6.;vec3 k[7]=vec3[7](vec3(.04,.60,.62),vec3(.16,.52,.90),vec3(.36,.36,.86),vec3(.62,.34,.86),vec3(.90,.33,.62),vec3(.99,.60,.55),vec3(.04,.60,.62));int i=int(x);return mix(k[i],k[i+1],smoothstep(0.,1.,fract(x)));}
void main(){if(kind>1.5){vec2 h=vec2(wide,1.),c=abs(uv)*h-(h-.52);if(length(max(c,0.))>.52)discard;}
 if(shade>0.){float a=.05*(1.-ex);o=vec4(vec3(.17,.08,.33)*a,a);return;}
 vec3 n=normalize(nrm);if(n.z<0.)n=-n;vec3 h=normalize(normalize(vec3(light-wp.xy,.9))+vec3(0.,0.,1.));float nh=max(dot(n,h),0.);
 float grain=sin((uv.x*1.3+uv.y*.7+sd*9.)*6.+sin(uv.y*4.+sd*30.)*1.6);float ph=(1.-n.z)*1.2+nh*.6+sd*.3+wp.x*.35+wp.y*.3+grain*.05+t*.02;
 float glow=lv>-.5?exp(-pow(lv-fract(t/5.5)*6.+1.,2.)*3.)*step(.99,m):0.;
 if(kind>1.5){float ink=texture(atlas,tx).r;bool pale=base.r>.9&&base.g>.9;vec3 c=mix(base,shell(ph),pale?.07:.16)*(.86+.2*pow(nh,3.))+vec3(1.)*pow(nh,40.)*.18+glow*(pale?vec3(-.02,-.13,-.06):vec3(.16));
  o=vec4(mix(min(c,1.),pale?vec3(.09,.07,.115):vec3(1.),smoothstep(.35,.62,ink)),1.);return;}
 float lum=dot(base,vec3(.3,.6,.1));vec3 c=mix(base,shell(ph),kind>.5?.06:mix(.28,.07,smoothstep(.45,.8,lum)));
 c*=.74+.34*pow(nh,2.4)+.10*(sd-.5)*(kind>.5?0.:1.);c+=vec3(1.)*pow(nh,44.)*(kind>.5?.12:lum>.6?.10:.42*(.2+sd))+grain*.016+glow*.35;
 float e=max(abs(uv.x),abs(uv.y));if(kind<.5)c+=smoothstep(.80,.97,e)*(lum>.8?-.07:.07);
 float ink=texture(atlas,tx).r;if(kind<.5)c=mix(c,lum>.6?vec3(.2,.13,.35):vec3(1.),smoothstep(.3,.75,ink)*.85*min(nr*1.8,1.));o=vec4(min(c,1.),1.);}`;
const sh=(k,x)=>{const z=gl.createShader(k);gl.shaderSource(z,x);gl.compileShader(z);if(!gl.getShaderParameter(z,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(z);return z};
const pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);gl.useProgram(pg);
const u={};for(const n of['t','m','asp','mouse','press','light','ex','shade','tilt','unit','org'])u[n]=gl.getUniformLocation(pg,n);
const buf=(loc,n,div)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(loc,div);return b},put=(b,d)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW)};
put(buf(0,2,0),[-1,-1,1,-1,-1,1,1,1]);const bA=buf(1,3,1),bB=buf(2,4,1),bS=buf(3,4,1),bC=buf(4,4,1),bG=buf(5,4,1),bK=buf(6,3,1);
// ---------- letters engraved on the pieces, and the tree labels
const LAB=[...new Set([...EN,...KO].map(n=>n[0]))],cells={};
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
function engrave(){const c=document.createElement('canvas'),x=c.getContext('2d'),L=[...'abcdefghijklmnopqrstuvwxyzㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅓㅗㅜㅡㅣ?[]'].slice(0,48),F='"IBM Plex Sans KR","Noto Sans CJK KR",sans-serif';c.width=c.height=2048;x.fillRect(0,0,2048,2048);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='600 84px '+F;L.forEach((l,i)=>x.fillText(l,i%8*128+64,(i>>3)*128+66));
 x.font='600 76px '+F;LAB.forEach((l,i)=>{const W=Math.max(128,Math.ceil(x.measureText(l).width)+64),X=(i%3)*640,Y=840+(i/3|0)*140;x.fillText(l,X+W/2,Y+68);cells[l]=[X/2048,Y/2048,W/2048,128/2048,W/128]});
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
let N=0,asp=1,unit=.003,org=[0,0],ready=false,m=0,t=0,last=0,run=!still,seen=true,mouse=[9,9],to=[9,9],press=0,want=0,light=[-.6,.9],tilt=[0,0],ex=0,B=[];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),R=Math.random;
function build(){const w=cv.clientWidth,h=cv.clientHeight,tall=w/h<1.3,top=tall?(w>600?Math.max(.17,96/h):.09):Math.max(.11,100/h),words=document.querySelector('.say')||document.querySelector('.hero h1'),cr=cv.getBoundingClientRect(),gap=words?Math.min(...[...cv.closest('.hero').querySelectorAll('h1,p:not(.flat):not(.sr)')].map(e=>e.getBoundingClientRect()).filter(b=>b.height>8).map(b=>b.top))-cr.top:h,foot=Math.max(.5,Math.min(.795,(gap-(tall?10:36))/h));
 // wide: trees at the sides. tall: the English tree stands above the figure.
 const H=tall?800:530,k=Math.min(h*(foot-top)/H,w/(tall?760:1450)),U=2/h,X0=w/2,Y0=h*foot-86*k;unit=k*U;org=[(X0-w/2)*U,1-Y0*U];
 const px=(x,y)=>[(X0+x*k-w/2)*U,1-(Y0+y*k)*U],a=[],b=[],s=[],c=[],g=[],col=[];
 const add=(x,y,z,size,asp1,ang,grp,kind,cell,co)=>{b.push(...px(x,y),z*unit,size*unit);s.push(R(),R(),R(),R()*.99);c.push(...cell);g.push(asp1,ang,grp,kind);col.push(...co)};
 const q=2,cw=1000,ch=560,mk=()=>{const e=document.createElement('canvas');e.width=cw*q;e.height=ch*q;const x=e.getContext('2d',{willReadFrequently:true});x.setTransform(q,0,0,q,cw/2*q,455*q);return x},C=mk(),G=mk();
 for(const[i,f,p]of FIG){if(Array.isArray(f)){const B0=p===FIG[17][2]?[-456,-334]:i===2?[-446,-262]:i===1?[-250,8]:[-160,86],l=C.createLinearGradient(0,B0[0],0,B0[1]);l.addColorStop(0,f[0]);l.addColorStop(1,f[1]);C.fillStyle=l}else C.fillStyle=f;C.fill(p);G.fillStyle=`rgb(${i*50},0,0)`;G.fill(p)}
 const D=C.getImageData(0,0,cw*q,ch*q).data,Q=G.getImageData(0,0,cw*q,ch*q).data,st=Math.max(6.2,4.6/k);
 for(let r=0,y=0;y<ch;y+=st*(y<215?.82:1),r++){const sp=y<215?st*.82:st;for(let x=(r%2)*sp/2;x<cw;x+=sp){const i=((y*q|0)*cw*q+(x*q|0))*4;if(D[i+3]<140)continue;const X=x-cw/2,Y=y-455,gr=Math.round(Q[i]/50);
  const dome=gr===2?Math.sqrt(Math.max(0,1-(X/78)**2-((Y+345)/104)**2))*58+10:gr===1?Math.sqrt(Math.max(0,1-(X/205)**2))*34:gr>2?46:Y>8?24+(Y-8)*.9:6,l=R()*48|0;add(X+(R()-.5)*sp*.22,Y+(R()-.5)*sp*.22,dome,sp*1.06,1,0,gr,0,[l%8/16,(l>>3)/16,1/16,1/16],[D[i]/255,D[i+1]/255,D[i+2]/255])}}
 const stroke=(gr,co,wd,up,pts)=>{for(let i=1;i<pts.length;i++){const[x1,y1]=pts[i-1],[x2,y2]=pts[i],L=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.round(L/16)),an=-Math.atan2(y2-y1,x2-x1);for(let j=0;j<n;j++){const f=(j+.5)/n,X=x1+(x2-x1)*f,Y=y1+(y2-y1)*f,z=gr===2?Math.sqrt(Math.max(0,1-(X/78)**2-((Y+345)/104)**2))*58+14+up:gr===1?Math.sqrt(1-(X/205)**2)*34+4+up:gr===4?52+up:gr===0?(Y>8?27+(Y-8)*.9:9)+up:up;add(X,Y,z,wd,(L/n*(gr<5?1.18:.9))/wd,an,gr,1,[0,15/16,1/99,1/99],rgb(co))}}};
 for(const[gr,co,wd,up,pts]of LINE)stroke(gr,co,wd,up,pts);
 const tree=(T,dx,dy)=>{for(const[l,x,y,pa]of T){const v=LV[l]||0,z=34,e=cells[l];if(pa>=0){const o=T[pa];stroke(5+v+.5,'#5c5270',3.6,z-4,[[o[1]+dx,o[2]+dy+18],[x+dx,y+dy-18]])}add(x+dx,y+dy,z+v*3,37,e[4],0,5+v,2,e.slice(0,4),rgb(LV[l]?HUE[l]:'#ffffff'))}};
 if(tall)tree(EN,463,-318);else{tree(EN,0,0);tree(KO,0,0)}
 N=b.length/4;B=b;put(bB,b);put(bS,s);put(bC,c);put(bG,g);put(bK,col)}
function start(c){const a=[];for(let i=0;i<N;i++){if(c){const r=Math.sqrt(R())*1.5,f=R()*6.283;a.push(Math.cos(f)*r*asp,Math.sin(f)*r,B[i*4+3]*.8)}else a.push(B[i*4],B[i*4+1],B[i*4+3])}put(bA,a)}
function draw(){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);for(const[k,v]of[['t',t],['m',m],['asp',asp],['press',press],['ex',ex],['unit',unit]])gl.uniform1f(u[k],v);for(const[k,v]of[['mouse',mouse],['light',light],['tilt',tilt],['org',org]])gl.uniform2fv(u[k],v);
 gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);for(const k of[.2,.7,1.3]){gl.uniform1f(u.shade,k);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,N)}
 gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.uniform1f(u.shade,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,N)}
let raf=0;function tick(now){const dt=Math.min((now-last)/1000||0,.05);last=now;if(run)t+=dt;m=Math.min(1,m+dt/4.2);press+=(want-press)*.08;for(const i of[0,1])mouse[i]+=(to[i]-mouse[i])*.14;const x=run?Math.min(1,Math.max(0,scrollY/(cv.clientHeight*.95)-.06)):0;ex+=(x-ex)*.16;
 const tx=want?to[0]/asp*.26:Math.sin(t*.4)*.12,ty=want?-to[1]*.12:Math.sin(t*.31)*.04;tilt[0]+=(tx-tilt[0])*.06;tilt[1]+=(ty-tilt[1])*.06;const lx=want?mouse[0]:Math.sin(t*.5)*asp*.7,ly=want?mouse[1]+.3:.7;light[0]+=(lx-light[0])*.06;light[1]+=(ly-light[1])*.06;draw();raf=seen&&(run||m<1)?requestAnimationFrame(tick):0}
const wake=()=>{if(ready&&!raf&&seen){last=performance.now();raf=requestAnimationFrame(tick)}};
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width||!r.height)return;cv.width=r.width*d;cv.height=r.height*d;asp=r.width/r.height;if(ready){build();start(false);if(m<1)m=1;draw();wake()}}
const ro=new ResizeObserver(()=>fit());ro.observe(cv);const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()});io.observe(cv);
const box=cv.parentElement,at=e=>{const r=cv.getBoundingClientRect();to=[((e.clientX-r.left)/r.width*2-1)*asp,1-(e.clientY-r.top)/r.height*2]};
box.addEventListener('pointermove',e=>{at(e);if(!want)mouse=[...to];want=run?1:0;wake()});box.addEventListener('pointerleave',()=>want=0);
box.addEventListener('click',()=>{if(!run)return;start(true);m=0;wake()});
return{start(){engrave();fit();ready=true;build();start(!still);m=still?1:0;draw();wake()},motion(v){run=v;if(!v)want=0;wake()},still}})();
