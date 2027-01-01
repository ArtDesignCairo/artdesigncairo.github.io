// Work browser. Data comes from work-data.js (built by tools/build-work.mjs).
// Routes: #work/<type|scale|era>/<category>[/<project>]. The back button and shared links work.
(() => {
  const D = window.WORK;
  if (!D) return;
  const $ = (s, r = document) => r.querySelector(s);
  const page = document.querySelectorAll('header, main, footer');
  const view = $('#view'), lb = $('#lb'), lbImg = $('img', lb), lbCount = $('.lb-c', lb);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AR = () => document.documentElement.lang === 'ar';
  const L = { en: { work:'All work', close:'Close', projects:'Projects', project:'project', photo:'photo', byType:'By type of project', byScale:'By scale', byEra:'By era', open:'Open photo', cta:'Want a model like this? Tell us about your project.', quote:'Request a quote', waText:'Hello%20ART%20Design%2C%20I%20would%20like%20to%20ask%20about%20a%20scale%20model.' },
              ar: { work:'كل الأعمال', close:'إغلاق', projects:'المشاريع', project:'مشروع', photo:'صورة', byType:'حسب نوع المشروع', byScale:'حسب المقياس', byEra:'حسب الحقبة', open:'افتح صورة',
                    cta:'عايز موديل زي ده؟ احكينا عن مشروعك.', quote:'اطلب عرض سعر', waText:'مرحباً ART Design%2C عايز أسأل عن موديل معماري.' } }[AR() ? 'ar' : 'en'];
  const P = D.projects;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bucket = n => D.scales.find(s => n <= s.max).id;
  const pick = D[AR() ? 'ar' : 'en'];
  const G = {
    type: { list: pick ? pick.types : D.types, label: L.byType, match: (p, id) => p.type === id },
    scale: { list: pick ? pick.scales : D.scales, label: L.byScale, match: (p, id) => p.scales.some(n => bucket(n) === id) },
    era: { list: pick ? pick.eras : D.eras, label: L.byEra, match: (p, id) => p.era === id },
  };
  const inCat = (g, id) => P.filter(p => G[g].match(p, id));
  const num = n => String(n).padStart(2, '0');
  const src = (p, n, thumb) => `${AR() ? '../' : ''}img/work/${p.slug}/${thumb ? 't/' : ''}${num(n)}.jpg`;
  const scaleText = p => p.scales.length ? p.scales.map(n => '1:' + n).join(', ') : '';
  const eraName = id => (pick || D).eras.find(e => e.id === id).name;
  const typeName = id => (pick || D).types.find(t => t.id === id).name;
  function projectCount(n) {
    if (AR()) return `${n} ${n >= 3 && n <= 10 ? L.projects : L.project}`;
    return `${n} ${n === 1 ? L.project : L.projects.toLowerCase()}`;
  }

  // cover for a category tile: a photo from its richest project
  const used = new Set();
  const cover = ps => {
    const sorted = ps.slice().sort((a, b) => b.ph.length - a.ph.length);
    const p = sorted.find(x => !used.has(x.slug)) || sorted[0]; // avoid the same photo on every tile
    used.add(p.slug);
    return src(p, p.ph[Math.floor(p.ph.length / 3)], true);
  };

  // tiles on the homepage
  for (const g in G) {
    $('#tiles-' + g).innerHTML = G[g].list.map(c => {
      const ps = inCat(g, c.id);
      if (!ps.length) return '';
      const sub = (c.range ? c.range + ' · ' : '') + projectCount(ps.length);
      return `<a class="tile" href="#work/${g}/${c.id}"><img src="${cover(ps)}" alt="" loading="lazy"><span class="t-name">${esc(c.name)}</span><span class="t-meta">${sub}</span><span class="t-go" aria-hidden="true">→</span></a>`;
    }).join('');
  }

  // ---- views ----
  let origin = null, cur = null, photos = [], li = 0, lastFocus = null;
  document.addEventListener('click', e => {
    const t = e.target.closest('.tile');
    if (t) origin = t.getBoundingClientRect();
  });

  const crumbBar = (back, label) =>
    `<div class="v-bar"><div class="wrap"><a class="v-back" href="${back}"><span aria-hidden="true">←</span> ${esc(label)}</a><button class="v-close" type="button">${L.close}</button></div></div>`;

  function categoryHtml(g, c) {
    const ps = inCat(g, c.id);
    let phOff = 0;
    return crumbBar('#work', L.work) + `<div class="v-wrap">
      <div class="wrap v-body">
      <p class="v-kicker">${G[g].label}</p>
      <h2 id="v-h">${esc(c.name)}</h2>
      <p class="lead">${esc(c.blurb)}</p>
      <div class="v-meta"><span><b>${projectCount(ps.length)}</b></span>${c.range ? `<span>${L.byScale} <b>${esc(c.range)}</b></span>` : ''}</div>
      </div>
      <div class="v-inner">
      <nav class="index" aria-label="${L.projects}"><h4>${L.projects}</h4>${
        ps.map(p => `<a href="#p-${p.slug}" data-idx="${p.slug}">${esc(p.title)}</a>`).join('')
      }</nav>
      <div class="wall">
      ${ps.map(p => { const off = phOff; phOff += p.ph.length; return `<section class="wgroup" id="p-${p.slug}">
        <h3 class="wg-title">${esc(p.title)}<small>${[scaleText(p), eraName(p.era)].filter(Boolean).join(' · ')}</small></h3>
        <div class="photos">${p.ph.map((n, i) => `<button type="button" style="--i:${Math.min(i, 10)}" data-i="${off + i}" aria-label="${L.open} ${i + 1} / ${p.ph.length}"><img src="${src(p, n, true)}" alt="${esc(p.title)} · ${i + 1}" loading="lazy"></button>`).join('')}</div>
      </section>`; }).join('')}
      </div>
      </div>
      <div class="wrap"><div class="v-cta"><p>${L.cta}</p><a class="btn" href="#quote" data-close>${L.quote}</a> <a class="btn wa" data-close href="https://wa.me/201223126605?text=${L.waText}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.2L2 22l3.9-1.57A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.06.8.82-3-.2-.31a8.06 8.06 0 0 1-1.26-4.31 8.14 8.14 0 1 1 8.13 8.13Zm4.47-6.07c-.25-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.25-.63.79-.77.95-.14.16-.28.18-.53.06a6.63 6.63 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.67c-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.02.4 1.37.5.58.19 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.47-.28Z"/></svg>WhatsApp</a></div></div>
    </div>`;
  }

  function projectHtml(g, c, p) {
    return crumbBar(`#work/${g}/${c.id}`, c.name) + `<div class="wrap v-body">
      <p class="v-kicker">${esc(typeName(p.type))}</p>
      <h2 id="v-h">${esc(p.title)}</h2>
      <div class="v-meta">${p.scales.length ? `<span>${L.byScale} <b>${esc(scaleText(p))}</b></span>` : ''}<span>${esc(eraName(p.era))}</span><span><b>${p.ph.length} ${L.photo}${AR() || p.ph.length === 1 ? '' : 's'}</b></span></div>
      <div class="photos">${p.ph.map((n, i) => `<button type="button" style="--i:${Math.min(i, 14)}" data-i="${i}" aria-label="${L.open} ${i + 1} / ${p.ph.length}"><img src="${src(p, n, true)}" alt="${esc(p.title)} · ${i + 1}" loading="lazy"></button>`).join('')}</div>
      <div class="v-cta"><p>${L.cta}</p><a class="btn" href="#quote" data-close>${L.quote}</a> <a class="btn wa" data-close href="https://wa.me/201223126605?text=${L.waText}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.2L2 22l3.9-1.57A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.06.8.82-3-.2-.31a8.06 8.06 0 0 1-1.26-4.31 8.14 8.14 0 1 1 8.13 8.13Zm4.47-6.07c-.25-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.25-.63.79-.77.95-.14.16-.28.18-.53.06a6.63 6.63 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.67c-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.02.4 1.37.5.58.19 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.47-.28Z"/></svg>WhatsApp</a></div>
    </div>`;
  }

  function openAnim() {
    page.forEach(el => el.inert = true);
    view.hidden = false;
    view.classList.remove('fade');
    document.documentElement.classList.add('lock');
    if (reduce || !origin) {
      view.style.clipPath = 'none';
      if (!reduce) { void view.offsetWidth; view.classList.add('fade'); }
      return;
    }
    const r = origin, W = innerWidth, H = innerHeight;
    view.style.transition = 'none';
    view.style.clipPath = `inset(${r.top}px ${W - r.right}px ${H - r.bottom}px ${r.left}px)`;
    void view.offsetWidth;
    view.style.transition = 'clip-path .3s cubic-bezier(.2,.7,.2,1)';
    view.style.clipPath = 'inset(0px 0px 0px 0px)';
  }

  function closeView(restore = true) {
    if (view.hidden) return;
    closeLb();
    const tile = cur && $(`.tile[href="#work/${cur.g}/${cur.c}"]`);
    const done = () => {
      page.forEach(el => el.inert = false);
      view.hidden = true; view.innerHTML = ''; view.style.clipPath = ''; view.style.transition = '';
      document.documentElement.classList.remove('lock');
      cur = null;
      if (restore && tile) tile.focus();
    };
    if (!restore || reduce || !tile) return done();
    const r = tile.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    view.style.transition = 'clip-path .27s cubic-bezier(.5,0,.2,1)';
    view.style.clipPath = `inset(${Math.max(r.top, 0)}px ${W - r.right}px ${Math.max(H - r.bottom, 0)}px ${r.left}px)`;
    let fin = false;
    const once = () => { if (!fin) { fin = true; done(); } };
    view.addEventListener('transitionend', once, { once: true });
    setTimeout(once, 360);
  }

  // contacts-list scroll-spy: light the index entry nearest the viewport top
  let spyRaf = 0;
  function spy() {
    const nav = view.querySelector('.index');
    if (!nav) return;
    const links = [...nav.querySelectorAll('a')];
    const onScroll = () => {
      if (spyRaf) return;
      spyRaf = requestAnimationFrame(() => {
        spyRaf = 0;
        if (view.hidden) return;
        const top = 140;
        let best = links[0], bd = Infinity;
        for (const a of links) {
          const sec = document.getElementById('p-' + a.dataset.idx);
          if (!sec) continue;
          const d = Math.abs(sec.getBoundingClientRect().top - top);
          if (d < bd) { bd = d; best = a; }
        }
        links.forEach(a => a.classList.toggle('lit', a === best));
      });
    };
    if (view._spy) view.removeEventListener('scroll', view._spy);
    view._spy = onScroll;
    view.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    links.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const sec = document.getElementById('p-' + a.dataset.idx);
      if (sec) view.scrollTo({ top: sec.offsetTop - 90, behavior: reduce ? 'auto' : 'smooth' });
    }));
  }

  function route() {
    const m = location.hash.match(/^#work\/(type|scale|era)\/([\w-]+)(?:\/([\w-]+))?$/);
    if (!m) return closeView();
    const [, g, id, slug] = m;
    const c = G[g].list.find(x => x.id === id);
    const p = slug && P.find(x => x.slug === slug);
    if (!c || (slug && !p)) return closeView();
    const wasHidden = view.hidden;
    view.innerHTML = p ? projectHtml(g, c, p) : categoryHtml(g, c);
    if (p) {
      photos = p.ph.map(n => ({ url: src(p, n), alt: p.title }));
    } else {
      // category view: one photo pool across all its projects
      photos = [];
      view.querySelectorAll('.wgroup').forEach(sec => {
        const pr = P.find(x => x.slug === sec.id.slice(2));
        pr.ph.forEach(n => photos.push({ url: src(pr, n), alt: pr.title }));
      });
      spy();
    }
    cur = { g, c: id, p: slug };
    if (wasHidden) openAnim();
    view.scrollTop = 0;
    view.focus({ preventScroll: true });
  }

  // ---- lightbox ----
  function showLb(i) {
    li = (i + photos.length) % photos.length;
    lbImg.src = photos[li].url;
    lbImg.alt = `${photos[li].alt}, ${L.photo} ${li + 1}`;
    lbCount.textContent = `${li + 1} / ${photos.length}`;
    new Image().src = photos[(li + 1) % photos.length].url; // warm the next one
  }
  function openLb(i, from) {
    lastFocus = from;
    view.inert = true;
    lb.hidden = false;
    showLb(i);
    $('.lb-x', lb).focus();
  }
  function closeLb() {
    if (lb.hidden) return;
    lb.hidden = true;
    view.inert = false;
    lbImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  view.addEventListener('click', e => {
    if (e.target.closest('.v-close') || e.target.closest('[data-close]')) {
      const q = e.target.closest('[data-close]');
      if (q) { closeView(false); return; }
      history.pushState(null, '', '#work'); closeView();
      return;
    }
    const b = e.target.closest('.photos button');
    if (b) openLb(+b.dataset.i, b);
  });
  $('.lb-x', lb).addEventListener('click', closeLb);
  $('.lb-p', lb).addEventListener('click', () => showLb(li - 1));
  $('.lb-n', lb).addEventListener('click', () => showLb(li + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') showLb(li - 1);
      else if (e.key === 'ArrowRight') showLb(li + 1);
    } else if (!view.hidden && e.key === 'Escape') { history.pushState(null, '', '#work'); closeView(); }
  });

  addEventListener('hashchange', route);
  route();
})();
