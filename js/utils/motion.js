// BANIk AI — Unhurried GPU Overlay Animator, Swipe Sheet, Route & Realistic Stream Engine

const OVERLAY_ROOTS = ['drawer-root', 'sheet-root', 'modal-root', 'support-root'];

function animateOverlayIn(el) {
  if (!el || el.dataset.animInit) return;
  el.dataset.animInit = '1';
  void el.offsetWidth;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (el.isConnected) el.classList.add('is-open');
    });
  });
}

function bootOverlayObservers() {
  OVERLAY_ROOTS.forEach((id) => {
    const root = document.getElementById(id);
    if (!root || root.dataset.obsReady) return;
    root.dataset.obsReady = '1';
    const obs = new MutationObserver(() => {
      if (root.firstElementChild) animateOverlayIn(root.firstElementChild);
    });
    obs.observe(root, { childList: true });
    if (root.firstElementChild) animateOverlayIn(root.firstElementChild);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootOverlayObservers);
} else {
  bootOverlayObservers();
}

export function closeOverlaySmooth(rootOrId, duration = 420) {
  const root = typeof rootOrId === 'string' ? document.getElementById(rootOrId) : rootOrId;
  if (!root || !root.firstElementChild) return Promise.resolve();
  const backdrop = root.firstElementChild;
  if (backdrop.dataset.closing === '1') return Promise.resolve();
  backdrop.dataset.closing = '1';
  backdrop.style.pointerEvents = 'none';
  backdrop.classList.remove('is-open');
  return new Promise((resolve) => {
    setTimeout(() => {
      if (root.firstElementChild === backdrop) root.innerHTML = '';
      resolve();
    }, duration);
  });
}

export function attachSheetSwipe(backdropEl, onClose) {
  if (!backdropEl) return;
  const sheet = backdropEl.querySelector('.bottom-sheet');
  if (!sheet) return;
  let startY = 0;
  let deltaY = 0;
  let dragging = false;

  sheet.addEventListener('touchstart', (e) => {
    if (sheet.scrollTop > 2) return;
    startY = e.touches[0].clientY;
    deltaY = 0;
    dragging = true;
    sheet.style.transition = 'none';
  }, { passive: true });

  sheet.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    deltaY = e.touches[0].clientY - startY;
    if (deltaY > 0) sheet.style.transform = `translate3d(0, ${deltaY}px, 0)`;
  }, { passive: true });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    sheet.style.transition = '';
    if (deltaY > 85) {
      sheet.style.transform = '';
      onClose();
    } else {
      sheet.style.transform = '';
    }
  };
  sheet.addEventListener('touchend', endDrag, { passive: true });
  sheet.addEventListener('touchcancel', endDrag, { passive: true });
}

let routeTimer = null;
export function transitionRoute(container, renderFn, animate = true) {
  if (!container) return;
  clearTimeout(routeTimer);
  if (!animate || !container.innerHTML.trim()) {
    renderFn();
    return;
  }
  container.classList.remove('view-stage-enter');
  container.classList.add('view-stage-exit');
  routeTimer = setTimeout(() => {
    renderFn();
    container.classList.remove('view-stage-exit');
    void container.offsetWidth;
    container.classList.add('view-stage-enter');
    setTimeout(() => container.classList.remove('view-stage-enter'), 440);
  }, 190);
}

export function streamTextSmooth(targetEl, fullText, formatFn, opts = {}) {
  const { onTick, onDone, isCancelled } = opts;
  const total = fullText.length;
  let shown = 0;
  const stepSize = total > 1200 ? 6 : total > 500 ? 4 : 2;
  let lastTick = 0;

  const tick = (now) => {
    if (isCancelled?.()) return;
    if (now - lastTick >= 22) {
      lastTick = now;
      shown = Math.min(total, shown + stepSize);
      const slice = fullText.slice(0, shown);
      targetEl.innerHTML = formatFn(slice) + (shown < total ? '<span class="stream-caret"></span>' : '');
      onTick?.();
    }
    if (shown < total) requestAnimationFrame(tick);
    else onDone?.();
  };
  requestAnimationFrame(tick);
}
