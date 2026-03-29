// Small helper: highlight the active page link in the navigation.
(function () {
  const page = document.body?.dataset?.page;
  if (!page) return;

  const links = document.querySelectorAll('nav a[data-page-link]');
  links.forEach((a) => {
    const key = a.getAttribute('data-page-link');
    const isCurrent = key === page;
    if (isCurrent) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });
})();

