// MODULES=<folder with node_modules> node build.mjs -> index.html, services.html, work.html, style.css, app.js, pages.js
// Words come from content.json, shared HTML from parts.mjs. Needs three and esbuild.
import fs from 'fs';import {createRequire} from 'module';import {c,e,li,V,wa,parts,jobs} from './parts.mjs';
const P=parts({a:'assets/',sw:2.4,cap:'title',css:'style.css'}),{I,sv,N}=P,font='anybody',theme='#ffc60b';
const steps=[['Consult','We understand your needs and goals.','#ffc60b','#14161a'],['Design','Creative concepts tailored for you.','#00a3dc','#14161a'],['Produce','High quality production.','#e5007e','#fff'],['Install','Professional installation with precision.','#14161a','#ffc60b'],['Support','We’re here even after your project goes live.','#ffc60b','#14161a']];
const ind=['Retail','Healthcare','Real Estate','Education','Hospitality','Automotive','Banking'],pal=[['#ffc60b','#14161a','Yellow'],['#ffffff','#14161a','White'],['#e5007e','#ffffff','Magenta'],['#00a3dc','#ffffff','Cyan'],['#14161a','#ffc60b','Black']];
const tk=k=>`<ol class="tk${k?' ink':''}"${k?'':' aria-hidden="true"'}>${li(steps.map(s=>`<li style="--b:${s[2]};--f:${s[3]}"><div class="big">${s[0]}</div><p>${s[1]}</p></li>`))}</ol>`;
const rev=n=>`<section class="sec rv"><div class="hd"><h2>What clients say</h2>${c.reviewsLink?`<a class="bt" href="${e(c.reviewsLink)}" target="_blank" rel="noopener">Reviews on Google</a>`:''}</div><ul>${li(c.reviews.slice(0,n).map((x,i)=>`<li${x[0].length>140?' class="lg"':''} style="--r:${[-2,1.5,-1.5,2][i%4]}deg;--d:${i*.09}s"><p>${e(x[0])}</p><div><b>${e(x[1])}</b>${e(x[2])}</div></li>`))}</ul></section>`;
const quote=`<section class="sec qt" id="quote"><div class="cd"><div><h2>Ready to print?</h2><p>Tell us what you need. Your message opens in WhatsApp, ready to send.</p><p class="for" aria-live="polite"></p></div>${P.form}</div></section>`;
const nums=[[c.rating,'Google rating'],[c.reviewCount,'Google reviews'],[c.years,'years of experience']].filter(x=>x[0]);
fs.writeFileSync('index.html',P.head({title:'Sai Flex Printing &amp; Digital | Flex printing and sign boards in Hyderabad',desc:'Type your shop name and see it on a flex banner, sign board, van, wall, acrylic letters and stickers. Printing and signage in Hyderabad.',font,theme})+`
<div class="bg"></div><canvas id="stage" aria-hidden="true" data-phone="${e(c.phone)}"></canvas>
${P.header('home')}
<main><section class="hero"><h1 class="sr">We don’t just print. We build brands that stand out.</h1><p class="hint">Printing and signage in Hyderabad. Type your shop name and see it in print.</p></section>
<form class="tool"><label class="n" for="shop"><span>Your shop name</span></label><input id="shop" maxlength="22" placeholder="Type your shop name" aria-label="Your shop name" autocomplete="organization" enterkeyhint="go"><fieldset class="sw"><legend class="sr">Colour</legend>${li(pal.map((p,i)=>`<label style="--a:${p[0]};--b:${p[1]}"><input type="radio" name="pal" value="${i}" aria-label="${p[2]}"${i?'':' checked'}></label>`))}</fieldset><button class="bt">See it</button></form>
<section class="sv" id="services"><div class="pin"><h2>What we make for <span data-shop>Sai Flex</span></h2>${li(sv.map((s,i)=>`<article class="${i==1||i==4?'lt':''}"><h3>${N(s).replace(' ','<br>')}</h3><p>${s.line}</p><div class="ac"><a class="bt" href="#quote" data-svc="${N(s)}">Quote for this</a><a class="more" href="services.html#${s.id}">More about it</a></div></article>`))}</div></section>
<section class="sec wk" id="work"><div class="hd"><h2>Our work</h2><div class="ac"><a class="bt" href="work.html">See all work</a><button class="ar" aria-label="Previous project">${I('arrow-left')}</button><button class="ar" aria-label="Next project">${I('arrow-right')}</button></div></div><ul class="rail" tabindex="0" aria-label="Projects">${li(jobs.slice(0,8).map(j=>`<li style="--ar:${Math.min(1.55,Math.max(.72,j.w/j.h)).toFixed(2)}"><img src="assets/${j.src}" width="${j.w}" height="${j.h}" alt="" loading="lazy" draggable="false"><b>${N(sv.find(s=>s.id==j.s))}</b><span>${e(j.t)}</span></li>`))}</ul></section>
<section class="pr" id="process"><div class="pin"><h2>How a job runs</h2><div class="tw">${tk(0)}${tk(1)}<div class="hd4w" aria-hidden="true"><div class="hd4"><i style="--i:#00a3dc"></i><i style="--i:#e5007e"></i><i style="--i:#ffc60b"></i><i style="--i:#5d636b"></i></div></div></div></div></section>
<section class="sec in" id="industries"><h2>Pick your industry</h2><ul>${li(ind.map(x=>`<li><button data-ind="${x}"><span>${x}</span></button></li>`))}</ul></section>
<section class="sec nu"><h2>Trusted across the city</h2><ul class="s">${li(nums.map(x=>`<li><b>${e(x[0])}</b><span>${x[1]}</span></li>`))}</ul>${c.clients.length?`<ul class="cl"><li>Clients</li>${li(c.clients.map(x=>`<li>${e(x)}</li>`))}</ul>`:''}</section>
${rev(4)}
${quote}</main>
${P.footer('home')}
<script src="app.js?v=${V}" defer></script></body></html>`);
const page=(id,o,main)=>fs.writeFileSync(id+'.html',P.head({...o,page:id+'.html',font,theme,cls:'sub '+id})+`\n${P.header(id)}\n<main>${main}\n${quote}</main>\n${P.footer(id)}\n${P.light}\n<script src="pages.js?v=${V}" defer></script></body></html>`);
page('services',{title:'Services | Sai Flex Printing &amp; Digital, Hyderabad',desc:'Flex printing, sign boards, vehicle branding, wall graphics, acrylic letters and vinyl printing in Hyderabad. See what each is good for and what to send for a quote.'},
`<section class="sh"><h1>Six ways to put your name up</h1><ul>${li(sv.map(s=>`<li><a href="#${s.id}">${N(s)}</a></li>`))}</ul></section>
${P.services(s=>`<img src="assets/svc/${s.id}.webp" width="${s.id=='vinyl'?1500:1500}" height="${s.id=='vinyl'?1071:1071}" alt="${N(s)} with the Sai Flex name on it">`)}`);
page('work',{title:'Our work | Sai Flex Printing &amp; Digital, Hyderabad',desc:'Flex banners, sign boards, vehicle branding and wall graphics by Sai Flex Printing in Hyderabad.'},`<section class="sec wp"><h1>Our work</h1>${P.work}</section>
${rev(8)}`);
fs.copyFileSync('src/style.css','style.css');
const M=process.env.MODULES||process.cwd(),{build}=createRequire(M+'/')('esbuild');
await build({entryPoints:['src/app.js','src/pages.js'],bundle:true,minify:true,legalComments:'eof',outdir:'.',nodePaths:[M+'/node_modules'],logLevel:'error'});
