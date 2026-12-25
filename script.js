// Imagens abaixo da dobra carregam sob demanda (hero já vem no HTML).
const CHUNKS={"mapa-01.jpg":"assets-lazy-1.js","passo-01.jpg":"assets-lazy-1.js","painel-redondo.jpg":"assets-lazy-1.js","delivery.jpg":"assets-lazy-1.js","parede.jpg":"assets-lazy-1.js","orbis.jpg":"assets-lazy-2.js","arvore-mapa.jpg":"assets-lazy-2.js","flor.jpg":"assets-lazy-2.js","uso-celular.jpg":"assets-lazy-2.js","bonus-stack.jpg":"assets-lazy-2.js","bonus-01.jpg":"assets-lazy-3.js","bonus-02.jpg":"assets-lazy-3.js","bonus-03.jpg":"assets-lazy-3.js","bonus-04.jpg":"assets-lazy-3.js","bonus-05.jpg":"assets-lazy-3.js","bonus-06.jpg":"assets-lazy-4.js","principal-01-capa.jpg":"assets-lazy-4.js","downsell-01-capa.jpg":"assets-lazy-4.js"};
const loaded={};
function loadChunk(file){if(!loaded[file]){loaded[file]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=file;s.onload=res;s.onerror=rej;document.head.appendChild(s);});}return loaded[file];}
async function fill(img){const key=img.dataset.image;if(!key)return;try{await loadChunk(CHUNKS[key]);const src=window.SITE_IMAGES&&window.SITE_IMAGES[key];if(src){img.src=src;img.removeAttribute('data-image');}}catch(e){}}
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);fill(e.target);}});},{rootMargin:'700px 0px'}):null;
document.querySelectorAll('img[data-image]').forEach(img=>io?io.observe(img):fill(img));
const carousel=document.getElementById('carousel');
document.getElementById('nextBtn')?.addEventListener('click',()=>carousel.scrollBy({left:360,behavior:'smooth'}));
const box=document.getElementById('lightbox'),boxImg=box.querySelector('img');
document.querySelectorAll('.carousel img').forEach(img=>img.addEventListener('click',async()=>{await fill(img);if(img.src){boxImg.src=img.src;box.hidden=false;}}));
box.addEventListener('click',()=>{box.hidden=true;boxImg.removeAttribute('src');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')box.hidden=true;});
