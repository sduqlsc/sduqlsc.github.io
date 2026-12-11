(function () {
  var words = ['lxf', 'yxz'];
  var idx = 0;
  document.addEventListener('click', function (e) {
    var text = words[idx];
    idx = (idx + 1) % words.length;
    var el = document.createElement('span');
    el.textContent = text;
    el.style.cssText = [
      'z-index:99999',
      'top:' + (e.pageY - 28) + 'px',
      'left:' + (e.pageX - text.length * 8) + 'px',
      'position:absolute',
      'color:#ff7a45',
      'pointer-events:none',
      'user-select:none'
    ].join(';');
    document.body.appendChild(el);
    var start = performance.now();
    function tick(now) {
      var t = Math.min(1, (now - start) / 1500);
      el.style.top = (e.pageY - 28 - 152 * t) + 'px';
      el.style.opacity = String(1 - t);
      if (t < 1) requestAnimationFrame(tick);
      else el.remove();
    }
    requestAnimationFrame(tick);
  });
})();
