'use strict';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.header');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('open', open); });
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); menu.focus(); } });
window.matchMedia('(max-width:800px)').addEventListener('change', closeMenu);
document.querySelectorAll('.service-tabs button, .service-photo, .work, .contact-details > div, .map, .closing > *').forEach(element => element.classList.add('reveal'));
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.remove('pending'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => { element.classList.add('pending'); observer.observe(element); });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) { document.querySelectorAll('.pending').forEach(element => element.classList.remove('pending')); observer.disconnect(); } });
}
let framePending = false;
function updateScroll() { header.classList.toggle('compact', window.scrollY > 60); const offset = !reducedMotion.matches && window.innerWidth >= 1000 ? Math.min(window.scrollY * .14, 85) : 0; document.querySelector('.hero-photo').style.setProperty('--parallax', `${offset}px`); const available = document.documentElement.scrollHeight - window.innerHeight; document.querySelector('.reading-progress').style.transform = `scaleX(${available > 0 ? Math.min(window.scrollY / available, 1) : 0})`; framePending = false; }
window.addEventListener('scroll', () => { if (!framePending) { framePending = true; requestAnimationFrame(updateScroll); } }, { passive: true });
window.addEventListener('resize', updateScroll); updateScroll();
const photoDialog = document.querySelector('#photo-dialog');
document.querySelectorAll('.photo-open').forEach(button => button.addEventListener('click', () => { const image = document.querySelector('#expanded-photo'); image.src = button.dataset.image; image.alt = button.dataset.caption; document.querySelector('#photo-caption').textContent = button.dataset.caption; photoDialog.showModal(); }));
document.querySelectorAll('dialog').forEach(dialog => { dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close()); dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } }); });
document.querySelector('#privacy-open').addEventListener('click', () => document.querySelector('#privacy-dialog').showModal());
document.querySelector('#load-map').addEventListener('click', () => { const frame = document.createElement('iframe'); frame.title = 'Localização do Studio Francy Aires no Google Maps'; frame.src = 'https://www.google.com/maps?q=Studio+Francy+Aires+Travessa+Curuz%C3%BA+2342+Bel%C3%A9m&output=embed'; frame.referrerPolicy = 'no-referrer'; frame.setAttribute('allowfullscreen', ''); document.querySelector('#map').replaceChildren(frame); });

const motionToggle = document.querySelector('.motion-toggle');
motionToggle.addEventListener('click', () => {
  const paused = document.body.classList.toggle('motion-paused');
  motionToggle.setAttribute('aria-pressed', String(paused));
  motionToggle.textContent = paused ? 'Retomar movimento' : 'Pausar movimento';
});
const serviceContent = {
  cor: ['MECHAS E COLORIMETRIA', 'Loiros, cobres e morena iluminada.', 'Conte qual cor você tem em mente e como está seu cabelo hoje. Envie uma referência para conversar sobre as possibilidades antes de agendar.', 'Conversar sobre a cor'],
  cortes: ['CORTES E FINALIZAÇÃO', 'Do long bob ao corte em camadas.', 'Curto, médio ou longo: veja os cortes na galeria e leve suas referências. Converse com a Francy sobre o comprimento, o acabamento e a sua rotina.', 'Conversar sobre meu corte'],
  cuidados: ['TERAPIA E TRATAMENTOS CAPILARES', 'O cuidado começa pela avaliação.', 'Terapia capilar, reconstrução e selagem fazem parte dos atendimentos do studio. Conte o histórico do seu cabelo para consultar o atendimento indicado.', 'Consultar um tratamento'],
  beleza: ['MAQUIAGEM, PENTEADOS E FORMATURAS', 'Pronta para celebrar.', 'Produção para formandos, maquiagem e penteados. Compartilhe suas referências, a data e o horário do evento para combinar seu atendimento.', 'Consultar minha produção'],
  unhas: ['MANICURE E PEDICURE', 'Seu estilo, até nas pontas.', 'Alongamento de unhas em gel, blindagem, esmaltação em gel, postiça realista e unhas normais. Para os pés, consulte também o spa dos pés e a pedicure.', 'Agendar manicure e pedicure']
};
const serviceImages = {
  cor: ['mechas-loiras.webp', 'Mechas loiras em cabelo na altura dos ombros'],
  cortes: ['bob.webp', 'Corte long bob do Studio Francy Aires'],
  cuidados: ['terapia-capilar.webp', 'Tratamento capilar durante atendimento no lavatório'],
  beleza: ['producao-formandos.webp', 'Produção de maquiagem e cabelo para formatura'],
  unhas: ['alongamento-gel.webp', 'Alongamento em gel com esmalte rosa e brilho']
};
const serviceTabs = [...document.querySelectorAll('[data-service]')];
function selectService(tab) {
  serviceTabs.forEach(item => { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; });
  const content = serviceContent[tab.dataset.service];
  const [source, description] = serviceImages[tab.dataset.service];
  const serviceImage = document.querySelector('#service-image');
  serviceImage.src = source;
  serviceImage.alt = description;
  document.querySelector('#service-image-caption').textContent = tab.querySelector('span').textContent;
  ['service-kicker', 'service-title', 'service-description', 'service-cta'].forEach((id, index) => { document.getElementById(id).textContent = content[index]; });
  document.querySelector('#service-cta').href = 'https://wa.me/5591983427660?text=' + encodeURIComponent('Olá! Gostaria de saber mais sobre ' + tab.querySelector('span').textContent + ' no Studio Francy Aires.');
  const panel = document.querySelector('#service-panel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.classList.remove('switching');
  requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('switching')));
}
serviceTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectService(tab));
  tab.addEventListener('keydown', event => {
    let target;
    if (event.key === 'ArrowRight') target = (index + 1) % serviceTabs.length;
    if (event.key === 'ArrowLeft') target = (index + serviceTabs.length - 1) % serviceTabs.length;
    if (event.key === 'Home') target = 0;
    if (event.key === 'End') target = serviceTabs.length - 1;
    if (target !== undefined) { event.preventDefault(); serviceTabs[target].focus(); selectService(serviceTabs[target]); }
  });
});
const gallery = document.querySelector('.gallery');
const galleryPrevious = document.querySelector('#gallery-prev');
const galleryNext = document.querySelector('#gallery-next');
function updateGalleryControls() {
  galleryPrevious.disabled = gallery.scrollLeft < 5;
  galleryNext.disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 5;
}
function moveGallery(direction) {
  const card = gallery.querySelector('.work:not([hidden])');
  if (card) gallery.scrollBy({ left: direction * (card.getBoundingClientRect().width + parseFloat(getComputedStyle(gallery).gap)), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}
galleryPrevious.addEventListener('click', () => moveGallery(-1));
galleryNext.addEventListener('click', () => moveGallery(1));
gallery.addEventListener('scroll', updateGalleryControls, { passive: true });
window.addEventListener('resize', updateGalleryControls);
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  let count = 0;
  gallery.querySelectorAll('.work').forEach(card => { const visible = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter; card.hidden = !visible; card.classList.toggle('filtered-in', visible); if (visible) count++; });
  gallery.scrollLeft = 0;
  document.querySelector('#gallery-status').textContent = `${count} ${count === 1 ? 'trabalho para explorar' : 'trabalhos para explorar'}`;
  updateGalleryControls();
}));
updateGalleryControls();

// Os números acompanham as fotos reais disponíveis em cada categoria.
document.querySelectorAll('[data-filter]').forEach(button => {
  const count = [...gallery.querySelectorAll('.work')].filter(card => button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter).length;
  const badge = document.createElement('span');
  badge.className = 'filter-count';
  badge.setAttribute('aria-hidden', 'true');
  badge.textContent = String(count).padStart(2, '0');
  button.append(badge);
});
document.querySelectorAll('.service-list details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) document.querySelectorAll('.service-list details').forEach(other => { if (other !== detail) other.open = false; });
  });
});
