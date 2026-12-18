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
async function loadModel(model, onFailure) {
  const container = model.closest('.model, .stage');
  const button = container.querySelector('button');
  const fallback = () => {
    if (onFailure) { onFailure(); return; }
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

function setupGears(stage, can3D) {
  const model = stage.querySelector('model-viewer');
  const video = stage.querySelector('.gear-motion');
  const playButton = stage.querySelector('[data-play]');
  const modeButton = stage.querySelector('[data-mode]');
  const status = stage.querySelector('.gear-status');
  const saveData = Boolean(navigator.connection?.saveData);
  let mode = 'poster', modelReady = false, loading = false, videoFailed = false;
  let available3D = Boolean(model && can3D), wants3D = available3D;
  let autoPlay = !reduced.matches && !saveData;
  let timer;

  function syncControl() {
    const paused = mode === '3d' ? model.paused : mode === 'video' ? video.paused : true;
    playButton.classList.toggle('paused', paused);
    playButton.querySelector('span').textContent = paused ? 'Play animation' : 'Pause animation';
    playButton.hidden = mode === 'poster' && (!video || videoFailed) && !available3D;
    if (modeButton) {
      modeButton.hidden = !available3D || !video || videoFailed;
      modeButton.textContent = mode === '3d' || (mode === 'poster' && loading) ? 'Watch video' : 'View in 3D';
    }
  }
  function playMotion() {
    autoPlay = true;
    if (mode === '3d') model.play({repetitions:reduced.matches ? 1 : Infinity});
    if (mode === 'video') {
      video.loop = !reduced.matches;
      video.muted = true;
      video.play().catch(syncControl);
    }
    syncControl();
  }
  function pauseMotion() {
    autoPlay = false;
    if (mode === '3d') model.pause();
    if (mode === 'video') video.pause();
    syncControl();
  }
  function showModel() {
    if (!modelReady) return;
    mode = '3d';
    if (video) { video.pause(); video.hidden = true; }
    stage.classList.remove('video-mode', 'video-ready');
    stage.classList.add('live');
    status.textContent = '';
    if (autoPlay) playMotion();
    else model.pause();
    syncControl();
  }
  function showVideo() {
    if (!video || videoFailed) return;
    mode = 'video';
    if (modelReady) model.pause();
    stage.classList.remove('live');
    stage.classList.add('video-mode');
    video.hidden = false;
    if (video.readyState >= 2) stage.classList.add('video-ready');
    status.textContent = !available3D ? '3D unavailable on this device' : loading && wants3D ? 'Loading 3D…' : '';
    if (autoPlay) playMotion();
    syncControl();
  }
  function modelFailed() {
    clearTimeout(timer);
    available3D = false;
    loading = false;
    model.hidden = true;
    stage.classList.remove('live');
    mode = 'poster';
    status.textContent = '3D unavailable on this device';
    showVideo();
    syncControl();
  }
  function requestModel() {
    if (!available3D) return;
    wants3D = true;
    if (modelReady) { showModel(); return; }
    status.textContent = 'Loading 3D…';
    if (loading) return;
    loading = true;
    // Keep the figure useful while the larger 3D files finish loading.
    timer = setTimeout(() => { if (loading && autoPlay) showVideo(); }, 3000);
    loadModel(model, modelFailed);
  }
  if (model) {
    model.addEventListener('load', () => {
      clearTimeout(timer);
      modelReady = true;
      loading = false;
      // Show the actual model even if the media fails to play.
      if (wants3D || videoFailed) showModel();
      else { status.textContent = ''; syncControl(); }
    }, {once:true});
    for (const event of ['play', 'pause']) model.addEventListener(event, syncControl);
    model.addEventListener('finished', () => { if (mode === '3d') pauseMotion(); });
  }
  if (video) {
    for (const event of ['play','pause']) video.addEventListener(event, syncControl);
    video.addEventListener('loadeddata', () => { if (mode === 'video') stage.classList.add('video-ready'); });
    video.addEventListener('canplay', () => { if (mode === 'video') stage.classList.add('video-ready'); });
    video.addEventListener('ended', () => { if (mode === 'video') pauseMotion(); });
    video.addEventListener('error', () => {
      videoFailed = true;
      video.hidden = true;
      stage.classList.remove('video-mode','video-ready');
      if (mode === 'video') mode = 'poster';
      if (available3D) requestModel();
      else status.textContent = 'Animation unavailable';
      syncControl();
    });
  }
  playButton.addEventListener('click', () => {
    if (mode === 'poster') {
      autoPlay = true;
      if (video && !videoFailed) { wants3D = false; showVideo(); }
      else requestModel();
    } else if (mode === '3d' ? model.paused : video.paused) playMotion();
    else pauseMotion();
  });
  modeButton?.addEventListener('click', () => {
    if (mode === '3d' || (mode === 'poster' && loading)) {
      wants3D = false;
      // An explicit video selection should play when motion is permitted.
      if (!reduced.matches) autoPlay = true;
      showVideo();
    } else {
      requestModel();
    }
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) pauseMotion();
  });

  if (available3D && autoPlay) requestModel();
  else if (!available3D) {
    status.textContent = '3D unavailable on this device';
    if (autoPlay) showVideo();
  }
  syncControl();
}

function supports3D() {
  if (!window.WebGL2RenderingContext || !window.IntersectionObserver) return false;
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    const supported = Boolean(context);
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return supported;
  } catch { return false; }
}
const stage = document.querySelector('.stage');
const can3D = document.querySelector('model-viewer') ? supports3D() : false;
if (stage?.querySelector('model-viewer, .gear-motion')) setupGears(stage, can3D);
if (can3D) document.querySelectorAll('.model').forEach(setupProjectModel);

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
