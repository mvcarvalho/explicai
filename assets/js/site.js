/* Comportamento do protótipo aprovado, adaptado para páginas públicas:
   pares dia/noite, tema pelo horário local do visitante (dia 6h-17h59,
   noite 18h-5h59) com alternância manual, e filtro das prateleiras. */
(function(){
  var btnNight = document.getElementById('btn-night');
  var manualTheme = null;
  try { manualTheme = window.sessionStorage.getItem('explicai-theme'); } catch(e) {}
  if (manualTheme !== 'day' && manualTheme !== 'night') manualTheme = null;

  function swapDayNight(on){
    document.querySelectorAll('img[data-day-src][data-night-src]').forEach(function(img){
      img.setAttribute('src', on ? img.getAttribute('data-night-src') : img.getAttribute('data-day-src'));
    });
  }
  function autoNight(){
    var h = new Date().getHours();
    return h >= 18 || h < 6;
  }
  function applyNight(on){
    document.body.classList.toggle('night', on);
    if (btnNight) {
      btnNight.setAttribute('aria-pressed', on ? 'true' : 'false');
      btnNight.textContent = on ? 'Voltar ao dia' : 'Cafeteria à noite';
    }
    swapDayNight(on);
  }
  function currentNight(){
    return manualTheme ? manualTheme === 'night' : autoNight();
  }
  applyNight(currentNight());
  setInterval(function(){ if (!manualTheme) applyNight(autoNight()); }, 60000);
  if (btnNight) btnNight.addEventListener('click', function(){
    manualTheme = document.body.classList.contains('night') ? 'day' : 'night';
    try { window.sessionStorage.setItem('explicai-theme', manualTheme); } catch(e) {}
    applyNight(manualTheme === 'night');
  });

  var shelfBtns = document.querySelectorAll('.shelf-btn');
  var items = document.querySelectorAll('#reading-list li');
  var emptyMsg = document.getElementById('list-empty');
  shelfBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      shelfBtns.forEach(function(b){ b.setAttribute('aria-pressed','false'); });
      btn.setAttribute('aria-pressed','true');
      var f = btn.getAttribute('data-filter');
      var visible = 0;
      items.forEach(function(li){
        var showIt = (f === 'all' || li.getAttribute('data-topic') === f);
        li.hidden = !showIt;
        if (showIt) visible++;
      });
      if (emptyMsg) emptyMsg.style.display = visible === 0 ? 'block' : 'none';
    });
  });
})();
