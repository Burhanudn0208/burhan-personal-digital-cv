/* ==========================================================================
   Personal Digital CV — Achmad Burhanudin Habibi
   Render data (js/data.js), bahasa ID/EN, filter proyek, inspektor tools,
   modal, lightbox, placeholder foto, scroll-reveal, form mailto.
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.CV_DATA;
  const DIAGRAMS = window.CV_DIAGRAMS || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, val) { try { localStorage.setItem(key, val); } catch { /* storage blocked */ } }
  };

  const state = {
    lang: store.get('cv-lang') === 'en' ? 'en' : 'id',
    filter: 'all',
    activeTool: null,
    lastTrigger: null
  };

  const t = (key) => DATA.i18n[state.lang][key] ?? DATA.i18n.id[key] ?? '';
  const pick = (obj) => (obj && typeof obj === 'object' && !Array.isArray(obj) ? obj[state.lang] ?? obj.id : obj);

  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v == null || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    [].concat(children).filter(Boolean).forEach((c) => node.append(c));
    return node;
  };
  const icon = (id, cls = 'icon') => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', cls);
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#${id}`);
    svg.append(use);
    return svg;
  };

  /* ---------- Foto: tampilkan file asli jika ada, placeholder jika belum ---------- */
  const loadedImages = {};
  function probeImage(src) {
    if (!(src in loadedImages)) {
      loadedImages[src] = new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(src);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    }
    return loadedImages[src];
  }
  function fillSlot(slot, src, alt) {
    probeImage(src).then((ok) => {
      if (!ok || slot.querySelector('img')) return;
      slot.append(el('img', { src: ok, alt, decoding: 'async' }));
      slot.classList.add('has-image');
    });
  }
  function setupPhotos() {
    $$('[data-photo]').forEach((slot) => {
      fillSlot(slot, DATA.photos[slot.dataset.photo], slot.dataset.alt || '');
    });
  }

  /* ---------- Render: tools ---------- */
  function renderTools() {
    const grid = $('#tool-grid');
    grid.replaceChildren(...DATA.tools.map((tool) => {
      const logo = el('span', { class: `tool-logo${tool.small ? ' is-small' : ''}`, style: `background:${tool.bg}` }, [
        el('img', { src: tool.logo, alt: '', width: 40, height: 40, decoding: 'async' })
      ]);
      const name = el('span', { class: 'tool-name', text: tool.name });
      if (!tool.tool) return el('li', { class: 'tool-tile' }, [logo, name]);
      const btn = el('button', {
        type: 'button', class: 'tool-tile is-linked', 'data-tool': tool.tool,
        'aria-pressed': String(state.activeTool === tool.tool), title: t('toolHint')
      }, [logo, name]);
      btn.addEventListener('click', () => toggleTool(tool.tool));
      return el('li', {}, [btn]);
    }));
  }

  function toggleTool(name) {
    state.activeTool = state.activeTool === name ? null : name;
    if (state.activeTool) setFilter('all');
    $$('[data-tool]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tool === state.activeTool)));
    $('#clear-tool-filter').hidden = !state.activeTool;
    applyToolHighlight();
    if (state.activeTool) $('#projects').scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
  }
  function applyToolHighlight() {
    $$('.project-card').forEach((card) => {
      const tools = (card.dataset.tools || '').split('|');
      const on = state.activeTool && tools.includes(state.activeTool);
      card.classList.toggle('is-highlighted', Boolean(on));
      card.classList.toggle('is-dimmed', Boolean(state.activeTool) && !on);
    });
  }

  /* ---------- Render: pengalaman ---------- */
  function renderExperience() {
    $('#exp-list').replaceChildren(...DATA.experience.map((item) => {
      const head = el('div', { class: 'exp-head' }, [
        el('p', { class: 'exp-period', text: pick(item.period) }),
        item.badge ? el('span', { class: 'badge', text: pick(item.badge) }) : null
      ]);
      const chips = item.chips
        ? el('ul', { class: 'chip-row' }, pick(item.chips).map((c) => el('li', { text: c })))
        : null;
      return el('li', { class: `exp-item${item.featured ? ' is-featured' : ''}` }, [
        el('article', { class: 'card exp-card' }, [
          head,
          el('h3', { class: 'exp-title', text: pick(item.title) }),
          el('p', { class: 'exp-org', text: pick(item.org) }),
          el('p', { class: 'exp-desc', text: pick(item.desc) }),
          el('ul', { class: 'exp-points' }, pick(item.points).map((p) => el('li', { text: p }))),
          chips
        ])
      ]);
    }));
  }

  /* ---------- Render: proyek ---------- */
  const CATEGORY_KEY = {
    network: 'filterNetwork', fiber: 'filterFiber', iot: 'filterIot',
    rf: 'filterRf', web: 'filterWeb', broadcast: 'filterBroadcast'
  };
  function renderProjects() {
    $('#project-grid').replaceChildren(...DATA.projects.map((p, i) => {
      const loc = p[state.lang] || p.id;
      const btn = el('button', { type: 'button', class: 'link-arrow', 'data-open-project': p.key }, [
        el('span', { text: t('btnCaseStudy') }), icon('i-arrow')
      ]);
      btn.addEventListener('click', () => openProject(p.key, btn));
      return el('li', {
        class: 'card project-card', 'data-category': p.category, 'data-tools': p.tools.join('|')
      }, [
        el('div', { class: 'project-thumb', html: DIAGRAMS[p.diagram] || '' }),
        el('div', { class: 'project-body' }, [
          el('div', { class: 'project-title-row' }, [
            el('span', { class: 'project-num', 'aria-hidden': 'true', text: String(i + 1).padStart(2, '0') }),
            el('h3', { text: loc.title })
          ]),
          el('span', { class: 'chip', text: t(CATEGORY_KEY[p.category]) }),
          el('p', { class: 'project-desc', text: loc.desc }),
          btn
        ])
      ]);
    }));
    applyFilter();
    applyToolHighlight();
  }

  function setFilter(cat) {
    state.filter = cat;
    $$('.pill[data-filter]').forEach((b) => {
      const on = b.dataset.filter === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    applyFilter();
  }
  function applyFilter() {
    $$('.project-card').forEach((card) => {
      card.hidden = state.filter !== 'all' && card.dataset.category !== state.filter;
    });
  }

  /* ---------- Render: sertifikat ---------- */
  function certPlaceholder(cert) {
    return el('div', { class: 'media-ph', 'aria-hidden': 'true' }, [
      icon('i-cert', 'media-ph-icon'),
      el('span', { class: 'media-ph-label', text: `CCNA · ${cert.year}` })
    ]);
  }
  function renderCerts() {
    $('#cert-grid').replaceChildren(...DATA.certificates.map((cert) => {
      const slot = el('button', {
        type: 'button', class: 'media-slot cert-photo', 'aria-label': `${t('certOpen')}: ${cert.title}`
      }, [certPlaceholder(cert)]);
      fillSlot(slot, cert.image, '');
      slot.addEventListener('click', () => openCert(cert, slot));
      return el('li', { class: 'card cert-card' }, [
        slot,
        el('div', { class: 'cert-body' }, [
          el('p', { class: 'cert-year', text: cert.year }),
          el('h3', { class: 'cert-title', text: cert.title }),
          el('p', { class: 'cert-issuer', text: 'Cisco Networking Academy' }),
          el('span', { class: 'chip chip-solid', text: 'CCNA' })
        ])
      ]);
    }));
  }

  /* ---------- Dialog (modal proyek + lightbox) ---------- */
  function openDialog(overlay, trigger) {
    state.lastTrigger = trigger;
    overlay.hidden = false;
    document.body.classList.add('no-scroll');
    $('[data-close]', overlay).focus();
  }
  function closeDialog(overlay) {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.classList.remove('no-scroll');
    if (state.lastTrigger) state.lastTrigger.focus();
  }
  function setupDialogs() {
    $$('.overlay').forEach((overlay) => {
      $('[data-close]', overlay).addEventListener('click', () => closeDialog(overlay));
      overlay.addEventListener('click', (e) => { if (e.target === overlay) closeDialog(overlay); });
      overlay.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDialog(overlay);
        if (e.key !== 'Tab') return;
        const focusables = $$('button, a[href], [tabindex]:not([tabindex="-1"])', overlay);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    });
  }

  function openProject(key, trigger) {
    const p = DATA.projects.find((x) => x.key === key);
    if (!p) return;
    const loc = p[state.lang] || p.id;
    $('#modal-thumb').innerHTML = DIAGRAMS[p.diagram] || '';
    $('#modal-course').textContent = p.course;
    $('#modal-title').textContent = loc.title;
    $('#modal-summary').textContent = loc.summary;
    $('#modal-points').replaceChildren(...loc.points.map((x) => el('li', { text: x })));
    $('#modal-tools').replaceChildren(...p.tools.map((x) => el('li', { text: x })));
    openDialog($('#project-modal'), trigger);
  }

  function openCert(cert, trigger) {
    const media = $('#lb-media');
    media.replaceChildren(certPlaceholder(cert));
    media.classList.remove('has-image');
    probeImage(cert.image).then((ok) => {
      if (!ok) return;
      media.replaceChildren(el('img', { src: ok, alt: `Sertifikat ${cert.title} — Cisco Networking Academy` }));
      media.classList.add('has-image');
    });
    $('#lb-year').textContent = cert.year;
    $('#lb-title').textContent = cert.title;
    $('#lb-scope').textContent = pick(cert.scope);
    openDialog($('#cert-lightbox'), trigger);
  }

  /* ---------- Bahasa ---------- */
  function applyLanguage(lang) {
    state.lang = lang;
    store.set('cv-lang', lang);
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((node) => {
      const val = t(node.dataset.i18n);
      if (val) node.textContent = val;
    });
    const toggle = $('#lang-toggle');
    toggle.dataset.active = lang;
    toggle.setAttribute('aria-label', t('langSwitch'));
    $('#nav-toggle').setAttribute('aria-label', t('menuOpen'));
    $('#copy-email').setAttribute('aria-label', `${t('btnCopy')} email`);
    $$('[data-close]').forEach((b) => b.setAttribute('aria-label', t('close')));
    renderTools();
    renderExperience();
    renderProjects();
    renderCerts();
  }

  /* ---------- Navigasi ---------- */
  function setupNav() {
    const toggle = $('#nav-toggle');
    const drawer = $('#mobile-drawer');
    const setOpen = (open) => {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(drawer.hidden));
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) { setOpen(false); toggle.focus(); }
    });

    const links = $$('.nav-list a');
    const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal ---------- */
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setupReveal() {
    const items = $$('[data-reveal]');
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      items.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((n) => io.observe(n));
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  }

  /* ---------- Kontak ---------- */
  function setupContact() {
    $('#copy-email').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(DATA.email);
        showToast(t('msgCopied'));
      } catch {
        showToast(DATA.email);
      }
    });

    const form = $('#contact-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const field = (id) => $(`#sender-${id}`).value.trim();
      const checks = [
        ['err-name', !field('name'), 'errName'],
        ['err-email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field('email')), 'errEmail'],
        ['err-subject', !field('subject'), 'errSubject'],
        ['err-message', field('message').length < 8, 'errMessage']
      ];
      let valid = true;
      checks.forEach(([id, bad, key]) => {
        $(`#${id}`).textContent = bad ? t(key) : '';
        if (bad) valid = false;
      });
      $('#form-feedback').textContent = '';
      if (!valid) return;

      const subject = encodeURIComponent(`[Digital CV] ${field('subject')}`);
      const body = encodeURIComponent(
        `Halo Achmad Burhanudin,\n\nNama: ${field('name')}\nEmail: ${field('email')}\n\n${field('message')}`
      );
      window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
      $('#form-feedback').textContent = t('msgDraft');
    });
  }

  /* ---------- Cetak CV ATS (cv/ats.html) lewat iframe tersembunyi, tetap di halaman ini ---------- */
  function printCv() {
    let frame = $('#cv-print-frame');
    if (frame) { frame.contentWindow.print(); return; }
    frame = document.createElement('iframe');
    frame.id = 'cv-print-frame';
    frame.title = 'CV';
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
    frame.addEventListener('load', () => frame.contentWindow.print(), { once: true });
    frame.src = 'cv/ats.html';
    document.body.appendChild(frame);
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    $$('.pill[data-filter]').forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.filter)));
    $('#clear-tool-filter').addEventListener('click', () => toggleTool(state.activeTool));
    $('#lang-toggle').addEventListener('click', () => applyLanguage(state.lang === 'id' ? 'en' : 'id'));
    $$('.js-print').forEach((b) => b.addEventListener('click', printCv));
    $('#current-year').textContent = String(new Date().getFullYear());

    applyLanguage(state.lang);
    setupPhotos();
    setupNav();
    setupDialogs();
    setupContact();
    setupReveal();
  });
})();
