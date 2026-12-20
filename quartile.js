(()=>{
// SCImago (SJR) best quartile per journal, checked Dec 2026
const QM=[['Consumer Electronics','Q1'],['Computational Social Systems','Q1'],['Physical Communication','Q2'],['Computers and Electrical Engineering','Q1'],['Materials Today Communications','Q1'],['IEEE Access','Q1'],['Frontiers in Medical Technology','Q1'],['Engineering Applications of Artificial Intelligence','Q1'],['Biomedical Signal Processing and Control','Q1'],['Frontiers in Digital Health','Q1'],['Transactions on Artificial Intelligence','Q1'],['Biomedical and Health Informatics','Q1'],['IEEE Sensors Letters','Q2'],['Applied Mathematics and Computer Science','Q2'],['Visual Communication and Image Representation','Q1'],['Biocybernetics and Biomedical Engineering','Q1'],['Information (MDPI)','Q2'],['Information Sciences','Q1'],['BMC Bioinformatics','Q1'],['Health & Social Care','Q1'],['Big Data and Cognitive Computing','Q2'],['Sensors, vol','Q1'],['IETE Journal of Research','Q2'],['Computational Vision and Robotics','Q3']];
const P=(window.PUBS||[]).filter(p=>p[0]=='j');
const q=v=>{for(const [k,x] of QM)if(v.includes(k))return x;return 'Other'};
const C={Q1:'#1a66d9',Q2:'#5aa9ff',Q3:'#ffc857',Q4:'#c3a6ff',Other:'#cbd5e1'};
const cnt={};P.forEach(p=>{const x=q(p[2]);cnt[x]=(cnt[x]||0)+1});
const keys=['Q1','Q2','Q3','Q4','Other'].filter(k=>cnt[k]);const tot=P.length;
const box=document.getElementById('qchart');if(!box)return;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=80,L=2*Math.PI*R;let off=0;
const segs=keys.map(k=>{const len=cnt[k]/tot*L;const s=`<circle class="qs" data-k="${k}" r="${R}" cx="110" cy="110" fill="none" stroke="${C[k]}" stroke-width="34" stroke-dasharray="${len} ${L-len}" stroke-dashoffset="${-off}" transform="rotate(-90 110 110)"/>`;off+=len;return s}).join('');
box.innerHTML=`<div class="qwrap"><svg viewBox="0 0 220 220" class="qsvg" role="img" aria-label="Journal papers by quartile">${segs}<text x="110" y="104" text-anchor="middle" class="qn" id="qn">${Math.round(cnt.Q1/tot*100)}%</text><text x="110" y="128" text-anchor="middle" class="ql" id="ql">in Q1 journals</text></svg>
<div class="qleg">${keys.map(k=>`<button data-k="${k}"><i style="background:${C[k]}"></i><b>${k}</b><span>${cnt[k]} paper${cnt[k]>1?'s':''} · ${Math.round(cnt[k]/tot*100)}%</span></button>`).join('')}<p class="note" style="margin:10px 0 0">${tot} journal articles. Tap a quartile to see its papers.</p></div></div><ol class="qlist" id="qlist" hidden></ol>`;
const list=document.getElementById('qlist'),qn=document.getElementById('qn'),ql=document.getElementById('ql');
const pick=k=>{box.querySelectorAll('.qs').forEach(s=>s.classList.toggle('dim',k&&s.dataset.k!=k));box.querySelectorAll('.qleg button').forEach(b=>b.classList.toggle('on',b.dataset.k==k));
 if(!k){qn.textContent=Math.round(cnt.Q1/tot*100)+'%';ql.textContent='in Q1 journals';list.hidden=true;return}
 qn.textContent=cnt[k];ql.textContent=k+' papers';list.innerHTML=P.filter(p=>q(p[2])==k).map(p=>`<li>${esc(p[1])}<span>${esc(p[2])}</span></li>`).join('');list.hidden=false};
let cur=null;const tog=k=>{cur=cur==k?null:k;pick(cur)};
box.querySelectorAll('.qleg button,.qs').forEach(e=>e.addEventListener('click',()=>tog(e.dataset.k)));
// quartile badges in full list
document.querySelectorAll('#pubs li').forEach(li=>{const v=li.querySelector('span')?.textContent||'';const x=q(v);if(x!='Other'&&!li.querySelector('.qb')&&P.some(p=>p[2]==v))li.querySelector('b').insertAdjacentHTML('afterend',` <em class="qb" style="background:${C[x]}">${x}</em>`)});
const obs=new MutationObserver(()=>document.querySelectorAll('#pubs li').forEach(li=>{if(li.querySelector('.qb'))return;const v=li.querySelector('span')?.textContent||'';const x=q(v);if(x!='Other'&&P.some(p=>p[2]==v))li.querySelector('b').insertAdjacentHTML('afterend',` <em class="qb" style="background:${C[x]}">${x}</em>`)}));
const pl=document.getElementById('pubs');if(pl)obs.observe(pl,{childList:true});
})();
