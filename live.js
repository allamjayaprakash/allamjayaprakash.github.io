{
const AUTHOR='A5001288599';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
// Snapshot used if the live request fails (OpenAlex, 19 Dec 2026)
const FALLBACK={cited_by_count:1314,works_count:52,summary_stats:{h_index:21,i10_index:27},counts_by_year:[
{year:2019,works_count:2,cited_by_count:2},{year:2020,works_count:2,cited_by_count:4},{year:2021,works_count:4,cited_by_count:19},
{year:2022,works_count:8,cited_by_count:116},{year:2023,works_count:8,cited_by_count:238},{year:2024,works_count:8,cited_by_count:270},
{year:2025,works_count:8,cited_by_count:326},{year:2026,works_count:11,cited_by_count:336}]};

// Google Scholar citations per year, read from the Scholar profile chart on 19 Dec 2026 (scaled to the exact since-2021 total of 1613)
const GS={2021:21,2022:103,2023:312,2024:386,2025:413,2026:378};
const count=(el,n)=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=n;return}let t0;const f=t=>{t0??=t;const k=Math.min((t-t0)/1300,1);el.textContent=Math.round(n*(1-(1-k)**3)).toLocaleString('en-IN');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};

function stats(a,live){
  count($('lc'),a.cited_by_count);count($('lh'),a.summary_stats.h_index);count($('li'),a.summary_stats.i10_index);count($('lw'),a.works_count);
  document.querySelectorAll('.gs').forEach(e=>count(e,+e.dataset.n));
  $('lstat').textContent=live?'Google Scholar figures · live OpenAlex data updated '+new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'Showing saved figures (live data could not load right now)';
  const wc={};a.counts_by_year.forEach(c=>wc[c.year]=c.works_count);
  chart(Object.keys(GS).map(y=>({year:+y,cited_by_count:GS[y],works_count:wc[y]||0})));
}

function chart(rows){
  const box=$('three');
  if(!window.THREE||!box)return;
  const W=()=>box.clientWidth,H=()=>box.clientHeight;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(40,W()/H(),.1,200);
  const r=new THREE.WebGLRenderer({antialias:true,alpha:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(W(),H());box.prepend(r.domElement);
  scene.add(new THREE.AmbientLight(0xffffff,.55));
  const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(6,14,10);scene.add(dl);
  const pl=new THREE.PointLight(0x3d8bff,1,40);pl.position.set(-8,6,6);scene.add(pl);
  const n=rows.length,gap=1.6,x0=-(n-1)*gap/2;
  const mx=Math.max(...rows.map(c=>c.cited_by_count),1),S=7/mx;
  const grid=new THREE.GridHelper(n*gap+3,n+2,0xb9c8e6,0xdde6f5);scene.add(grid);
  const label=(txt,col,size)=>{const c=document.createElement('canvas');c.width=256;c.height=96;const g=c.getContext('2d');g.font=`700 ${size}px Space Grotesk, Inter, sans-serif`;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,128,48);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));sp.scale.set(1.9,.71,1);return sp};
  const bars=[];
  rows.forEach((c,i)=>{
    const x=x0+i*gap;
    [[c.cited_by_count*S,0x3d8bff,-.4,c.cited_by_count],[c.works_count*20*S,0x0b3a8f,.45,c.works_count]].forEach(([h,col,z,v])=>{
      const hh=Math.max(h,.05);
      const m=new THREE.Mesh(new THREE.BoxGeometry(.62,1,.62),new THREE.MeshStandardMaterial({color:col,roughness:.35,metalness:.2,emissive:col,emissiveIntensity:.12}));
      m.position.set(x,0,z);m.scale.y=.001;m.userData={h:hh};scene.add(m);bars.push(m);
      const l=label(String(v),col==0x3d8bff?'#1a66d9':'#0b2a66',46);l.position.set(x,hh+.45,z);l.userData={h:hh};l.material.opacity=0;scene.add(l);bars.push(l);
    });
    const yl=label(String(c.year),'#33415c',40);yl.position.set(x,-.05,1.55);scene.add(yl);
  });
  cam.position.set(9,8,13);
  const ctl=new THREE.OrbitControls(cam,r.domElement);
  ctl.target.set(0,2.4,0);ctl.enableDamping=true;ctl.minDistance=7;ctl.maxDistance=30;ctl.maxPolarAngle=Math.PI/2.05;
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  ctl.autoRotate=!still;ctl.autoRotateSpeed=.8;
  ctl.addEventListener('start',()=>{ctl.autoRotate=false;box.style.cursor='grabbing'});
  ctl.addEventListener('end',()=>box.style.cursor='grab');
  let t0=null;
  const loop=t=>{
    t0??=t;const k=still?1:Math.min((t-t0)/1600,1),e=1-(1-k)**3;
    bars.forEach(b=>{if(b.isMesh){b.scale.y=Math.max(b.userData.h*e,.001);b.position.y=b.scale.y/2}else b.material.opacity=Math.max(0,(k-.7)/.3)});
    ctl.update();r.render(scene,cam);requestAnimationFrame(loop)};
  requestAnimationFrame(loop);
  const ro=new ResizeObserver(()=>{cam.aspect=W()/H();cam.updateProjectionMatrix();r.setSize(W(),H())});ro.observe(box);
}

function works(list){
  $('works').innerHTML=list.map(w=>{
    const src=w.primary_location?.source?.display_name||'';
    const doi=w.doi?`<a href="${esc(w.doi)}">DOI ↗</a>`:'';
    const gs=`<a href="https://scholar.google.com/scholar?q=${encodeURIComponent('"'+(w.display_name||'')+'"')}">Google Scholar ↗</a>`;
    return `<li><div><b>${esc(w.display_name)}</b><span>${esc(src)}${src?' · ':''}${esc(w.publication_year)}</span><span>${doi}${gs}</span></div><em>${esc(w.cited_by_count)}<small>citations</small></em></li>`}).join('');
}

fetch('https://api.openalex.org/authors/'+AUTHOR).then(r=>{if(!r.ok)throw 0;return r.json()}).then(a=>stats(a,true)).catch(()=>stats(FALLBACK,false));
fetch(`https://api.openalex.org/works?filter=author.id:${AUTHOR}&sort=cited_by_count:desc&per_page=25`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>works(d.results||[])).catch(()=>{$('works').innerHTML='<li><div><b>The live list could not load right now.</b><span><a href="https://scholar.google.com/citations?user=-GplJh4AAAAJ&hl=en">See all papers on Google Scholar ↗</a></span></div></li>'});
}
