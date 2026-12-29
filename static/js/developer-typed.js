(function(){
  var name = "Mahdi Taromi";
  var seoFallback = containerFallback();
  var specialIndex = 1; // the 'a' in Mahdi
  var container = document.getElementById('devTypedName');
  var typeTimeout, pauseTimeout;
  function containerFallback(){ return container ? container.querySelector('.seo-visually-hidden') : null; }

  function typeName(){
    container.innerHTML = '';
    if (seoFallback) container.appendChild(seoFallback);
    var i = 0;
    function typeNext(){
      if (i < name.length){
        var ch = name[i];
        if (ch === ' '){
          container.appendChild(document.createTextNode('\u00A0'));
        } else if (i === specialIndex){
          var a = document.createElement('a');
          a.href = 'https://mahdi.taromi.net';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.className = 'lg accent';
          a.textContent = ch;
          container.appendChild(a);
        } else {
          var span = document.createElement('span');
          span.className = 'lg';
          span.textContent = ch;
          container.appendChild(span);
        }
        i++;
        typeTimeout = setTimeout(typeNext, 150);
      } else {
        pauseTimeout = setTimeout(typeName, 3000);
      }
    }
    typeNext();
  }
  typeName();
})();
