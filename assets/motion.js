/* Beweging. Alles staat standaard zichtbaar; dit script voegt alleen toe. Uit te zetten via de knop in de voettekst of het systeem. */
window.__motion=function(on,off,still){
 const H=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
 H.classList.toggle('js-m',!still);
 const orb=$('.dstage');if(orb){const f=()=>orb.style.setProperty('--or',(orb.clientWidth*.43)+'px');f();const ro=new ResizeObserver(f);ro.observe(orb);off.push(()=>ro.disconnect())}
 if(still||!window.gsap)return;
 // doorlopende animaties draaien alleen terwijl ze in beeld zijn
 const live=new IntersectionObserver(e=>e.forEach(x=>x.target.classList.toggle('inview',x.isIntersecting)));$$('.steam,.hang').forEach(x=>live.observe(x));off.push(()=>live.disconnect());
 gsap.registerPlugin(ScrollTrigger);const rtl=H.dir==='rtl',sg=rtl?-1:1,wide=innerWidth>1020;
 const split=e=>{if(e.dataset.sp)return $$('.rw>span',e);const w=e.textContent.trim().split(/\s+/);e.dataset.sp=1;e.innerHTML=w.map(x=>'<span class="rw"><span>'+x.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span></span>').join(' ');return $$('.rw>span',e)};
 const cx=gsap.context(()=>{
  // koppen rijzen woord voor woord op uit hun regel
  $$('main h2').forEach(h=>{if(h.closest('.fpanel,.msecs,footer,.cats')||h.children.length)return;gsap.from(split(h),{yPercent:115,rotate:4*sg,duration:.8,ease:'power3.out',stagger:.045,scrollTrigger:{trigger:h,start:'top 90%'}})});
  // startpagina: de drie bogen rijzen op, de gekleurde ramen schuiven omhoog
  const g=$('.gate');if(g){
   let first=true;try{first=!sessionStorage.seen;sessionStorage.seen=1}catch(e){}
   if(first&&scrollY<50){H.classList.add('booting');setTimeout(()=>H.classList.remove('booting'),1400)}
   const d=first?.85:.05;
   const rise=(q,from,dur,del,st=0)=>(typeof q==='string'?$$(q,g):q).forEach((e,i)=>{const an=e.animate([from,{}],{duration:dur*1000,delay:(del+i*st)*1000,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'});off.push(()=>an.cancel())});
   // de lichten gaan aan: elke zaal licht op en daarna valt het glas ruitje voor ruitje in; de vorm van de deuren verandert niet
   $$('.door',g).forEach((x,i)=>{const s=d+i*.32;rise([$('.arch',x)],{opacity:0},.5,s-.1);rise([$('.arch>img',x)],{filter:'brightness(.05)'},1.3,s+.15);const gl=$$('.fan .glass>*',x);rise(gl,{opacity:0},.35,s+.35,.7/Math.max(1,gl.length));rise([$('.plaque',x)],{opacity:0,translate:'0 14px'},.6,s+.75)});rise(split($('h1',g)),{translate:'0 120%'},.8,d+.2,.05);rise('.gtext p',{opacity:0},.7,d+.8);
  }
  if($('.hstage')){gsap.from('.hstage .hp.on>img',{rotate:-120*sg,scale:.55,opacity:0,duration:1.3,ease:'power3.out',clearProps:'all'});gsap.from(split($('.htext h1')),{yPercent:115,duration:.85,ease:'power3.out',stagger:.07,delay:.1});gsap.from('.htext>:not(h1),.hth button',{opacity:0,y:18,duration:.6,stagger:.06,delay:.35,clearProps:'all'});gsap.fromTo('.hero .film',{yPercent:0,scale:1.06},{yPercent:9,scale:1.06,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})}
  $$('.castl .glow').forEach(x=>gsap.fromTo(x,{xPercent:-9*sg},{xPercent:12*sg,ease:'none',scrollTrigger:{trigger:x.closest('section'),start:'top bottom',end:'bottom top',scrub:1}}));
  $$('.map').forEach(m=>{gsap.from($('.pin',m),{y:-160,opacity:0,duration:.8,ease:'bounce.out',scrollTrigger:{trigger:m,start:'top 60%'},clearProps:'all'});gsap.from($(':scope>img',m),{scale:1.25,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:m,start:'top 85%'},clearProps:'all'})});
  $$('.ip,.gal li,.archimg').forEach((x,i)=>gsap.from(x,{clipPath:'inset(100% 0 0 0)',duration:1,ease:'power3.out',delay:i%3*.1,scrollTrigger:{trigger:x,start:'top 94%'},clearProps:'clipPath'}));
  // de jambiya komt uit de schede
  $$('.hang,.cj').forEach(h=>{const j=$$('.jh',h);if(j.length)gsap.fromTo(j,{y:0},{y:-74,ease:'none',scrollTrigger:{trigger:h,start:'top 62%',end:'top 12%',scrub:.6}})});
  $$('[data-count]').forEach(e=>{const end=+e.dataset.count,txt=e.textContent,o={v:0};gsap.to(o,{v:end,duration:1.5,ease:'power2.out',scrollTrigger:{trigger:e,start:'top 90%'},onUpdate:()=>e.textContent=txt.replace(/\d+/,Math.round(o.v)),onComplete:()=>e.textContent=txt})});
  // ramen: glas gaat stuk voor stuk aan
  $$('.cq .glass,.resgrid .glass').forEach(q=>gsap.from([...q.children],{opacity:0,scale:.2,transformOrigin:'50% 50%',duration:.5,ease:'back.out(2)',stagger:{amount:1.1,from:'center'},scrollTrigger:{trigger:q.closest('svg'),start:'top 88%'}}));
  $$('[data-par]').forEach(x=>gsap.fromTo(x,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:x.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
  $$('.form').forEach(x=>gsap.from(x,{y:70,rotateX:10,transformPerspective:900,duration:1,ease:'power3.out',scrollTrigger:{trigger:x,start:'top 92%'},clearProps:'all'}));
  // gerechtpagina: ingrediënten vliegen uit het bord
  if(orb){gsap.fromTo('.orbit i',{'--k':0,opacity:0},{'--k':1,opacity:1,duration:1.15,ease:'back.out(1.5)',stagger:.06,delay:.45});gsap.from('.dplate img',{rotate:-120,duration:1.5,ease:'power3.out',clearProps:'all'});gsap.from('.dtext>*',{opacity:0,x:-36*sg,duration:.7,ease:'power3.out',stagger:.06,delay:.15,clearProps:'all'});gsap.fromTo('.ghost',{xPercent:16*sg},{xPercent:-16*sg,ease:'none',scrollTrigger:{trigger:'.dhero',start:'top top',end:'bottom top',scrub:.6}});
   gsap.from('.meds span',{scale:0,rotate:-60,duration:.55,ease:'back.out(1.8)',stagger:.035,delay:.55,clearProps:'all'});gsap.from('.als li',{y:18,scale:.94,duration:.45,stagger:.035,scrollTrigger:{trigger:'.als',start:'top 88%'},clearProps:'all'})}
  // kaarten: het bord valt op zijn plek
  const cards=$$('.card .plate img');if(cards.length){gsap.set(cards,{scale:.6,rotate:-50,opacity:0});ScrollTrigger.batch(cards,{start:'top 99%',once:true,onEnter:b=>{const inV=b.filter(e=>e.getBoundingClientRect().bottom>0),up=b.filter(e=>!inV.includes(e));if(up.length)gsap.set(up,{clearProps:'all'});if(inV.length)gsap.to(inV,{scale:1,rotate:0,opacity:1,duration:.75,ease:'back.out(1.4)',stagger:.04,overwrite:true,clearProps:'all'})}})}
 });
 off.push(()=>cx.revert());
 if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
};
