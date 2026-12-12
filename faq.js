(function(){
var b=document.querySelector('.burger'),n=document.querySelector('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
window.openLB=function(s,a){var i=lb.querySelector('img');i.src=s;i.alt=a||'';lb.classList.add('on')};
lb.addEventListener('click',function(){lb.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
document.addEventListener('click',function(e){var t=e.target;if(t.classList&&t.classList.contains('zoom'))openLB(t.src,t.alt)});
document.querySelectorAll('[data-more]').forEach(function(btn){btn.addEventListener('click',function(){var c=document.getElementById(btn.dataset.more);var o=c.classList.toggle('open');btn.textContent=o?'Show less':'Show more'})});
var els=document.querySelectorAll('.fade');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}})},{threshold:.1});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('show')})}
})();
document.querySelectorAll('.q').forEach(function(b){b.addEventListener('click',function(){var p=b.parentNode,o=p.classList.toggle('open');b.lastChild.textContent=o?'\u2212':'+'})});
