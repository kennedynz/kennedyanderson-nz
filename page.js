/* How the page works. The words, links and photos are in links.js. */
{
const D = window.PAGE, $ = (s, r = document) => r.querySelector(s), mag = $('#mag');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wide = matchMedia('(min-width:860px)');

// tracking goes on our own sites only
const url = l => { const u = new URL(l.link), t = D.tracking;
  if (l.tag && D.ourSites.some(d => u.hostname === d || u.hostname.endsWith('.' + d)))
    Object.entries({ source: t.source, medium: t.medium, campaign: t.campaign, content: l.tag }).forEach(([k, v]) => u.searchParams.set('utm_' + k, v));
  return esc(u.href); };

const icons = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.3 6.7v.01"/>',
  tiktok: '<path d="M13 3v12.2a3.9 3.9 0 1 1-3.9-3.9M13 3c.3 3 2.4 4.9 5.4 5.1"/>',
  youtube: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v5M8 7.8v.01M12 16v-5M12 13.4c0-3 4-3 4 0V16"/>' };
const arrow = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>';

mag.innerHTML = `<section class="cv" aria-label="The cover"><img alt="Kennedy Anderson">
<div class="iss"><span>${esc(D.issue)}</span><button type="button" id="swap"></button></div>
<h1 aria-label="${esc(D.name)} Anderson, ${esc(D.role)}"><span>${esc(D.name)}</span></h1>
<div class="low"><a class="lead" href="${url(D.main)}"><span><small>${esc(D.main.small)}</small><b>${esc(D.main.big)}</b></span>${arrow}</a>
<nav class="lines" aria-label="Inside">${D.stories.map(s => `<a href="#${s.id}"><b>${esc(s.line)}</b><span>${esc(s.sub)}</span></a>`).join('')}</nav>
<div class="ft"><nav class="soc" aria-label="Socials">${D.socials.map(s => `<a href="${url(s)}" aria-label="${esc(s.name)}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[s.icon] || ''}</svg></a>`).join('')}</nav><a class="bar" href="#${D.secret.id}" aria-label="Barcode"><i></i></a></div></div></section>
<article class="in" aria-live="off"></article>`;
const cv = $('.cv'), inn = $('.in');

/* new photo, new issue */
let c = 0;
const cover = () => { const v = D.covers[c], i = $('.cv>img'); i.src = v.photo; i.style.objectPosition = v.position; cv.classList.toggle('dark', v.ink === 'dark'); $('#swap').textContent = `Cover ${c + 1} of ${D.covers.length}`; };
$('#swap').addEventListener('click', () => { c = (c + 1) % D.covers.length; cv.classList.remove('new'); void cv.offsetWidth; cv.classList.add('new'); cover(); });
cover();

/* the name fills the cover, edge to edge */
const h1 = $('h1'), fit = () => { if (!h1.clientWidth) return; h1.style.fontSize = '100px'; h1.style.fontSize = Math.min(150, 100 * h1.clientWidth / $('span', h1).offsetWidth) + 'px'; };
fit(); document.fonts.load('100px Anton').then(fit, fit); addEventListener('resize', () => { fit(); route(false); });

/* the stories */
const row = l => `<li><a class="${l.big ? 'big' : ''}" href="${url(l)}"><span>${esc(l.name)}<small>${esc(l.text)}</small></span>${l.price ? `<i>${esc(l.price)}</i>` : arrow}</a></li>`;
const box = m => `<label for="q">${esc(m.label)}</label><textarea id="q" maxlength="800" placeholder="${esc(m.placeholder)}"></textarea><button class="send" type="button">${esc(D.message.button)}${arrow}</button><p class="fine" id="said" role="status">${esc(D.message.small)}</p>`;
const story = (s, next) => `<a class="bk" href="#"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg>Cover</a>
<img class="hero" src="${esc(s.photo)}" alt="" style="object-position:${esc(s.position)}"><div class="tx"><h2 tabindex="-1">${esc(s.title)}</h2>${s.text.map(t => `<p>${esc(t)}</p>`).join('')}
${s.message ? box(s.message) : ''}${s.links.length ? `<ul>${s.links.map(row).join('')}</ul>` : ''}${s.extra ? `<figure><img src="${esc(s.extra.photo)}" alt="" loading="lazy"><figcaption>${esc(s.extra.caption)}</figcaption></figure>` : ''}</div>
${next ? `<a class="next" href="#${next.id}"><span><small>Next</small>${esc(next.line)}</span>${arrow}</a>` : ''}`;

/* the address says which story is open, so the phone's back button works */
let now = null, away;
const route = move => { const id = location.hash.slice(1), k = D.stories.findIndex(s => s.id === id), s = D.stories[k] || (id === D.secret.id ? D.secret : null), key = s ? s.id : wide.matches ? 'letter' : '';
  clearTimeout(away); if (!s) { cv.classList.remove('gone'); fit(); void cv.offsetWidth; }
  mag.classList.toggle('open', !!s); if (s) { if (move) away = setTimeout(() => cv.classList.add('gone'), 700); else cv.classList.add('gone'); }
  cv.inert = !!s && !wide.matches; inn.inert = !s && !wide.matches;
  document.querySelectorAll('.lines a').forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (key === now) return; const was = now; now = key;
  if (s || wide.matches) { inn.innerHTML = story(s || D.letter, s && s !== D.secret ? D.stories[(k + 1) % D.stories.length] : D.stories[0]); inn.scrollTop = 0; inn.classList.remove('turn'); void inn.offsetWidth; inn.classList.add('turn'); }
  if (move) { if (s) $('h2', inn).focus({ preventScroll: true }); else if (was) $(`.lines a[href="#${was}"]`)?.focus({ preventScroll: true }); } };
addEventListener('hashchange', () => route(true)); route(false);
inn.addEventListener('click', e => { if (e.target.closest('.bk')) { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); route(true); } });
addEventListener('popstate', () => route(true));

/* message boxes: copy it, then open Instagram */
const copy = async q => { try { await navigator.clipboard.writeText(q); return true; } catch { const t = $('#q'); t.select(); try { return document.execCommand('copy'); } catch { return false; } } };
inn.addEventListener('click', async e => { if (!e.target.closest('.send')) return; const q = $('#q'), said = $('#said');
  if (!q.value.trim()) { said.textContent = 'Write something first.'; return q.focus(); }
  const about = D.stories.find(s => s.id === now)?.message.about;
  if (!await copy((about ? about + ': ' : '') + q.value.trim())) { said.textContent = "Couldn't copy it. Copy your message, then tap again."; return; }
  said.textContent = D.message.after; setTimeout(() => { location.href = D.message.dm; }, 1200); });
$('.bar').addEventListener('click', e => { e.preventDefault(); const b = e.currentTarget; b.classList.add('scan'); setTimeout(() => { b.classList.remove('scan'); location.hash = D.secret.id; }, 380); });
}
