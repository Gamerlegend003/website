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

// The GLBs have no src until requested. The first request also loads the
// shared viewer. Static images and direct downloads work without WebGL.
async function loadModel(model) {
  const container = model.closest('.model, .stage');
  const button = container.querySelector('button');
  const fallback = () => {
    container.classList.remove('live');
    button.hidden = true;
    model.hidden = true;
  };
  model.addEventListener('error', fallback, {once:true});
  try {
    await import('./assets/model-viewer.min.js');
    model.src = model.dataset.src;
  } catch {
    fallback();
  }
}

function setupProjectModel(panel) {
  const model = panel.querySelector('model-viewer');
  const button = panel.querySelector('[data-load]');
  button.hidden = false;
  button.addEventListener('click', () => {
    button.querySelector('span').textContent = 'Loading 3D…';
    button.setAttribute('aria-busy','true');
    loadModel(model);
  }, {once:true});
  model.addEventListener('poster-dismissed', () => {
    panel.classList.add('live');
    if (button === document.activeElement) {
      // Focus the viewer's keyboard controls without adding a second tab stop.
      model.shadowRoot?.querySelector('[role="img"][tabindex="0"]')?.focus({preventScroll:true});
    }
    button.hidden = true;
  }, {once:true});
}

function setupGears(stage) {
  const model = stage.querySelector('model-viewer');
  const button = stage.querySelector('[data-play]');
  let requested = false;
  function syncControl() {
    const paused = model.paused;
    button.classList.toggle('paused', paused);
    button.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
  }
  function play() {
    // With reduced motion, a deliberate play runs the supplied clip just once.
    model.play({repetitions:reduced.matches ? 1 : Infinity});
  }
  function start() {
    button.hidden = true;
    loadModel(model);
  }
  model.addEventListener('load', () => {
    stage.classList.add('live');
    button.hidden = false;
    if (requested || !reduced.matches) play();
    syncControl();
  }, {once:true});
  model.addEventListener('play', syncControl);
  model.addEventListener('pause', syncControl);
  model.addEventListener('finished', () => model.pause());
  button.addEventListener('click', () => {
    if (!model.loaded) {
      requested = true;
      start();
    } else if (model.paused) play();
    else model.pause();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches && model.loaded) model.pause();
  });
  if (reduced.matches || navigator.connection?.saveData) button.hidden = false;
  else start();
}

const stage = document.querySelector('.stage');
if (document.querySelector('model-viewer') && window.IntersectionObserver &&
    window.WebGL2RenderingContext && document.createElement('canvas').getContext('webgl2')) {
  if (stage?.querySelector('model-viewer')) setupGears(stage);
  document.querySelectorAll('.model').forEach(setupProjectModel);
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
