let english=false;
function toggleLang(){
  english=!english;
  document.body.classList.toggle('english',english);
  document.documentElement.lang=english?'en':'om';
  const label=english?'OR':'EN';
  const langBtn=document.getElementById('langBtn');
  const settingsLangBtn=document.getElementById('settingsLangBtn');
  if(langBtn) langBtn.textContent=label;
  if(settingsLangBtn) settingsLangBtn.textContent=label;
  try{localStorage.setItem('reedii-language',english?'en':'om')}catch(e){}
}
function openPanel(id){
  closePanels();
  const panel=document.getElementById(id);
  if(!panel)return;
  document.getElementById('panelBackdrop').classList.add('show');
  panel.classList.add('open');
  panel.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closePanels(){
  document.querySelectorAll('.side-panel').forEach(p=>{p.classList.remove('open');p.setAttribute('aria-hidden','true')});
  const backdrop=document.getElementById('panelBackdrop');
  if(backdrop)backdrop.classList.remove('show');
  document.body.style.overflow='';
}
function toggleTheme(){
  document.body.classList.toggle('light-theme');
  const light=document.body.classList.contains('light-theme');
  const btn=document.getElementById('themeBtn');
  if(btn)btn.textContent=light?'🌙':'☀️';
  try{localStorage.setItem('reedii-theme',light?'light':'dark')}catch(e){}
}
async function shareWebsite(){
  const shareData={title:'REEDII ELECTROTECH',text:'REEDII ELECTROTECH - Mobile, computer, software, solar and electronics services. Nageellee Manya, Ethiopia.',url:window.location.href};
  try{if(navigator.share){await navigator.share(shareData)}else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(shareData.url);alert('Website link copied!')}else{prompt('Copy website link:',shareData.url)}}catch(e){if(e.name!=='AbortError')alert('Unable to share this link right now.')}
}
document.addEventListener('DOMContentLoaded',()=>{
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
  document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navlinks').classList.remove('open')));
  try{
    const savedLang=localStorage.getItem('reedii-language');
    if(savedLang==='en'&&!english)toggleLang();
    if(localStorage.getItem('reedii-theme')==='light'&&!document.body.classList.contains('light-theme'))toggleTheme();
    document.getElementById('profileName').value=localStorage.getItem('reedii-profile-name')||'';
    document.getElementById('profileEmail').value=localStorage.getItem('reedii-profile-email')||'';
  }catch(e){}
  document.getElementById('profileForm')?.addEventListener('submit',e=>{
    e.preventDefault();
    try{localStorage.setItem('reedii-profile-name',document.getElementById('profileName').value.trim());localStorage.setItem('reedii-profile-email',document.getElementById('profileEmail').value.trim());alert('Profile saved on this device.')}catch(err){alert('Could not save profile in this browser.')}
  });
  document.getElementById('loginForm')?.addEventListener('submit',e=>{
    e.preventDefault();
    const notice=document.getElementById('loginNotice');
    notice.textContent=english?'Login is a front-end preview only. Connect Firebase Authentication or a secure backend to enable real accounts.':'Login kun fuula agarsiisaa qofa. Account dhugaa hojjechuuf Firebase Authentication ykn backend nageenya qabu walqabsiisuu barbaachisa.';
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanels()});
});
