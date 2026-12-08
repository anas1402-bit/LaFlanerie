const mb=document.getElementById('mb'),nv=document.getElementById('nv');
mb.onclick=()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('.mc').forEach(s=>s.hidden=b.dataset.t!=='all'&&s.dataset.c!==b.dataset.t)});
document.querySelectorAll('form.f').forEach(f=>f.onsubmit=e=>{e.preventDefault();
 const d=new FormData(f),t=[...d].map(([k,v])=>k+': '+v).join('\n');
 window.open('https://wa.me/917262028436?text='+encodeURIComponent('La Flânerie '+f.dataset.wa+'\n'+t),'_blank','noopener');
 f.querySelector('.fm').textContent='Opening WhatsApp with your details. Press send there to confirm.'});
const d=document.querySelector('input[type=date]');if(d)d.min=new Date().toISOString().slice(0,10);
