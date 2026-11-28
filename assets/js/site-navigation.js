(function () {
  const siteHeader = document.querySelector('header');
  const headerMenus = siteHeader.querySelectorAll('.header-menu');
  const pageNav = document.querySelector('main .detail-nav');
  const root = document.documentElement;
  function updateScrollPadding() {
    root.style.setProperty('--site-header-height', siteHeader.offsetHeight + 'px');
    root.style.setProperty('--page-nav-height', (pageNav?.offsetHeight || 0) + 'px');
  }
  updateScrollPadding();
  const sizes = new ResizeObserver(updateScrollPadding);
  sizes.observe(siteHeader);
  if (pageNav) sizes.observe(pageNav);

  for (const menu of headerMenus) {
    const trigger = menu.querySelector('.menu-trigger');
    const submenu = menu.querySelector('.subnav');
    function openMenu(open) {
      trigger.setAttribute('aria-expanded', String(open));
      submenu.hidden = !open;
    }

    menu.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') openMenu(true);
    });
    menu.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse' && !submenu.contains(document.activeElement)) openMenu(false);
    });
    trigger.addEventListener('click', () => openMenu(submenu.hidden));
    menu.addEventListener('focusout', event => {
      if (!menu.contains(event.relatedTarget) && !menu.matches(':hover')) openMenu(false);
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !submenu.hidden) {
        openMenu(false);
        trigger.focus();
      }
      if (event.key === 'ArrowDown' && event.target === trigger) {
        event.preventDefault();
        openMenu(true);
        submenu.querySelector('a').focus();
      }
    });
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) || event.target.closest('.header-menu-link, .subnav a')) openMenu(false);
    });
  }

  function filterCategoryList(list, audience) {
    let visibleCount = 0;
    for (const card of list.querySelector('.electric-grid').children) {
      const categoryAudience = card.dataset.audience;
      card.hidden = audience !== 'all' && categoryAudience !== audience && categoryAudience !== 'unisex';
      if (!card.hidden) visibleCount++;
    }
    for (const button of list.querySelectorAll('[data-electric-filter]')) {
      button.setAttribute('aria-pressed', String(button.dataset.electricFilter === audience));
    }
    list.querySelector('.electric-filter-count').textContent = '显示 ' + visibleCount + ' 个分类';
  }
  const list = document.querySelector('#electric-products, #realistic-products, #apparel-products');
  for (const button of list?.querySelectorAll('[data-electric-filter]') || []) {
    button.addEventListener('click', () => filterCategoryList(list, button.dataset.electricFilter));
  }

  const whatsappNumber = '';
  if (/^[1-9]\d{6,14}$/.test(whatsappNumber)) {
    for (const link of document.querySelectorAll('#contact-whatsapp, [data-whatsapp-number]')) {
      const productTitle = document.getElementById('electric-product-title')?.textContent;
      const code = document.querySelector('.electric-detail-code')?.textContent;
      const message = productTitle ? '您好，我想咨询 ' + productTitle + '（' + code + '）。' : '您好，我想咨询初奈的产品与采购服务。';
      link.href = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message);
      link.removeAttribute('aria-disabled');
    }
  }
})();
