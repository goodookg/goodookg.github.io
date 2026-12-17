(() => {
  const menu = document.getElementById('site-menu');
  const toggle = document.getElementById('site-toggle');
  if (menu && toggle) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        menu.querySelectorAll('details').forEach(d => d.open = false);
      }
    });
  }
  // Static preview: do not send or store submitted data.
  document.querySelectorAll('form[data-site-form]').forEach(form => {
    const status = form.querySelector('[data-status]');
    const button = form.querySelector('button[type=button]');
    if (!status || !button) return;
    form.addEventListener('submit', event => {
      event.preventDefault();
      status.textContent = 'Проверка формы пройдена. Данные не отправлены. Это тестовая версия сайта.';
    });
    button.type = 'submit';
    button.disabled = false;
  });
})();
