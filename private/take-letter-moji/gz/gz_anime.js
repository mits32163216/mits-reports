/* 竹レター 画像の試作の動き：画面に入ったら .gz-mieta を付ける */
(function(){var els=document.querySelectorAll('.gz-ukidasu,.gz-yoru');
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('gz-mieta')});return;}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('gz-mieta');io.unobserve(e.target);}})},{threshold:.15});
els.forEach(function(e){io.observe(e)});})();
