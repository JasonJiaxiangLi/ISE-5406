// Interactive enhancements for ISE 5406 Sphinx-Book-style notes & setup pages.
(() => {
  'use strict';

  // 1. Copy-to-clipboard buttons for code cells and shell snippets
  document.querySelectorAll('.nb-copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const box = btn.closest('.nb-cell, .nb-fence');
      const code = box && box.querySelector('pre code');
      if (!code) return;
      const text = code.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied ✓';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('copied');
        }, 1600);
      } catch (_) {
        // Fallback selection
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        btn.textContent = 'Copied ✓';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1400);
      }
    });
  });

  // 2. Expand / Collapse all proof & answer dropdowns
  const expBtn = document.querySelector('[data-expand-all]');
  if (expBtn) {
    expBtn.addEventListener('click', () => {
      const dds = [...document.querySelectorAll('.nb-dropdown')];
      const anyClosed = dds.some(d => !d.open);
      dds.forEach(d => { d.open = anyClosed; });
      expBtn.textContent = anyClosed ? 'Collapse all proofs & answers' : 'Expand all proofs & answers';
    });
  }

  // 3. Mobile sidebar drawer
  const menuBtn = document.querySelector('[data-sb-toggle]');
  const backdrop = document.querySelector('.sb-backdrop');
  const setOpen = open => {
    document.body.classList.toggle('sb-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  if (menuBtn) menuBtn.addEventListener('click', () => setOpen(!document.body.classList.contains('sb-open')));
  if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  // 4. Scrollspy for right "On this page" TOC
  const tocLinks = [...document.querySelectorAll('.toc-list a')];
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const map = new Map();
    const targets = [];
    tocLinks.forEach(a => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) { map.set(el, a); targets.push(el); }
    });
    const setActive = a => {
      tocLinks.forEach(l => l.classList.toggle('active', l === a));
    };
    const obs = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(map.get(visible[0].target));
    }, { rootMargin: '-64px 0px -70% 0px', threshold: 0 });
    targets.forEach(t => obs.observe(t));
    if (tocLinks[0]) setActive(tocLinks[0]);
  }
})();
