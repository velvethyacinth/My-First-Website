// Contact form feedback (the demo form does not send data to a server).
const form = document.querySelector(".contact-form form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.alert("Thanks! Your message has been received.");
    form.reset();
  });
}

// Portfolio project filters are only initialized on the portfolio page.
const projects = [
  { title: "Noticiero Móvil Zine Cover", category: "Design", description: "Designed a bold magazine cover combining eye-catching visuals, balanced typography, and branding colors to engage targeted audiences.", image: "images/zine-cover.svg", link: "#" },
  { title: "Personal Portfolio: JOUR 452", category: "Website", description: "Crafted a three-month portfolio website using JavaScript, HTML, and CSS with my personal brand identity.", image: "", link: "#" },
  { title: "Brushfire Poetry Night", category: "Event Planning", description: "A collection of four monthly poetry reading events I have hosted.", image: "", link: "#" },
  { title: "Noticiero Móvil T-Shirt Design", category: "Design", description: "A mockup demostration of two proposed designs for t-shirts and other merchandise.", image: "images/tshirt-design.svg", link: "#" },
  { title: "Science Explainer: Piano and the Brain", category: "Design", description: "A multimedia project with intergrated design, audio, and animation explaining the science behind playing piano.", image: "", link: "#" },
  { title: "SGA Fall Fest", category: "Event Planning", description: "Executed a fall-themed event for students with 150+ attendants.", image: "", link: "#" }
];

const grid = document.getElementById("portfolio-grid");
const filters = document.getElementById("portfolio-filters");

if (grid && filters) {
  let activeCategory = "All";

  function renderFilters() {
    const categories = ["All", ...new Set(projects.map(({ category }) => category))];
    filters.replaceChildren();

    for (const category of categories) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = category;
      button.dataset.category = category;
      button.setAttribute("aria-pressed", String(category === activeCategory));
      filters.append(button);
    }
  }

  function renderProjects() {
    const visibleProjects = activeCategory === "All"
      ? projects
      : projects.filter(({ category }) => category === activeCategory);

    grid.replaceChildren();

    for (const project of visibleProjects) {
      const article = document.createElement("article");
      article.className = "portfolio-card";

      const link = document.createElement("a");
      link.href = project.link;

      const thumbnail = document.createElement("div");
      thumbnail.className = "portfolio-thumb";

      if (project.image) {
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = `${project.title} project`;
        image.loading = "lazy";
        thumbnail.append(image);
      } else {
        thumbnail.textContent = "[ Project image ]";
      }

      const title = document.createElement("h3");
      title.textContent = project.title;

      const meta = document.createElement("div");
      meta.className = "portfolio-card-meta";
      meta.textContent = `${project.category} · ${project.description}`;

      link.append(thumbnail, title, meta);
      article.append(link);
      grid.append(article);
    }
  }

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button || !filters.contains(button)) return;

    activeCategory = button.dataset.category;
    renderFilters();
    renderProjects();
  });

  renderFilters();
  renderProjects();
}
