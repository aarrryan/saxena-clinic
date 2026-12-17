(window as unknown as { __siteReady: boolean }).__siteReady = true;
/* Progressive enhancement only — every page is fully usable without JavaScript. */

/* ---------- specialities panel ---------- */
const toggle = document.querySelector<HTMLButtonElement>('[data-panel-toggle]');
const panel = document.querySelector<HTMLElement>('[data-panel]');
function setPanel(open: boolean) {
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  panel.classList.toggle('open', open);
}
toggle?.addEventListener('click', () => setPanel(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', (e) => { if (panel && toggle && !panel.contains(e.target as Node) && !toggle.contains(e.target as Node)) setPanel(false); });

/* ---------- mobile menu ---------- */
const menuBtn = document.querySelector<HTMLAnchorElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
function setMenu(open: boolean) {
  if (!menuBtn || !menu) return;
  menu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.querySelector('.menu-label')!.textContent = open ? 'Close' : 'Menu';
  if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
}
menuBtn?.setAttribute('role', 'button');
menuBtn?.addEventListener('click', (e) => { e.preventDefault(); setMenu(menu!.hidden === true); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (toggle?.getAttribute('aria-expanded') === 'true') { setPanel(false); toggle.focus(); }
  if (menu && !menu.hidden) { setMenu(false); menuBtn?.focus(); }
});
matchMedia('(min-width: 1081px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });

/* ---------- restrained scroll reveals ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) revealables.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  revealables.forEach((el) => io.observe(el));
}

/* ---------- click-to-load embeds (identity film, map): nothing third-party loads until asked ---------- */
function loadEmbed(btn: HTMLButtonElement, focus: boolean) {
  const wrap = btn.closest<HTMLElement>('[data-embed-wrap]')!;
  if (wrap.querySelector('iframe')) return;
  const iframe = document.createElement('iframe');
  iframe.src = btn.dataset.embed!;
  iframe.title = btn.dataset.title || 'Embedded content';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  if (btn.dataset.allow) iframe.allow = btn.dataset.allow;
  if (focus) { wrap.replaceChildren(iframe); iframe.focus(); }
  else { btn.hidden = true; wrap.append(iframe); }          // autoplay: keep the poster underneath until the film paints
}
document.querySelectorAll<HTMLButtonElement>('[data-embed]').forEach((btn) => btn.addEventListener('click', () => loadEmbed(btn, true)));

/* identity film: plays automatically when scrolled into view (silent), pauses when scrolled away, and restarts
   from the beginning each time it comes back into view. The film page is same-origin, so it is driven through its
   own controls (window.FILM and its play/pause button) without modifying the supplied file. */
const autoWraps = document.querySelectorAll<HTMLElement>('[data-embed-wrap][data-autoplay]');
if (autoWraps.length) {
  type FilmApi = { seek: (t: number) => unknown };
  const control = (w: Element) => {
    const f = w.querySelector<HTMLIFrameElement>('iframe');
    try {
      const win = f?.contentWindow as (Window & { FILM?: FilmApi }) | null;
      const btn = f?.contentDocument?.getElementById('bPlay');
      return win?.FILM && btn ? { film: win.FILM, btn } : null;
    } catch { return null; }
  };
  const playing = (btn: HTMLElement) => btn.getAttribute('aria-label') === 'Pause';
  const enter = (w: Element) => {
    if (!w.querySelector('iframe')) {                       // first time in view: load it (the film starts at 0:00 and plays)
      const b = w.querySelector<HTMLButtonElement>('[data-embed]'); if (b) loadEmbed(b, false); return;
    }
    const c = control(w); if (!c) return;
    c.film.seek(0); if (!playing(c.btn)) c.btn.click();      // back in view: restart from the beginning
  };
  const leave = (w: Element) => { const c = control(w); if (c && playing(c.btn)) c.btn.click(); };
  if ('IntersectionObserver' in window) {
    const fio = new IntersectionObserver((entries) => entries.forEach((en) => (en.isIntersecting ? enter : leave)(en.target)), { threshold: 0.5 });
    autoWraps.forEach((w) => fio.observe(w));
  } else autoWraps.forEach(enter);
}

/* homepage scroll film: scroll position drives the film's clock (0–16 s), frame by frame, both directions.
   Refinements over the first version:
   - time-based easing (same feel at 60 Hz and 120 Hz) with a speed limit, so a fast flick glides instead of jumping;
   - the film is fetched two screens before it is reached and only revealed once its fonts are ready;
   - arriving from below (or reloading mid-page) starts on the right frame instead of replaying from 0:00. */
const sf = document.querySelector<HTMLElement>('[data-scrollfilm]');
if (sf) {
  type FilmApi = { seek: (t: number) => unknown; ready?: Promise<unknown> | null };
  const frame = sf.querySelector<HTMLIFrameElement>('[data-sf-frame]') ?? sf.querySelector<HTMLIFrameElement>('iframe')!;
  const bar = sf.querySelector<HTMLElement>('[data-sf-bar]');
  const END = 16;           // the logo end card is complete at 16 s; after that the film only loops back
  const SETTLE = 0.2;       // seconds: how softly the film settles onto the scroll position
  const MAX_RATE = 2.4;     // film-seconds per real second: the fastest the film may move, however fast the scroll
  let film: FilmApi | null = null, cur = 0, last = -1, running = false, prevTs = 0;
  sf.classList.add('sf--js');

  const progress = () => {
    const r = sf.getBoundingClientRect(); const span = r.height - innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
  };
  const attach = () => {
    let f: FilmApi | undefined;
    try { f = (frame.contentWindow as (Window & { FILM?: FilmApi }) | null)?.FILM; } catch { /* not loaded yet */ }
    if (!f || f === film) return;
    const go = () => { film = f!; cur = progress() * END; film.seek(cur); last = cur; sf.classList.add('is-ready'); };
    if (f.ready) f.ready.then(go, go); else go();
  };
  frame.addEventListener('load', attach);
  attach();

  const tick = (ts: number) => {
    const dt = prevTs ? Math.min(0.1, (ts - prevTs) / 1000) : 1 / 60; prevTs = ts;
    const p = progress(), target = p * END;
    if (reduce) cur = target;
    else {
      const cap = MAX_RATE * dt;
      const step = (target - cur) * (1 - Math.exp(-dt / SETTLE));
      cur += Math.max(-cap, Math.min(cap, step));
      if (Math.abs(target - cur) < 0.003) cur = target;
    }
    if (film && Math.abs(cur - last) > 0.0004) { film.seek(cur); last = cur; }
    if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
    sf.toggleAttribute('data-done', p > 0.02);
    if (running) requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    // preload: start fetching the film two screens ahead (the iframe is lazy only as the no-JavaScript fallback)
    new IntersectionObserver(([en]) => { if (en.isIntersecting && frame.loading !== 'eager') frame.loading = 'eager'; }, { rootMargin: '200% 0px' }).observe(sf);
    new IntersectionObserver(([en]) => {
      const was = running; running = en.isIntersecting;
      if (running && !was) { cur = progress() * END; prevTs = 0; requestAnimationFrame(tick); }   // enter on the right frame
    }, { rootMargin: '25% 0px' }).observe(sf);
  } else { frame.loading = 'eager'; running = true; requestAnimationFrame(tick); }
}

/* ---------- homepage "Inside the clinic": four-video, scroll-controlled composition ----------
   Panels move in one after another as the visitor scrolls (progress → CSS --k per panel, eased so it glides);
   titles follow each panel, the clinic mark appears last. Videos load only near the viewport, loop muted
   while visible, pause off-screen, and can be paused by the visitor. Reduced motion / short screens keep the
   static composition with posters. */
const walk = document.querySelector<HTMLElement>('[data-walk]');
if (walk) {
  const panels = [...walk.querySelectorAll<HTMLElement>('[data-panel]')];
  const core = walk.querySelector<HTMLElement>('[data-core]')!;
  const bar = walk.querySelector<HTMLElement>('[data-walk-bar]');
  const toggle = walk.querySelector<HTMLButtonElement>('[data-walk-toggle]')!;
  const videos = [...walk.querySelectorAll<HTMLVideoElement>('video[data-src]')];
  const tallEnough = () => {
    const compact = matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)').matches;
    return innerHeight >= (compact ? 760 : 560) && innerWidth >= (compact ? 380 : 761);
  };
  let live = false;
  let userPaused = false, inView = false, loaded = false;

  const loadVideos = () => {
    if (loaded || reduce) return; loaded = true;
    videos.forEach((v) => { v.src = v.dataset.src!; v.load(); });
    toggle.hidden = false;
  };
  const sync = () => {
    videos.forEach((v) => {
      if (inView && !userPaused && loaded) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
    });
    toggle.textContent = userPaused ? 'Play videos' : 'Pause videos';
    toggle.setAttribute('aria-pressed', String(userPaused));
  };
  toggle.addEventListener('click', () => { userPaused = !userPaused; sync(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => { if (en.isIntersecting) loadVideos(); }, { rootMargin: '0px 0px 15% 0px' }).observe(walk);   // fetch only as the section scrolls in (saves mobile data)
    new IntersectionObserver(([en]) => { inView = en.isIntersecting; sync(); }, { threshold: 0.05 }).observe(walk);
  } else { loadVideos(); inView = true; sync(); }

  const START = [0.04, 0.2, 0.36, 0.52], LEN = 0.2, CORE = [0.72, 0.9];
  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
  const ease = (x: number) => 1 - Math.pow(1 - x, 3);

  let cur = 0, running = false, last = -1;
  let animationFrame: number | null = null;
  let animationObserver: IntersectionObserver | null = null;

  const progress = () => {
    const r = walk.getBoundingClientRect();
    const span = r.height - innerHeight;
    return span > 0 ? clamp01(-r.top / span) : 1;
  };

  const paint = (p: number) => {
    panels.forEach((el, i) =>
      el.style.setProperty('--k', ease(clamp01((p - START[i]) / LEN)).toFixed(4))
    );
    core.style.setProperty('--c', ease(clamp01((p - CORE[0]) / (CORE[1] - CORE[0]))).toFixed(4));
    if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
  };

  const stopAnimation = () => {
    running = false;
    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
  };

  const tick = () => {
    animationFrame = null;
    if (!running || !live) return;

    const target = progress();
    cur += (target - cur) * 0.14;
    if (Math.abs(target - cur) < 0.0005) cur = target;

    if (cur !== last) {
      paint(cur);
      last = cur;
    }

    if (running) animationFrame = requestAnimationFrame(tick);
  };

  const startAnimation = () => {
    if (running || !live) return;
    running = true;
    animationFrame = requestAnimationFrame(tick);
  };

  const deactivate = () => {
    if (!live) return;
    live = false;
    stopAnimation();
    animationObserver?.disconnect();
    animationObserver = null;
    walk.classList.remove('walk--live');
    panels.forEach((el) => el.style.removeProperty('--k'));
    core.style.removeProperty('--c');
    if (bar) bar.style.removeProperty('transform');
    cur = 0;
    last = -1;
  };

  const activate = () => {
    if (live || reduce || !tallEnough()) return;

    live = true;
    walk.classList.add('walk--live');

    cur = last = progress();
    paint(cur);

    if ('IntersectionObserver' in window) {
      animationObserver = new IntersectionObserver(([en]) => {
        if (en.isIntersecting) startAnimation();
        else stopAnimation();
      }, { rootMargin: '20% 0px' });

      animationObserver.observe(walk);
    } else {
      startAnimation();
    }
  };

  const updateLayout = () => {
    if (reduce || !tallEnough()) deactivate();
    else activate();
  };

  addEventListener('resize', updateLayout, { passive: true });
  updateLayout();
}

/* ---------- facilities gallery lightbox (About) — native <dialog>; links still work without JS ---------- */
document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((gal) => {
  const box = gal.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!box || typeof box.showModal !== 'function') return;            // very old browsers: keep plain links
  const items = [...gal.querySelectorAll<HTMLAnchorElement>('[data-full]')];
  const cap = box.querySelector<HTMLElement>('[data-lb-cap]')!;
  let img: HTMLImageElement | null = null;                  // created on first open: an <img> without src is invalid markup
  let at = 0, opener: HTMLElement | null = null;
  const show = (i: number) => {
    at = (i + items.length) % items.length; const a = items[at];
    if (!img) { img = document.createElement('img'); img.decoding = 'async'; cap.before(img); }
    img.alt = a.querySelector('img')?.alt ?? ''; img.src = a.dataset.full!; cap.textContent = `${a.dataset.caption} · ${at + 1} of ${items.length}`;
  };
  items.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); opener = a; show(i); box.showModal(); }));
  box.querySelector('[data-lb-close]')!.addEventListener('click', () => box.close());
  box.querySelector('[data-lb-prev]')!.addEventListener('click', () => show(at - 1));
  box.querySelector('[data-lb-next]')!.addEventListener('click', () => show(at + 1));
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); else if (e.key === 'ArrowRight') show(at + 1); });
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });  // click on the backdrop
  box.addEventListener('close', () => { img?.remove(); img = null; opener?.focus(); });
});

/* ---------- Patient Education category filters (listing page). Without JS every article is shown. ---------- */
const filterBar = document.querySelector<HTMLElement>('[data-article-filters]');
const articleList = document.querySelector<HTMLElement>('[data-article-list]');
if (filterBar && articleList) {
  const chips = [...filterBar.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const items = [...articleList.querySelectorAll<HTMLElement>('[data-category]')];
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  const apply = (key: string, fromUser: boolean) => {
    if (!chips.some((c) => c.dataset.filter === key)) key = 'all';
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === key)));
    let shown = 0;
    items.forEach((li) => { const on = key === 'all' || li.dataset.category === key; li.hidden = !on; if (on) shown++; });
    if (empty) empty.hidden = shown > 0;
    if (status && fromUser) status.textContent = `${shown} article${shown === 1 ? '' : 's'} shown`;
    if (fromUser) history.replaceState(null, '', key === 'all' ? location.pathname : `${location.pathname}#${key}`);
  };
  filterBar.hidden = false;
  filterBar.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]'); if (b) apply(b.dataset.filter!, true); });
  apply(location.hash.slice(1) || 'all', false);     // a shared link like /patient-education/#gynaecology opens filtered
  addEventListener('hashchange', () => apply(location.hash.slice(1) || 'all', false));
}

/* ---------- magnetic primary CTAs ([data-magnetic]): a few pixels of pull toward a fine pointer, desktop only.
   No effect for touch, keyboard or reduced-motion users; the button's hit area never moves away from the pointer. ---------- */
if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const max = 6;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.translate = `${(dx * max).toFixed(1)}px ${(dy * max * 0.6).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/* ---------- TORO feature: the video (when enabled) plays only when the visitor asks; it pauses when scrolled away.
   Without JavaScript the native player and its controls are shown as they are. ---------- */
document.querySelectorAll<HTMLElement>('[data-toro]').forEach((media) => {
  const video = media.querySelector<HTMLVideoElement>('[data-toro-video]');
  const play = media.querySelector<HTMLButtonElement>('[data-toro-play]');
  if (!video || !play) return;
  media.classList.add('is-ready');
  video.controls = false;
  video.tabIndex = -1;
  play.hidden = false;
  play.addEventListener('click', () => {
    media.classList.add('is-playing');
    video.controls = true;
    video.tabIndex = 0;
    video.play().catch(() => { /* the visitor can still use the controls */ });
    video.focus({ preventScroll: true });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => { if (!en.isIntersecting && !video.paused) video.pause(); }, { threshold: 0.2 }).observe(media);
  }
});

/* ---------- homepage: editorial header compacts once the page scrolls ---------- */
const edHeader = document.querySelector<HTMLElement>('.site-header--ed');
if (edHeader) {
  let ticking = false;
  const setCompact = () => { edHeader.classList.toggle('is-compact', window.scrollY > 40); ticking = false; };
  setCompact();
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(setCompact); } }, { passive: true });
}

/* ---------- homepage hero: the consultants' portraits take turns in the centre arch.
   Pausable (WCAG 2.2.2), stops when off-screen or the tab is hidden, never runs with reduced motion. ---------- */
document.querySelectorAll<HTMLElement>('[data-arch-cycle]').forEach((arch) => {
  const imgs = [...arch.querySelectorAll<HTMLImageElement>('.pt')];
  const who = arch.querySelector<HTMLElement>('[data-who]');
  const btn = arch.querySelector<HTMLButtonElement>('[data-arch-pause]');
  if (imgs.length < 2 || reduce) return;
  let i = 0, timer = 0, paused = false, visible = true;
  const show = (n: number) => {
    const prev = imgs[i];
    i = n % imgs.length;
    const next = imgs[i];
    const swap = () => { prev.classList.remove('is-on'); next.classList.add('is-on'); if (who) who.textContent = next.dataset.name ?? ''; };
    if (next.complete) swap(); else next.addEventListener('load', swap, { once: true });
  };
  const sync = () => {
    clearInterval(timer);
    if (!paused && visible && !document.hidden) timer = window.setInterval(() => show(i + 1), 4200);
  };
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', () => {
      paused = !paused;
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Play the consultant portraits' : 'Pause the consultant portraits');
      sync();
    });
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; sync(); }).observe(arch);
  document.addEventListener('visibilitychange', sync);
  sync();
});

/* ---------- "Patient Experiences": load more + long reviews collapse. Without JS every review is shown in full. ---------- */
document.querySelectorAll<HTMLElement>('[data-reviews]').forEach((sec) => {
  const extra = sec.querySelectorAll<HTMLElement>('.rv-item[data-extra]');
  const load = sec.querySelector<HTMLButtonElement>('[data-load]');
  const clampAll = (scope: ParentNode) => scope.querySelectorAll<HTMLElement>('[data-clamp]').forEach((wrap) => {
    if (wrap.dataset.ready || !wrap.offsetParent) return;               // measure only visible cards
    wrap.dataset.ready = '1';
    const btn = wrap.nextElementSibling as HTMLButtonElement | null;
    const text = wrap.querySelector<HTMLElement>('.text');
    if (!btn || !text) return;
    wrap.classList.add('is-clamped');
    if (text.scrollHeight - text.clientHeight < 4) { wrap.classList.remove('is-clamped'); return; }
    btn.hidden = false;
    btn.addEventListener('click', () => {
      const open = wrap.classList.toggle('is-clamped') === false;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Show less' : 'Read full review';
    });
  });
  if (extra.length && load) {
    sec.classList.add('is-collapsed');
    load.hidden = false;
    const step = Number(sec.dataset.initial) || 6;
    const cnt = load.querySelector('.cnt');
    load.addEventListener('click', () => {
      const next = Array.from(extra).filter((li) => !li.classList.contains('is-shown')).slice(0, step);
      next.forEach((li) => li.classList.add('is-shown'));
      clampAll(sec);
      next[0]?.querySelector<HTMLElement>('.card')?.setAttribute('tabindex', '-1');
      next[0]?.querySelector<HTMLElement>('.card')?.focus({ preventScroll: true });
      const left = Array.from(extra).filter((li) => !li.classList.contains('is-shown')).length;
      if (!left) load.remove(); else if (cnt) cnt.textContent = `(${left} more)`;
    });
  }
  clampAll(sec);
});

/* ---------- appointment enquiry form ---------- */
import { validateEnquiry, type EnquiryInput } from '../lib/enquiry';
const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
if (form) {
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const started = form.querySelector<HTMLInputElement>('input[name="started"]');
  if (started) started.value = String(Date.now());
  const summary = form.querySelector<HTMLElement>('[data-summary]');
  type Errors = Partial<Record<keyof EnquiryInput, string>>;
  const readInput = () => {
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    return { ...data, consent: data.consent === 'yes' } as unknown as EnquiryInput;
  };
  const setFieldError = (key: string, msg: string) => {
    const el = form.querySelector<HTMLElement>(`[data-error-for="${key}"]`);
    const field = form.querySelector<HTMLElement>(`[name="${key}"]`);
    if (el) el.textContent = msg;
    field?.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  const showErrors = (errors: Errors) => {
    form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((el) => setFieldError(el.dataset.errorFor!, errors[el.dataset.errorFor as keyof EnquiryInput] ?? ''));
  };
  const showSummary = (errors: Errors) => {
    if (!summary) return;
    const list = summary.querySelector('ul')!;
    list.replaceChildren(...Object.entries(errors).filter(([, m]) => m).map(([key, msg]) => {
      const field = form.querySelector<HTMLElement>(`[name="${key}"]`);
      const li = document.createElement('li'); const a = document.createElement('a');
      a.href = `#${field?.id ?? ''}`; a.textContent = msg as string;
      a.addEventListener('click', (ev) => { ev.preventDefault(); field?.focus(); });
      li.append(a); return li;
    }));
    summary.hidden = !list.children.length;
  };
  /* validate a field when the visitor leaves it, and clear its error as soon as it is fixed */
  const touched = new Set<string>();
  const checkField = (name: string) => { if (!touched.has(name)) return; const { errors } = validateEnquiry(readInput()); setFieldError(name, (errors as Errors)[name as keyof EnquiryInput] ?? ''); };
  form.addEventListener('focusout', (e) => { const t = e.target as HTMLInputElement; if (!t.name || t.name === 'website' || t.type === 'hidden') return; if (t.value || t.type === 'checkbox') touched.add(t.name); checkField(t.name); });
  form.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; if (t.getAttribute('aria-invalid') === 'true') { touched.add(t.name); checkField(t.name); } });
  form.addEventListener('change', (e) => { const t = e.target as HTMLInputElement; if (t.type === 'checkbox' || t.tagName === 'SELECT') { touched.add(t.name); checkField(t.name); } });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = readInput();
    const { ok, errors } = validateEnquiry(input);
    showErrors(errors); showSummary(errors);
    if (!ok) {
      status.dataset.state = 'error';
      status.textContent = 'Please check the highlighted fields.';
      summary ? summary.focus() : form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    if (summary) summary.hidden = true;
    if (form.hasAttribute('data-offline')) {
      /* static hosting: there is nowhere to send the enquiry, so nothing leaves the browser */
      status.dataset.state = 'error';
      status.textContent = `Online enquiries are not active yet, so this enquiry was not sent. Please call the clinic${form.dataset.phone ? ` on ${form.dataset.phone}` : ''}.`;
      status.focus();
      return;
    }
    submit.disabled = true; submit.setAttribute('aria-busy', 'true');
    status.dataset.state = 'pending'; status.textContent = 'Sending your enquiry…';
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(input) });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset(); if (started) started.value = String(Date.now());
        status.dataset.state = 'success';
        status.textContent = 'Thank you — your enquiry has been received. This is not a confirmed appointment: the clinic will contact you to arrange a time.';
      } else if (res.status === 503) {
        status.dataset.state = 'error';
        status.textContent = body.message || 'Online enquiries are not active yet. Please contact the clinic directly.';
      } else if (res.status === 422 && body.errors) {
        showErrors(body.errors); showSummary(body.errors); status.dataset.state = 'error'; status.textContent = 'Please check the highlighted fields.'; summary?.focus();
      } else {
        status.dataset.state = 'error';
        status.textContent = body.message || 'Sorry, something went wrong. Please try again or contact the clinic directly.';
      }
    } catch {
      status.dataset.state = 'error';
      status.textContent = 'We could not reach the server. Please check your connection and try again.';
    } finally {
      submit.disabled = false; submit.removeAttribute('aria-busy');
      if (!summary || summary.hidden) status.focus();
    }
  });
}
