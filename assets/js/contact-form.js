(function () {
  const contactForm = document.getElementById('contact-form');
  document.getElementById('contact-quick-quote').addEventListener('click', () => {
    contactForm.elements.namedItem('topic').value = '报价与采购方案';
  });
  const feedback = contactForm.querySelector('.contact-status');
  const button = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const endpoint = contactForm.getAttribute('action').trim();
    if (!endpoint) {
      feedback.textContent = '预览模式：表单已通过校验，暂未发送。';
      return;
    }
    if (button.disabled) return;
    button.disabled = true;
    feedback.textContent = '正在提交留言…';
    try {
      const response = await fetch(endpoint, {
        method: contactForm.method,
        body: new URLSearchParams(new FormData(contactForm))
      });
      if (!response.ok) throw new Error('Contact form submission failed');
      contactForm.reset();
      feedback.textContent = '留言已提交。';
    } catch {
      feedback.textContent = '暂未提交成功，请稍后重试。';
    } finally {
      button.disabled = false;
    }
  });
})();
