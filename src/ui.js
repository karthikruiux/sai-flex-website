// Parts every page shares, in both designs: phone menu, policy dialogs, quote form, large picture view.
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export function ui({more}={}){
const nav=$('nav'),mb=$('#mb'),f=$('#qf'),q=$('#quote'),note=$('.for'),shut=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false)};let industry='';
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
addEventListener('keydown',e=>{if(e.key=='Escape'&&nav.classList.contains('open')){shut();mb.focus()}});
document.addEventListener('click',e=>{const t=e.target.closest('a,button');if(!t)return;if(t.closest('nav'))shut();
if(t.dataset.d)$('#d-'+t.dataset.d).showModal();if(t.matches('.cx'))t.closest('dialog').close();
if(t.dataset.svc!=null||t.dataset.ind&&(t.id=='tq'||t.closest('.in'))){e.preventDefault();if(t.dataset.svc)f.service.value=t.dataset.svc;if(t.dataset.ind){industry=t.dataset.ind;note.textContent='For: '+industry}q.scrollIntoView({behavior:rm?'auto':'smooth',block:'end'});f.name.focus({preventScroll:true})}});
f.onsubmit=e=>{e.preventDefault();const m=['Hi Sai Flex, I need a quote.','Name: '+f.name.value,'Phone: '+f.phone.value,'Service: '+f.service.value];if(industry)m.push('Industry: '+industry);const x=more&&more();if(x)m.push(x);open(f.dataset.wa+'?text='+encodeURIComponent(m.join('\n')),'_blank','noopener')}
/* click a picture to see it large */
const lb=$('#lb');if(lb){const im=$('img',lb),cp=$('p',lb),no=$('.no',lb);let set=[],n=0;
const show=i=>{n=(i+set.length)%set.length;const a=set[n];im.src=a.href;im.alt=$('img',a).alt;cp.textContent=a.dataset.t;no.textContent=(n+1)+' of '+set.length};
document.addEventListener('click',e=>{const a=e.target.closest('a[data-t]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();set=$$('a[data-t]',a.closest('ul')).filter(x=>!x.closest('li').hidden);show(set.indexOf(a));lb.showModal()});
$('.pv',lb).onclick=()=>show(n-1);$('.nx',lb).onclick=()=>show(n+1);lb.addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(n-1);if(e.key=='ArrowRight')show(n+1)});lb.addEventListener('click',e=>{if(e.target==lb)lb.close()});
let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(n+(d<0?1:-1))})}}
