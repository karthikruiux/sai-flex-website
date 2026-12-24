// cd v5 && MODULES=<folder with node_modules> node build.mjs -> index.html, services.html, work.html, style.css, app.js, pages.js
// Words come from ../content.json, shared HTML from ../parts.mjs. Needs three and esbuild.
import fs from 'fs';import {createRequire} from 'module';import {c,e,li,raw,V,wa,parts,jobs} from '../parts.mjs';
const P=parts({a:'../assets/',sw:2,cap:'sentence',css:'style.css'}),{I,sv,N}=P,font='anek-telugu',theme='#ffffff';
/* icon as path data, for painting on the shop window */
const D=n=>[...raw(n).matchAll(/<(path|circle|rect|line)\b([^>]*)>/g)].map(m=>{const a=Object.fromEntries([...m[2].matchAll(/([\w-]+)="([^"]*)"/g)].map(x=>[x[1],x[2]]));if(m[1]=='path')return a.d;if(m[1]=='circle')return`M${+a.cx-a.r} ${a.cy}a${a.r} ${a.r} 0 1 0 ${a.r*2} 0a${a.r} ${a.r} 0 1 0 ${-a.r*2} 0`;if(m[1]=='line')return`M${a.x1} ${a.y1}L${a.x2} ${a.y2}`;return`M${a.x} ${a.y}h${a.width}v${a.height}h${-a.width}z`});
const steps=[['Consult','We understand your needs and goals.'],['Design','Creative concepts tailored for you.'],['Produce','High quality production.'],['Install','Professional installation with precision.'],['Support','We’re here even after your project goes live.']];
const ind=[['Retail','store','#f0578a','#ffe2a6'],['Healthcare','heart-pulse','#12a594','#ffffff'],['Real Estate','building-2','#17205a','#ffd9c9'],['Education','graduation-cap','#d9480f','#fff1c4'],['Hospitality','utensils','#7a2e8e','#ffd9e6'],['Automotive','car','#262b3d','#ffc832'],['Banking','landmark','#1668b8','#e8f0ff']];
const pics=n=>`<ul class="strip n${Math.min(n,P.done.length)}">${li(P.done.slice(0,n).map(j=>`<li><a href="../assets/${j.big}" data-t="${e(j.t)}"><img src="../assets/${j.src}" width="${j.w}" height="${j.h}" alt="${e(j.t)}" loading="lazy"></a></li>`))}</ul>`;
const shots=`<section class="shots"><div><h2>Fresh off our printer</h2><p>${P.done.length>1?'Real jobs, photographed in our shop and on site.':e(P.done[0]?.t)+', photographed in our shop.'}</p><a class="bt" href="work.html">See all work</a></div>${pics(6)}</section>`;
const nums=[[c.rating,'Google rating'],[c.projects,'projects completed'],[c.years,'years of experience']].filter(x=>x[0]);
const proof=n=>`<section class="proof"><div><h2>Trusted across the city</h2><dl>${li(nums.map(x=>`<div><dt>${x[1]}</dt><dd>${e(x[0])}</dd></div>`))}</dl>${c.reviewsLink?`<a class="bt" href="${e(c.reviewsLink)}" target="_blank" rel="noopener">Reviews on Google</a>`:''}</div><div>${li(c.reviews.slice(0,n).map(x=>`<figure><blockquote>${e(x[0])}</blockquote><figcaption>${e(x[1])}${x[2]?', '+e(x[2]):''}</figcaption></figure>`))}</div>${c.clients.length?`<ul class="cl">${li(c.clients.map(x=>`<li>${e(x)}</li>`))}</ul>`:''}</section>`;
const quote=h=>`<section id="quote"><div class="cd"><h2>${h}</h2><p>Tell us what you need. Your message opens in WhatsApp, ready to send.</p><p class="for" aria-live="polite"></p>${P.form}</div></section>`;
fs.writeFileSync('index.html',P.head({title:'Sai Flex Printing &amp; Digital | Flex printing and sign boards in Hyderabad',desc:'Flex printing, sign boards, vehicle branding, wall graphics, acrylic letters and vinyl printing in Hyderabad.',index:false,font,theme})+`
<canvas id="world" data-a="../assets/" aria-hidden="true"></canvas>
${P.header('home')}
<main><section class="hero"><div class="say"><h1>We don’t just print. We build brands that stand out.</h1><p>Flex, sign boards and vehicle branding for businesses in Hyderabad.</p><div class="ac"><a class="bt" href="#quote" data-svc="">Get a quote</a><a class="bt w" href="#services">Print this street</a></div></div></section>
<section id="services" aria-label="Services"><div class="pin">${li(sv.map(s=>`<article class="say"><h2>${N(s)}</h2><p>${s.line}</p><div class="ac"><a class="bt" href="#quote" data-svc="${N(s)}">Get a quote for this</a><a class="more" href="services.html#${s.id}">More about it</a></div></article>`))}</div></section>
<section id="work"><div class="wbar"><div class="wh"><h2>Our work</h2><a class="bt" href="work.html">See all work</a></div><ul class="jobs">${li(c.work.map(w=>`<li><button aria-pressed="false"><b>${e(w[0])}</b>${e(w[1])}</button></li>`))}</ul></div></section>
${P.done.length?shots:''}
<section id="process"><div class="pin"><div class="st"><h2>How a sign gets made</h2><ol>${li(steps.map(s=>`<li><h3>${s[0]}</h3><p><span>${s[1]}</span></p></li>`))}</ol></div></div></section>
<section id="industries"><div class="say"><h2>Your trade, painted</h2><div class="trades">${li(ind.map(t=>`<button aria-pressed="false" data-ind="${t[0]}" data-c="${t[2]}" data-b="${t[3]}" data-i="${e(JSON.stringify(D(t[1])))}">${t[0]}</button>`))}</div><button class="bt" id="tq">Get a quote</button></div></section>
${proof(3)}
${quote('Light up your shop')}</main>
${P.footer('home')}
${P.done.length?P.light:''}
<script src="app.js?v=${V}" defer></script></body></html>`);
const two=(n,alt)=>`<img src="img/${n}-line.webp" width="${n=='street'?2200:1400}" height="${n=='street'?1380:1050}" alt=""><img class="ink" src="img/${n}-print.webp" width="${n=='street'?2200:1400}" height="${n=='street'?1380:1050}" alt="${alt}"><i></i>`;
const page=(id,o,main)=>fs.writeFileSync(id+'.html',P.head({...o,index:false,font,theme,cls:'sub '+id})+`\n${P.header(id)}\n<main>${main}</main>\n${P.footer(id)}\n${P.light}\n<script src="pages.js?v=${V}" defer></script></body></html>`);
page('services',{title:'Services | Sai Flex Printing &amp; Digital, Hyderabad',desc:'Flex printing, sign boards, vehicle branding, wall graphics, acrylic letters and vinyl printing in Hyderabad.'},`<section class="sh"><div class="wipe auto">${two('street','A street of shops with printed signs, drawn from above')}</div><div class="tx"><h1>Every sign on the street</h1><ul>${li(sv.map(s=>`<li><a href="#${s.id}">${N(s)}</a></li>`))}</ul></div></section>
${P.services(s=>`<div class="wipe">${two(s.id,N(s)+' on a drawn street')}</div>`)}
${quote('Tell us what to print')}`);
page('work',{title:'Our work | Sai Flex Printing &amp; Digital, Hyderabad',desc:'Flex banners, sign boards, vehicle branding and wall graphics by Sai Flex Printing in Hyderabad.'},`<section class="wp"><h1>Our work</h1>${P.work}</section>
${proof(8)}
${quote('Want one like these?')}`);
fs.copyFileSync('src/style.css','style.css');const M=process.env.MODULES||process.cwd(),{build}=createRequire(M+'/')('esbuild');
await build({entryPoints:{app:'src/app.js',pages:'../src/pages.js'},bundle:true,minify:true,legalComments:'eof',outdir:'.',nodePaths:[M+'/node_modules'],logLevel:'error'});
