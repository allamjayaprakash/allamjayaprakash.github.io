{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// menu
const mb=$('mb'),ov=$('ov');
if(mb){const set=o=>{mb.setAttribute('aria-expanded',o);ov.hidden=!o;document.body.style.overflow=o?'hidden':''};
mb.addEventListener('click',()=>set(ov.hidden));addEventListener('keydown',e=>{if(e.key=='Escape')set(false)})}
// page transitions
const NAMES={'index.html':'Home','research.html':'Research','experience.html':'Experience','publications.html':'Publications','patents.html':'Patents & books','activities.html':'Editorial & talks','gallery.html':'Gallery','contact.html':'Contact'};


// pressed-button groups
const group=(box,fn)=>{if(!box)return;const bs=[...box.querySelectorAll('button')];bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x==b));fn(b)}))};
// research: related papers
const P=window.PUBS||[];
const areas=[...document.querySelectorAll('.areas div[data-k]')],rel=$('rel');
areas.forEach(a=>{const go=()=>{const on=!a.classList.contains('on');areas.forEach(x=>x.classList.remove('on'));if(!on){rel.hidden=true;return}a.classList.add('on');const re=new RegExp(a.dataset.k,'i');const m=P.filter(p=>re.test(p[1]));$('relh').textContent=a.querySelector('b').textContent+' · '+m.length+' papers';rel.querySelector('ol').innerHTML=m.map(p=>`<li>${esc(p[1])}<span>${esc(p[2])}</span></li>`).join('');rel.hidden=false;rel.scrollIntoView({behavior:'smooth',block:'nearest'})};a.addEventListener('click',go);a.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}})});
// publications search
const q=$('q');
if(q){const run=()=>{const v=q.value.trim().toLowerCase();document.querySelectorAll('#pubs li').forEach(li=>{li.classList.toggle('hide',!!v&&!li.textContent.toLowerCase().includes(v))})};q.addEventListener('input',run);document.querySelectorAll('.pubbar button[data-k]').forEach(b=>b.addEventListener('click',()=>setTimeout(run)))}
// patents filter
group($('pf'),b=>{const re=b.dataset.f?new RegExp(b.dataset.f):null;document.querySelectorAll('#pat .card').forEach(c=>c.classList.toggle('hide',!!re&&!re.test(c.querySelector('em').textContent)))});
// activities tabs
const tb=$('tb');if(tb){const show=id=>['roles','talks'].forEach(s=>$(s).classList.toggle('hide',s!=id));show('roles');group(tb,b=>show(b.dataset.s))}
// experience journey
const jy=$('jy');
if(jy){const items=[...document.querySelectorAll('#exp li')];jy.innerHTML=items.map((li,i)=>{const t=li.querySelector('b').textContent.split(',');return `<button data-i="${i}">${esc((t[1]||t[0]).trim())}<small>${esc(li.querySelector('time').textContent)}</small></button>`}).reverse().join('');
jy.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{jy.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));items.forEach(x=>x.classList.remove('hl'));const li=items[b.dataset.i];li.classList.add('hl');li.scrollIntoView({behavior:'smooth',block:'center'})}))}

// spotlight that follows the pointer on cards
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
document.querySelectorAll('.card,.explore a,.areas div,.stats div,.affs span,.live div,.pn a').forEach(el=>{el.classList.add('spot');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--x',e.clientX-r.left+'px');el.style.setProperty('--y',e.clientY-r.top+'px')})});
}
// soft ripple on buttons
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.addEventListener('pointerdown',e=>{const b=e.target.closest('.cta a,.btns a,.pubbar button,.journey button,.cta2 a,.cc');if(!b)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;if(getComputedStyle(b).position=='static')b.style.position='relative';b.style.overflow='hidden';b.appendChild(s);setTimeout(()=>s.remove(),650)});
// wave edge at the bottom of page headers
document.querySelectorAll('.phero').forEach(h=>h.insertAdjacentHTML('beforeend','<svg class="wave" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 C240 40 480 0 720 18 S1200 38 1440 14 V40 H0Z" fill="var(--bg)"/></svg>'));

// keep-in-touch form (delivered by FormSubmit to the inbox below)
const kf=$('kf');
if(kf){const TO='allamjayaprakash@gmail.com',st=$('kf-st'),btn=$('kf-btn');
kf.addEventListener('submit',async e=>{e.preventDefault();st.className='kst';
const req=['kf-name','kf-email','kf-msg'].map($);let ok=true;req.forEach(el=>{const v=el.value.trim();const bad=!v||(el.type=='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));el.classList.toggle('bad',bad);if(bad)ok=false});
if(!ok){st.textContent='Please fill in your name, a valid email and a message.';st.classList.add('err');return}
if(kf._honey.value)return;
btn.disabled=true;btn.textContent='Sending…';
const d={name:$('kf-name').value.trim(),email:$('kf-email').value.trim(),organisation:$('kf-org').value.trim(),purpose:$('kf-purpose').value,message:$('kf-msg').value.trim(),_subject:'Website message: '+$('kf-purpose').value+' from '+$('kf-name').value.trim(),_replyto:$('kf-email').value.trim(),_template:'table',_captcha:'false'};
try{const r=await fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});const j=await r.json().catch(()=>({}));
if(!r.ok||j.success===false||j.success==='false')throw new Error(j.message||'failed');
kf.reset();st.textContent='Thank you! Your message has been sent. I will get back to you soon.';st.classList.add('ok')}
catch(err){st.textContent='Sorry, the message could not be sent right now. Please email jayaprakash@bitmesra.ac.in directly.';st.classList.add('err')}
finally{btn.disabled=false;btn.textContent='Send message'}})}

// home: word reveal, neural network background
const hh=document.querySelector('.hero h1'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(hh&&!calm){let k=0;hh.childNodes.forEach(n=>{if(n.nodeType==3&&n.textContent.trim()){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=document.createElement('b');w.className='w';const i=document.createElement('i');i.textContent=t;i.style.animationDelay=(.15+k++*.12)+'s';w.append(i);f.append(w)});n.replaceWith(f)}})}
const cv=$('net');
if(cv&&cv.getContext&&!calm){const g=cv.getContext('2d'),hero=cv.parentElement;let W,H,P=[],mx=-1e3,my=-1e3,run=true;
const size=()=>{const d=Math.min(devicePixelRatio,2);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);const n=Math.round(Math.min(90,W*H/14000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.8}))};
size();new ResizeObserver(size).observe(hero);
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});hero.addEventListener('pointerleave',()=>{mx=my=-1e3});
new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)requestAnimationFrame(draw)}).observe(hero);
const L=130;
function draw(){if(!run)return;g.clearRect(0,0,W,H);
for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy;if(dd<14400){p.x+=dx/90;p.y+=dy/90}}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<L){g.strokeStyle=`rgba(26,102,217,${(1-d/L)*.28})`;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}
for(const p of P){const near=Math.hypot(p.x-mx,p.y-my)<160;g.fillStyle=near?'rgba(26,102,217,.95)':'rgba(11,58,143,.45)';g.beginPath();g.arc(p.x,p.y,near?p.r+1:p.r,0,7);g.fill()}
requestAnimationFrame(draw)}
requestAnimationFrame(draw)}

// interactive research map
if(document.getElementById('rmap-svg')){
const svg=$('rmap-svg'),PUB=window.PUBS||[],panel=$('rmp'),NS='http://www.w3.org/2000/svg';
const A=[
{n:'Biomedical\nsignal AI',t:'Biomedical signal AI',c:'#5aa9ff',k:'ECG|PPG|EEG|GSR|glucose|blood pressure|arrhythmia|seizure|respiration|apnea|drowsiness|cardiac|myocardial|Holter',d:'Deep learning that reads the body’s signals (heartbeats, pulse, brain waves and skin response) to detect disease and monitor health continuously.',p:'Patents on non-invasive glucose monitoring (US, UAE) and mobile cardiac monitoring (India).',L:[['ECG classification','ECG|arrhythmia|cardiac|myocardial|Holter'],['Blood glucose (PPG)','glucose'],['Cuffless blood pressure','blood pressure'],['EEG, sleep & seizures','EEG|apnea|drowsiness|seizure'],['Contactless respiration','respiration']]},
{n:'Medical\nimaging',t:'Medical imaging',c:'#7ee2c8',k:'breast|kidney|tumour|polyp|malaria|COVID|histopath|CT images|pathology',d:'AI that reads medical images (pathology slides, CT scans and microscope images) to support earlier, more accurate diagnosis.',p:'Hybrid CNN, attention and GAN models evaluated at patient level for clinical reliability.',L:[['Breast cancer','breast'],['Kidney stones (CT)','kidney'],['Brain tumours','tumour'],['Colorectal polyps','polyp'],['Malaria & COVID-19','malaria|COVID']]},
{n:'Edge &\nexplainable AI',t:'Edge & explainable AI',c:'#ffc857',k:'edge|lightweight|light weight|explainable|transparent|real-time|IoT|hardware',d:'Small, fast and transparent models that run on wearables and phones in real time, and show clinicians why they made a decision.',p:'Hardware-aware CNNs with Bayesian optimisation for resource-constrained devices.',L:[['Lightweight models','lightweight|light weight'],['Hardware-aware edge AI','hardware|edge'],['Explainable AI','explainable|transparent'],['IoT & real-time systems','IoT|real-time']]},
{n:'Biometrics\n& security',t:'Biometrics & security',c:'#c3a6ff',k:'biometric|authentication|identification|individuals|cybersecurity|gait',d:'Using the uniqueness of a person’s heartbeat and movement to verify identity, and machine learning to protect systems from attack.',p:'Granted UK patent: multi-branch biometric sensor for ECG authentication.',L:[['ECG authentication','biometric|authentication|individuals'],['Gait recognition','gait'],['Cybersecurity','cybersecurity']]},
{n:'Applied AI\nbeyond health',t:'Applied AI beyond health',c:'#9fd8ff',k:'glacial|MIMO|toxic|gesture|bioacoustic|sitting|Time–Time',d:'The same deep-learning toolkit applied to climate, wireless communication, language and human–computer interaction.',p:'Granted UK patent on edge node allocation in Open RAN; Indian patents on assistive smart glasses and navigation.',L:[['Glacial lakes (satellite)','glacial'],['Massive MIMO / 6G','MIMO'],['Toxic comment detection','toxic'],['Gesture & activity','gesture|sitting'],['Bioacoustics','bioacoustic']]}];
svg.setAttribute('viewBox','0 0 700 700');
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).append(e);return e};
const match=k=>{const re=new RegExp(k,'i');return PUB.filter(p=>re.test(p[1]))};
const C=350,R1=185,R2=300,LG=el('g',{}),NG=el('g',{});
let groups=[],dots=[],cur=null;
const list=m=>m.length?`<ol>${m.slice(0,5).map(p=>`<li>${esc(p[1])}<span>${esc(p[2])}</span></li>`).join('')}</ol>${m.length>5?`<p class="note" style="margin:8px 0 0">+ ${m.length-5} more</p>`:''}`:'<p class="note">No papers listed yet.</p>';
const intro=()=>{cur=null;focus(null);panel.innerHTML=`<span class="tg" style="background:var(--navy)">AI for healthcare</span><h3>One goal, five directions</h3><p>My work builds deep-learning systems that turn raw biomedical data into reliable decisions: small enough to run on everyday devices and clear enough for clinicians to trust.</p><div class="k"><div><b>${PUB.length}</b><small>papers</small></div><div><b>7</b><small>patents</small></div><div><b>5</b><small>areas</small></div></div><p>Tap an area on the map to explore it.</p>`};
const focus=i=>{groups.forEach((g,j)=>g.forEach(e=>e.classList.toggle('dim',i!=null&&j!=i)));NG.querySelectorAll('g.hubn').forEach((n,j)=>n.classList.toggle('on',j===i));dots.forEach(d=>d.classList.remove('hot'))};
const area=i=>{cur=i;focus(i);const a=A[i],m=match(a.k);panel.innerHTML=`<span class="tg" style="background:${a.c};color:#0a2f72">${m.length} papers</span><h3>${esc(a.t)}</h3><p>${esc(a.d)}</p><p><b>Highlight:</b> ${esc(a.p)}</p><p class="note" style="margin:0 0 8px">Topics</p><div class="tops">${a.L.map((l,j)=>`<button data-j="${j}">${esc(l[0])} <em>${match(l[1]).length}</em></button>`).join('')}</div><div id="rml">${list(m)}</div><p style="margin:14px 0 0"><button class="lnk" id="rmb">← Back to overview</button></p>`;
panel.querySelectorAll('.tops button').forEach(b=>b.addEventListener('click',()=>{const on=b.classList.toggle('on');panel.querySelectorAll('.tops button').forEach(x=>x!=b&&x.classList.remove('on'));const j=+b.dataset.j;dots.forEach(d=>d.classList.toggle('hot',on&&+d.dataset.a==i&&+d.dataset.l==j));$('rml').innerHTML=list(match(on?a.L[j][1]:a.k))}));
$('rmb').addEventListener('click',intro)};
// centre
const core=el('g',{class:'n',tabindex:0,role:'button','aria-label':'Overview'},NG);
el('circle',{cx:C,cy:C,r:96,fill:'#7cc4ff',class:'core',opacity:.16},core);el('circle',{cx:C,cy:C,r:78,fill:'#0a2f72',stroke:'#7cc4ff','stroke-width':3},core);
[['AI for',-15],['healthcare',17]].forEach(([s,dy])=>{const t=el('text',{x:C,y:C+dy,'text-anchor':'middle','dominant-baseline':'middle','font-size':26,'font-weight':700},core);t.textContent=s});
core.addEventListener('click',intro);
A.forEach((a,i)=>{const ang=(-90+i*72)*Math.PI/180,hx=C+R1*Math.cos(ang),hy=C+R1*Math.sin(ang),g=[];
g.push(el('line',{x1:C,y1:C,x2:hx,y2:hy,class:'ln hub',stroke:a.c},LG));
const n=a.L.length,span=56;
a.L.forEach((l,j)=>{const la=ang+((-span/2+span*(n==1?.5:j/(n-1)))*Math.PI/180),lx=C+R2*Math.cos(la),ly=C+R2*Math.sin(la);
g.push(el('path',{d:`M${hx} ${hy} Q${C+(R1+60)*Math.cos(la)} ${C+(R1+60)*Math.sin(la)} ${lx} ${ly}`,class:'ln'},LG));
const d=el('g',{class:'n leaf pop',style:`animation-delay:${.7+i*.1+j*.05}s`,tabindex:0,role:'button','aria-label':l[0]},NG);d.dataset.a=i;d.dataset.l=j;
el('circle',{cx:lx,cy:ly,r:13,fill:a.c},d);el('title',{},d).textContent=l[0];dots.push(d);g.push(d);
const go=()=>{if(cur!==i)area(i);const b=panel.querySelector(`.tops button[data-j="${j}"]`);if(b&&!b.classList.contains('on'))b.click()};d.addEventListener('click',go);d.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}})});
const h=el('g',{class:'n hubn pop',style:`animation-delay:${.3+i*.1}s`,tabindex:0,role:'button','aria-label':a.t},NG);
el('circle',{cx:hx,cy:hy,r:70,fill:a.c},h);
const ls=a.n.split('\n'),t=el('text',{x:hx,y:hy-(ls.length-1)*11,'text-anchor':'middle','dominant-baseline':'middle','font-size':19,'font-weight':700,fill:'#0a2f72'},h);
ls.forEach((s,k)=>{const ts=el('tspan',{x:hx,dy:k?23:0,fill:'#0a2f72'},t);ts.textContent=s});
h.addEventListener('click',()=>area(i));h.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();area(i)}});
if(matchMedia('(hover:hover)').matches)h.addEventListener('mouseenter',()=>{if(cur!==i)area(i)});
g.push(h);groups.push(g)});
intro();
}

// gallery carousel + lightbox
const gt=$('gt');
if(document.getElementById('gt')){const step=()=>gt.querySelector('.gi').offsetWidth+18;$('gp').addEventListener('click',()=>gt.scrollBy({left:-step(),behavior:'smooth'}));$('gn').addEventListener('click',()=>gt.scrollBy({left:step(),behavior:'smooth'}));
gt.addEventListener('keydown',e=>{if(e.key=='ArrowRight')gt.scrollBy({left:step(),behavior:'smooth'});if(e.key=='ArrowLeft')gt.scrollBy({left:-step(),behavior:'smooth'})})}
const lb=document.getElementById('lb')||(()=>{document.body.insertAdjacentHTML('beforeend','<div id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo viewer"><button id="lbx" aria-label="Close">✕</button><button id="lbp" aria-label="Previous">‹</button><figure><img id="lbi" alt=""><figcaption id="lbc"></figcaption></figure><button id="lbn" aria-label="Next">›</button></div>');return $('lb')})();
let LI=[],li=0;
const lshow=()=>{const [src,t,d]=LI[li];$('lbi').src=src;$('lbi').alt=t;$('lbc').innerHTML=`<b>${esc(t)}</b>${esc(d||'')}`;$('lbp').style.visibility=$('lbn').style.visibility=LI.length>1?'visible':'hidden'};
const lopen=(items,i)=>{LI=items;li=i;lshow();lb.hidden=false;document.body.style.overflow='hidden';$('lbx').focus()};
const lclose=()=>{lb.hidden=true;document.body.style.overflow=''};
$('lbx').addEventListener('click',lclose);lb.addEventListener('click',e=>{if(e.target==lb)lclose()});
$('lbp').addEventListener('click',()=>{li=(li-1+LI.length)%LI.length;lshow()});$('lbn').addEventListener('click',()=>{li=(li+1)%LI.length;lshow()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key=='Escape')lclose();if(e.key=='ArrowRight')$('lbn').click();if(e.key=='ArrowLeft')$('lbp').click()});
document.querySelectorAll('.gopen').forEach(b=>b.addEventListener('click',()=>lopen(window.GAL||[],+b.dataset.i)));
document.querySelectorAll('.gzoom').forEach(b=>b.addEventListener('click',()=>{const vis=[...document.querySelectorAll('.gzoom')].filter(z=>z.offsetParent);lopen(vis.map(z=>[z.dataset.src,z.dataset.cap,'']),Math.max(0,vis.indexOf(b)))}));

// gallery page filter
group($('gf'),b=>{const c=b.dataset.c;document.querySelectorAll('#gg .gg').forEach(g=>g.classList.toggle('hide',c!='all'&&g.dataset.c!=c))});

// news show more
const nlm=$('nlm');if(document.getElementById('nlm'))nlm.addEventListener('click',()=>{const o=$('nl').classList.toggle('open');nlm.setAttribute('aria-expanded',o);nlm.textContent=o?'Show less ↑':'Show all news ('+$('nl').children.length+') ↓'});

// journey: fill line with scroll, reveal steps
const jr=document.getElementById('journey');
if(jr){const fill=jr.querySelector('.jfill'),steps=[...jr.querySelectorAll('.js')];
const io3=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io3.unobserve(e.target)}}),{threshold:.25,rootMargin:'0px 0px -10% 0px'});steps.forEach(s=>io3.observe(s));
const upd=()=>{const r=jr.querySelector('.jline').getBoundingClientRect(),vh=innerHeight;const p=Math.min(1,Math.max(0,(vh*.6-r.top)/r.height));fill.style.height=(p*100)+'%'};
addEventListener('scroll',upd,{passive:true});upd();
if(matchMedia('(prefers-reduced-motion:reduce)').matches)steps.forEach(s=>s.classList.add('in'))}
}
// home page excitement: count-up stats and sweep shine when they come into view
(function(){
  const cards=[...document.querySelectorAll('.stats > div')];
  if(!cards.length||!('IntersectionObserver' in window)) return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run=(card)=>{
    card.classList.add('in');
    const b=card.querySelector('b'), target=parseInt(b.textContent,10);
    if(isNaN(target)||reduce) return;
    const t0=performance.now(), dur=1600;
    const step=t=>{const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3);
      b.textContent=Math.round(target*e).toLocaleString('en-IN');
      if(k<1) requestAnimationFrame(step)};
    requestAnimationFrame(step);
  };
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);io.unobserve(e.target)}}),{threshold:.5});
  cards.forEach((c,i)=>{c.style.transitionDelay=(i*.12)+'s';io.observe(c)});
})();
