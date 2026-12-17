
(function(){
  var nav=document.getElementById('nav'),btn=document.getElementById('menuBtn');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
    nav.querySelectorAll('.mobile-menu a').forEach(function(a){
      a.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');});
    });
  }
  var y=document.getElementById('year');
  if(y){y.textContent=new Date().getFullYear();}
})();

document.addEventListener('keydown',function(e){var n=document.getElementById('nav'),b=document.getElementById('menuBtn');if(e.key==='Escape'&&n&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}});
