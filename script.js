const toggle=document.querySelector('.menu-toggle');
if(toggle){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));document.querySelector('.nav').classList.toggle('nav-open',!open);toggle.querySelector('span').textContent=open?'＋':'×';});}
