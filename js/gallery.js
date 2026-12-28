// Opens a clicked photo in a large view. Without JavaScript the link just opens the image.
const view = document.querySelector('.photo-view');
const largePhoto = view.querySelector('img');

document.querySelector('.gallery').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    largePhoto.src = link.href;
    largePhoto.alt = link.querySelector('img').alt;
    view.showModal();
});

// A click anywhere closes it again, and so does Escape.
view.addEventListener('click', () => view.close());
