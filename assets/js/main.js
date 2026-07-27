const nav=document.querySelector('.nav');
const menu=document.querySelector('.menu-btn');
menu?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  document.body.classList.toggle('menu-open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{
  nav?.classList.remove('open');
  document.body.classList.remove('menu-open');
  if(menu){menu.setAttribute('aria-expanded','false');menu.textContent='☰';}
}));

const io='IntersectionObserver' in window
  ? new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }),{threshold:.1})
  : null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));

document.querySelectorAll('[data-quick-form]').forEach(form=>form.addEventListener('submit',e=>{
  e.preventDefault();
  const service=form.querySelector('[name="leistung"]')?.value||'Anfrage';
  location.href='kontakt.html?leistung='+encodeURIComponent(service);
}));
const q=new URLSearchParams(location.search).get('leistung');
if(q){
  const s=document.querySelector('select[name="leistung"]');
  if(s)s.value=q;
}

const faqBand=document.querySelector('#faq-band');
if(faqBand && 'IntersectionObserver' in window){
  const faqObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>faqBand.classList.toggle('is-dark',entry.isIntersecting));
  },{threshold:.35});
  faqObserver.observe(faqBand);
}

const cityTitle=document.querySelector('#regionCity');
const cityArea=document.querySelector('#regionArea');
const cityNote=document.querySelector('#regionNote');
const dots=[...document.querySelectorAll('.network-dot')];
const chips=[...document.querySelectorAll('.town-chip')];

function setRegion(el){
  if(!el||!cityTitle||!cityArea||!cityNote)return;
  const {city,area,note}=el.dataset;
  cityTitle.textContent=city||'';
  cityArea.innerHTML=area?`<strong>${area}</strong>`:'';
  cityNote.textContent=note||'';
  dots.forEach(dot=>dot.classList.toggle('is-active',dot.dataset.city===city));
  chips.forEach(chip=>chip.classList.toggle('is-active',chip.dataset.city===city));
}

dots.forEach(dot=>['mouseenter','focus','click'].forEach(evt=>dot.addEventListener(evt,()=>setRegion(dot))));
chips.forEach(chip=>['mouseenter','focus','click'].forEach(evt=>chip.addEventListener(evt,()=>setRegion(chip))));
