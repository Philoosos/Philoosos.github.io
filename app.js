(function(){
 var h=document.documentElement,b=document.getElementById('lang');
 function set(l){h.lang=l;h.dir=l==='ar'?'rtl':'ltr';b.textContent=l==='ar'?'EN':'عربي';}
 var q=(location.search.match(/lang=(ar|en)/)||[])[1];
 set(q||'en');
 b.addEventListener('click',function(){set(h.lang==='ar'?'en':'ar');});
 var lb=document.getElementById('lb'),li=lb.querySelector('img');
 document.querySelectorAll('.masonry img,.dgrid img').forEach(function(i){i.loading='lazy';i.addEventListener('click',function(){li.src=i.src;li.alt=i.alt;lb.hidden=false;});});
 lb.addEventListener('click',function(){lb.hidden=true;});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true;});
})();

(function(){
 var rw=[].slice.call(document.querySelectorAll('.rw')),k=0;
 if(rw.length){rw[0].classList.add('on');setInterval(function(){rw[k].classList.remove('on');k=(k+1)%rw.length;rw[k].classList.add('on');},2600);}
 var fb=document.querySelectorAll('.filter button');
 fb.forEach(function(b){b.addEventListener('click',function(){
  fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  var f=b.dataset.f;['photo','video','design'].forEach(function(id){document.getElementById(id).style.display=(f==='all'||f===id)?'':'none';});
 });});
 var els=document.querySelectorAll('#photo .masonry,#photo .sub,#video figure,#design .dgrid,#design .sub,#design .logos,.about>div,.cat');
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.08});
 els.forEach(function(e){e.classList.add('rv');io.observe(e);});}
})();
(function(){
 var av=document.getElementById('av'),body=document.getElementById('avbody'),t=document.getElementById('avt'),h=document.documentElement;
 function open(id){var a=document.getElementById(id);if(!a)return;body.innerHTML='';var c=a.cloneNode(true);c.hidden=false;c.removeAttribute('id');body.appendChild(c);
  t.textContent=a.getAttribute('data-'+h.lang);t.dataset.id=id;av.hidden=false;av.scrollTop=0;document.body.style.overflow='hidden';
  c.querySelectorAll('.agrid img').forEach(function(i){i.addEventListener('click',function(){var li=document.querySelector('#lb img');li.src=i.src;li.alt=i.alt;document.getElementById('lb').hidden=false;});});}
 function close(){av.hidden=true;body.innerHTML='';document.body.style.overflow='';}
 document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(){open(b.dataset.open);});});
 document.getElementById('avx').addEventListener('click',close);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.getElementById('lb').hidden&&!av.hidden)close();});
 document.getElementById('lang').addEventListener('click',function(){if(!av.hidden){var a=document.getElementById(t.dataset.id);t.textContent=a.getAttribute('data-'+h.lang);}});
})();
