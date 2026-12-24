'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let english = false;
function toggleLang(){ english=!english; document.body.classList.toggle('english',english); document.documentElement.lang=english?'en':'om'; $('#langBtn').textContent=english?'OR':'EN'; }
window.toggleLang=toggleLang;
$('#year').textContent=new Date().getFullYear();
$('#navlinks')?.addEventListener('click',e=>{if(e.target.closest('a'))$('#navlinks').classList.remove('open')});

// Search the service cards by title, description, or included repair type.
const searchInput=$('#serviceSearch');
searchInput?.addEventListener('input',()=>{
 const q=searchInput.value.trim().toLocaleLowerCase(); let shown=0;
 $$('.service-card').forEach(card=>{const match=card.textContent.toLocaleLowerCase().includes(q);card.hidden=!match;if(match)shown++});
 $('#searchEmpty').hidden=shown!==0;
});

// Customer messages are sent directly to the business WhatsApp account.
$('#messageForm')?.addEventListener('submit',e=>{
 e.preventDefault(); const name=$('#customerName').value.trim(), phone=$('#customerPhone').value.trim(), message=$('#customerMessage').value.trim();
 if(!name||!message){alert('Maqaa fi ergaa guuti.');return;}
 const body=`Akkam Reedii ElectroTech, maqaan koo ${name}.\nBilbila: ${phone||'Hin kennamne'}\nErgaa: ${message}`;
 window.open(`https://wa.me/251950448040?text=${encodeURIComponent(body)}`,'_blank','noopener');
});

const STORE='reedii-electrotech-admin-v1';
const getData=()=>{try{return JSON.parse(localStorage.getItem(STORE))||{services:[],reviews:[],gallery:[]}}catch{return{services:[],reviews:[],gallery:[]}}};
const saveData=d=>localStorage.setItem(STORE,JSON.stringify(d));
function renderAdmin(){
 const d=getData(); $('#serviceCount').textContent=$$('.service-card').length+d.services.length; $('#reviewCount').textContent=d.reviews.length; $('#galleryCount').textContent=d.gallery.length;
 $('#adminServices').innerHTML=d.services.map((s,i)=>`<div class="admin-row"><span><b>${escapeHtml(s.name)}</b><small>${escapeHtml(s.desc)}</small></span><button class="admin-delete" data-delete-service="${i}">Delete</button></div>`).join('')||'<p class="muted">Tajaajilli dabalame hin jiru.</p>';
 $('#adminReviews').innerHTML=d.reviews.map((r,i)=>`<div class="admin-row"><span><b>${escapeHtml(r.name)} · ${'★'.repeat(r.rating)}</b><small>${escapeHtml(r.text)}</small></span><button class="admin-delete" data-delete-review="${i}">Delete</button></div>`).join('')||'<p class="muted">Review hin jiru.</p>';
 $('#adminGallery').innerHTML=d.gallery.map((g,i)=>`<div class="admin-row"><span><b>${escapeHtml(g.caption)}</b><small>${escapeHtml(g.url)}</small></span><button class="admin-delete" data-delete-gallery="${i}">Delete</button></div>`).join('')||'<p class="muted">Suuraan hin dabal amne.</p>';
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$('#adminToggle')?.addEventListener('click',()=>{const p=$('#adminPanel');p.hidden=!p.hidden;if(!p.hidden){renderAdmin();p.scrollIntoView({behavior:'smooth'});}});
$('#addServiceForm')?.addEventListener('submit',e=>{e.preventDefault();const d=getData();d.services.push({name:$('#newServiceName').value.trim(),desc:$('#newServiceDesc').value.trim()});saveData(d);e.target.reset();renderAdmin();});
$('#addReviewForm')?.addEventListener('submit',e=>{e.preventDefault();const d=getData();d.reviews.push({name:$('#reviewName').value.trim(),rating:Number($('#reviewRating').value),text:$('#reviewText').value.trim()});saveData(d);e.target.reset();renderAdmin();});
$('#addGalleryForm')?.addEventListener('submit',e=>{e.preventDefault();const d=getData();d.gallery.push({caption:$('#galleryCaption').value.trim(),url:$('#galleryUrl').value.trim()});saveData(d);e.target.reset();renderAdmin();});
$('#adminPanel')?.addEventListener('click',e=>{const d=getData();const s=e.target.dataset.deleteService,r=e.target.dataset.deleteReview,g=e.target.dataset.deleteGallery;if(s!==undefined)d.services.splice(Number(s),1);if(r!==undefined)d.reviews.splice(Number(r),1);if(g!==undefined)d.gallery.splice(Number(g),1);saveData(d);renderAdmin();});

// Customer-submitted reviews are stored locally and displayed as pending in the admin panel.
$('#reviewForm')?.addEventListener('submit',e=>{e.preventDefault();const d=getData();d.reviews.push({name:$('#publicReviewName').value.trim(),rating:Number($('#publicReviewRating').value),text:$('#publicReviewText').value.trim()});saveData(d);e.target.reset();alert('Galatoomi! Yaadni kee galmaa’eera.');renderAdmin();});
