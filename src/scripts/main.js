(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v) => Math.min(1, Math.max(0, v));

  // ---------- light / dark ----------
  const toggle = $('.theme-toggle');
  const meta = $('meta[name="theme-color"]');
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    meta.content = dark ? '#111214' : '#ffffff';
  };
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  sync();

  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem('kh-theme', next); } catch { /* private mode */ }
    };
    if (reduced || !document.startViewTransition) return apply();
    // The new theme spreads out from the button.
    const r = toggle.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const style = document.createElement('style');
    style.textContent = '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}';
    document.head.append(style);
    const t = document.startViewTransition(apply);
    t.ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' }
    )).catch(() => {});
    t.finished.finally(() => style.remove());
  });

  // ---------- currency ----------
  const currencies = $$('[data-set-currency]');
  const showCurrency = () => currencies.forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.setCurrency === root.dataset.currency)));
  currencies.forEach((b) => b.addEventListener('click', () => {
    root.dataset.currency = b.dataset.setCurrency;
    try { localStorage.setItem('kh-currency', b.dataset.setCurrency); } catch { /* private mode */ }
    showCurrency();
  }));
  showCurrency();

  // ---------- mobile menu ----------
  const menuButton = $('.menu-toggle');
  const menu = $('#menu');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuButton.focus(); }
  });

  // ---------- service rows: photo follows the pointer ----------
  if (matchMedia('(hover: hover) and (min-width: 901px)').matches && !reduced) {
    $$('.rows li').forEach((li) => {
      const img = $('.row-photo', li);
      if (!img) return;
      li.addEventListener('pointerenter', () => li.classList.add('show'));
      li.addEventListener('pointerleave', () => li.classList.remove('show'));
      li.addEventListener('pointermove', (e) => {
        img.style.setProperty('--x', `${e.clientX + 24}px`);
        img.style.setProperty('--y', `${e.clientY - 110}px`);
      });
    });
  }

  // ---------- scroll ----------
  const read = $('.read');
  let words = [];
  if (read) {
    const text = read.textContent.trim();
    read.textContent = '';
    // A leading * marks a gold word.
    words = text.split(/\s+/).map((word, i) => {
      const span = document.createElement('span');
      span.className = word.startsWith('*') ? 'w hi' : 'w';
      span.textContent = word.replace(/^\*/, '');
      if (i) read.append(' ');
      read.append(span);
      return span;
    });
  }

  const bar = $('.bar');
  const progress = $('.progress');
  const list = $('.checks');
  const steps = $('.steps');
  const cards = $$('.service');

  const photo = $('.hero-photo');

  function onScroll() {
    const vh = innerHeight;
    const max = root.scrollHeight - vh;
    bar.classList.toggle('scrolled', scrollY > 8);
    progress.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max) : 0})`;

    // The hero photo opens out to full size as you scroll to it.
    if (photo && !reduced) photo.style.setProperty('--grow', 0.9 + clamp(scrollY / (vh * 0.55)) * 0.1);

    if (read) {
      const r = read.getBoundingClientRect();
      const lit = Math.round(clamp((vh * 0.82 - r.top) / (r.height + vh * 0.25)) * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < lit));
    }

    if (steps) {
      const p = reduced ? 1 : clamp((vh * 0.9 - steps.getBoundingClientRect().top) / (vh * 0.5));
      $$('li', steps).forEach((li, i) => li.style.setProperty('--p', clamp(p * 3 - i)));
    }

    if (list) {
      const l = list.getBoundingClientRect();
      const line = vh * 0.65;
      list.style.setProperty('--drawn', reduced ? 1 : clamp((line - l.top) / l.height));
      $$('li', list).forEach((li) => li.classList.toggle('passed', reduced || li.getBoundingClientRect().top < line));
    }

    // Panels underneath settle back as the next one slides over.
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (reduced || !next || getComputedStyle(card).position !== 'sticky') {
        card.style.transform = '';
        return;
      }
      const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
      card.style.transform = `scale(${1 - (1 - clamp(gap / card.offsetHeight)) * 0.04})`;
    });
  }

  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; onScroll(); });
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  onScroll();

  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -10% 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('in'));
  }

  // ---------- enquiry form ----------
  const form = $('#enquiry');
  if (!form) return;
  const status = $('.status', form);
  const button = $('button[type="submit"]', form);
  const messages = {
    name: 'Please tell us your name.',
    email: 'Please enter an email address we can reply to, like name@company.com.',
    message: 'Please tell us briefly what you need.'
  };

  // Arriving from a service button pre-selects that service.
  const wanted = new URLSearchParams(location.search).get('service');
  const option = [...form.elements.service.options].find((o) => o.dataset.id === wanted);
  if (option) option.selected = true;

  function validate(field) {
    const ok = field.value.trim() !== '' && field.checkValidity();
    field.setAttribute('aria-invalid', String(!ok));
    field.setAttribute('aria-describedby', `${field.id}-error`);
    $(`#${field.id}-error`).textContent = ok ? '' : messages[field.name];
    return ok;
  }

  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') validate(e.target);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    const bad = Object.keys(messages).map((n) => form.elements.namedItem(n)).filter((f) => !validate(f));
    if (bad.length) { bad[0].focus(); return; }

    const { email = '', endpoint = '' } = form.dataset;
    const data = new FormData(form);

    if (endpoint) {
      button.disabled = true;
      button.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = 'Thank you. Your enquiry is with us.';
      } catch {
        status.textContent = 'That didn’t send. Please check your connection and try again.';
      }
      button.disabled = false;
      button.textContent = 'Send enquiry';
    } else if (email) {
      const subject = `Enquiry: ${data.get('service')}`;
      const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
      location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = 'Your email app should open with the message ready. Press send there.';
    } else {
      status.textContent = 'This form isn’t connected yet, so nothing was sent.';
    }
  });
})();
