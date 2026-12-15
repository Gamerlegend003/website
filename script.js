// Progressive enhancements. Content and links live in the static HTML.
document.documentElement.classList.add('js');
const header = document.querySelector('.site-header');
const menu = header.querySelector('.menu');
const nav = header.querySelector('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
header.addEventListener('focusout', e => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
});
const small = matchMedia('(max-width: 950px)');
small.addEventListener('change', () => setMenu(false));

const sections = [...nav.querySelectorAll('a')].map(link => ({
  link, section: document.querySelector(link.hash)
})).filter(item => item.section);
function scrollState() {
  header.classList.toggle('scrolled', scrollY > 8);
  if (!sections.length) return;
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  let active = null;
  for (const {link, section} of sections) {
    if (bottom || section.getBoundingClientRect().top <= header.offsetHeight + 60) active = link;
  }
  for (const {link} of sections) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', scrollState, {passive:true});
window.addEventListener('resize', scrollState);
scrollState();
document.querySelector('[data-year]').textContent = new Date().getFullYear();

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches && 'IntersectionObserver' in window) {
  const appear = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('waiting');
        appear.unobserve(entry.target);
      }
    }
  }, {rootMargin:'0px 0px 40px'});
  for (const item of document.querySelectorAll('.reveal')) {
    if (item.getBoundingClientRect().top > innerHeight) {
      item.classList.add('ready', 'waiting');
      appear.observe(item);
      item.addEventListener('focusin', () => item.classList.remove('waiting'), {once:true});
    }
  }
}

const stage = document.querySelector('.stage');
if (stage) {
  const desktop = matchMedia('(min-width: 761px) and (pointer:fine)');
  let stop, loading = false;
  async function enableGearbox() {
    if (!desktop.matches || reduced.matches || navigator.connection?.saveData) {
      stop?.();
      stop = undefined;
      return;
    }
    if (stop || loading || !window.WebGL2RenderingContext || !window.IntersectionObserver) return;
    loading = true;
    try {
      const {mount} = await import('./assets/gearbox.js');
      if (desktop.matches && !reduced.matches) stop = mount(stage);
    } catch {
      // The static render stays visible if WebGL or the module is unavailable.
      stage.classList.remove('live');
    } finally {
      loading = false;
    }
  }
  desktop.addEventListener('change', enableGearbox);
  reduced.addEventListener('change', enableGearbox);
  enableGearbox();
}

// Only project pages with an actual model need this optional dependency.
const models = document.querySelectorAll('model-viewer');
if (models.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    import('https://unpkg.com/@google/model-viewer@4.4.0/dist/model-viewer.min.js')
      .catch(() => models.forEach(model => { model.hidden = true; }));
  }, {rootMargin:'300px'});
  models.forEach(model => {
    model.addEventListener('error', () => { model.hidden = true; });
    observer.observe(model.closest('.model'));
  });
}

const dialog = document.querySelector('dialog');
if (dialog?.showModal) {
  const images = [...document.querySelectorAll('.open-image')];
  const image = dialog.querySelector('img');
  let current = 0;
  function show(index) {
    current = (index + images.length) % images.length;
    const source = images[current];
    image.src = source.href;
    image.alt = source.querySelector('img').alt;
    dialog.querySelector('figcaption').textContent = (current + 1) + ' / ' + images.length + '  —  ' + source.dataset.caption;
  }
  images.forEach((link, index) => link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(index);
    dialog.showModal();
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('[data-step]').forEach(button => {
    button.hidden = images.length < 2;
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  dialog.addEventListener('click', e => {
    if (e.target.classList.contains('lightbox')) dialog.close();
  });
}
