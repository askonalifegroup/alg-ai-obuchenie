/* Basic Yandex Metrica statistics for the ALG training website. */
(function () {
  const counterId = 115069478;
  const tagUrl = 'https://mc.yandex.ru/metrika/tag.js?id=' + counterId;

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();

  const script = document.createElement('script');
  script.src = tagUrl;
  script.async = true;
  document.head.appendChild(script);

  window.ym(counterId, 'init', {
    ssr: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: false,
    clickmap: false
  });
})();
