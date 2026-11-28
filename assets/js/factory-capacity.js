(() => {
  const section = document.getElementById('factory-capacity');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // The embedded workshop photo is 1672 × 941.
  const photoRatio = 1672 / 941;
  let frame = 0;
  let photoWidth;

  function alignPhoto() {
    frame = 0;
    const bounds = section.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    if (!bounds.width || bounds.top >= viewportHeight || bounds.bottom <= 0) return;

    const width = Math.max(bounds.width, viewportHeight * photoRatio);
    const height = width / photoRatio;
    if (width !== photoWidth) {
      section.style.setProperty('--capacity-photo-size', width + 'px auto');
      photoWidth = width;
    }
    // Align the photo to the viewport while the section paints only its own background.
    const top = (viewportHeight - height) / 2 - bounds.top;
    section.style.setProperty('--capacity-photo-top', top + 'px');
  }

  function schedulePhoto() {
    if (!reducedMotion.matches && !frame) frame = requestAnimationFrame(alignPhoto);
  }

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      photoWidth = undefined;
      section.style.removeProperty('--capacity-photo-size');
      section.style.removeProperty('--capacity-photo-top');
    } else {
      schedulePhoto();
    }
  });
  window.addEventListener('scroll', schedulePhoto, { passive: true });
  window.addEventListener('resize', schedulePhoto);
  window.addEventListener('hashchange', schedulePhoto);
  new ResizeObserver(schedulePhoto).observe(section);
  schedulePhoto();
})();
