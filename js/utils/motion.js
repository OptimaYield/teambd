// BANIk AI — Smooth Overlay Exit, Swipe-Down Sheet, Route & Stream Engine

export function closeOverlaySmooth(rootOrId, duration = 210) {
  const root = typeof rootOrId === 'string' ? document.getElementById(rootOrId) : rootOrId;
  if (!root || !root.firstElementChild) return Promise.resolve();
  const backdrop = root.firstElementChild;
  if (backdrop.classList.contains('is-closing')) return Promise.resolve();
  backdrop.classList.add('is-closing');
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
    if (deltaY > 0) {
      sheet.style.transform = `translateY(${deltaY}px)`;
    }
  }, { passive: true });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    sheet.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
    if (deltaY > 85) {
      onClose();
    } else {
      sheet.style.transform = 'translateY(0)';
      setTimeout(() => { sheet.style.transition = ''; sheet.style.transform = ''; }, 230);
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
    container.classList.remove('view-stage-exit');
    container.classList.add('view-stage-enter');
    setTimeout(() => container.classList.remove('view-stage-enter'), 300);
    return;
  }
  container.classList.remove('view-stage-enter');
  container.classList.add('view-stage-exit');
  routeTimer = setTimeout(() => {
    renderFn();
    container.classList.remove('view-stage-exit');
    void container.offsetWidth;
    container.classList.add('view-stage-enter');
    setTimeout(() => container.classList.remove('view-stage-enter'), 300);
  }, 95);
}

export function streamTextSmooth(targetEl, fullText, formatFn, opts = {}) {
  const { onTick, onDone, isCancelled } = opts;
  const total = fullText.length;
  let shown = 0;
  const stepSize = total > 900 ? 12 : total > 350 ? 7 : 4;

  const tick = () => {
    if (isCancelled?.()) return;
    shown = Math.min(total, shown + stepSize);
    const slice = fullText.slice(0, shown);
    targetEl.innerHTML = formatFn(slice) + (shown < total ? '<span class="stream-caret"></span>' : '');
    onTick?.();
    if (shown < total) {
      requestAnimationFrame(tick);
    } else {
      onDone?.();
    }
  };
  requestAnimationFrame(tick);
}
