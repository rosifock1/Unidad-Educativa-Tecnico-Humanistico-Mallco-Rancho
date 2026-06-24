// JavaScript para el menú hamburguesa (overlay) del index.html
// Inserta esta lógica para que el botón abra/cierre el menú.

(function () {
  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var menuLink = document.getElementById('menu-link');
    var overlay = document.getElementById('overlay');
    if (!menuLink || !overlay) return;

    // Se usa la misma convención que ya tiene el CSS en style.css:
    // overlay.open activa la visibilidad.
    function toggleOpen() {
      overlay.classList.toggle('open');
      menuLink.classList.toggle('is-clicked');
    }

    // Abrir/cerrar al tocar el botón
    menuLink.addEventListener('click', function (e) {
      e.preventDefault();
      toggleOpen();
    });

    // Cerrar si se hace clic dentro del overlay en cualquier enlace
    // (si tu menú crece, esto igual funcionará)
    overlay.addEventListener('click', function (e) {
      var target = e.target;
      if (target && target.closest && target.closest('.overlay-menu a')) {
        overlay.classList.remove('open');
        menuLink.classList.remove('is-clicked');
      }
    });

    // Cerrar si se hace clic en el fondo del overlay (fuera del panel)
    overlay.addEventListener('mousedown', function (e) {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        menuLink.classList.remove('is-clicked');
      }
    });
  });
})();

