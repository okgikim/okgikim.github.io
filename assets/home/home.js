// project timeline: bars are placed from the "period" text in data.yml
{const M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),now=new Date,ym=s=>{const[m,y]=s.trim().split(/\s+/);return+y+M.indexOf(m)/12},R=[...document.querySelectorAll('.pj .span')].map(e=>{const[a,b]=e.textContent.split('–');return[e.firstElementChild,ym(a),!b||/present/i.test(b)?now.getFullYear()+(now.getMonth()+1)/12:ym(b)+1/12]}).filter(r=>r[1]>0&&r[2]>0),lo=Math.min(...R.map(r=>r[1]))-.25,hi=Math.max(...R.map(r=>r[2]));
R.forEach(([e,a,b])=>{e.style.left=(a-lo)/(hi-lo)*100+'%';e.style.width=(b-a)/(hi-lo)*100+'%'})}
{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(n,t)=>{const e=document.createElement(n);e.textContent=t;return e};
// motion
const pause=$('#pause');function hold(v){pause.setAttribute('aria-pressed',v);pause.setAttribute('aria-label',v?'Play motion':'Pause motion');if(window.Nacre)Nacre.motion(!v);Globe.motion(!v)}
pause.addEventListener('click',()=>hold(pause.getAttribute('aria-pressed')!=='true'));
const fonts=Promise.all([document.fonts.load('600 76px "IBM Plex Sans KR"','Linguists언어학자가연구한다를'),document.fonts.load('600 80px "IBM Plex Sans KR"','aㄱ')]).catch(()=>{});
Promise.race([fonts,new Promise(r=>setTimeout(r,2500))]).then(()=>{if(window.Nacre)Nacre.start();if(Globe)Globe.draw();if(window.Nacre&&Nacre.still)hold(true)});
// publications
const rows=$$('#list li'),yrs=$$('#list .yr'),tiles=$$('.tile'),fs=$$('#filters button'),q=$('#q');let f='all';
function apply(){const s=q.value.trim().toLowerCase(),hit=new Set;rows.forEach(r=>{const ok=(f==='all'||r.dataset.t.split(' ').includes(f))&&r.textContent.toLowerCase().includes(s);r.hidden=!ok;if(ok)hit.add(r.id)});yrs.forEach(y=>y.hidden=!$('li:not([hidden])',y));tiles.forEach(t=>t.classList.toggle('off',(f!=='all'||s!=='')&&!hit.has(t.hash.slice(1))));$('#count').textContent=`${hit.size} of ${rows.length} shown.`;$('#none').hidden=hit.size>0}
const clear=()=>{q.value='';$('#f-all').click()};
fs.forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;fs.forEach(x=>x.setAttribute('aria-pressed',x===b));apply()}));q.addEventListener('input',apply);apply();
const card=$('#card'),cbx=$('.chartbox');
function show(t){const li=$(t.hash),b=cbx.getBoundingClientRect(),r=t.getBoundingClientRect();card.replaceChildren(el('b',$('h4',li).textContent),el('span',$('.m',li).textContent));card.hidden=false;const w=card.offsetWidth,h=card.offsetHeight,c=r.left-b.left+r.width/2;card.style.left=Math.max(0,Math.min(b.width-w,c>b.width/2?c-w-r.width/2-14:c+r.width/2+14))+'px';card.style.top=Math.max(-20,Math.min(b.height-h-36,r.top-b.top-h/2))+'px'}
tiles.forEach(t=>{const k=[...t.parentElement.children].indexOf(t);t.style.setProperty('--k',k);t.addEventListener('pointerenter',()=>show(t));t.addEventListener('focus',()=>show(t));for(const e of['pointerleave','blur'])t.addEventListener(e,()=>card.hidden=true);t.addEventListener('click',()=>{if($(t.hash).hidden)clear()})});
// talks
const pres=$('#pres'),pl=$$('li',pres),il=$$('#inv li'),cs=$$('#cities button'),more=$('#more'),first=+pres.dataset.first;let city='',all=false;
function talks(){const ok=l=>!city||l.dataset.p===city;il.forEach(l=>l.hidden=!ok(l));pl.forEach((l,i)=>l.hidden=!ok(l)||(!city&&!all&&i>=first));$$('.tl .yr').forEach(y=>y.hidden=!$('li:not([hidden])',y));$('#inv').hidden=!il.some(l=>!l.hidden);pres.hidden=!pl.some(l=>!l.hidden);more.textContent=city?'Show all places':all?'Show recent presentations only':`Show ${pl.length-first} earlier presentations`;cs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===city))}
function place(c){city=c;talks();Globe.go(c)}
cs.forEach(b=>b.addEventListener('click',()=>place(b.dataset.c)));Globe.onpick(place);more.addEventListener('click',()=>{if(city)place('');else{all=!all;talks()}});talks();
// search across the site
const dlg=$('#dlg'),sq=$('#sq'),sr=$('#sr'),item=(g,a,b,h,go)=>({g,a,b,h,go,k:(a+' '+b).toLowerCase()});
const idx=[...$$('#research .yr li').map(l=>item('Publications',$('h4',l).textContent,$$('p',l).map(p=>p.textContent).join('. '),'#'+l.id,clear)),...$$('.tl li').map(l=>item('Talks',$('h4',l).textContent,$$('p',l).map(p=>p.textContent).join('. '),'#'+l.id,()=>{all=true;place('')})),...$$('.inst article').flatMap(a=>$$('dl div',a).map(x=>item('Teaching',$('dd',x).innerHTML.replace(/<br>/g,', '),$('h3',a).textContent+', '+$('dt',x).textContent,'#teaching'))),...$$('.pj article').map(a=>item('Projects',$('h3',a).textContent,$('h3+p',a).textContent+', '+$('.role',a).textContent,'#projects'))];
function look(){const s=sq.value.trim().toLowerCase().split(/\s+/).filter(Boolean);sr.replaceChildren();if(!s.length){sr.append(el('p','Try a construction, a journal, a co-author or a city.'));return}const r=idx.filter(i=>s.every(w=>i.k.includes(w)));if(!r.length){sr.append(el('p','Nothing matches. Try a shorter word.'));return}for(const g of['Publications','Talks','Teaching','Projects']){const l=r.filter(i=>i.g===g);if(!l.length)continue;sr.append(el('h3',`${g}, ${l.length}`));for(const i of l){const a=el('a','');a.href=i.h;a.append(el('b',i.a),el('span',i.b));a.addEventListener('click',()=>{dlg.close();if(i.go)i.go()});sr.append(a)}}}
const open=()=>{if(!dlg.open){dlg.showModal();sq.select();look()}};$('#find').addEventListener('click',open);sq.addEventListener('input',look);sq.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const a=$('a',sr);if(a)a.click()}});dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
addEventListener('keydown',e=>{if((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){e.preventDefault();open()}});
// navigation
const nav=$$('.top nav a'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-35% 0px -60% 0px'});$$('section[id],footer[id]').forEach(s=>io.observe(s));
const copy=$('#copy');copy.addEventListener('click',()=>navigator.clipboard.writeText($('.mail a').textContent).then(()=>copy.textContent='Address copied',()=>copy.textContent='Select the address to copy'));}
