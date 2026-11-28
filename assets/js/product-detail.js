(function () {
  const electricDetail = document.querySelector('.electric-detail');
  const galleryMain = electricDetail.querySelector('.product-gallery-main');
  const galleryThumbs = [...electricDetail.querySelectorAll('.product-gallery-thumbs button')];
  const galleryDialog = electricDetail.querySelector('.product-gallery-dialog');
  const galleryDialogTitle = galleryDialog.querySelector('strong');
  const galleryEnlarged = galleryDialog.querySelector('.product-gallery-enlarged');
  const product = { title: electricDetail.querySelector('h1').textContent, code: electricDetail.querySelector('.electric-detail-code').textContent };
  function selectProductImage(thumb) {
    const label = thumb.textContent + '图';
    galleryMain.textContent = label;
    galleryMain.setAttribute('aria-label', '放大查看' + label);
    for (const button of galleryThumbs) {
      button.setAttribute('aria-pressed', String(button === thumb));
    }
  }

  for (const thumb of galleryThumbs) {
    thumb.addEventListener('click', () => selectProductImage(thumb));
  }
  galleryMain.addEventListener('click', () => {
    galleryDialogTitle.textContent = galleryMain.textContent;
    galleryEnlarged.textContent = galleryMain.textContent;
    galleryDialog.showModal();
  });
  const quoteButton = electricDetail.querySelector('[data-product-quote]');
  const quoteDialog = electricDetail.querySelector('.product-quote-dialog');
  const quoteForm = quoteDialog.querySelector('.product-quote-form');
  const quoteSubmit = quoteForm.querySelector('button[type="submit"]');
  const quoteError = quoteForm.querySelector('.product-quote-error');
  const quoteConfirmation = quoteDialog.querySelector('.product-quote-confirmation');
  const quotePreview = quoteDialog.querySelector('.product-quote-preview');
  let quoteRequest;

  quoteButton.addEventListener('click', () => {
    quoteRequest?.abort();
    quoteForm.reset();
    quoteForm.elements.namedItem('productName').value = product.title;
    quoteForm.elements.namedItem('productCode').value = product.code;
    quoteForm.hidden = false;
    quoteSubmit.disabled = false;
    quoteError.hidden = true;
    quoteConfirmation.hidden = true;
    quoteDialog.showModal();
  });

  quoteDialog.addEventListener('close', () => {
    if (!quoteDialog.open) quoteRequest?.abort();
  });

  quoteForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (quoteSubmit.disabled) return;

    const endpoint = quoteForm.dataset.endpoint;
    quoteError.hidden = true;
    if (endpoint) {
      const request = new AbortController();
      quoteRequest = request;
      quoteSubmit.disabled = true;
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(quoteForm),
          signal: request.signal,
        });
        if (!response.ok) throw new Error('Quote request failed');
      } catch {
        if (!request.signal.aborted) quoteError.hidden = false;
        return;
      } finally {
        if (quoteRequest === request) {
          quoteRequest = undefined;
          quoteSubmit.disabled = false;
        }
      }
      if (request.signal.aborted || !quoteDialog.open) return;
    }

    quoteForm.hidden = true;
    quotePreview.hidden = Boolean(endpoint);
    quoteConfirmation.hidden = false;
    quoteConfirmation.focus();
  });
})();
