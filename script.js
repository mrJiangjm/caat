const viewer = document.querySelector('.viewer');
const model = document.querySelector('#gripper');
const statusText = viewer.querySelector('.viewer-status');
const views = viewer.querySelector('.views');
const fullscreen = document.querySelector('#fullscreen');
const defaultOrbit = model.getAttribute('camera-orbit');

function showFallback() {
  views.hidden = fullscreen.hidden = true;
  model.hidden = true;
  statusText.textContent = '3D unavailable · Static preview';
}

async function loadPreview() {
  statusText.textContent = 'Loading 3D model…';
  model.addEventListener('error', showFallback);
  model.addEventListener('load', () => {
    views.hidden = false;
    fullscreen.hidden = !document.fullscreenEnabled;
    statusText.textContent = 'Drag to rotate · Scroll or pinch to zoom';
  });
  try {
    await import('./vendor/model-viewer-4.0.0.min.js');
  } catch {
    showFallback();
  }
}

// Keep the library and mesh off the initial page load.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    loadPreview();
  }, { rootMargin: '400px' });
  observer.observe(viewer);
} else {
  loadPreview();
}

views.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  model.cameraTarget = 'auto auto auto';
  model.fieldOfView = 'auto';
  model.cameraOrbit = button.dataset.orbit || defaultOrbit;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) model.jumpCameraToGoal();
});

fullscreen.addEventListener('click', async () => {
  if (document.fullscreenElement === viewer) await document.exitFullscreen();
  else await viewer.requestFullscreen();
});

document.addEventListener('fullscreenchange', () => {
  const expanded = document.fullscreenElement === viewer;
  fullscreen.title = expanded ? 'Exit fullscreen' : 'Enter fullscreen';
  fullscreen.setAttribute('aria-label', fullscreen.title);
  fullscreen.querySelector('path').setAttribute('d', expanded
    ? 'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6'
    : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6');
});
