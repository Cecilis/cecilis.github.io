
document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.10 });

  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 35, 220)}ms`;
    observer.observe(el);
  });

  // Technical stack filters
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".stack-card");

  filters.forEach(button => {
    button.addEventListener("click", () => {
      filters.forEach(f => f.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      cards.forEach(card => {
        card.classList.toggle("hide", filter !== "all" && card.dataset.cat !== filter);
      });
    });
  });

  // Close mobile navbar after selecting an item
  document.querySelectorAll(".navbar .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("nav");
      if (nav.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
});
