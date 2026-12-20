const menu = document.querySelector('.menu');
const openButtons = document.querySelectorAll('.menu-button');
const closeButton = document.querySelector('.menu-close');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  openButtons.forEach(button => button.setAttribute('aria-expanded', String(open)));
  document.body.style.overflow = open ? 'hidden' : '';
}

openButtons.forEach(button => button.addEventListener('click', () => setMenu(true)));
closeButton.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setMenu(false);
});

document.querySelector('.contact-grid form').addEventListener('submit', event => {
  event.preventDefault();
});
