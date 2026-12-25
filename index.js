// Put your email address here so the contact form can reach you.
const CONTACT_EMAIL = "";

const toggle = document.querySelector(".menu-toggle");
const topbar = document.querySelector(".topbar");

function setMenu(open) {
  topbar.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setMenu(!topbar.classList.contains("open")));

// About and Contact links/buttons open their pop-ups
document.querySelectorAll("[data-open]").forEach((el) => {
  el.addEventListener("click", (event) => {
    event.preventDefault();
    setMenu(false);
    document.getElementById(el.dataset.open).showModal();
  });
});

// Close with the X button or a click on the dark backdrop (Esc works natively)
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("mousedown", (event) => {
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
                    event.clientY < box.top || event.clientY > box.bottom;
    if (outside) dialog.close();
  });
});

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

// The form opens the visitor's email app with the message filled in
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector(".status");
  if (!CONTACT_EMAIL) {
    status.textContent = "This form isn't set up yet, so your message was not sent.";
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
  status.textContent = "Opening your email app. Press send there to finish.";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
