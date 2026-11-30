'use strict';
(() => {
  const qualify = (img) => {
    const figure = img.parentElement;
    if (!figure?.matches('.gallery > figure.photo') ||
        !img.naturalWidth || !img.naturalHeight) return;
    figure.dataset.photoShape = img.naturalHeight > img.naturalWidth ? 'portrait' : 'landscape';
  };
  for (const img of document.querySelectorAll('.gallery > .photo > img')) qualify(img);
  // Use capture so images inserted by a new Portfolio Manager release are covered too.
  document.addEventListener('load', (event) => {
    if (event.target instanceof HTMLImageElement) qualify(event.target);
  }, true);
})();
