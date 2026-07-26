// BioEscudo Pragas — comportamentos gerais do site (sem dependências além do DOM)

document.addEventListener('DOMContentLoaded', function () {
  // Sombra no header ao rolar a página
  var header = document.getElementById('site-header');
  if (header) {
    var toggleHeaderShadow = function () {
      if (window.scrollY > 8) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    toggleHeaderShadow();
    window.addEventListener('scroll', toggleHeaderShadow, { passive: true });
  }

  // Ano corrente no rodapé
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
