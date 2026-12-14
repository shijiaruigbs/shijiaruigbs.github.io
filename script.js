/* Minimal progressive enhancement: language switching and print-to-PDF CV. */
(function () {
  const root = document.documentElement;
  const languageButton = document.querySelector('[data-language-toggle]');
  const printButton = document.querySelector('[data-print-cv]');

  if (languageButton) {
    languageButton.addEventListener('click', function () {
      const nextLanguage = root.dataset.language === 'en' ? 'zh' : 'en';
      root.dataset.language = nextLanguage;
      root.lang = nextLanguage;
      languageButton.textContent = nextLanguage === 'en' ? '中文' : 'English';
      languageButton.setAttribute('aria-label', nextLanguage === 'en' ? 'Switch to Chinese' : 'Switch to English');
    });
  }

  if (printButton) {
    printButton.addEventListener('click', function () {
      window.print();
    });
  }
})();
