// Clicking a portfolio card shows it larger
const lightbox = document.getElementById("lightbox");
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    lightbox.querySelector("h3").textContent = card.dataset.title;
    lightbox.querySelector("img").src = img.src;
    lightbox.querySelector("img").alt = img.alt;
    lightbox.showModal();
  });
});
// looping slideshow on about page 
(function () {
  const show = document.querySelector('.slideshow');
  if (!show) return;
  const slides = show.querySelectorAll('.slide');
  const dots = show.querySelectorAll('.dot');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer;

  function go(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
    dots.forEach((d, i) => d.setAttribute('aria-current', i === current));
  }
  function stop() { clearInterval(timer); }
  function start() {
    stop();
    if (!still) timer = setInterval(() => go(current + 1), 4000); // 4 seconds per photo
  }

  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  show.addEventListener('mouseenter', stop);
  show.addEventListener('mouseleave', start);
  show.addEventListener('focusin', stop);
  show.addEventListener('focusout', start);
  start();
})();

const CONTACT_EMAIL = "cedar.tierney1@gmail.com";
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open", !expanded);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("open");
    });
  });
}

document.querySelectorAll(".work-btn[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.open);
    if (target && typeof target.showModal === "function") {
      target.showModal();
    } else {
      window.location.href = "contact.html";
    }
  });
});
