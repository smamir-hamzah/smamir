const cursorLayer = document.querySelector('#cursor-effect');
const cursorRing = cursorLayer?.querySelector('.cursor-ring');
const supportsMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (cursorLayer && cursorRing && supportsMouse && !prefersReducedMotion) {
  let targetX = 0;
  let targetY = 0;
  let ringX = 0;
  let ringY = 0;
  let lastTrailX = 0;
  let lastTrailY = 0;
  let hasPointer = false;
  let animationFrame = 0;
  let movementTimer;
  const trail = [];

  function createCursorEffect(className, x, y, duration) {
    const effect = document.createElement('span');
    effect.className = className;
    effect.style.left = `${x}px`;
    effect.style.top = `${y}px`;
    cursorLayer.append(effect);

    if (className === 'cursor-trail') {
      trail.push(effect);
      if (trail.length > 5) trail.shift()?.remove();
    }

    window.setTimeout(() => {
      effect.remove();
      const index = trail.indexOf(effect);
      if (index !== -1) trail.splice(index, 1);
    }, duration);
  }

  function animateRing() {
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    if (Math.hypot(targetX - ringX, targetY - ringY) > 0.3) {
      animationFrame = window.requestAnimationFrame(animateRing);
    } else {
      animationFrame = 0;
    }
  }

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;

    targetX = event.clientX;
    targetY = event.clientY;
    hasPointer = true;

    if (!cursorLayer.classList.contains('is-visible')) {
      ringX = targetX;
      ringY = targetY;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      cursorLayer.classList.add('is-visible');
    }

    if (!animationFrame) animationFrame = window.requestAnimationFrame(animateRing);

    if (Math.hypot(targetX - lastTrailX, targetY - lastTrailY) > 12) {
      createCursorEffect('cursor-trail', targetX, targetY, 460);
      lastTrailX = targetX;
      lastTrailY = targetY;
    }

    cursorLayer.classList.add('is-moving');
    window.clearTimeout(movementTimer);
    movementTimer = window.setTimeout(() => cursorLayer.classList.remove('is-moving'), 180);
  }, { passive: true });

  document.addEventListener('pointerover', (event) => {
    const interactive = event.target instanceof Element && event.target.closest(
      'a, button, input, textarea, select, [role="button"], [aria-haspopup]'
    );
    cursorLayer.classList.toggle('is-hovering', Boolean(interactive));
  });

  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') {
      createCursorEffect('cursor-ripple', event.clientX, event.clientY, 560);
      cursorLayer.classList.add('is-pressed');
    }
  });

  document.addEventListener('pointerup', () => cursorLayer.classList.remove('is-pressed'));
  document.addEventListener('pointerleave', () => cursorLayer.classList.remove('is-visible'));
  document.addEventListener('pointerenter', () => {
    if (hasPointer) cursorLayer.classList.add('is-visible');
  });
  window.addEventListener('blur', () => cursorLayer.classList.remove('is-visible', 'is-pressed'));
} else {
  cursorLayer?.remove();
}
