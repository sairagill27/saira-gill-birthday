if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.from('.reveal', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.15 });
  if (document.getElementById('sphere')) {
    gsap.from('#sphere', { scale: 0.7, autoAlpha: 0, duration: 1.2 });
    gsap.to('#sphere', { y: -16, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }
}
{
  const make = (tag, cls, parent = document.body) => {
    const el = document.createElement(tag);
    el.className = cls;
    parent.append(el);
    return el;
  };

  // Scroll bar and back-to-top button
  const bar = make('div', 'progress-line');
  const up = make('button', 'to-top');
  up.textContent = '↑';
  up.setAttribute('aria-label', 'Back to top');
  up.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    up.classList.toggle('show', scrollY > 400);
  };
  addEventListener('scroll', onScroll);
  onScroll();

  // Section fade-in
  if ('IntersectionObserver' in window) {
    const watcher = new IntersectionObserver(list => list.forEach(item => {
      if (item.isIntersecting) {
        item.target.classList.add('seen');
        watcher.unobserve(item.target);
      }
    }));
    document.querySelectorAll('.block > .container').forEach(el => {
      el.classList.add('fade-up');
      watcher.observe(el);
    });
  }

  // Birthday countdown
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), 11, 27);
  if (today > next) next = new Date(now.getFullYear() + 1, 11, 27);
  const days = Math.round((next - today) / 86400000);
  make('p', 'countdown', document.getElementById('site-footer')).textContent =
    days === 0 ? '🎂 Today is my birthday!' : `${days} days until my next birthday`;

  // WhatsApp share (finale page only)
  const copy = document.getElementById('copy');
  if (copy) {
    const share = document.createElement('a');
    share.className = 'btn btn-plum me-2';
    share.textContent = 'Share on WhatsApp';
    share.target = '_blank';
    share.rel = 'noopener';
    share.href = 'https://wa.me/?text=' + encodeURIComponent('My birthday website: ' + location.href.replace('finale.html', 'index.html'));
    copy.before(share);
  }
}
