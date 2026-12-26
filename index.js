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
