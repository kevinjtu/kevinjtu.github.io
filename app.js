'use strict';
(() => {
  const data = window.SITE_DATA;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  $('#news-list').innerHTML=data.news.map(n => `<a class="news-item" href="${esc(n.url)}"><span class="news-meta">${esc(n.source)} · ${esc(n.date)}</span> <h4>${esc(n.title)}</h4></a>`).join('');
  $('#gallery').innerHTML=data.photos.map((p,i) => `<button type="button" data-photo="${i}"${i>2?' hidden':''} aria-label="Enlarge photo: ${esc(p.alt)}"><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" width="400" height="300"><span class="photo-caption">${esc(p.alt)}</span></button>`).join('');
  $('#more-photos').addEventListener('click', () => {const open=$('#more-photos').getAttribute('aria-expanded')!=='true';$$('[data-photo]').forEach((b,i) => b.hidden=!open&&i>2);$('#more-photos').setAttribute('aria-expanded',String(open));$('#more-photos').textContent=open?'Show fewer photos':'View all photos';});
  let photoIndex=0;
  const dialog=$('#photo-dialog');
  function showPhoto(i) {photoIndex=(i+data.photos.length)%data.photos.length;const p=data.photos[photoIndex];$('#lightbox-image').src=p.src;$('#lightbox-image').alt=p.alt;$('#lightbox-caption').textContent=p.alt;$('#photo-position').textContent=`${photoIndex+1} / ${data.photos.length}`;}
  $$('[data-photo]').forEach(button => button.addEventListener('click', () => {showPhoto(Number(button.dataset.photo));dialog.showModal();}));
  $('#close-photo').addEventListener('click', () => dialog.close());
  $('#previous-photo').addEventListener('click', () => showPhoto(photoIndex-1));
  $('#next-photo').addEventListener('click', () => showPhoto(photoIndex+1));
  dialog.addEventListener('click', e => {if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('keydown', e => {if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(photoIndex-1);}if(e.key==='ArrowRight'){e.preventDefault();showPhoto(photoIndex+1);}});
  function updateTheme() {const dark=document.documentElement.dataset.theme==='dark';$('#theme-toggle').textContent=dark?'Light appearance':'Dark appearance';$('#theme-toggle').setAttribute('aria-pressed',String(dark));$('meta[name="theme-color"]').content=dark?'#181818':'#ffffff';}
  $('#theme-toggle').addEventListener('click', () => {const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('kevin-theme',next);}catch{}updateTheme();});updateTheme();
  $('#copyright-year').textContent=new Date().getFullYear();
})();
