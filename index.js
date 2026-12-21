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
  { title: "Noticiero Móvil Zine Cover", category: "Design", description: "I designed a bold magazine cover, balancing visuals, type, and brand colors to reach its audience.", image: "images/zine-cover.svg", link: "#" },
  { title: "Personal Portfolio: JOUR 452", category: "Website", description: "Over three months, I built a portfolio site around my personal brand with HTML, CSS, and JavaScript.", image: "images/portfolio.svg", link: "#" },
  { title: "Brushfire Poetry Night", category: "Event Planning", description: "Four monthly poetry readings that I hosted.", image: "images/poetry-night.svg", link: "#" },
  { title: "Noticiero Móvil T-Shirt Design", category: "Design", description: "Mockups of two designs I proposed for T-shirts and other merchandise.", image: "images/tshirt-design.svg", link: "#" },
  { title: "Science Explainer: Piano and the Brain", category: "Design", description: "A multimedia piece using design, audio, and animation to explain the science of playing piano.", image: "images/science-exp.svg", link: "#" },
  { title: "SGA Fall Fest", category: "Event Planning", description: "I put on a fall-themed student event with 150+ attendees.", image: "images/fall-fest.svg", link: "#" }
];

const grid = document.getElementById("portfolio-grid");
const filters = document.getElementById("portfolio-filters");

if (grid && filters) {
  let activeCategory = "All";
  const categories = ["All", ...new Set(projects.map(({ category }) => category))];

  // Build the buttons once, so keyboard focus isn't lost on each click.
  for (const category of categories) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.dataset.category = category;
    filters.append(button);
  }

  function updateFilters() {
    for (const button of filters.children) {
      button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
    }
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  }

  function renderProjects() {
    const visibleProjects = activeCategory === "All"
      ? projects
      : projects.filter(({ category }) => category === activeCategory);

    grid.replaceChildren();

    for (const project of visibleProjects) {
      const article = createElement("article", "portfolio-card", "");
      const thumbnail = createElement("div", "portfolio-thumb", "");

      if (project.image) {
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = `${project.title} project`;
        image.loading = "lazy";
        thumbnail.append(image);
      } else {
        thumbnail.append(createElement("span", "", "Image coming soon"));
      }

      // Cards become links only once you swap "#" for a real URL.
      const wrapper = document.createElement(project.link !== "#" ? "a" : "div");
      if (project.link !== "#") wrapper.href = project.link;

      wrapper.append(
        thumbnail,
        createElement("p", "portfolio-category", project.category),
        createElement("h3", "", project.title),
        createElement("p", "portfolio-card-meta", project.description)
      );
      article.append(wrapper);
      grid.append(article);
    }
  }

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    updateFilters();
    renderProjects();
  });

  updateFilters();
  renderProjects();
}
