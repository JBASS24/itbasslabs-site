document.addEventListener('submit',function(e){var f=e.target;if(!f.matches('form[data-mailto]'))return;e.preventDefault();var d=new FormData(f);var lines=['Name: '+(d.get('name')||''),'Email: '+(d.get('email')||''),'Company: '+(d.get('company')||''),'Interested in: '+(d.get('topic')||''),'',(d.get('message')||'')];location.href='mailto:'+f.dataset.mailto+'?subject='+encodeURIComponent('Website enquiry: '+(d.get('topic')||''))+'&body='+encodeURIComponent(lines.join('\n'));});
(function(){
var g=document.getElementById('trees');
if(g){var s=7,r=function(){s=s*16807%2147483647;return s/2147483647},h='';for(var i=0;i<46;i++){var x=Math.floor(r()*1440),k=.6+r()*.8,w=Math.round(16*k),ht=Math.round(48*k),y=Math.round(400-ht+r()*30);h+='<use href="#pine" x="'+x+'" y="'+y+'" width="'+w+'" height="'+ht+'"/>'}g.innerHTML=h}
var svg=document.getElementById('path'),ol=document.querySelector('.route .steps');
if(svg&&ol&&window.ResizeObserver){var draw=function(){if(getComputedStyle(svg).display==='none')return;var b=svg.getBoundingClientRect();var pts=[].map.call(ol.children,function(li){var k=li.getBoundingClientRect();return (k.left-b.left+42)+' '+(k.top-b.top+46)});svg.innerHTML='<path d="M'+pts.join(' L')+'" fill="none" stroke="var(--blue)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>'};new ResizeObserver(draw).observe(ol)}
})();
(function(){
document.documentElement.classList.add('js');
var bar=document.querySelector('.bar');
if(bar){var on=function(){bar.classList.toggle('mini',window.scrollY>80)};on();window.addEventListener('scroll',on,{passive:true})}
var els=document.querySelectorAll('main section .sh, main section .card, main section .cards>*, main section .steps li, main .cta');
if(!('IntersectionObserver' in window)){return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
[].forEach.call(els,function(el){el.classList.add('rv');io.observe(el)});
})();
(function(){
var bar=document.querySelector('.bar'),b=bar&&bar.querySelector('.burger');if(!b)return;
var set=function(o){bar.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')};
b.addEventListener('click',function(){set(!bar.classList.contains('open'))});
bar.addEventListener('click',function(e){if(e.target.closest('nav.main a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&bar.classList.contains('open')){set(false);b.focus()}});
})();
