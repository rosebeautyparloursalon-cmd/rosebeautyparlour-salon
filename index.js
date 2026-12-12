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
(function(){var tr=document.querySelector('.track'),cs=tr.children,pv=document.getElementById('pv'),nx=document.getElementById('nx'),i=0;
function per(){return window.innerWidth<=600?1:2}
function up(){var m=Math.max(0,cs.length-per());i=Math.min(i,m);tr.style.transform='translateX(-'+(i*100/per())+'%)';pv.disabled=i<=0;nx.disabled=i>=m}
pv.onclick=function(){i--;up()};nx.onclick=function(){i++;up()};window.addEventListener('resize',up);up();
document.querySelectorAll('[data-src]').forEach(function(b){b.addEventListener('click',function(){openLB(b.dataset.src,'Latest News')})});})();
