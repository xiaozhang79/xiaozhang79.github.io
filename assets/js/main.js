(() => {
  const navigation = document.querySelector('.greedy-nav');
  const navigationToggle = document.querySelector('.nav-toggle');
  const navigationLinks = document.querySelector('.visible-links');

  function setNavigationOpen(isOpen) {
    navigation?.classList.toggle('nav-open', isOpen);
    navigationToggle?.setAttribute('aria-expanded', String(isOpen));
  }

  navigationToggle?.addEventListener('click', () => {
    setNavigationOpen(!navigation.classList.contains('nav-open'));
  });

  navigationLinks?.addEventListener('click', event => {
    if (event.target.closest('a')) setNavigationOpen(false);
  });

  document.querySelectorAll('a[href*="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      const target = document.querySelector(url.hash);
      if (!target) return;

      event.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 20,
        behavior: 'smooth'
      });
      window.history.replaceState(null, '', url.hash);
    });
  });

})();
