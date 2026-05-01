document.documentElement.classList.add('js');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); navigation.classList.toggle('open', open); });
navigation.querySelectorAll('a,button').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(el => { el.classList.toggle('active', el === button); el.setAttribute('aria-pressed', String(el === button)); });
  let count = 0;
  document.querySelectorAll('[data-category]').forEach(card => {
    const show = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
    card.hidden = !show;
    card.classList.remove('filter-enter');
    if (show) { count++; card.classList.add('visible'); if (!reducedMotion) { void card.offsetWidth; card.classList.add('filter-enter'); } }
  });
  document.querySelector('#filter-status').textContent = `${count} ${count === 1 ? 'destination' : 'destinations'} shown`;
}));

const places = {
  sigiriya: { name: 'Sigiriya', category: 'Ancient wonders · Cultural heartland', image: 'assets/hero.jpg', description: 'An ancient rock fortress rising above a sea of green. Explore the stories of Sri Lanka’s cultural heartland, then linger over the views.', highlights: ['The rock fortress and its historic gardens', 'The surrounding cultural heartland', 'A slow afternoon in the countryside'], style: 'culture' },
  ella: { name: 'Ella', category: 'The slow life · Hill country', image: 'assets/ella.jpg', description: 'A hill-country escape filled with green valleys, winding railway lines, and trails that invite you to take your time.', highlights: ['Views of Nine Arches Bridge', 'A walk to Little Adam’s Peak', 'Tea, fresh air, and a scenic railway journey'], style: 'hills' },
  mirissa: { name: 'Mirissa', category: 'Salt in the air · South coast', image: 'assets/mirissa.jpg', description: 'A south-coast pause with palm-lined shores and ocean views. Spend less time watching the clock and more time finding your favourite spot by the water.', highlights: ['A quiet morning by the beach', 'Views along the palm-lined coast', 'Fresh coconuts and a sunset stroll'], style: 'coast' }
};
const placeDialog = document.querySelector('#place-dialog');
const planDialog = document.querySelector('#plan-dialog');
let selectedPlace = null;
function openDialog(dialog) { dialog.showModal(); document.body.classList.add('modal-open'); }
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open'); });
  dialog.addEventListener('click', e => { const rect = dialog.getBoundingClientRect(); if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close(); });
});
placeDialog.setAttribute('aria-labelledby', 'place-title');
planDialog.setAttribute('aria-label', 'Sri Lanka trip planner');
document.querySelectorAll('[data-place]').forEach(button => button.addEventListener('click', () => {
  selectedPlace = places[button.dataset.place];
  document.querySelector('#place-title').textContent = selectedPlace.name;
  document.querySelector('#place-category').textContent = selectedPlace.category;
  document.querySelector('#place-description').textContent = selectedPlace.description;
  const image = document.querySelector('#place-image'); image.src = selectedPlace.image; image.alt = button.querySelector('img').alt;
  document.querySelector('#place-highlights').replaceChildren(...selectedPlace.highlights.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  openDialog(placeDialog);
}));
const form = document.querySelector('#plan-form');
const result = document.querySelector('#plan-result');
function showPlanner(style = 'all') { document.querySelector('#trip-style').value = style; form.hidden = false; result.hidden = true; openDialog(planDialog); }
document.querySelectorAll('[data-plan]').forEach(button => button.addEventListener('click', () => showPlanner()));
document.querySelector('#plan-place').addEventListener('click', () => { const style = selectedPlace.style; placeDialog.close(); showPlanner(style); });
const routes = {
  all: [['Sigiriya', 'Explore the rock fortress and cultural heartland.'], ['Ella', 'Slow down among the hills, tea country, and scenic views.'], ['Mirissa', 'Finish by the ocean, with room for a beach day.']],
  culture: [['Sigiriya', 'Discover the rock fortress and its historic gardens.'], ['Kandy', 'Explore the city’s heritage and lakeside setting.'], ['Galle', 'Wander the historic fort and coastal streets.']],
  hills: [['Kandy', 'Begin with a gentle introduction to the hill country.'], ['Nuwara Eliya', 'Make time for tea country and cool hill air.'], ['Ella', 'Enjoy scenic walks and views of Nine Arches Bridge.']],
  coast: [['Galle', 'Ease into the coast with a walk around the historic fort.'], ['Weligama', 'Leave a few days open for beach time.'], ['Mirissa', 'End with palm-lined shores and ocean views.']]
};
let planText = '';
form.addEventListener('submit', e => {
  e.preventDefault();
  const days = Number(document.querySelector('#trip-days').value);
  const style = document.querySelector('#trip-style').value;
  const itinerary = document.querySelector('#itinerary');
  const base = Math.floor(days / 3); const remainder = days % 3; let currentDay = 1;
  const lines = routes[style].map(([name, description], index) => {
    const allocated = base + (index < remainder ? 1 : 0); const lastDay = currentDay + allocated - 1;
    const label = currentDay === lastDay ? `Day ${currentDay}` : `Days ${currentDay}–${lastDay}`;
    currentDay = lastDay + 1;
    return `${label} · ${name}: ${description}`;
  });
  document.querySelector('#plan-result-title').textContent = `${days} days, a world of possibility.`;
  itinerary.replaceChildren(...lines.map(line => { const li = document.createElement('li'); li.textContent = line; return li; }));
  planText = `MY CEYLON ESCAPE — ${days} DAYS\n\n${lines.join('\n\n')}\n\nThis is a suggested route for inspiration. Allow for transfers, check current conditions, and arrange transport and accommodation separately.\n\nDestination reference: https://www.sltda.gov.lk/index.php/en/tourist-attractions\n`;
  form.hidden = true; result.hidden = false; result.setAttribute('tabindex', '-1'); result.focus();
});
document.querySelector('#edit-plan').addEventListener('click', () => { result.hidden = true; form.hidden = false; document.querySelector('#trip-days').focus(); });
document.querySelector('#download-plan').addEventListener('click', () => { const url = URL.createObjectURL(new Blob([planText], {type: 'text/plain;charset=utf-8'})); const a = document.createElement('a'); a.href = url; a.download = 'my-sri-lanka-escape.txt'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); });
document.querySelector('#year').textContent = new Date().getFullYear();
