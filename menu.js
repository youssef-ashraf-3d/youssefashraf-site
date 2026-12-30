(()=>{
  const head = document.querySelector('.top');
  const nav = head && head.querySelector('nav');
  if (!head || !nav) return;
  const btn = document.createElement('button');
  btn.id = 'menu'; btn.className = 'mbtn'; btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Menu');
  btn.innerHTML = '<span></span><span></span>';
  const ov = document.createElement('div');
  ov.className = 'mnav'; ov.hidden = true;
  const inner = document.createElement('div'); inner.className = 'mnav-in';
  [...nav.querySelectorAll('a')].forEach(a => {
    const c = a.cloneNode(true); c.removeAttribute('class'); inner.appendChild(c);
  });
  const mail = document.createElement('a');
  mail.className = 'mmail'; mail.href = 'mailto:ashrafyoussef1119@gmail.com';
  mail.textContent = 'ashrafyoussef1119@gmail.com';
  inner.appendChild(mail);
  const x = document.createElement('button');
  x.className = 'mx'; x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.textContent = '✕';
  ov.appendChild(x); ov.appendChild(inner);
  head.insertBefore(btn, document.getElementById('lg'));
  document.body.appendChild(ov);
  const close = () => { ov.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; };
  const open = () => { ov.hidden = false; btn.setAttribute('aria-expanded', 'true'); document.documentElement.style.overflow = 'hidden'; };
  btn.onclick = open;
  x.onclick = close;
  inner.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !ov.hidden) close(); });

  // the chat button appears once the visitor has left the hero, so it never sits on the first screen
  const fab = () => {
    const f = document.getElementById('sc-fab');
    if (!f) return;
    const show = scrollY > innerHeight * 0.55;
    f.style.transition = 'opacity .35s ease';
    f.style.opacity = show ? '1' : '0';
    f.style.pointerEvents = show ? 'auto' : 'none';
  };
  addEventListener('scroll', fab, { passive: true });
  setTimeout(fab, 800); setTimeout(fab, 2000);

  // header flips to paper once the dark hero is behind us
  const top = document.querySelector('.top');
  const heroEl = document.getElementById('hero');
  const hdr = () => { if (!top || !heroEl) return; top.classList.toggle('lt', scrollY > heroEl.getBoundingClientRect().height - 70); };
  addEventListener('scroll', hdr, { passive: true }); hdr();
})();
