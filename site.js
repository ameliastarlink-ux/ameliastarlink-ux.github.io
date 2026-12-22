(function(){
 'use strict';
 const key='sg-inquiry-v1';
 let fallback=[];
 function get(){try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'&&/^SG-\d{3}$/.test(x)):[]}catch(e){return fallback.slice()}}
 function set(a){fallback=a.slice();try{localStorage.setItem(key,JSON.stringify(a))}catch(e){};document.dispatchEvent(new CustomEvent('sg:inquiry-change',{detail:a.slice()}))}
 function add(id){const a=get();if(!a.includes(id))set([...a,id])}
 function remove(id){set(get().filter(x=>x!==id))}
 function toggle(id){get().includes(id)?remove(id):add(id)}
 window.SG_INQUIRY={get,add,remove,toggle};
 function refresh(){
  const ids=get();
  document.querySelectorAll('.inquiry-count').forEach(el=>{el.textContent=ids.length;el.hidden=!ids.length});
  document.querySelectorAll('[data-add]').forEach(b=>{const active=ids.includes(b.dataset.add);b.setAttribute('aria-pressed',String(active));b.textContent=active?'✓ Added':(b.closest('.detail-content')?'+ Add to inquiry list':'+ Inquiry');b.setAttribute('aria-label',active?'Remove '+b.dataset.add+' from inquiry list':'Add '+b.dataset.add+' to inquiry list')});
 }
 document.addEventListener('DOMContentLoaded',()=>{
  const toggleNav=document.querySelector('.mobile-toggle'), nav=document.querySelector('.nav-links');
  if(toggleNav&&nav){toggleNav.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggleNav.setAttribute('aria-expanded',String(open));toggleNav.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggleNav.setAttribute('aria-expanded','false')}))}
  document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b){toggle(b.dataset.add);refresh()}});
  document.addEventListener('sg:inquiry-change',refresh);window.addEventListener('storage',refresh);
  refresh();
 });
})();
