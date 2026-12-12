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
(function(){var f=document.getElementById('bf'),d=document.getElementById('dt'),s=document.getElementById('sv');
d.min=new Date().toISOString().split('T')[0];
var q=new URLSearchParams(location.search).get('service');if(q){for(var i=0;i<s.options.length;i++){if(s.options[i].value===q)s.selectedIndex=i}}
f.addEventListener('submit',function(e){e.preventDefault();var n=document.getElementById('nm').value.trim(),p=document.getElementById('ph').value.trim(),er=document.getElementById('er');
if(!n||!p||!s.value||!d.value){er.textContent='Please fill in all the fields.';return}
er.textContent='';
var m="Booking Request - Rose's Beauty Parlour Salon\nName: "+n+"\nPhone / WhatsApp: "+p+"\nService: "+s.value+"\nPreferred Date: "+d.value;
document.getElementById('ok').style.display='block';f.style.display='none';
window.open('https://wa.me/27633170781?text='+encodeURIComponent(m),'_blank');});})();
