'use strict';

/* =====================
   HELPERS
   ===================== */
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* =====================
   SCROLL REVEAL
   ===================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('active');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

qsa('.reveal, .reveal-left, .reveal-scale, .line-grow').forEach(el => revealObserver.observe(el));

/* =====================
   HEADER BEHAVIOUR
   ===================== */
const header = qs('.header');
if (header) {
  const darkPage = document.body.dataset.page === 'dark';
  if (darkPage) header.classList.add('is-dark-page');

  const update = () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('is-scrolled', scrolled);
    header.classList.toggle('is-top', !scrolled);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* =====================
   HAMBURGER + MOBILE MENU
   ===================== */
const ham  = qs('.hamburger');
const mmenu = qs('.mobile-menu');
if (ham && mmenu) {
  const toggle = (open) => {
    ham.classList.toggle('active', open);
    mmenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    ham.setAttribute('aria-expanded', String(open));
  };
  ham.addEventListener('click', () => toggle(!ham.classList.contains('active')));
  qsa('.mobile-menu__link', mmenu).forEach(l => l.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
}

/* =====================
   ACTIVE NAV
   ===================== */
const page = window.location.pathname.split('/').pop() || 'index.html';
qsa('.nav__link, .mobile-menu__link').forEach(link => {
  const href = (link.getAttribute('href') || '').split('/').pop();
  if (href === page || (page === '' && href === 'index.html')) link.classList.add('active');
});

/* =====================
   3D CARD TILT
   ===================== */
qsa('.tilt').forEach(card => {
  const onMove = (e) => {
    const r  = card.getBoundingClientRect();
    const x  = e.clientX - r.left;
    const y  = e.clientY - r.top;
    const cx = r.width  / 2;
    const cy = r.height / 2;
    const rx = ((y - cy) / cy) * -8;
    const ry = ((x - cx) / cx) *  8;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
  };
  const onLeave = () => {
    card.style.transform = '';
  };
  card.addEventListener('mousemove', onMove);
  card.addEventListener('mouseleave', onLeave);
});

/* =====================
   MAGNETIC BUTTONS
   ===================== */
qsa('.btn--magnetic').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const r  = btn.getBoundingClientRect();
    const x  = e.clientX - r.left - r.width  / 2;
    const y  = e.clientY - r.top  - r.height / 2;
    btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* =====================
   COUNT-UP ANIMATION
   ===================== */
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el  = e.target;
    const end = parseInt(el.dataset.count, 10);
    const dur = 1800;
    const step = 16;
    const inc  = end / (dur / step);
    let cur = 0;
    const tick = () => {
      cur = Math.min(cur + inc, end);
      el.textContent = Math.floor(cur).toLocaleString();
      if (cur < end) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

qsa('[data-count]').forEach(el => countObserver.observe(el));

/* =====================
   PROGRESS BARS
   ===================== */
const progObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = (e.target.dataset.w || '0') + '%';
      progObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
qsa('.progress-fill').forEach(f => progObserver.observe(f));

/* =====================
   FILTER TABS (WORKS)
   ===================== */
const filterTabs  = qsa('.filter-tab');
const workCards   = qsa('.w-card[data-cat]');
if (filterTabs.length && workCards.length) {
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.filter;
      workCards.forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.style.display = show ? '' : 'none';
        if (show) {
          card.classList.remove('active');
          setTimeout(() => card.classList.add('active'), 10);
        }
      });
    });
  });
  // Init reveal for visible cards
  workCards.forEach(c => revealObserver.observe(c));
}

/* =====================
   CONTACT FORM
   ===================== */
const form = qs('#contact-form');
if (form) {
  const successEl = qs('#form-success');
  const errorEl   = qs('#form-error');
  const show = (el, msg) => { if (!el) return; el.textContent = msg; el.classList.add('show'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  const hide = (el) => el && el.classList.remove('show');

  form.addEventListener('submit', e => {
    e.preventDefault();
    hide(successEl); hide(errorEl);
    const name    = (form.querySelector('[name="name"]')?.value    || '').trim();
    const email   = (form.querySelector('[name="email"]')?.value   || '').trim();
    const message = (form.querySelector('[name="message"]')?.value || '').trim();

    if (!name || !email || !message) { show(errorEl, 'お名前・メールアドレス・お問い合わせ内容は必須です。'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show(errorEl, '正しいメールアドレスを入力してください。'); return; }

    show(successEl, 'お問い合わせを受け付けました。近日中にご連絡いたします。');
    form.reset();
  });
}

/* =====================
   SMOOTH ANCHOR SCROLL
   ===================== */
qsa('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = qs(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
    }
  });
});

/* =====================
   HERO SCROLL ARROW
   ===================== */
const heroScroll = qs('.hero__scroll-hint');
if (heroScroll) {
  heroScroll.addEventListener('click', () => {
    const next = qs('.hero + *') || qs('section:nth-child(2)');
    if (next) next.scrollIntoView({ behavior: 'smooth' });
  });
}
