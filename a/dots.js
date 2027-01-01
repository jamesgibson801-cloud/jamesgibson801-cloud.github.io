/* Rising Digitally: 4,000 dots, one per content creator collaboration.
   One WebGL2 canvas sits over the section backgrounds and under the text.
   Any element with data-dots="name" is a stage; dots travel between stages as you scroll. */
(()=>{
const N=4000,cv=document.getElementById('dots');if(!cv)return;
const gl=cv.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'});
if(!gl||!window.RDD){document.documentElement.classList.add('nogl');return}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<760;
let seedv=7;const rnd=()=>(seedv=(seedv*16807)%2147483647)/2147483647;
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const C={paper:hex('#F6F1E9'),red:hex('#E83222'),gold:hex('#F2B632'),teal:hex('#58BEB5'),slate:hex('#8A9099'),ink:hex('#0C0C0A'),crust:hex('#B8722C'),crust2:hex('#D29145'),cheese:hex('#F4BE3F'),cheese2:hex('#F7D06C')};
const pick=a=>{let r=rnd();for(const[c,w]of a){if((r-=w)<0)return C[c]}return C[a[0][0]]};
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const mk=(fn,o)=>{const p=new Float32Array(N*3),c=new Uint8Array(N*3);for(let i=0;i<N;i++){const r=fn(i);p.set(r[0],i*3);c.set(r[1],i*3)}
  const bp=gl.createBuffer(),bc=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bp);gl.bufferData(gl.ARRAY_BUFFER,p,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,bc);gl.bufferData(gl.ARRAY_BUFFER,c,gl.STATIC_DRAW);
  return Object.assign({bp,bc,size:1.5,alpha:1,jit:1.2,fill:0,cull:0,ext:[1,1],rot:()=>I},o)};
const flat=(k,col,o)=>{const u=new Uint16Array(b64(RDD[k]).buffer);let ex=0,ey=0;for(let i=0;i<N;i++){ex=Math.max(ex,Math.abs(u[i*2]/65535*2-1));ey=Math.max(ey,Math.abs(u[i*2+1]/65535*2-1))}
  return mk(i=>[[u[i*2]/65535*2-1,u[i*2+1]/65535*2-1,(rnd()-.5)*.03],pick(col)],Object.assign({ext:[ex,ey],rot:t=>ry(still?0:Math.sin(t*.45)*.16)},o))};
const I=[1,0,0,0,1,0,0,0,1],mul=(a,b)=>{const r=[];for(let c=0;c<3;c++)for(let w=0;w<3;w++)r[c*3+w]=a[w]*b[c*3]+a[3+w]*b[c*3+1]+a[6+w]*b[c*3+2];return r};
const ry=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,1,0,s,0,c]},rx=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,s,0,-s,c]},rz=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,-s,c,0,0,0,1]};
const g=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
let globeLon=20,globeAim=null;
const S={
  hero:mk(i=>{const a=rnd()*6.283,r=.72+Math.pow(rnd(),1.7)*.62,y=(rnd()*2-1)*(innerWidth<901?.98:1.25);return[[Math.cos(a)*r,y,Math.sin(a)*r],pick([['paper',.66],['gold',.16],['red',.1],['teal',.08]])]},{fill:1,size:1.35,alpha:.8,rot:t=>mul(rz(-.1),ry(t*.09))}),
  cloud:mk(()=>[[g()*2.2,g()*1.6,g()*1.4],pick([['paper',1]])],{fill:1,alpha:0,jit:8}),
  num:flat('num',[['paper',.9],['gold',.1]],{size:1.7}),
  chaos:mk(()=>[[g()*1.15,g()*1.15,g()],pick([['slate',.93],['red',.07]])],{fill:1,size:1.9,alpha:.95,jit:34}),
  order:mk(i=>[[(i%80)/79*2-1,((i/80)|0)/49*2-1,0],pick([['paper',.86],['gold',.14]])],{fill:1,size:1.5,alpha:.95,jit:0}),
  pizza:mk(i=>{let a,r,c,z=0;if(i<1150){a=rnd()*6.283;r=.875+rnd()*.115;z=.05*Math.sin((r-.875)/.115*3.14)+.01;c=pick([['crust',.62],['crust2',.38]])}else{const k=i-1150;r=Math.sqrt((k+.5)/2850)*.862;a=k*2.39996;c=pick([['cheese',.62],['cheese2',.28],['red',.07],['teal',.03]])}
    const w=Math.PI/4,sl=Math.floor((((a%6.2832)+6.2832)%6.2832)/w),mid=(sl+.5)*w,pull=sl===6?.17:.028;return[[Math.cos(a)*r+Math.cos(mid)*pull,Math.sin(a)*r+Math.sin(mid)*pull,z],c]},{ext:[1.04,.86],size:3.1,jit:.4,rot:t=>mul(rx(.66),rz(still?.5:t*.11))}),
  tick:flat('tick',[['ink',1]],{size:1.9}),
  globe:(()=>{const u=b64(RDD.globe);return mk(i=>{const la=(u[i*2]/255*180-90)*Math.PI/180,lo=(u[i*2+1]/255*360-180)*Math.PI/180;return[[Math.cos(la)*Math.sin(lo),-Math.sin(la),Math.cos(la)*Math.cos(lo)],pick([['paper',.62],['gold',.3],['red',.08]])]},{size:1.75,cull:1,jit:0,rot:t=>mul(rx(-.3),ry(-globeLon*Math.PI/180))})})(),
  gone:mk(()=>[[g()*1.2,g()*1.2,g()*2],C.paper],{fill:1,alpha:0,jit:14}),
  r:flat('r',[['red',1]],{size:1.9}),
};
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
const PD=prog(`layout(location=0) in vec3 pa;layout(location=1) in vec3 pb;layout(location=2) in vec3 ca;layout(location=3) in vec3 cb;layout(location=4) in vec4 sd;
uniform mat3 ra,rb;uniform vec2 oa,ob;uniform vec3 sa,sb;uniform vec4 fa,fb;uniform vec2 cu;uniform vec2 vp;uniform float m,t,dpr;uniform vec3 mouse;out vec4 col;
void main(){float k=clamp(m*1.5-sd.x*.5,0.,1.);k=k*k*(3.-2.*k);vec3 A=ra*pa,B=rb*pb;
 vec3 j=vec3(sin(t*(.4+sd.y*.7)+sd.z*40.),cos(t*(.35+sd.z*.7)+sd.y*40.),0.);
 vec3 a=A*sa+j*fa.z,b=B*sb+j*fb.z;vec3 p=mix(a,b,k);vec2 o=mix(oa,ob,k);float arc=sin(k*3.14159);
 p.xy+=vec2(cos(sd.w*6.283),sin(sd.w*6.283))*arc*(40.+sd.y*vp.y*.16);
 float f=1500./(1500.-p.z);vec2 q=o+p.xy*f;
 vec2 d=q-mouse.xy;float l=length(d);q+=d/max(l,1.)*pow(max(0.,1.-l/110.),2.)*46.*mouse.z;
 float va=mix(1.,smoothstep(-.12,.35,A.z),cu.x),vb=mix(1.,smoothstep(-.12,.35,B.z),cu.y);
 float al=mix(fa.y*va,fb.y*vb,k)*clamp(.45+f*.55,.3,1.);
 gl_Position=vec4(q/vp*2.-1.,0.,1.);gl_Position.y*=-1.;gl_PointSize=mix(fa.x,fb.x,k)*(.75+sd.y*.6)*2.*f*dpr;col=vec4(mix(ca,cb,k),al);}`,
`in vec4 col;out vec4 o;void main(){float d=length(gl_PointCoord-.5);float a=col.a*smoothstep(.5,.36,d);o=vec4(col.rgb*a,a);}`);
const PC=prog(`layout(location=0) in vec2 v;layout(location=1) in vec4 i0;layout(location=2) in vec4 i1;uniform vec2 vp,o,cs;uniform float R;out vec2 uv;out vec2 lp;out float al,li;
void main(){float a=i0.x;vec3 c=vec3(sin(a)*R,i0.y,cos(a)*R);vec2 q=v*cs*i0.w;float ca=cos(a),sa=sin(a);vec3 p=c+vec3(q.x*ca,q.y,-q.x*sa);
 float z=.1;p.xy=vec2(p.x*cos(z)-p.y*sin(z)*-1.,p.y*cos(z)-p.x*sin(z));
 float f=1500./(1500.-p.z);vec2 s=o+p.xy*f;gl_Position=vec4(s/vp*2.-1.,0.,1.);gl_Position.y*=-1.;
 vec2 w=v+.5;if(ca<0.)w.x=1.-w.x;uv=(vec2(mod(i0.z,8.),floor(i0.z/8.))+w)/vec2(8.,5.);lp=v*cs;al=i1.x;li=i1.y;}`,
`in vec2 uv,lp;in float al,li;uniform vec2 cs;uniform sampler2D tx;out vec4 o;void main(){float r=cs.x*.085;vec2 q=abs(lp)-cs*.5+r;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;float a=al*smoothstep(.8,-.8,d);vec3 c=texture(tx,uv).rgb*li;o=vec4(c*a,a);}`);
const sd=new Float32Array(N*4).map(()=>rnd()),bs=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bs);gl.bufferData(gl.ARRAY_BUFFER,sd,gl.STATIC_DRAW);
const vd=gl.createVertexArray(),vc=gl.createVertexArray();
const M=40,inst=new Float32Array(M*8),bi=gl.createBuffer();
gl.bindVertexArray(vc);{const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,bi);gl.bufferData(gl.ARRAY_BUFFER,inst.byteLength,gl.DYNAMIC_DRAW);for(let k=0;k<2;k++){gl.enableVertexAttribArray(1+k);gl.vertexAttribPointer(1+k,4,gl.FLOAT,false,32,k*16);gl.vertexAttribDivisor(1+k,1)}}
gl.bindVertexArray(vd);gl.bindBuffer(gl.ARRAY_BUFFER,bs);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,4,gl.FLOAT,false,0,0);for(let k=0;k<4;k++)gl.enableVertexAttribArray(k);
let tex=null,texA=0;{const im=new Image();im.decoding='async';im.onload=()=>{try{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);tex=t;kick()}catch(e){}};im.src=small?'a/posts-s.webp':'a/posts.webp'}
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const st=[...document.querySelectorAll('[data-dots]')].map(el=>({el,n:el.dataset.dots,s:S[el.dataset.dots]})).filter(a=>a.s);
let W=0,H=0,D=1;const size=()=>{D=Math.min(devicePixelRatio||1,small?2:1.75);const w=cv.clientWidth,h=cv.clientHeight;if(w===W&&h===H&&cv.width===Math.round(w*D))return;W=w;H=h;cv.width=Math.round(w*D);cv.height=Math.round(h*D);gl.viewport(0,0,cv.width,cv.height)};
const mouse=[-999,-999,0];if(matchMedia('(hover:hover)').matches){addEventListener('pointermove',e=>{mouse[0]=e.clientX;mouse[1]=e.clientY;mouse[2]=1},{passive:true});document.addEventListener('pointerleave',()=>mouse[2]=0)}
let spin=0,vel=0;const hero=st.find(a=>a.n==='hero');if(hero){let px=null;hero.el.addEventListener('pointerdown',e=>{px=e.clientX});addEventListener('pointermove',e=>{if(px!==null){vel=(e.clientX-px)*.0009+vel*.6;px=e.clientX}},{passive:true});for(const k of['pointerup','pointercancel'])addEventListener(k,()=>px=null)}
const fit=(a)=>{const r=a.r,e=a.s.ext;if(a.s.fill)return[r.width/2,r.height/2,Math.min(r.width,r.height)/2];const k=Math.min(r.width/2/e[0],r.height/2/e[1]);return[k,k,k]};
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const put=(k,s,o,sc,al)=>{const u=PD.u;gl.uniformMatrix3fv(u['r'+k],false,s.rot(T));gl.uniform2f(u['o'+k],o[0],o[1]);gl.uniform3f(u['s'+k],...sc);gl.uniform4f(u['f'+k],s.size*(small?.82:1),s.alpha*al,still?0:s.jit,0);
 const b=k==='a'?0:1;gl.bindBuffer(gl.ARRAY_BUFFER,s.bp);gl.vertexAttribPointer(b,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,s.bc);gl.vertexAttribPointer(2+b,3,gl.UNSIGNED_BYTE,true,0,0)};
/* draw every shape once, invisibly, right after load so the first scroll has no hitch */
const warm=Object.keys(S);
let T=0,last=0,on=false,hooks=[];
const RD=window.RD={onframe:f=>hooks.push(f),lookAt:l=>{globeAim=l;kick()},project(n,x,y,z=0){const a=st.find(q=>q.n===n);if(!a||!a.r)return null;const r=a.s.rot(T),k=fit(a),p=[0,1,2].map(i=>(r[i]*x+r[3+i]*y+r[6+i]*z)*k[i]),f=1500/(1500-p[2]);return{x:a.r.width/2+p[0]*f,y:a.r.height/2+p[1]*f,s:f*k[0],near:Math.abs(a.q)<H}}};
const frame=now=>{on=false;const dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!still)T+=dt;size();
 for(const a of st){a.r=a.el.getBoundingClientRect();a.q=a.r.top+a.r.height/2-H/2}
 const vis=st.some(a=>a.r.bottom>-H*.6&&a.r.top<H*1.6);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);if(!vis){cv.style.visibility='hidden';for(const h of hooks)h(T,false);idle=setTimeout(kick,180);return}cv.style.visibility='visible';
 let gd=globeAim===null?dt*7*(still?0:1):0;if(globeAim!==null){let d=((globeAim-globeLon+540)%360)-180;globeLon+=still?d:d*Math.min(1,dt*3)}else globeLon+=gd;
 let i=0;while(i<st.length-1&&st[i+1].q<=0)i++;const A=st[i],B=st[i+1];
 let sA=A.s,sB=A.s,oA=[A.r.left+A.r.width/2,A.r.top+A.r.height/2],oB=oA,kA=fit(A),kB=kA,m=0,al=1;
 if(B&&A.q<=0){const L=B.q-A.q,d=-A.q;if(L<=H*1.75){sB=B.s;oB=[B.r.left+B.r.width/2,B.r.top+B.r.height/2];kB=fit(B);m=ss(.18,.86,d/L)}
  else if(B.q<H*1.15){sA=S.cloud;kA=fit(B);oA=oB=[B.r.left+B.r.width/2,B.r.top+B.r.height/2];kB=kA;sB=B.s;m=1-ss(.22,1.05,B.q/H)}}
 // posts
 if(hero&&tex){const h=hero.r,e=ss(.05,.85,-hero.q/H);texA=still?1:Math.min(1,texA+dt*1.6);if(e<1&&h.bottom>-H*.3){vel*=.94;spin+=dt*(still?0:.16)+vel;const cw=Math.min(h.width*.27,h.height*.235),ch=cw*1.775,R=Math.min(h.width*.36,cw*1.5),span=ch*1.09*M/7,l=[];
  for(let k=0;k<M;k++){let f=(k/M+(still?0:T*.009))%1;const a=k*.8976+spin,y=(f-.5)*span*(1-e*.75),z=Math.cos(a),ed=Math.min(1,Math.min(f,1-f)*9)*(W<901?Math.min(1,Math.max(0,(h.height/2+y*(1+z*.12))/(ch*.5)-.95)):1);l.push([a,y,k,1-e*.94,ed*(1-ss(.55,1,e))*texA,.3+.7*ss(-.7,.75,z),z,0])}
  l.sort((p,q)=>p[6]-q[6]);l.forEach((r,k)=>{inst.set([r[0],r[1],r[2],r[3],r[4],r[5],0,0],k*8)});
  RD._cards=[l,cw,ch,R,h,e]}else RD._cards=null}else RD._cards=null;
 const drawD=()=>{gl.useProgram(PD.p);gl.bindVertexArray(vd);const u=PD.u;put('a',sA,oA,kA,al);put('b',sB,oB,kB,al);gl.uniform2f(u.cu,sA.cull,sB.cull);gl.uniform2f(u.vp,W,H);gl.uniform1f(u.m,m);gl.uniform1f(u.t,T);gl.uniform1f(u.dpr,D);gl.uniform3f(u.mouse,...mouse);gl.drawArrays(gl.POINTS,0,N)};
 if(warm.length){const w=S[warm.pop()];gl.useProgram(PD.p);gl.bindVertexArray(vd);put('a',w,oA,kA,0);put('b',w,oA,kA,0);gl.uniform2f(PD.u.vp,W,H);gl.uniform1f(PD.u.dpr,D);gl.drawArrays(gl.POINTS,0,N)}
 drawD();
 if(RD._cards){const[l,cw,ch,R,h,e]=RD._cards;gl.useProgram(PC.p);gl.bindVertexArray(vc);gl.bindBuffer(gl.ARRAY_BUFFER,bi);gl.bufferSubData(gl.ARRAY_BUFFER,0,inst);const u=PC.u;gl.uniform2f(u.vp,W,H);const ny=h.top+h.height/2,nx=h.left+h.width/2;gl.uniform2f(u.o,nx+(W/2-nx)*e,ny+(H/2-ny)*e*.8);gl.uniform2f(u.cs,cw,ch);gl.uniform1f(u.R,R*(1+e*.7));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(u.tx,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,M)}
 for(const h of hooks)h(T,true);
 if(!still)kick();
};
let idle=0;const kick=()=>{clearTimeout(idle);if(!on&&!document.hidden){on=true;requestAnimationFrame(frame)}};
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);document.addEventListener('visibilitychange',kick);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.add('nogl')});
kick();
})();
