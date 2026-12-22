(() => {
  const gallery = document.querySelector('.edu-photos');
  const viewer = gallery?.querySelector('dialog');
  if (!viewer?.showModal) return;
  const photos = [...gallery.querySelectorAll('.edu-enlarge')];
  let current = 0;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    const image = link.querySelector('img').cloneNode();
    image.loading = 'eager';
    viewer.querySelector('figure').replaceChildren(image, link.nextElementSibling.cloneNode(true));
    viewer.querySelector('form span').textContent = (current + 1) + ' / ' + photos.length;
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
  }
  photos.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
    });
  });
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
