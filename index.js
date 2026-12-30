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

// Replace these sample values with your real 2026 numbers.
(function () {
  const population = 12266, students = 2400, planned = 12, executed = 12, sites = 6;
  const designTypes = [["Flyers", 11], ["Social posts", 13], ["Merchandise", 9], ["Other", 8]];
  const publications = ["The Nevada Sagebrush", "The Hitchcock Project", "Reynold's Sandbox"];
  const skills = [
    ["Event planning", 92, "Example: ran events from moodboard to teardown."],
    ["Graphic design", 88, "Example: made flyers, collages and merchandise."],
    ["Marketing", 80, "Example: promoted events on campus and online."],
    ["Team leadership", 76, "Example: coordinated volunteers and deadlines."],
    ["Communication", 72, "Example: worked with vendors and campus partners."]
  ];

  const root = document.querySelector(".hl");
  if (!root) return;
  const $ = id => document.getElementById("hl-" + id);
  const fmt = n => Math.round(n).toLocaleString("en-US");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const designs = designTypes.reduce((t, d) => t + d[1], 0);
  const top = Math.max(...designTypes.map(d => d[1]), 1);
  const reach = students / population * 100;
  const rate = executed / planned * 100;

  function add(parent, tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    parent.append(el);
    return el;
  }
  const bars = [];
  function row(parent, tag, label, value, width) {
    const r = add(parent, tag, "hl-row");
    add(r, "span", "", label);
    bars.push([add(add(r, "span", "hl-bar"), "i"), width]);
    add(r, "span", "", value);
    return r;
  }

  $("reachSub").textContent = fmt(students) + " of " + fmt(population) + " students";
  $("eventsSub").textContent = "of " + planned + " planned in 2026";
  bars.push([$("reachBar"), reach], [$("eventsBar"), rate]);
  for (let i = 0; i < sites; i++) add($("pins"), "i");
  designTypes.forEach(([n, v]) => row($("types"), "div", n, v, v / top * 100));
  publications.forEach(n => add($("pubList"), "li", "", n));
  skills.forEach(([n, score, info]) => {
    const b = row($("skills"), "button", n, score, score);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => {
      $("skills").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      $("skillInfo").textContent = info;
    };
  });

  function count(id, to, suffix, decimals) {
    const start = performance.now();
    (function frame(now) {
      const p = still ? 1 : Math.min(1, Math.max(0, (now - start) / 900));
      const v = to * (1 - Math.pow(1 - p, 3));
      $(id).textContent = (decimals ? v.toFixed(decimals) : fmt(v)) + (suffix || "");
      if (p < 1) requestAnimationFrame(frame);
    })(start);
  }

  function animate() {
    count("students", students);
    count("reach", reach, "%", 1);
    count("executed", executed);
    count("sites", sites);
    count("designs", designs);
    count("pubs", publications.length);
    bars.forEach(([el, w]) => el.style.width = Math.min(w, 100) + "%");
    $("pins").querySelectorAll("i").forEach(p => p.style.transform = "rotate(-45deg) scale(1)");
  }

  // Start the animation when the section scrolls into view.
  const watcher = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { watcher.disconnect(); animate(); }
  }, { threshold: 0.1 });
  watcher.observe(root);
})();
