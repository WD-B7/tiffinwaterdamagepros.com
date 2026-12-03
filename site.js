(function(){var b=document.querySelector('.menu-btn'),p=document.getElementById('navpanel');if(!b||!p)return;
b.addEventListener('click',function(){var o=p.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
document.querySelectorAll('.has-sub>a').forEach(function(a){a.addEventListener('click',function(e){if(window.innerWidth<=900){var li=a.parentNode;if(!li.classList.contains('sub-open')){e.preventDefault();li.classList.add('sub-open');}}});});})();
