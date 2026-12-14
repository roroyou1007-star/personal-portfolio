const button = document.querySelector('.menu-button');
const nav = document.querySelector('.nav nav');
button.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', open);
  button.textContent = open ? 'CLOSE' : 'MENU';
});
document.querySelectorAll('.nav nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); button.setAttribute('aria-expanded', false); button.textContent = 'MENU';
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('revealed');
}), { threshold: .12 });
document.querySelectorAll('.project, .about > div').forEach(el => observer.observe(el));
