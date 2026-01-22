// Smooth scroll and active nav highlight
const navLinks = Array.from(document.querySelectorAll('.nav a'));

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    if (link.hash) {
      e.preventDefault();
      document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const sections = navLinks
  .map((link) => document.querySelector(link.hash))
  .filter(Boolean);

const setActive = () => {
  const scrollPos = window.scrollY + 120;
  let current = null;
  sections.forEach((sec) => {
    if (sec.offsetTop <= scrollPos) {
      current = sec.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.hash === `#${current}`);
  });
};

window.addEventListener('scroll', setActive);
setActive();

// Newsletter placeholder (no backend)
const form = document.querySelector('.newsletter');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (email.length < 5 || !email.includes('@')) {
    alert('Insira um e-mail válido para receber avisos oficiais.');
    return;
  }
  form.reset();
  alert('Inscrição registrada! Adicione Bilibili, Tencent Video e iQiyi aos seus favoritos.');
});
