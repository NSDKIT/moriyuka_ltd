'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* =====================
     SCROLL FADE ANIMATIONS
     ===================== */
  const animEls = document.querySelectorAll('.fade-in, .fade-in-img, .fade-in-scale');
  if (animEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    animEls.forEach(el => io.observe(el));
  }

  /* =====================
     HEADER SCROLL EFFECT
     ===================== */
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* =====================
     HAMBURGER MENU
     ===================== */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    const toggle = (open) => {
      hamburger.classList.toggle('is-active', open);
      mobileMenu.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', String(open));
    };
    hamburger.addEventListener('click', () => toggle(!hamburger.classList.contains('is-active')));
    mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
      link.addEventListener('click', () => toggle(false));
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) toggle(false);
    });
  }

  /* =====================
     ACTIVE NAV LINK
     ===================== */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* =====================
     ACCORDION
     ===================== */
  document.querySelectorAll('.accordion').forEach(acc => {
    const btn = acc.querySelector('.accordion__btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasActive = acc.classList.contains('is-active');
      document.querySelectorAll('.accordion').forEach(a => a.classList.remove('is-active'));
      if (!wasActive) acc.classList.add('is-active');
    });
  });

  /* =====================
     PROGRESS BARS
     ===================== */
  const fills = document.querySelectorAll('.progress-fill');
  if (fills.length) {
    const pio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = (e.target.dataset.w || '0') + '%';
          pio.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    fills.forEach(f => pio.observe(f));
  }

  /* =====================
     CONTACT FORM
     ===================== */
  const form = document.querySelector('#contact-form');
  if (form) {
    const successEl = document.querySelector('#form-success');
    const errorEl = document.querySelector('#form-error');
    const showMsg = (el, msg) => {
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const hideMsg = (el) => el && el.classList.remove('show');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const email = (form.querySelector('[name="email"]')?.value || '').trim();
      const message = (form.querySelector('[name="message"]')?.value || '').trim();

      hideMsg(successEl);
      hideMsg(errorEl);

      if (!name || !email || !message) {
        showMsg(errorEl, 'お名前・メールアドレス・お問い合わせ内容は必須です。');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMsg(errorEl, '正しいメールアドレスを入力してください。');
        return;
      }

      showMsg(successEl, 'お問い合わせを受け付けました。近日中にご連絡いたします。');
      form.reset();
    });
  }

  /* =====================
     SMOOTH SCROLL (anchors)
     ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* =====================
     HERO SCROLL CTA
     ===================== */
  const heroScroll = document.querySelector('.hero__scroll');
  if (heroScroll) {
    heroScroll.addEventListener('click', () => {
      const next = document.querySelector('.hero + section') || document.querySelector('.section');
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
  }
});
