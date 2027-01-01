(() => {
  const menu = document.querySelector('#menu');
  const reel = document.querySelector('#showreel');
  const intent = document.querySelector('#intent');
  document.querySelector('.menu-toggle').addEventListener('click', () => menu.showModal());
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (menu.contains(link)) menu.close();
    if (link.hash === '#quote') intent.value = link.dataset.intent || 'quote';
  });

  const ar = document.documentElement.lang === 'ar';
  const frames = [
    ['oyster-bay-marsa-alam', 'أويستر باي، مرسى علم'],
    ['hotel-in-hurghada', 'فندق في الغردقة'],
    ['el-gouna', 'الجونة'],
    ['beta-greens-6th-of-october', 'بيتا جرينز، السادس من أكتوبر']
  ];
  const play = reel.querySelector('.play');
  let timer, index = 0;
  function show(i) {
    index = (i + frames.length) % frames.length;
    const [slug, arabicTitle] = frames[index];
    const project = window.WORK.projects.find(p => p.slug === slug);
    const image = reel.querySelector('img');
    // The Hurghada gallery already contains the full-resolution photo.
    const file = slug === 'hotel-in-hurghada' ? `work/${slug}/14.jpg` : `reel/${slug}.webp`;
    image.src = `${ar ? '../' : ''}img/${file}`;
    image.alt = ar ? arabicTitle : project.title;
    reel.querySelector('figcaption').textContent = `${image.alt} · 1:${project.scales[0]} (${index + 1}/${frames.length})`;
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = play.dataset.play;
  }
  function toggle() {
    if (timer) return pause();
    play.textContent = play.dataset.pause;
    timer = setInterval(() => show(index + 1), 3600);
  }
  function step(delta) { pause(); show(index + delta); }
  document.querySelector('.reel').addEventListener('click', () => {
    show(0);
    reel.showModal();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) toggle();
  });
  play.addEventListener('click', toggle);
  reel.querySelector('.prev').addEventListener('click', () => step(-1));
  reel.querySelector('.next').addEventListener('click', () => step(1));
  reel.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  reel.addEventListener('close', pause);
})();
