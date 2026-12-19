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
}
