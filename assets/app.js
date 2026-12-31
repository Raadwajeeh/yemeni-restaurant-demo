/* Eén klein script voor de hele site; geen bibliotheken behalve het menuboek, dat pas laadt als het nodig is. */
(function(){
let still=matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('still');let off=[];
const on=(el,ev,fn,o)=>{el.addEventListener(ev,fn,o);off.push(()=>el.removeEventListener(ev,fn,o))};
const asset=p=>window.__asset?window.__asset(p):p;const go=h=>window.__go?window.__go(h):location.href=h;
function now(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),m:(+p.hour%24)*60+ +p.minute}}
function mount(){
 off.forEach(f=>f());off=[];const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],b=document.body;
 const B=JSON.parse(b.dataset.branches),U=JSON.parse(b.dataset.ui),hm=x=>x+':00',ltr=s=>'\u2066'+s+'\u2069';
 // openingstijden
 const n=now();$$('[data-status]').forEach(e=>{const h=B[e.dataset.status].h,[a,z]=h[n.d];const o=n.m>=a*60&&n.m<z*60;e.classList.toggle('on',o);e.textContent=(o?U.openNow:n.m<a*60?U.opensAt:U.opensTom).replace('{t}',ltr(hm(o?z:n.m<a*60?a:h[(n.d+1)%7][0])))});
 $$('tr[data-day]').forEach(r=>r.classList.toggle('today',+r.dataset.day===n.d));
 // mobiel menu
 const bg=$('.burger');b.classList.remove('nav-open');if(bg)on(bg,'click',()=>{const o=b.classList.toggle('nav-open');bg.setAttribute('aria-expanded',o)});on(document,'keydown',e=>{if(bg&&e.key==='Escape'&&b.classList.contains('nav-open')){b.classList.remove('nav-open');bg.setAttribute('aria-expanded',false);bg.focus()}});
 // kop: doorzichtig, weg bij omlaag scrollen, terug bij omhoog
 let ly=scrollY;const hd=()=>{const y=Math.max(0,scrollY);b.classList.toggle('scrolled',y>30);if(y<90)b.classList.remove('nav-up');else if(Math.abs(y-ly)>6){const up=y>ly;b.classList.toggle('nav-up',up);if(up&&lg)lg.open=false}if(Math.abs(y-ly)>6)ly=y};
 const lg=$('.langs');on(window,'scroll',hd,{passive:true});hd();if(lg){on(document,'click',e=>{if(!lg.contains(e.target))lg.open=false});on(document,'keydown',e=>{if(e.key==='Escape'&&lg.open){lg.open=false;$('summary',lg).focus()}})}
 // bewegende achtergrond: laadt en speelt alleen in beeld
 const fm=$$('[data-film]');if(fm.length&&!still&&!window.__single&&!(navigator.connection&&navigator.connection.saveData)&&window.IntersectionObserver){const o=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{if(i){if(!v.src)v.src=v.dataset.film;v.muted=true;const p=v.play();if(p)p.catch(()=>{})}else v.pause()}));fm.forEach(v=>o.observe(v));off.push(()=>{o.disconnect();fm.forEach(v=>v.pause())})}
 // kantelen met de muis
 if(!still)$$('[data-tilt]').forEach(el=>{on(el,'pointermove',e=>{if(e.pointerType==='touch')return;const p=($('.plate,.dplate',el)||el).getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));el.style.setProperty('--tx',c((e.clientX-p.left)/p.width*2-1).toFixed(3));el.style.setProperty('--ty',c((e.clientY-p.top)/p.height*2-1).toFixed(3))});on(el,'pointerleave',()=>{el.style.setProperty('--tx',0);el.style.setProperty('--ty',0)})});
 // openingsscherm van de vestiging: drie borden wisselen elkaar af tot de bezoeker zelf kiest
 const he=$('[data-hero]');if(he){const P=$$('[data-hp]',he),H=$$('[data-ht]',he);let k=0;const load=()=>$$('img[data-src]',he).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});const lt=setTimeout(load,2500);off.push(()=>clearTimeout(lt));const set=n=>{load();k=(n+P.length)%P.length;P.forEach((p,i)=>{p.classList.toggle('on',i===k);p.tabIndex=i===k?0:-1});H.forEach((h,i)=>h.setAttribute('aria-pressed',i===k))};let tm=!still&&innerWidth>940&&setInterval(()=>{if(scrollY<innerHeight*.6&&!document.hidden&&!he.matches(':focus-within')&&!$('.hstage',he).matches(':hover'))set(k+1)},5200);const stop=()=>{clearInterval(tm);tm=0};off.push(stop);H.forEach((h,i)=>on(h,'click',()=>{stop();set(i)}));swipe($('.hstage',he),d=>{stop();set(k+d)})}
 // gerechtpagina: vegen of pijltjestoetsen naar het volgende bord
 const ds=$('[data-swipe]');if(ds){const mv=d=>{const a=$('.pn2 a[rel='+(d>0?'next':'prev')+']');if(a)go(a.getAttribute('href'))};swipe(ds,mv);on(document,'keydown',e=>{if(e.target.closest('input,select,textarea,dialog')||e.altKey||e.ctrlKey||e.metaKey)return;const r=document.documentElement.dir==='rtl'?-1:1;if(e.key==='ArrowRight')mv(r);if(e.key==='ArrowLeft')mv(-r)})}
 function swipe(el,fn){let x,y;on(el,'touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});on(el,'touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)fn((dx<0?1:-1)*(document.documentElement.dir==='rtl'?-1:1))},{passive:true})}
 const Z=$$('[data-zoom]');Z.forEach((z,k)=>on(z,'click',()=>{const d=document.createElement('dialog'),i=new Image(),c=document.createElement('output');const set=n=>{k=(n+Z.length)%Z.length;const s=$('img',Z[k]);i.src=s.dataset.full||s.src;i.alt=s.alt;c.textContent=(k+1)+' / '+Z.length};d.className='zoom';d.append(i,c);[-1,1].forEach(s=>{const q=document.createElement('button');q.dataset.d=s;q.setAttribute('aria-label',s<0?'←':'→');q.onclick=e=>{e.stopPropagation();set(k+s)};d.append(q)});b.append(d);set(k);d.onkeydown=e=>{if(e.key==='ArrowRight')set(k+1);if(e.key==='ArrowLeft')set(k-1)};d.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()}));
 // de deur gaat open, daarna pas naar de vestiging
 $$('[data-door]').forEach(a=>on(a,'click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||still)return;e.preventDefault();e.stopPropagation();const g=$('.gate');a.classList.add('go');g.classList.add('enter');setTimeout(()=>go(a.getAttribute('href')),620)}));
 on(window,'pageshow',()=>{const g=$('.gate');if(g){g.classList.remove('enter');$$('.go').forEach(x=>x.classList.remove('go'))}});
 // schotel draait mee met scrollen
 const sp=$$('[data-spin]');if(sp.length&&!still){const f=()=>sp.forEach(s=>s.style.setProperty('--r',(s.getBoundingClientRect().top*-.09).toFixed(1)+'deg'));on(window,'scroll',f,{passive:true});f()}
 // video's
 $$('[data-video]').forEach(v=>on(v,'click',()=>{const d=document.createElement('div');d.className='vid';const f=document.createElement('iframe');f.src='https://www.tiktok.com/player/v1/'+v.dataset.video+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen';f.title=v.getAttribute('aria-label');d.append(f);v.replaceWith(d)}));
 // formulieren naar WhatsApp
 $$('form[data-wa]').forEach(F=>{const el=F.elements,err=$('.err',F);const t=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Amsterdam'}).format(new Date());const hrs=d=>B[el.b.value].h[new Date(d+'T12:00').getDay()];
  // na het laatste tijdvak van vandaag begint de kalender bij morgen
  const last=n.m>=hrs(t)[1]*60-30,d2=new Date(t+'T12:00');d2.setDate(d2.getDate()+1);el.date.min=last?new Intl.DateTimeFormat('en-CA').format(d2):t;
  // melding onder het veld zelf
  const fail=(f,m)=>{f.setAttribute('aria-invalid','true');f.setAttribute('aria-describedby',err.id);f.closest('label').append(err);err.textContent=m};
  const show=f=>{f.focus({preventScroll:true});f.closest('label').scrollIntoView({block:'center',behavior:still?'auto':'smooth'})};
  // alleen tijden waarop de vestiging die dag open is
  const slots=()=>{const d=el.date.value,s=el.time,v=s.value;if(!d||!el.date.checkValidity())return;const [a,z]=hrs(d),N=now(),O=[];for(let m=a*60;m<z*60;m+=30)if(d!==t||m>N.m)O.push(String(m/60|0).padStart(2,'0')+':'+(m%60?'30':'00'));
   s.replaceChildren(...O.map(x=>new Option(x,x)));if(!v||O.includes(v)){if(v)s.value=v;else{s.prepend(new Option('–',''));s.value=''}return}
   s.prepend(new Option('–',''));s.value='';const [h,m]=v.split(':'),q=h*60+ +m;fail(s,q>=a*60&&q<z*60?U.timeGone:U.closedAt.replace('{a}',ltr(hm(a))).replace('{b}',ltr(hm(z))))};
  on(el.date,'change',slots);
  $$('[name=pack][data-n]',F).forEach(r=>on(r,'change',()=>el.n.value=r.dataset.n));
  // verwachting: vrijblijvend, geen minimum of maximum
  const pl=$('.plan',F);if(pl){const bx=$$('.pset input',pl),pk=$('.picked',pl),q=$('input[type=search]',pl),dr=()=>{pk.replaceChildren(...bx.filter(x=>x.checked).map(x=>{const u=document.createElement('button');u.type='button';u.textContent=x.value;u.onclick=()=>{x.checked=false;dr()};return u}))};bx.forEach(x=>on(x,'change',dr));dr();on(q,'keydown',e=>{if(e.key==='Enter')e.preventDefault()});on(q,'input',()=>{const s=q.value.trim().toLowerCase();$$('.pset label',pl).forEach(l=>l.hidden=!!s&&!l.dataset.n.includes(s))})}
  on(F,'input',e=>{$$('[aria-invalid]',F).forEach(x=>{x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby')});err.textContent=''});
  on(F,'submit',e=>{e.preventDefault();const bad=[...el].find(x=>x.willValidate&&!x.checkValidity());if(bad){fail(bad,bad.dataset.l+': '+(bad.validity.valueMissing?U.required:bad.validationMessage));show(bad);return}
   const x=B[el.b.value],[a,z]=x.h[new Date(el.date.value+'T12:00').getDay()],[h,m]=el.time.value.split(':');const mm=h*60+ +m;if(mm<a*60||mm>=z*60){fail(el.time,U.closedAt.replace('{a}',ltr(hm(a))).replace('{b}',ltr(hm(z))));show(el.time);return}
   const L=[F.dataset.wa];[...el].forEach(i=>{if(!i.name||!i.dataset.l||!i.value||(i.type==='radio'&&!i.checked))return;L.push(i.dataset.l+': '+(i.name==='b'?x.n:i.value))});const pw=pl?$$('.pset :checked',pl).map(x=>x.value):[];if(pw.length)L.push(pl.dataset.plan+': '+pw.join(', '));window.open('https://wa.me/'+x.wa+'?text='+encodeURIComponent(L.join('\n')),'_blank','noopener')})});
 // vaste bestelbalk op telefoons: weg zodra de gewone knop in beeld is
 const bb=$('[data-buybar]'),by=$('.buy .btn');if(bb&&by&&window.IntersectionObserver){const o=new IntersectionObserver(es=>bb.classList.toggle('off',es[es.length-1].isIntersecting),{rootMargin:'0px 0px -90px'});o.observe(by);off.push(()=>o.disconnect())}
 menu($,$$,on);
 const mt=$('[data-motion]');if(mt){const lab=()=>mt.textContent=still?mt.dataset.on:mt.dataset.off;lab();on(mt,'click',()=>{still=!still;document.documentElement.classList.toggle('still',still);try{localStorage.motion=still?'off':'on'}catch(e){}const y=scrollY;mount();scrollTo({top:y,behavior:'instant'})})}
 plates($,$$,on);
 if(window.__motion)window.__motion(on,off,still);
}
// het bord reist mee van de kaart naar de gerechtpagina en terug
function plates($,$$,on){
 $$('a[href*="/gerecht/"]').forEach(a=>on(a,'click',()=>{const p=$('.plate img,:scope>img',a),d=$('.dplate img');if(p){if(d)d.style.viewTransitionName='none';p.style.viewTransitionName='plate'}}));
 const bk=$('[data-back]');if(bk){let u='';try{u=sessionStorage.menu||''}catch(e){}if(u&&u.includes(bk.getAttribute('href').split('#')[0].replace(/\/$/,'')))bk.setAttribute('href',u+'#'+bk.getAttribute('href').split('#')[1])}
 if($('[data-menu]'))try{sessionStorage.menu=(window.__single?decodeURIComponent(location.hash.slice(1)):location.pathname).split(/[#?]/)[0]}catch(e){}
}
function menu($,$$,on){
 const M=$('[data-menu]');if(!M)return;
 const items=$$('[data-q]',M),secs=$$('[data-sec]',M),F=$('.fpanel',M),inp=$('input[type=search]',F),none=$('.none',M),out=$('output',F),E=F.elements;
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 const val=n=>$$('[name='+n+']:checked',F).map(x=>x.value);items.forEach((x,i)=>x._i=i);
 const put=q=>{const u=q?'?'+q:'';if(window.__single)window.__replace(u);else history.replaceState(history.state,'',location.pathname+u+location.hash)};
 const run=init=>{const q=norm(inp.value.trim()),diet=val('diet')[0],K=val('kind'),A=val('al'),hot=E.hot.checked,so=E.sort.value;let c=0,h=0;
  $('.seg',F).style.setProperty('--s',['','v','n'].indexOf(diet));
  const vis=items.filter(i=>!i.hidden&&i.offsetParent),old=new Map(!still&&!init?vis.filter(i=>{const r=i.getBoundingClientRect();return r.bottom>-200&&r.top<innerHeight+200}).map(i=>[i,i.getBoundingClientRect()]):[]);
  items.forEach(i=>{const d=i.dataset;let s=(!q||norm(d.q).includes(q))&&(!diet||(diet==='v'?d.tags.includes('v'):'lkf'.includes(d.k)))&&(!K.length||K.includes(d.k))&&(!hot||d.tags.includes('s'));if(s&&A.length&&(d.al==='?'||A.some(a=>d.al.split(' ').includes(a)))){s=false;h++}i.hidden=!s;c+=s});
  secs.forEach(s=>{const u=$('ul',s),l=[...u.children].sort((a,b)=>so?(a.dataset.p-b.dataset.p)*so:a._i-b._i);if(so||u._s)u.append(...l);u._s=!!so;s.hidden=!s.querySelector('[data-q]:not([hidden])')});
  none.hidden=c>0;out.textContent=out.dataset.n.replace('{n}',c);if(h){const e=document.createElement('small');e.textContent=out.dataset.h.replace('{n}',h);out.append(e)}
  const p=new URLSearchParams();if(diet)p.set('diet',diet);if(K.length)p.set('kind',K.join(''));if(A.length)p.set('al',A.join('.'));if(hot)p.set('hot',1);if(so)p.set('sort',so);if(q)p.set('q',inp.value.trim());$('.clr',F).hidden=!p.size;if(!init)put(p.toString());
  if(old.size)items.forEach(i=>{if(i.hidden)return;const r=i.getBoundingClientRect(),o=old.get(i);if(r.top>innerHeight+200||r.bottom<-200)return;i.animate(o?[{transform:`translate(${o.left-r.left}px,${o.top-r.top}px)`},{transform:'none'}]:[{transform:'scale(.6) rotate(-10deg)',opacity:0},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'})});
  if(window.ScrollTrigger&&!init){clearTimeout(run.t);run.t=setTimeout(()=>ScrollTrigger.refresh(),500)}};
 const P0=new URLSearchParams(window.__query||location.search);if(P0.get('diet'))$$('[name=diet]',F).forEach(x=>x.checked=x.value===P0.get('diet'));[...(P0.get('kind')||'')].forEach(k=>{const x=$('[name=kind][value="'+k.replace(/\W/g,'')+'"]',F);if(x)x.checked=true});(P0.get('al')||'').split('.').forEach(k=>{const x=k&&$('[name=al][value="'+k.replace(/\W/g,'')+'"]',F);if(x){x.checked=true;$('.alf',F).open=true}});E.hot.checked=!!P0.get('hot');if(P0.get('sort'))E.sort.value=P0.get('sort');inp.value=P0.get('q')||'';
 on(F,'input',()=>run());on($('.clr',F),'click',()=>{F.reset();run()});run(true);
 const chips=$$('.chips a',M),bar=$('.chips',M);const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;chips.forEach(c=>{const o=c.getAttribute('href')==='#'+e.target.id;c.classList.toggle('on',o);if(o)bar.scrollBy({left:c.getBoundingClientRect().left-bar.getBoundingClientRect().left-bar.clientWidth/2+c.clientWidth/2,behavior:'smooth'})})}),{rootMargin:'-28% 0px -62%'});secs.forEach(s=>io.observe(s));off.push(()=>io.disconnect());
 const tabs=$$('[role=tab]'),bk=$('[data-book]');let book;const show=t=>{tabs.forEach(x=>{const s=x===t;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!s});if(t.id==='tab-boek')open()};
 tabs.forEach((t,i)=>{on(t,'click',()=>show(t));on(t,'keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const o=tabs[1-i];o.focus();show(o)}})});
 const open=()=>{if(book)return;book=1;const st=()=>{const w=$('.stage',bk).clientWidth;book=new St.PageFlip($('.flip',bk),{width:450,height:638,size:'stretch',minWidth:260,maxWidth:490,minHeight:368,maxHeight:695,usePortrait:true,showCover:true,maxShadowOpacity:.5,mobileScrollSupport:true,flippingTime:still?1:850});const P=$$('.pg',bk);P.forEach(p=>{const i=p.firstChild;i.src=asset(i.dataset.src)});book.loadFromHTML(P);const out=$('output',bk);book.on('flip',e=>out.textContent=(e.data+1)+' / '+P.length);on($('[data-prev]',bk),'click',()=>book.flipPrev());on($('[data-next]',bk),'click',()=>book.flipNext());off.push(()=>{try{book.destroy()}catch(e){}})};
  if(window.St)st();else{const s=document.createElement('script');s.src=asset('/yemeni-restaurant-demo/assets/page-flip.js');s.onload=st;document.head.append(s)}};
}
window.__mount=mount;if(!window.__single)mount();
})();
