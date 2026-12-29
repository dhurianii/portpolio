/* ------------------------------------------------------------------
   SITE CONFIGURATION
   Edit links in one place. Leave a value as "" when a link is not
   ready yet — the page then shows a clear message instead of a
   broken link.
------------------------------------------------------------------- */
const SITE_CONFIG = {
  email: "dhurianiket94@gmail.com",
  // Add your LinkedIn profile URL here, for example:
  // linkedin: "https://www.linkedin.com/in/aniket-dhuri"
  linkedin: "",
  github: "https://github.com/dhurianii",
  instagram: "https://www.instagram.com/anuciously/",
  // Add the CodeArtist website URL here. When empty, the CodeArtist
  // button points to the Contact section instead.
  codeartist: "",
  // Put the PDF at this path inside the site folder.
  resume: "assets/Aniket-Dhuri-Resume.pdf",
  // Project links. Add "live" and/or "repo" URLs per project.
  projects: {
    aarambh: { live: "", repo: "" },
    vibezone: { live: "", repo: "" },
    smartflix: { live: "", repo: "" },
    cafedelight: { live: "", repo: "" },
  },
};

/* ---------- Top bar ---------- */
const topbar = document.getElementById("topbar");
const onScroll = () => {
  topbar.classList.toggle("scrolled", window.scrollY > 24);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal on scroll ---------- */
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

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Toast messages ---------- */
const toastEl = document.getElementById("toast");
let toastTimer;
const showToast = (message) => {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 4600);
};

/* ---------- Configurable links ---------- */
const isExternal = (url) => /^https?:\/\//i.test(url);

const setLink = (el, url) => {
  el.setAttribute("href", url);
  if (isExternal(url)) {
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  }
};

// Social, email and brand links marked with data-config="key".
document.querySelectorAll("[data-config]").forEach((el) => {
  const key = el.dataset.config;
  const value = SITE_CONFIG[key];
  if (!value) {
    el.remove();
    return;
  }
  setLink(el, key === "email" ? `mailto:${value}` : value);
});

// Project buttons: data-project="key" data-kind="live|repo".
document.querySelectorAll("[data-project]").forEach((btn) => {
  const project = SITE_CONFIG.projects[btn.dataset.project] || {};
  const url = project[btn.dataset.kind];
  if (url) {
    setLink(btn, url);
    return;
  }
  btn.classList.add("is-off");
  btn.setAttribute("aria-disabled", "true");
  btn.setAttribute("title", "Link available on request");
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    const label = btn.dataset.kind === "repo" ? "GitHub repository" : "Live demo";
    showToast(`${label} for this project is available on request. Email ${SITE_CONFIG.email}.`);
  });
});

// CodeArtist button: goes to Contact when no website URL is set.
const codeartistBtn = document.querySelector("[data-codeartist]");
if (codeartistBtn && SITE_CONFIG.codeartist) {
  setLink(codeartistBtn, SITE_CONFIG.codeartist);
  codeartistBtn.firstChild.textContent = "Visit CodeArtist ";
}

// Resume button: check the PDF exists, otherwise show a clear note.
const resumeLinks = document.querySelectorAll("[data-resume]");
const disableResume = () => {
  resumeLinks.forEach((link) => {
    link.classList.add("is-off");
    link.setAttribute("aria-disabled", "true");
    link.removeAttribute("download");
    link.setAttribute("href", "#contact");
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`My resume PDF is not uploaded yet. Email ${SITE_CONFIG.email} and I will send it to you.`);
    });
  });
};

const checkResume = async () => {
  const path = SITE_CONFIG.resume;
  if (!path) {
    disableResume();
    return;
  }
  resumeLinks.forEach((link) => link.setAttribute("href", path));
  // Opened straight from disk: fetching is blocked, so trust the file.
  if (location.protocol === "file:") return;
  try {
    const res = await fetch(path, { method: "HEAD", cache: "no-store" });
    if (!res.ok) disableResume();
  } catch (error) {
    disableResume();
  }
};
checkResume();
