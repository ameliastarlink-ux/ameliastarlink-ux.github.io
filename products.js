document.addEventListener('DOMContentLoaded',()=>{
 const grid=document.getElementById('productGrid');if(!grid)return;
 const cards=[...grid.querySelectorAll('.product-card')];
 const search=document.getElementById('search'), sort=document.getElementById('sort'), review=document.getElementById('includeReview'), count=document.getElementById('resultCount'), summary=document.getElementById('filterSummary'), empty=document.getElementById('noResults'), pager=document.getElementById('pagination'), alert=document.getElementById('modelAlert'),clear=document.getElementById('clearSearch');
 const models={all:'All equipment',mini:'Starlink Mini',standard4:'Standard 4 (Gen 3)',standard4x:'Standard 4 X (V4)',v5:'Starlink V5',gen2:'Standard Actuated (Gen 2 / V2)'};
 const categories={all:'All categories',power:'Power & charging',cables:'Power cables & connections',magnetic:'Magnetic & vehicle mounts',mounts:'Roof, wall, RV & marine mounts',bases:'Base adapters & tripods',cases:'Protective covers & cases',data:'Network & data accessories',router:'Router mounts & cable management',hardware:'Installation hardware'};
 const p=new URLSearchParams(location.search);const old={gen3:'standard4',v4:'standard4x',v2:'gen2'};
 let model=old[p.get('series')]||p.get('series')||'all',cat=p.get('category')||'all',page=1; if(!Object.hasOwn(models,model))model='all';if(!Object.hasOwn(categories,cat))cat='all';
 search.value=p.get('q')||'';review.checked=p.get('review')==='1'; if(['az','id'].includes(p.get('sort')))sort.value=p.get('sort');
 const pageSize=12;
 const normalize=s=>s.toLowerCase().replace(/[–—-]/g,' ').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
 const names=cards.map(c=>normalize(c.dataset.search));
 function refreshFacets(){
  document.querySelectorAll('[data-model]').forEach(b=>{const on=b.dataset.model===model;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});
  document.querySelectorAll('[data-cat]').forEach(b=>{const on=b.dataset.cat===cat;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});
 }
 function params(){
  const q=new URLSearchParams();if(model!=='all')q.set('series',model);if(cat!=='all')q.set('category',cat);if(search.value.trim())q.set('q',search.value.trim());if(review.checked)q.set('review','1');if(sort.value!=='featured')q.set('sort',sort.value);
  // Keep filters shareable; file:// previews also work without an HTTP server.
  try{history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(e){}
 }
 function apply(scroll=false){
  refreshFacets();
  const words=normalize(search.value).split(' ').filter(Boolean);
  let results=cards.filter((c,i)=>{
   const fits=model==='all'||c.dataset.series.split(' ').includes(model)||(review.checked&&c.dataset.review.split(' ').includes(model));
   return fits&&(cat==='all'||c.dataset.category===cat)&&words.every(w=>names[i].includes(w))
  });
  if(sort.value==='az')results.sort((a,b)=>a.dataset.title.localeCompare(b.dataset.title));
  if(sort.value==='id')results.sort((a,b)=>a.dataset.id.localeCompare(b.dataset.id));
  const pages=Math.max(1,Math.ceil(results.length/pageSize));page=Math.min(Math.max(page,1),pages);
  cards.forEach(c=>c.hidden=true);
  const visible=results.slice((page-1)*pageSize,page*pageSize);visible.forEach(c=>{c.hidden=false;grid.appendChild(c)});
  count.textContent=results.length+' product '+(results.length===1?'family':'families');
  summary.textContent=models[model]+' · '+categories[cat]+(results.length?' · '+((page-1)*pageSize+1)+'–'+Math.min(page*pageSize,results.length)+' shown':'');
  empty.hidden=results.length!==0;clear.hidden=!search.value;pager.innerHTML='';
  if(pages>1){
   const make=(label,n,disabled=false,active=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;if(active)b.setAttribute('aria-current','page');b.addEventListener('click',()=>{page=n;apply(true)});pager.append(b)};
   make('‹ Previous',page-1,page===1);for(let i=1;i<=pages;i++)make(String(i),i,false,i===page);make('Next ›',page+1,page===pages);
  }
  let msg='';
  if(model==='standard4'||model==='standard4x')msg='Standard 4 (Router Mini) and Standard 4 X (Router 3 / V4) are separate kit configurations. Gen 3 market names do not establish universal compatibility.';
  if(model==='v5')msg='V5 is for fixed installations only. Shared Mini/V5 listings require the exact adapter and mounting configuration to be checked.';
  if(model==='gen2')msg='For rectangular Standard Actuated hardware (Gen 2 / V2), not the circular first-generation terminal.';
  if(review.checked&&model!=='all')msg+=(msg?' ':'')+'Relevant review candidates are included; their fit is not confirmed.';
  alert.hidden=!msg;alert.textContent=msg;
  params();if(scroll)document.getElementById('browse').scrollIntoView({behavior:'smooth'});
 }
 function reset(){model='all';cat='all';page=1;search.value='';review.checked=false;sort.value='featured';apply()}
 document.getElementById('modelFilters').addEventListener('click',e=>{const b=e.target.closest('[data-model]');if(b){model=b.dataset.model;page=1;apply()}});
 document.getElementById('categoryFilters').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;page=1;apply()}});
 search.addEventListener('input',()=>{page=1;apply()});sort.addEventListener('change',()=>{page=1;apply()});review.addEventListener('change',()=>{page=1;apply()});clear.addEventListener('click',()=>{search.value='';page=1;apply();search.focus()});
 document.getElementById('resetFilters').addEventListener('click',reset);document.getElementById('emptyReset').addEventListener('click',reset);
 // Compact, accessible filter disclosure on smaller screens.
 const filter=document.querySelector('.filters');filter.id='productFilters';const toggle=document.createElement('button');toggle.type='button';toggle.className='filter-mobile';toggle.setAttribute('aria-controls','productFilters');toggle.setAttribute('aria-expanded','false');toggle.textContent='Filter by equipment or category  +';filter.before(toggle);toggle.addEventListener('click',()=>{let open=filter.classList.toggle('mobile-open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Hide filters  −':'Filter by equipment or category  +'});
 apply();
});
