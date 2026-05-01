Object.assign(places, {
  galle: { name: 'Galle', category: 'Stories by the sea · South coast', image: 'assets/galle.jpg', description: 'Walk through the historic fort, discover quiet streets, and find a favourite spot to watch the sea. Galle brings the island’s heritage to the coast.', highlights: ['A walk through the historic fort', 'The lighthouse and coastal views', 'Small shops, cafés, and unhurried exploring'], style: 'culture' },
  udawalawe: { name: 'Udawalawe', category: 'The wilder side · National park', image: 'assets/elephant.jpg', description: 'Leave space for a different kind of encounter. Explore Udawalawe’s landscapes with a responsible guide, watching wildlife from a respectful distance.', highlights: ['Wildlife viewing with a responsible local guide', 'Open landscapes and quiet observation', 'Keeping a respectful distance from every animal'], style: 'wildlife' },
  tea: { name: 'Tea country', category: 'Fresh perspectives · Central highlands', image: 'assets/tea.jpg', description: 'Trade the coast for green hills, cool air, and a slower pace. Make Nuwara Eliya a starting point for discovering the island’s tea-growing highlands.', highlights: ['A stay in the central highlands', 'Green hillside views', 'Learning about Ceylon tea'], style: 'hills' }
});
routes.wildlife = [['Udawalawe', 'Arrange responsible wildlife viewing with a local guide.'], ['Ella', 'Spend time among the hills and green scenery.'], ['Mirissa', 'Slow down on the south coast before heading home.']];

// Pause automatic transitions whenever visitors interact with the carousel.
const hero = document.querySelector('.hero');
const slides = [...document.querySelectorAll('.hero-slide')];
const slideDots = [...document.querySelectorAll('[data-slide]')];
const slideshowToggle = document.querySelector('#slideshow-toggle');
let slideIndex = 0;
let slideshowPaused = reducedMotion;
let slideshowTimer;
function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => { slide.classList.toggle('current', i === slideIndex); slide.setAttribute('aria-hidden', String(i !== slideIndex)); });
  slideDots.forEach((dot, i) => { dot.classList.toggle('active', i === slideIndex); dot.setAttribute('aria-pressed', String(i === slideIndex)); });
  document.querySelector('#hero-location').textContent = slides[slideIndex].dataset.caption;
}
function stopSlideshow() { clearInterval(slideshowTimer); }
function startSlideshow() { stopSlideshow(); if (!slideshowPaused && !document.hidden) slideshowTimer = setInterval(() => showSlide(slideIndex + 1), 6500); }
function updateSlideshowToggle() { slideshowToggle.textContent = slideshowPaused ? 'Play' : 'Pause'; slideshowToggle.setAttribute('aria-label', slideshowPaused ? 'Play slideshow' : 'Pause slideshow'); }
slideDots.forEach(dot => dot.addEventListener('click', () => { showSlide(Number(dot.dataset.slide)); slideshowPaused = true; stopSlideshow(); updateSlideshowToggle(); }));
slideshowToggle.addEventListener('click', () => { slideshowPaused = !slideshowPaused; updateSlideshowToggle(); startSlideshow(); });
hero.addEventListener('mouseenter', stopSlideshow);
hero.addEventListener('mouseleave', startSlideshow);
hero.addEventListener('focusin', stopSlideshow);
hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) startSlideshow(); });
document.addEventListener('visibilitychange', () => document.hidden ? stopSlideshow() : startSlideshow());
updateSlideshowToggle(); startSlideshow();
document.querySelectorAll('[data-interest]').forEach(button => button.addEventListener('click', () => showPlanner(button.dataset.interest)));
const gallery = document.querySelector('.gallery-track');
function moveGallery(direction) { const width = gallery.querySelector('figure').getBoundingClientRect().width + parseFloat(getComputedStyle(gallery).gap); gallery.scrollBy({left: direction * width, behavior: reducedMotion ? 'instant' : 'smooth'}); }
document.querySelector('#gallery-prev').addEventListener('click', () => moveGallery(-1));
document.querySelector('#gallery-next').addEventListener('click', () => moveGallery(1));
gallery.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); moveGallery(e.key === 'ArrowRight' ? 1 : -1); } });
function updateGalleryControls() { document.querySelector('#gallery-prev').disabled = gallery.scrollLeft <= 2; document.querySelector('#gallery-next').disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2; }
gallery.addEventListener('scroll', updateGalleryControls, {passive: true});
window.addEventListener('resize', updateGalleryControls);
updateGalleryControls();
