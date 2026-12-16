"use strict";
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';
toggle.setAttribute('aria-expanded',String(open));
nav.classList.toggle('is-open',open);
toggle.textContent=open?'Close ×':'☰ Menu'});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){nav.classList.remove('is-open');
toggle.setAttribute('aria-expanded','false');
toggle.textContent='☰ Menu';
toggle.focus()}});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('is-open');
toggle.setAttribute('aria-expanded','false');
toggle.textContent='☰ Menu'}));

