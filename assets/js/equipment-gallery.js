document.querySelectorAll('.equipment-photo').forEach(gallery => {
  const stage = gallery.querySelector('.equipment-photo-stage');
  const caption = gallery.querySelector('.equipment-photo-caption');
  gallery.querySelectorAll('.equipment-thumbnail').forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
      const previous = { ...stage.dataset };
      Object.assign(stage.dataset, thumbnail.dataset);
      Object.assign(thumbnail.dataset, previous);
      caption.textContent = stage.dataset.caption;
      thumbnail.textContent = thumbnail.dataset.short;
      thumbnail.setAttribute('aria-label', '查看' + thumbnail.dataset.caption);
    });
  });
});
