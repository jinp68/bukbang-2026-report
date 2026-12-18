/* 사진 크게 보기 (라이트박스) */
(function(){
  var imgs = Array.prototype.slice.call(document.querySelectorAll('img[data-zoom]'));
  if(!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<button class="lb-close" aria-label="닫기">×</button>' +
    '<button class="lb-prev" aria-label="이전">‹</button><figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" aria-label="다음">›</button>';
  document.body.appendChild(box);
  var bImg = box.querySelector('img'), bCap = box.querySelector('figcaption'), cur = 0;
  function show(i){
    cur = (i + imgs.length) % imgs.length;
    bImg.src = imgs[cur].src; bCap.textContent = imgs[cur].alt || '';
    box.classList.add('open'); document.body.style.overflow = 'hidden';
  }
  function hide(){ box.classList.remove('open'); document.body.style.overflow = ''; }
  imgs.forEach(function(im, i){ im.addEventListener('click', function(){ show(i); }); });
  box.querySelector('.lb-close').onclick = hide;
  box.querySelector('.lb-prev').onclick = function(ev){ ev.stopPropagation(); show(cur - 1); };
  box.querySelector('.lb-next').onclick = function(ev){ ev.stopPropagation(); show(cur + 1); };
  box.addEventListener('click', function(ev){ if(ev.target === box) hide(); });
  document.addEventListener('keydown', function(ev){
    if(!box.classList.contains('open')) return;
    if(ev.key === 'Escape') hide();
    if(ev.key === 'ArrowLeft') show(cur - 1);
    if(ev.key === 'ArrowRight') show(cur + 1);
  });
})();
