(function () {
  const knowledge = document.getElementById('product-knowledge-view');
  const filters = knowledge.querySelector('.knowledge-filters');
  const buttons = [...filters.querySelectorAll('[data-knowledge-filter]')];
  const entries = [...knowledge.querySelectorAll('[data-knowledge-category]')];
  const count = knowledge.querySelector('.knowledge-count');

  filters.addEventListener('click', event => {
    const selected = event.target.closest('[data-knowledge-filter]');
    if (!selected) return;
    const category = selected.dataset.knowledgeFilter;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = category !== 'all' && entry.dataset.knowledgeCategory !== category;
      if (!entry.hidden) visible++;
    }
    count.textContent = '共 ' + visible + ' 条知识';
  });
})();
