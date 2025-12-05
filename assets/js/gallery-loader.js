// gallery-loader.js — Load images from json 2.json and render gallery
document.addEventListener('DOMContentLoaded', async () => {
  const galleryContainer = document.getElementById('dynamicGallery');
  if(!galleryContainer) return;

  try {
    const path = encodeURI('json 2.json');
    const response = await fetch(path);
    if(!response.ok) throw new Error('HTTP ' + response.status);
    const imageUrls = await response.json();

    if(!Array.isArray(imageUrls) || imageUrls.length === 0){
      galleryContainer.innerHTML = '<p class="text-slate-400">No hay imágenes en el JSON.</p>';
      return;
    }

    imageUrls.forEach((url, index) => {
      const card = document.createElement('article');
      card.className = 'glass rounded-2xl overflow-hidden shadow-lg reveal cursor-pointer';
      card.innerHTML = `
        <img src="${url}" alt="Imagen de galería ${index + 1}" loading="lazy" class="w-full h-56 object-cover" />
        <div class="p-4">
          <div class="font-semibold">Imagen ${index + 1}</div>
          <div class="text-sm text-slate-400">Proyecto</div>
        </div>
      `;
      card.addEventListener('click', ()=> window.open(url, '_blank'));
      galleryContainer.appendChild(card);
    });

  } catch(e){
    console.error('Error loading gallery:', e);
    galleryContainer.innerHTML = '<p class="text-slate-400">Error al cargar la galería.</p>';
  }
});
