const topbar = document.getElementById("topbar");

// Darken the top bar after scrolling.
const onScroll = () => {
  topbar.classList.toggle("scrolled", window.scrollY > 24);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal elements as they enter the screen.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
