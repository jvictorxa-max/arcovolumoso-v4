// Carrossel e lightbox (imagens reais em assets/, lazy nativo do navegador).
const carousel=document.getElementById('carousel');
document.getElementById('nextBtn')?.addEventListener('click',()=>carousel.scrollBy({left:360,behavior:'smooth'}));
const box=document.getElementById('lightbox'),boxImg=box.querySelector('img');
document.querySelectorAll('.carousel img').forEach(img=>img.addEventListener('click',()=>{boxImg.src=img.currentSrc||img.src;box.hidden=false;}));
box.addEventListener('click',()=>{box.hidden=true;boxImg.removeAttribute('src');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')box.hidden=true;});
