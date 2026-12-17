(function(){
var K='rvc3';
function load(){try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}}
function pad(n){return String(n).padStart(2,'0')}
function decorate(){
var cal=document.getElementById('cal'),title=document.getElementById('cTitle');if(!cal||!title)return;
var m=title.textContent.match(/(\d+)년\s*(\d+)월/);if(!m)return;
var y=m[1],mo=pad(m[2]),S=load(),goal=S.goal||20,cnt={};
(S.sessions||[]).forEach(function(s){cnt[s.d]=(cnt[s.d]||0)+1});
obs.disconnect();
cal.querySelectorAll('.d:not(.e)').forEach(function(el){
var f=el.querySelector('.dn');var d=parseInt(f?f.textContent:el.childNodes[0]&&el.childNodes[0].textContent,10);if(!d)return;
var n=cnt[y+'-'+mo+'-'+pad(d)]||0;
el.style.setProperty('--p',Math.min(1,n/goal));
el.classList.toggle('has',n>0);
el.innerHTML='<span class="dn">'+d+'</span>'+(n?'<span class="dc">'+n+'회</span>':'');
});
obs.observe(cal,{childList:true});
}
var obs=new MutationObserver(decorate);
function goalBar(){
var g=document.querySelector('.goal');if(!g||document.getElementById('goalQuick'))return;
var w=document.createElement('div');w.id='goalQuick';w.className='seg';
w.innerHTML='<button data-q="10">10회</button><button data-q="15">15회</button><button data-q="20">20회</button>';
g.parentNode.insertBefore(w,g);
function paint(){var goal=load().goal||20;w.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',+b.dataset.q===goal)})}
w.addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(!b)return;var t=document.querySelector('#goalSeg [data-g="'+b.dataset.q+'"]');if(t)t.click();paint();decorate()});
paint();
}
function init(){
var cal=document.getElementById('cal');if(cal)obs.observe(cal,{childList:true});
goalBar();decorate();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
