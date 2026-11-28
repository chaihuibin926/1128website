(function () {
  const video = document.querySelector('.home-cinema .home-reel');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;

  function updatePlayback() {
    const canPlay = !reducedMotion.matches && inView && !document.hidden;
    video.autoplay = canPlay;
    if (!canPlay) {
      video.pause();
      return;
    }
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => {});
  }

  video.addEventListener('loadeddata', () => video.classList.add('is-ready'));
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updatePlayback();
  }, { threshold: 0.05 });
  observer.observe(video);
  reducedMotion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
})();
