(()=>{'use strict';
const related=document.querySelector('[data-related-category]');if(!related)return;const groups=related.querySelector('.related-groups');if(!groups||groups.children.length)return;const current=location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');fetch('/field-notes/',{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('Archive unavailable');return r.text()}).then(html=>{const doc=new DOMParser().parseFromString(html,'text/html'),same=[],other=[];for(const li of doc.querySelectorAll('#note-list li[data-category]')){const a=li.querySelector('a.note-card'),title=a?.querySelector('h3')?.textContent.trim(),category=a?.querySelector('.category-label')?.textContent.trim();if(!a||!title||!category)continue;const url=new URL(a.getAttribute('href'),location.origin+'/field-notes/');if(url.origin!==location.origin||!url.pathname.startsWith('/field-notes/')||url.pathname.replace(/index\.html$/,'').replace(/\/$/,'')===current)continue;const item={url,title,category,key:li.dataset.category};(item.key===related.dataset.relatedCategory?same:other).push(item)}function add(label,items){if(!items.length)return;const h=document.createElement('h3');h.textContent=label;groups.append(h);const ul=document.createElement('ul');ul.className='note-list';for(const item of items){const li=document.createElement('li');li.dataset.category=item.key;const a=document.createElement('a');a.className='note-card';a.href=item.url.href;const cat=document.createElement('span');cat.className='category-label';cat.textContent=item.category;const t=document.createElement('h3');t.textContent=item.title;a.append(cat,t);li.append(a);ul.append(li)}groups.append(ul)}add('More in this category',same);add('Across other categories',other);if(same.length||other.length)related.hidden=false}).catch(()=>{});})();

/* Article-only reader enhancement. The semantic title and headings stay in the document. */
(()=>{
'use strict';
const page=document.querySelector('body.article-page');
if(!page)return;
const nav=page.querySelector('.board-header'),brand=nav?.querySelector('.board-name'),heading=page.querySelector('.article-head h1'),body=page.querySelector('.article-body'),aside=page.querySelector('.reading-aside'),grid=page.querySelector('.reading-grid');
if(!nav||!brand||!heading||!body||!aside||!grid)return;
const title=document.createElement('span');
title.className='reader-title';title.textContent=heading.textContent.trim();title.title=title.textContent;title.setAttribute('aria-hidden','true');title.hidden=true;
brand.after(title);
const back=nav.querySelector('.board-return');if(back)back.setAttribute('aria-label','All field notes');
let queued=false;
function updateHeader(){queued=false;const compact=heading.getBoundingClientRect().bottom<=nav.getBoundingClientRect().bottom;brand.hidden=compact;title.hidden=!compact;}
function scheduleHeader(){if(!queued){queued=true;requestAnimationFrame(updateHeader);}}
addEventListener('scroll',scheduleHeader,{passive:true});addEventListener('resize',scheduleHeader,{passive:true});addEventListener('pageshow',scheduleHeader);document.fonts?.ready.then(scheduleHeader);updateHeader();
const mobile=matchMedia('(max-width:680px)');
const head=heading.closest('.article-head'),meta=head?.querySelector('.article-meta');
const left=document.createElement('div');left.className='reader-main';
const covers=[];
if(head?.parentElement===grid.parentElement){for(let el=head.nextElementSibling;el&&el!==grid;el=el.nextElementSibling){if(el.matches('.article-cover'))covers.push(el);}}
const canCombine=head?.parentElement===grid.parentElement;
function arrange(){
if(mobile.matches){
if(left.parentElement===grid){grid.before(head,...covers);grid.append(body);left.remove();}
if(meta&&meta.parentElement!==head)head.append(meta);
if(grid.firstElementChild!==aside)grid.prepend(aside);
page.classList.remove('reader-combined');
}else{
if(canCombine&&left.parentElement!==grid){grid.prepend(left);left.append(head,...covers,body);}
if(meta&&canCombine&&meta.parentElement!==aside)aside.prepend(meta);
if(grid.lastElementChild!==aside)grid.append(aside);
page.classList.toggle('reader-combined',left.parentElement===grid);
}
scheduleHeader();
}
if(mobile.addEventListener)mobile.addEventListener('change',arrange);else mobile.addListener(arrange);arrange();
const words=(body.innerText.trim().match(/[\p{L}\p{N}]+(?:['’–-][\p{L}\p{N}]+)*/gu)||[]).length;
if(!words)return;
const mins=(count,rate)=>Math.max(1,Math.ceil(count/rate));
const tools=document.createElement('div');tools.className='reader-tools';
const time=document.createElement('div');time.className='reader-time';
time.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
const timeText=document.createElement('span');timeText.textContent=mins(words,220)+' min read';time.append(timeText);tools.append(time);if(meta?.parentElement===aside)meta.after(tools);else aside.prepend(tools);
if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return;
const synth=window.speechSynthesis;
const audio=document.createElement('div');audio.className='reader-audio';
const actions=document.createElement('div');actions.className='reader-actions';
const play=document.createElement('button');play.type='button';play.className='reader-play';
const stop=document.createElement('button');stop.type='button';stop.className='reader-stop';stop.textContent='Stop';stop.hidden=true;
const note=document.createElement('span');note.className='reader-audio-note';
const status=document.createElement('span');status.className='reader-status';status.setAttribute('role','status');
actions.append(play,stop);audio.append(actions,note,status);tools.append(audio);
const spoken=[heading.textContent.trim(),...Array.from(body.children).filter(el=>!el.matches('figure,script,style,[hidden]')).map(el=>el.innerText.trim()).filter(Boolean)];
const chunks=[];
for(const passage of spoken){
const sentences=passage.match(/[^.!?。！？]+[.!?。！？]*|[.!?。！？]+/g)||[passage];
for(const sentence of sentences){
let part='';for(const word of sentence.trim().split(/\s+/)){if(part&&(part.length+word.length+1)>200){chunks.push(part);part='';}part+=(part?' ':'')+word;}if(part)chunks.push(part);
}}
const listenWords=spoken.join(' ').split(/\s+/).filter(Boolean).length;
note.textContent='About '+mins(listenWords,160)+' min listening';
let state='idle',index=0,epoch=0,utterance=null;
function draw(){
const label=state==='playing'?'Pause':state==='paused'?'Resume':'Listen to article';
play.innerHTML=(state==='playing'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m8 5 12 7-12 7z"/></svg>')+'<span>'+label+'</span>';
stop.hidden=state==='idle';
}
function reset(message){epoch++;state='idle';index=0;utterance=null;synth.cancel();draw();status.textContent=message||'';}
function speakNext(token){
if(token!==epoch||state!=='playing')return;
if(index>=chunks.length){reset('Finished listening.');return;}
const u=new SpeechSynthesisUtterance(chunks[index]);utterance=u;u.lang=document.documentElement.lang||'en';u.rate=1;
u.onend=()=>{if(token!==epoch||state!=='playing')return;index++;speakNext(token);};
u.onerror=()=>{if(token!==epoch)return;reset('Audio is unavailable on this device.');};
try{synth.speak(u);}catch(e){reset('Audio is unavailable on this device.');}
}
play.addEventListener('click',()=>{
if(state==='playing'){epoch++;state='paused';synth.cancel();utterance=null;status.textContent='Paused. Resume from the current passage.';draw();return;}
const token=++epoch;synth.cancel();state='playing';status.textContent='Listening…';draw();speakNext(token);
});
stop.addEventListener('click',()=>{reset('Playback stopped.');play.focus();});
addEventListener('pagehide',()=>{if(state!=='idle')reset('');});
draw();
})();


/* Activate an original visual essay only once its public media bundle exists. */
(()=>{
'use strict';
const slug=location.pathname.match(/^\/field-notes\/([^/]+)(?:\/index\.html|\/)?$/)?.[1];
const enabled=new Set(['what-will-ai-release','design-is-discipline','designing-for-the-and','designing-for-both-sides-of-the-pl','if-the-edge-case-is-the-actual-workday','evaluation-requires-existence-let-it-exist-first']);
const body=document.querySelector('.article-page .article-body'),aside=document.querySelector('.article-page .reading-aside');
if(!body||!enabled.has(slug))return;
const base='/field-notes/media/'+slug+'/';
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
async function init(){
const response=await fetch(base+'manifest.json',{credentials:'same-origin'});if(!response.ok)return;
const data=await response.json();
if(typeof data.title!=='string'||data.pdf!=='original.pdf'||!Array.isArray(data.pages)||!data.pages.length||data.pages.length>100)return;
if(data.pages.some(p=>!/^page-\d{2}\.webp$/.test(p.src)||!Number.isFinite(p.width)||!Number.isFinite(p.height)||p.width<1||p.height<1))return;
const pdf=await fetch(base+data.pdf,{method:'HEAD',credentials:'same-origin'});if(!pdf.ok||/text\/html/i.test(pdf.headers.get('content-type')||''))return;
const figure=el('figure','pdf-preview');figure.id='original-carousel';figure.setAttribute('aria-labelledby','original-carousel-title');
const head=el('div','pdf-preview-head'),titleGroup=el('div');
const label=el('span','pdf-preview-label','From the original post');
const title=el('h2','',data.title);title.id='original-carousel-title';
titleGroup.append(label,title);
const open=el('a','pdf-open','Open full PDF ↗');open.href=base+data.pdf;open.target='_blank';open.rel='noopener';open.setAttribute('aria-label','Open full PDF in a new tab');
head.append(titleGroup,open);
const viewer=el('div','pdf-viewer'),stage=el('div','pdf-stage');
const img=el('img','pdf-page');img.decoding='async';
const controls=el('div','pdf-controls');controls.setAttribute('role','group');controls.setAttribute('aria-label','Carousel page controls');
const previous=el('button','','←'),next=el('button','','→');previous.type=next.type='button';previous.setAttribute('aria-label','Previous page');next.setAttribute('aria-label','Next page');
const counter=el('span','pdf-count');counter.setAttribute('aria-live','polite');
controls.append(previous,counter,next);
const caption=el('figcaption','pdf-caption','Original visual essay · '+data.pages.length+' pages. Browse the artwork or open the original PDF.');
let index=0;
function show(i){index=i;const p=data.pages[i];img.width=p.width;img.height=p.height;img.alt=p.alt||data.title+', page '+(i+1);img.src=base+p.src;counter.textContent=(i+1)+' / '+data.pages.length;previous.disabled=i===0;next.disabled=i===data.pages.length-1;}
previous.addEventListener('click',()=>{if(index>0)show(index-1);});
next.addEventListener('click',()=>{if(index<data.pages.length-1)show(index+1);});
controls.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&index>0){e.preventDefault();show(index-1);}else if(e.key==='ArrowRight'&&index<data.pages.length-1){e.preventDefault();show(index+1);}});
stage.append(img);viewer.append(stage,controls);figure.append(head,viewer,caption);
const ready=new Promise((resolve,reject)=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',reject,{once:true});});show(0);await ready;
img.addEventListener('error',()=>{img.alt='Preview unavailable. Open the full PDF to read this page.';});
const hasCover=!!document.querySelector('.article-page .article-cover:not([hidden])');
if(hasCover){body.append(figure);}else{figure.classList.add('pdf-preview--hero');body.prepend(figure);}
if(aside){const jump=el('a','pdf-jump',hasCover?'View original carousel ↓':'View original carousel');jump.href='#original-carousel';aside.append(jump);}
}
init().catch(()=>{});
})();
