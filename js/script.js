const nav=document.getElementById('nav');
const menuBtn=document.getElementById('menuBtn');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));
const themeBtn=document.getElementById('themeBtn');
function setTheme(dark){document.body.classList.toggle('dark',dark);themeBtn.textContent=dark?'☀️':'🌙';localStorage.setItem('theme',dark?'dark':'light');}
setTheme(localStorage.getItem('theme')==='dark');
themeBtn.addEventListener('click',()=>setTheme(!document.body.classList.contains('dark')));
document.querySelectorAll('.colors button').forEach(btn=>btn.addEventListener('click',()=>{
  document.documentElement.style.setProperty('--accent',btn.dataset.color);
  localStorage.setItem('accent',btn.dataset.color);
}));
const savedAccent=localStorage.getItem('accent');
if(savedAccent)document.documentElement.style.setProperty('--accent',savedAccent);
