document.addEventListener('DOMContentLoaded',()=>{
 const gallery=document.querySelector('#gallery'),lightbox=document.querySelector('#lightbox');
 if(!gallery||!lightbox)return;
 const path=location.pathname.toLowerCase();
 const category=path.includes('astro')?'astrophotography':path.includes('photo')?'photography':'artwork';
 const link=document.createElement('a');link.textContent='Request a Print';link.className='lightbox-order-link';
 Object.assign(link.style,{position:'fixed',bottom:'4vh',left:'50%',transform:'translateX(-50%)',background:'#9a2626',color:'#fff',padding:'10px 18px',borderRadius:'8px',zIndex:'10001',textDecoration:'none'});
 link.style.display='none';document.body.append(link);
 gallery.querySelectorAll('img').forEach(img=>img.addEventListener('click',()=>{
  const file=decodeURIComponent(new URL(img.currentSrc||img.src,location.href).pathname.split('/').pop());
  link.href='commissions.html?category='+encodeURIComponent(category)+'&image='+encodeURIComponent(file);
  link.style.display='block';
 }));
 lightbox.addEventListener('click',e=>{if(e.target===lightbox)link.style.display='none';});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')link.style.display='none';});
});
