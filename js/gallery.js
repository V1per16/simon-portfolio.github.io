// Opens a clicked photo in a large view. Without JavaScript the link just opens the image.
const links = [...document.querySelectorAll('.gallery a')];
const view = document.querySelector('.photo-view');
const largePhoto = view.querySelector('img');
let current = 0;

// After the last photo comes the first one again.
const wrap = index => (index + links.length) % links.length;

function show(index) {
    current = wrap(index);
    largePhoto.src = links[current].href;
    largePhoto.alt = links[current].querySelector('img').alt;
    // Load the neighbours already, so that switching is instant.
    for (const step of [-1, 1]) new Image().src = links[wrap(current + step)].href;
}

links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    view.showModal();
}));

view.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
});

// The arrows switch the photo, a click anywhere else closes the view. Escape closes it too.
view.addEventListener('click', event => {
    if (event.target.closest('.photo-prev')) show(current - 1);
    else if (event.target.closest('.photo-next')) show(current + 1);
    else view.close();
});
