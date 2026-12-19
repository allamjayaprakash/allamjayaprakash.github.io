{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// menu
const mb=$('mb'),ov=$('ov');
if(mb){const set=o=>{mb.setAttribute('aria-expanded',o);ov.hidden=!o;document.body.style.overflow=o?'hidden':''};
mb.addEventListener('click',()=>set(ov.hidden));addEventListener('keydown',e=>{if(e.key=='Escape')set(false)})}
// page transitions
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||e.metaKey||e.ctrlKey||a.target)return;e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=a.href,200)});
addEventListener('pageshow',()=>document.body.classList.remove('out'));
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
}
