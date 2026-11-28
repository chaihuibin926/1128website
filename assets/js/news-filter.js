(function () {
  const view = document.getElementById('news-center-view');
  const yearFilter = view.querySelector('#news-year-filter');
  const count = view.querySelector('.news-count');
  const empty = view.querySelector('.news-empty');
  const entries = [...view.querySelectorAll('.news-entry')].map(element => ({
    element,
    year: Number(element.querySelector('time').dateTime.slice(0, 4))
  }));
  const currentYear = Math.max(new Date().getFullYear(), ...entries.map(entry => entry.year));
  for (let year = 2015; year <= currentYear; year++) {
    yearFilter.add(new Option(year + ' 年', String(year)));
  }
  function updateNewsList() {
    const year = yearFilter.value;
    let shown = 0;
    for (const entry of entries) {
      entry.element.hidden = Boolean(year) && entry.year !== Number(year);
      if (!entry.element.hidden) shown++;
    }
    count.textContent = '共 ' + shown + ' 条资讯';
    empty.hidden = shown > 0;
  }

  yearFilter.addEventListener('change', updateNewsList);
  empty.querySelector('.news-reset').addEventListener('click', () => {
    yearFilter.value = '';
    updateNewsList();
    yearFilter.focus();
  });
  updateNewsList();
})();
