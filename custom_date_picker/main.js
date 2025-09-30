
(function() {
  let fp;

  function init() {
    const input = document.getElementById('rangeInput');
    if (fp) fp.destroy();
    fp = flatpickr(input, {
      mode: 'range',
      dateFormat: 'Y-m-d'
    });
  }

  window.addEventListener('DOMContentLoaded', init);
})();
