/* Fade page elements in gently as they scroll into view. Without JavaScript, or with reduced
   motion on, everything is simply visible. Anything already on screen at load is left alone. */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const io=new IntersectionObserver(entries=>{
    let n=0;
    entries.forEach(({target:el,isIntersecting,boundingClientRect:box})=>{
      if(!isIntersecting)return;
      io.unobserve(el);
      const delay=box.bottom>0?Math.min(n++,5)*90:0;
      el.style.transitionDelay=delay+'ms';
      el.classList.add('in');
      setTimeout(()=>{el.classList.remove('fade','in');el.style.transitionDelay='';},delay+1000);
    });
  },{rootMargin:'100000px 0px -8% 0px'}); /* the tall top margin also reveals anything a fast scroll or menu jump skips */
  document.querySelectorAll('section h2,#figs>div,#about p,#roles li,.shot,#history p,#history .btn,#aw li,#contact p,#enq>div').forEach(el=>{
    if(el.getBoundingClientRect().top<innerHeight)return;
    el.classList.add('fade');io.observe(el);
  });
}
