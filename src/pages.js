// Services page and work page, both designs. Scroll sets --z on [data-k]: 0 as it enters the screen, 1 once it stands in view.
import {$,$$,rm,ui} from './ui.js';
const root=document.documentElement;ui();
const ks=$$('[data-k]');
if(rm)ks.forEach(e=>e.style.setProperty('--z',1));
else{root.classList.add('mo');let on=false,ly=scrollY;
const paint=()=>{on=false;const h=innerHeight;for(const e of ks){const r=e.getBoundingClientRect();if(r.bottom<-h||r.top>h*2)continue;const k=Math.min(1,Math.max(0,(h-r.top)/(h*+e.dataset.k)));if(k!=e._k){e._k=k;e.style.setProperty('--z',k.toFixed(4))}}
const v=Math.max(-7,Math.min(7,(scrollY-ly)*.12));ly=scrollY;const g=$('.grid');if(g){g.style.setProperty('--v',v+'deg');clearTimeout(g._t);g._t=setTimeout(()=>g.style.setProperty('--v','0deg'),80)}};
const go=()=>{if(!on){on=true;requestAnimationFrame(paint)}};addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);go();
const io=new IntersectionObserver(es=>{let n=0;es.forEach(x=>{if(x.isIntersecting){x.target.style.setProperty('--d',n++*.07+'s');x.target.classList.add('in-v');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.grid li,.rv ul').forEach(e=>io.observe(e))}
/* work: filter by service, #sign in the address opens that filter */
const fb=$$('.filt button'),it=$$('.grid li');
if(fb.length){const set=(id,push)=>{if(!fb.some(b=>b.dataset.f==id))id='';fb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==id));it.forEach(l=>l.hidden=!!id&&l.dataset.s!=id);if(push)history.replaceState(null,'',id?'#'+id:location.pathname);const n=it.filter(l=>!l.hidden).length;$('.count').textContent=n+(n==1?' picture':' pictures')};
fb.forEach(b=>b.onclick=()=>set(b.dataset.f,true));set(location.hash.slice(1));addEventListener('hashchange',()=>set(location.hash.slice(1)))}
