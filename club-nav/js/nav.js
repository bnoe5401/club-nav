// ==========================================================
// Club Site: nav.js (shared by all three pages)
// Follow the slides. Write your code under each task comment.
// ==========================================================

// ---------- Provided: the phone menu you built in the Spring Hackathon ----------
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});


// P3: Open and close the "More" dropdown

const subToggles = document.querySelectorAll('.sub-toggle');

subToggles.forEach((subToggle) => {
  subToggle.addEventListener('click', (event) => {
    event.preventDefault();
    const subMenu = event.currentTarget.nextElementSibling;
    const isOpen = subMenu.classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', isOpen);
  });
});

// S1 (stretch): Press Escape to close the menus

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const openMenus = document.querySelectorAll('.submenu.open');
    openMenus.forEach((menu) => {
      menu.classList.remove('open');
    });
  }
});
