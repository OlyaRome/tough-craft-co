/* Tough Craft Co — interactions */
/* ===== year ===== */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ===== nav scroll state + mobile bar ===== */
const nav = document.getElementById('nav');
const bar = document.getElementById('bar');
const hero = document.getElementById('hero');
function onScroll(){
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > window.innerHeight * 0.7);
  bar.classList.toggle('show', y > window.innerHeight * 0.8);
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

/* ===== hero staged reveal ===== */
requestAnimationFrame(()=>hero.classList.add('in'));

/* ===== mobile menu ===== */
const menu = document.getElementById('menu');
const toggle = document.getElementById('navToggle');
function openMenu(){menu.classList.add('open');toggle.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';}
function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');document.body.style.overflow='';}
toggle.addEventListener('click', openMenu);
document.getElementById('menuClose').addEventListener('click', closeMenu);
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeMenu(); });

/* ===== scroll reveals ===== */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
}, {threshold:0.16, rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ===== parallax (respects reduced-motion) ===== */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const parallaxEls = [...document.querySelectorAll('[data-parallax]')];
if(!reduce && parallaxEls.length){
  let ticking = false;
  function frame(){
    parallaxEls.forEach(el=>{
      const r = el.getBoundingClientRect();
      const speed = parseFloat(el.dataset.parallax);
      const offset = (r.top + r.height/2 - window.innerHeight/2) * -speed;
      el.style.transform = `translateY(${offset.toFixed(1)}px)`;
    });
    ticking = false;
  }
  window.addEventListener('scroll', ()=>{ if(!ticking){ requestAnimationFrame(frame); ticking = true; } }, {passive:true});
  frame();
}

/* ===== reviews crossfade ===== */
(function(){
  const quotes = [...document.querySelectorAll('#revStage .quote')];
  const btns = [...document.querySelectorAll('#revProg button')];
  let i = 0, timer;
  function show(n){
    quotes[i].classList.remove('active'); btns[i].classList.remove('active');
    i = (n+quotes.length)%quotes.length;
    quotes[i].classList.add('active');
    // restart progress fill
    const b = btns[i]; b.classList.remove('active'); void b.offsetWidth; b.classList.add('active');
  }
  function next(){ show(i+1); }
  function start(){ if(reduce) return; timer = setInterval(next, 6000); btns[0].classList.add('active'); }
  btns.forEach((b,n)=>b.addEventListener('click', ()=>{ clearInterval(timer); show(n); if(!reduce) timer=setInterval(next,6000); }));
  start();
})();

/* ===== contact form: validate + success in place ===== */
(function(){
  const form = document.getElementById('leadForm');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function setError(field, on){ field.classList.toggle('error', on); }
  form.addEventListener('submit', function(e){
    e.preventDefault();
    let ok = true;
    const name = document.getElementById('f-name'),
          phone = document.getElementById('f-phone'),
          email = document.getElementById('f-email'),
          type = document.getElementById('f-type');
    [ [name, !!name.value.trim()], [phone, phone.value.trim().length>=7], [email, emailRe.test(email.value.trim())], [type, !!type.value] ]
      .forEach(([el, valid])=>{ setError(el.closest('.field'), !valid); if(!valid) ok=false; });
    if(!ok){ form.querySelector('.field.error input, .field.error select')?.focus(); return; }

    /* ---- WIRE UP HERE ----
       Send `new FormData(form)` to your backend or email service, e.g.:
       fetch('/api/lead', {method:'POST', body:new FormData(form)}) ...
       For now we resolve to the thank-you state in place. */
    document.getElementById('formWrap').style.display='none';
    document.getElementById('thanks').classList.add('show');
    document.getElementById('thanks').scrollIntoView({behavior:'smooth', block:'center'});
  });
  // clear error as user types
  form.querySelectorAll('input,select,textarea').forEach(el=>{
    el.addEventListener('input', ()=> el.closest('.field').classList.remove('error'));
  });
})();
