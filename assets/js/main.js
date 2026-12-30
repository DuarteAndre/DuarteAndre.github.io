const toggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    let open = nav.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
