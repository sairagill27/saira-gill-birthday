const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wish = document.getElementById('wish');
wish?.addEventListener('click', () => {
  wish.disabled = true;
  document.querySelector('.flames').classList.add('out');
  document.getElementById('wished').textContent = 'Your wish is on its way. Happy birthday, Saira!';
  for (let i = 0; !calm && i < 90; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = ['#C6A66B', '#C9B8E3', '#e8a9c0'][i % 3];
    c.style.animationDelay = Math.random() + 's';
    c.onanimationend = () => c.remove();
    document.body.append(c);
  }
});
const code = document.getElementById('code');
if (code && !calm) {
  const text = code.textContent;
  code.textContent = '';
  let n = 0;
  const timer = setInterval(() => { code.textContent = text.slice(0, ++n); if (n >= text.length) clearInterval(timer); }, 25);
}
const copy = document.getElementById('copy');
copy?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href.replace('finale.html', 'index.html')); copy.textContent = 'Link copied'; }
  catch { copy.textContent = 'Copy the link from the address bar'; }
});
