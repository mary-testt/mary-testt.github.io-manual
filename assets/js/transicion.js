/* Transición entre páginas (manual ↔ descargas): se carga en el <head>, antes de pintar.
   Si venimos de la otra página, el cargador arranca visible; main.js lo desvanece al terminar de cargar.
   Si main.js fallara, a los 4 s se quita igual para no dejar la pantalla tapada. */
try {
  if (sessionStorage.getItem('mary-pl')) {
    document.documentElement.classList.add('pl-in');
    setTimeout(function () { document.documentElement.classList.remove('pl-in'); }, 4000);
  }
} catch (e) { /* almacenamiento bloqueado: sin transición */ }
