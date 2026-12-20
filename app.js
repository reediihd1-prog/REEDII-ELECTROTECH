let english=false;
function toggleLang(){english=!english;document.body.classList.toggle('english',english);document.documentElement.lang=english?'en':'om';document.getElementById('langBtn').textContent=english?'OR':'EN';}
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navlinks').classList.remove('open')));
