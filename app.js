'use strict';
(() => {
  const data = window.SITE_DATA;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const selectedIds = ['breast','hif1a','medulloblastoma','telemedicine','fume-hoods','incineration'];
  const state = {scope:'selected',query:'',topic:'all'};
  const markName = text => esc(text).replace(/Kevin (?:J\.? )?Tu\*?|Tu KJ\*?|Tu K\b/g, '<strong>$&</strong>');
  const topicNames = {precision:'Precision medicine',sustainability:'Sustainability',access:'Access to care',education:'Education'};

  function renderPublications() {
    let publications = state.scope === 'selected' ? selectedIds.map(id => data.publications.find(p => p.id === id)).filter(Boolean) : [...data.publications];
    publications = publications.filter(p => (state.topic === 'all' || p.topics.includes(state.topic)) && `${p.title} ${p.authors} ${p.journal} ${p.year || ''} ${p.status} ${p.topics.map(t => topicNames[t]).join(' ')}`.toLocaleLowerCase().includes(state.query));
    $$('#publications [data-scope]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scope === state.scope)));
    $('#publication-count').textContent = `${publications.length} ${publications.length === 1 ? 'work' : 'works'}`;
    $('#show-all-publications').hidden = state.scope === 'all';
    $('#show-all-publications').textContent = `Browse all ${data.publications.length} publications`;
    $('#publication-list').innerHTML = publications.length ? publications.map(p => {
      const status = p.status === 'under review' ? 'Under review' : p.status === 'accepted' ? 'Accepted' : '';
      const shortAuthors = p.first ? 'Kevin J. Tu and colleagues' : 'With Kevin J. Tu';
      return `<article class="publication" id="paper-${esc(p.id)}"><div class="publication-meta"><span>${esc(p.year || 'Manuscript')}</span><span aria-hidden="true">·</span><span class="journal">${esc(p.journal || topicNames[p.topics[0]])}</span>${status ? `<span class="review-tag">${status}</span>` : ''}</div><h3>${p.url ? `<a href="${esc(p.url)}">${esc(p.title)}</a>` : esc(p.title)}</h3><p class="publication-authors">${markName(shortAuthors)}${p.corresponding ? ' · Corresponding author' : ''}${p.equal_contribution ? ' · Equal contribution' : ''}</p><details class="paper-details"><summary>Citation & details</summary><div class="paper-detail-content">${p.thumbnail ? `<img src="${esc(p.thumbnail)}" alt="Figure from ${esc(p.title)}" loading="lazy">` : ''}<p>${markName(p.authors)}</p><p>${esc(p.journal || '')}${p.year ? `, ${esc(p.year)}` : ''}${status ? ` · ${status}` : ''}${p.doi ? `. DOI: ${esc(p.doi)}` : ''}</p>${p.url ? `<a class="text-link" href="${esc(p.url)}">Read publication</a>` : '<p>Manuscript details will be available upon publication.</p>'}</div></details></article>`;
    }).join('') : '<div class="empty-state"><p>No publications match your search.</p><button id="reset-search">Clear search and filters</button></div>';
    $('#reset-search')?.addEventListener('click', () => {state.scope='all';state.query='';state.topic='all';$('#publication-search').value='';$('#publication-topic').value='all';renderPublications();$('#publication-search').focus();});
  }
  $$('[data-scope]').forEach(button => button.addEventListener('click', () => {state.scope=button.dataset.scope;state.query='';state.topic='all';$('#publication-search').value='';$('#publication-topic').value='all';renderPublications();}));
  $('#show-all-publications').addEventListener('click', () => {state.scope='all';renderPublications();$('[data-scope="all"]').focus();});
  $('#publication-search').addEventListener('input', e => {state.query=e.target.value.trim().toLocaleLowerCase();state.scope='all';renderPublications();});
  $('#publication-topic').addEventListener('change', e => {state.topic=e.target.value;state.scope='all';renderPublications();});
  $$('.topic-link').forEach(a => a.addEventListener('click', () => {state.scope='all';state.topic=a.dataset.topic;state.query='';$('#publication-search').value='';$('#publication-topic').value=state.topic;renderPublications();}));
  renderPublications();

  function records(items) {return items.map(item => `<article class="record"><div><h4>${item.url ? `<a href="${esc(item.url)}">${esc(item.title)}</a>` : esc(item.title)}</h4><p>${esc(item.role)}</p>${item.location ? `<p>${esc(item.location)}</p>` : ''}</div><span class="date">${esc(item.date)}</span></article>`).join('');}
  for (const key of ['education','experience','work']) {$('#'+key+'-list').innerHTML=records(data[key]);if ($('#'+key+'-count')) $('#'+key+'-count').textContent=data[key].length;}
  const awardIndexes = [2,5,10,4];
  function awards(items) {return items.map(item => `<article class="award"><div class="award-heading"><h3>${esc(item.title)}</h3><span class="date">${esc(item.meta)}</span></div><p>${esc(item.description)}</p></article>`).join('');}
  $('#selected-awards').innerHTML=awards(awardIndexes.map(i => data.awards[i]));
  $('#other-awards').innerHTML=awards(data.awards.filter((_,i) => !awardIndexes.includes(i)));
  $('#award-count').textContent=data.awards.length-awardIndexes.length;
  $('#grant-list').innerHTML=awards(data.grants);$('#grant-count').textContent=data.grants.length;
  $('#abstract-list').innerHTML=data.abstracts.map(c => `<li>${markName(c)}</li>`).join('');$('#abstract-count').textContent=data.abstracts.length;
  $('#news-list').innerHTML=data.news.map(n => `<a class="news-item" href="${esc(n.url)}"><span class="news-meta">${esc(n.source)} · ${esc(n.date)}</span> <h4>${esc(n.title)}</h4></a>`).join('');
  function renderTalks() {const category=$('#talk-category').value;const talks=data.talks.filter(t => category==='all'||t.group===category);$('#talk-list').innerHTML=talks.map(t => `<article class="talk"><span class="year">${esc(t.year)}</span><p>${markName(t.citation)}</p></article>`).join('');$('#talk-results').textContent=`${talks.length} presentations`;}
  $('#recent-talks').innerHTML=data.talks.filter(t=>t.group==='national').slice(0,3).map(t=>`<article class="talk"><p>${markName(t.citation)}</p></article>`).join('');
  $('#talk-count').textContent=data.talks.length;$('#talk-category').addEventListener('change',renderTalks);renderTalks();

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
