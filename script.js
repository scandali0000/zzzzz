
/* =====================================
   SHOW ALL / HIDE
===================================== */

const extraGallery = document.getElementById('extraGallery');

const showAll = document.getElementById('showAll');

const hideAll = document.getElementById('hideAll');


showAll.addEventListener('click', () => {

    extraGallery.classList.add('visible');

    showAll.hidden = true;

    hideAll.hidden = false;

});


hideAll.addEventListener('click', () => {

    extraGallery.classList.remove('visible');

    showAll.hidden = false;

    hideAll.hidden = true;

    document.getElementById('gallery').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

});


/* =====================================
   PHOTO VIEWER
===================================== */

const viewer = document.getElementById('viewer');

const viewerImage = document.getElementById('viewerImage');

const viewerCounter = document.getElementById('viewerCounter');

const viewerClose = document.getElementById('viewerClose');

const viewerPrev = document.getElementById('viewerPrev');

const viewerNext = document.getElementById('viewerNext');


let currentIndex = 0;

let allPhotos = [];


/* GET UNIQUE PHOTOS */

function collectPhotos() {

    const images = Array.from(

        document.querySelectorAll(
            '.hero img, .gallery-section img, .about-image img, .photo-track img'
        )

    );

    const seen = new Set();

    allPhotos = images.filter(img => {

        const source = img.currentSrc || img.src;

        if (!source || seen.has(source)) return false;

        seen.add(source);

        return true;

    });

}


/* OPEN VIEWER */

function openViewer(image) {

    collectPhotos();

    const source = image.currentSrc || image.src;

    currentIndex = allPhotos.findIndex(img =>
        (img.currentSrc || img.src) === source
    );

    if (currentIndex === -1) return;

    updateViewer();

    viewer.classList.add('active');

    document.body.style.overflow = 'hidden';

}


/* UPDATE IMAGE */

function updateViewer() {

    const image = allPhotos[currentIndex];

    viewerImage.src = image.currentSrc || image.src;

    viewerCounter.textContent =
        (currentIndex + 1) + ' / ' + allPhotos.length;

}


/* CLOSE VIEWER */

function closeViewer() {

    viewer.classList.remove('active');

    document.body.style.overflow = '';

}


/* NEXT IMAGE */

function nextPhoto() {

    currentIndex = (currentIndex + 1) % allPhotos.length;

    updateViewer();

}


/* PREVIOUS IMAGE */

function prevPhoto() {

    currentIndex =
        (currentIndex - 1 + allPhotos.length) % allPhotos.length;

    updateViewer();

}


/* CLICK ON PHOTO */

document.addEventListener('click', (e) => {

    const image = e.target.closest(
        '.hero img, .gallery-section img, .about-image img, .photo-track img'
    );

    if (image) {

        openViewer(image);

    }

});


/* VIEWER CONTROLS */

viewerClose.addEventListener('click', closeViewer);

viewerNext.addEventListener('click', nextPhoto);

viewerPrev.addEventListener('click', prevPhoto);


/* CLICK OUTSIDE */

viewer.addEventListener('click', (e) => {

    if (e.target === viewer) {

        closeViewer();

    }

});


/* KEYBOARD */

document.addEventListener('keydown', (e) => {

    if (!viewer.classList.contains('active')) return;

    if (e.key === 'Escape') closeViewer();

    if (e.key === 'ArrowRight') nextPhoto();

    if (e.key === 'ArrowLeft') prevPhoto();

});


/* MOBILE SWIPE */

let touchStart = 0;

viewer.addEventListener('touchstart', (e) => {

    touchStart = e.touches[0].clientX;

}, { passive: true });


viewer.addEventListener('touchend', (e) => {

    const difference =
        e.changedTouches[0].clientX - touchStart;

    if (Math.abs(difference) < 50) return;

    if (difference < 0) nextPhoto();

    else prevPhoto();

}, { passive: true });


/* LINKS */
