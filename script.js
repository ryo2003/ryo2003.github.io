const monitor = document.querySelector('.monitor');

function updateMonitor(scene) {
  monitor.dataset.scene = scene;
}

function initInteractions() {
  const index = document.querySelector('.index');
  const reset = () => updateMonitor('sunset');

  for (const link of index.querySelectorAll('a')) {
    const preview = () => updateMonitor(link.hash.slice(1));
    link.addEventListener('pointerenter', preview);
    link.addEventListener('pointerdown', preview);
    link.addEventListener('focus', preview);
    link.addEventListener('blur', reset);
  }
  index.addEventListener('pointerleave', reset);
  window.addEventListener('hashchange', reset);
}

initInteractions();
