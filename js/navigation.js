const links = [['index.html','Home'],['celebration.html','Celebration'],['journey.html','My journey'],['dreams.html','Dreams'],['finale.html','Finale']];
const current = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
const items = links.map(([url, text]) => {
  const on = url === current + '.html';
  return `<li class="nav-item"><a class="nav-link${on ? ' active' : ''}" ${on ? 'aria-current="page"' : ''} href="${url}">${text}</a></li>`;
}).join('');
document.getElementById('site-nav').innerHTML = `
<nav class="navbar navbar-expand-lg fixed-top"><div class="container">
  <a class="navbar-brand" href="index.html">SG · SAIRA GILL</a>
  <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Open menu"><span class="navbar-toggler-icon"></span></button>
  <div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto">${items}</ul></div>
</div></nav>`;
document.getElementById('site-footer').innerHTML = `
  <p class="name">SAIRA GILL</p><p>Designed with love &amp; a little bit of code. 27 December.</p>`;
