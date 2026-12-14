/* Photo lightbox: any gallery photo inside a button.zoom opens larger, using its own alt text and caption. */
{
  const box=document.getElementById('lightbox'),big=box.querySelector('img'),cap=box.querySelector('figcaption');
  document.querySelectorAll('.zoom').forEach(b=>b.addEventListener('click',()=>{
    const img=b.querySelector('img');
    big.src=img.src;big.alt=img.alt;big.width=img.getAttribute('width');big.height=img.getAttribute('height');
    cap.replaceChildren(...b.closest('figure').querySelector('figcaption').cloneNode(true).childNodes);
    box.showModal();
  }));
  box.querySelector('.close').addEventListener('click',()=>box.close());
  box.addEventListener('click',e=>{if(e.target===box)box.close();});
}
