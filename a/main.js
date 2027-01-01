(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* menu */
const nb=$('#menu'),nv=$('#nav');if(nb){const set=o=>{nb.setAttribute('aria-expanded',o);nv.classList.toggle('open',o);nb.textContent=o?'Close':'Menu';document.documentElement.classList.toggle('lock',o)};nb.onclick=()=>set(nb.getAttribute('aria-expanded')!=='true');nv.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})}
/* sticky phone bar: shows after the hero, hides at the form */
const bar=$('#bar');if(bar&&window.IntersectionObserver){const h=$('[data-hero]'),f=$('#contact');let a=true,b=false;const up=()=>bar.classList.toggle('show',!a&&!b);if(h)new IntersectionObserver(e=>{a=e[0].isIntersecting;up()}).observe(h);else a=false;if(f)new IntersectionObserver(e=>{b=e[0].isIntersecting;up()}).observe(f);up()}
/* niche picker + pizza toppings */
const pz=$('#pizza');if(pz){const spots=[[.5,.12],[.2,.55],[-.3,.5],[-.62,.12],[-.45,-.38],[-.02,-.74],[.42,-.42],[.05,-.12],[-.18,.14],[.66,-.05]];
 const tops=spots.map(()=>{const s=document.createElement('span');s.setAttribute('aria-hidden','true');pz.append(s);return s});let k=0;
 const put=b=>{$$('#niches button').forEach(x=>x.setAttribute('aria-pressed',x===b));const e=b.dataset.e,n=b.dataset.n;tops.forEach((s,i)=>{s.textContent=e;s.classList.remove('pop');void s.offsetWidth;s.style.animationDelay=i*45+'ms';s.classList.add('pop')});$('#topping').textContent=e+' '+n+' topping. Same dough.';window.__pz=1};
 $('#niches').addEventListener('click',e=>{const b=e.target.closest('button');if(b){put(b);k=1e9}});
 const bs=$$('#niches button');put(bs[1]);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let i=1;const order=[14,27,3,30,24,20,41,34,1,0];let v=false;new IntersectionObserver(e=>v=e[0].isIntersecting,{threshold:.3}).observe(pz);setInterval(()=>{if(v&&k<1e9){put(bs[order[k%order.length]]);k++}},2600)}
 const place=()=>{if(!window.RD)return;for(let i=0;i<spots.length;i++){const p=RD.project('pizza',spots[i][0],spots[i][1],.05);if(!p)return;if(!p.near)return;tops[i].style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,-50%) scale(${(p.s*.2/30).toFixed(3)})`}};
 if(window.RD)RD.onframe(place);else pz.classList.add('flat')}
/* A to Z tally */
const az=$$('#az li');if(az.length&&window.IntersectionObserver){let n=0;const c=$('#tally');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('on');io.unobserve(e.target);n=$$('#az li.on').length;c.textContent=n}}),{rootMargin:'0px 0px -38% 0px'});az.forEach(x=>io.observe(x))}else az.forEach(x=>x.classList.add('on'));
/* shortlist demo */
const sl=$('#short');if(sl){const n=$('#okn');sl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);const c=$$('button[aria-pressed=true]',sl).length;n.textContent=c?c+' approved. We take it from here.':'Tap a creator to approve.'})}
/* calculator */
const cq=$('#calc');if(cq){let q=30,h=100;const f=n=>'$'+n.toLocaleString('en-US');const run=()=>{const t=40*h,s=3500+350+t;$('#c-time').textContent='Your time (40 hrs × $'+h+')';$('#c-tv').textContent=f(t)+'/mo';$('#c-tot').textContent=f(s)+'/mo';$('#c-save').textContent=f(s)+'/mo';$('#c-n').textContent=q};
 cq.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',b.parentElement).forEach(x=>x.setAttribute('aria-pressed',x===b));if(b.dataset.q)q=+b.dataset.q;else h=+b.dataset.h;run()});run()}
/* globe regions */
const rg=$('#regions');if(rg){const d=$$('details',rg);d.forEach(x=>x.addEventListener('toggle',()=>{if(x.open){d.forEach(y=>{if(y!==x)y.open=false});window.RD&&RD.lookAt(+x.dataset.lon)}else if(!d.some(y=>y.open))window.RD&&RD.lookAt(null)}))}
/* forms */
$$('form.lead').forEach(f=>{let via='wa';const st=$('.status',f);try{const t=new URLSearchParams(location.search).get('topic');if(t&&f.topic)f.topic.value=t.slice(0,60)}catch(e){}
 $$('button[data-via]',f).forEach(b=>b.addEventListener('click',()=>via=b.dataset.via));
 f.addEventListener('submit',async e=>{e.preventDefault();const v=n=>f.elements[n]?(f.elements[n].value||'').trim():'';st.className='status';
  const bad=(n,m)=>{st.classList.add('err');st.textContent=m;f.elements[n].focus()};
  if(!v('name'))return bad('name','Add your name so we know who we are talking to.');
  if(via==='mail'&&!/^\S+@\S+\.\S+$/.test(v('email')))return bad('email','Add your email address so we can reply.');
  const L=[['Name','name'],['Email','email'],['Brand','company'],['Niche','niche'],['Looking for','looking_for'],['Topic','topic']].filter(x=>v(x[1])).map(x=>x[0]+': '+v(x[1])).join('\n');
  const body='Hi Rising Digitally,\n\n'+(v('message')||"I'd like to talk about an influencer campaign.")+'\n\n'+L,sub='Website enquiry from '+v('name')+(v('company')?' ('+v('company')+')':'');
  const mail='mailto:info@risingdigitally.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body),wa='https://wa.me/447456440988?text='+encodeURIComponent(body);
  const go=(u,t)=>{const a=document.createElement('a');a.href=u;if(t){a.target='_blank';a.rel='noopener'}document.body.append(a);a.click();a.remove()};
  if(via==='wa'){go(wa,1);st.classList.add('ok');st.textContent='Your message is ready in WhatsApp. Press send there and it reaches our team.';return}
  const key=f.dataset.key;if(!key){go(mail);st.classList.add('ok');st.textContent='Your message is ready in your email app. Press send there, or write to info@risingdigitally.com.';return}
  st.textContent='Sending…';try{const c=new AbortController,to=setTimeout(()=>c.abort(),15e3);const r=await fetch('https://api.web3forms.com/submit',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:key,subject:sub,from_name:'Rising Digitally website',name:v('name'),email:v('email'),brand:v('company'),niche:v('niche'),looking_for:v('looking_for'),message:v('message')||'(no message)',botcheck:v('_honey')})});clearTimeout(to);const j=await r.json();if(!r.ok||!j.success)throw 0;f.reset();st.classList.add('ok');st.textContent="Sent. Your message is with our team and we'll reply by email."}
  catch(x){go(mail);st.classList.add('err');st.textContent='That did not send. Your email app has the message ready, or message us on WhatsApp.'}})});
/* on-page contents for articles */
const toc=$('#toc');if(toc){const hs=$$('.art h2');const u=document.createElement('ul');hs.forEach((h,i)=>{if(!h.id)h.id='s'+(i+1);const l=document.createElement('li'),a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;l.append(a);u.append(l)});toc.append(u);
 if(window.IntersectionObserver){const m=new Map(hs.map((h,i)=>[h,u.children[i].firstChild]));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){m.forEach(a=>a.removeAttribute('aria-current'));m.get(e.target).setAttribute('aria-current','true')}}),{rootMargin:'-15% 0px -70% 0px'});hs.forEach(h=>io.observe(h))}}
})();

;(()=>{const vs=document.querySelectorAll('video[data-src]');if(!vs.length)return;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;const go=v=>{if(!v.getAttribute('src'))v.src=v.dataset.src;if(rm)v.controls=true;else v.play().catch(()=>{})};if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)go(v);else if(v.getAttribute('src'))v.pause()}),{rootMargin:'150px 0px'});vs.forEach(v=>io.observe(v))}else vs.forEach(go)})();
