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

/* ---------- Hero: rotating role text ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const roleEl = document.getElementById("heroRole");
const ROLES = [
  "MSc Computer Science Student",
  "Full-Stack Developer",
  "AI Enthusiast",
];

const startRoles = () => {
  if (!roleEl || reduceMotion.matches) return;
  roleEl.classList.add("is-typing");
  let roleIndex = 0;
  let charIndex = ROLES[0].length;
  let deleting = true;
  const tick = () => {
    const role = ROLES[roleIndex];
    roleEl.textContent = role.slice(0, charIndex);
    let delay = 55;
    if (deleting) {
      if (charIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        charIndex = 0;
        delay = 320;
      } else {
        charIndex -= 1;
        delay = 26;
      }
    } else if (charIndex >= role.length) {
      deleting = true;
      delay = 1900;
    } else {
      charIndex += 1;
    }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 1900);
};
startRoles();

/* ---------- Hero: float, pointer and scroll parallax ---------- */
const heroEl = document.getElementById("home");
const figureEl = document.querySelector(".hero-figure");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (figureEl && !reduceMotion.matches && heroEl) {
  const maxX = 10;
  const maxY = 8;
  let pointerX = 0;
  let pointerY = 0;
  let scrollOffset = 0;
  let x = 0;
  let y = 0;
  let running = false;

  const draw = () => {
    const targetX = pointerX;
    const targetY = pointerY + scrollOffset;
    x += (targetX - x) * 0.08;
    y += (targetY - y) * 0.08;
    figureEl.style.setProperty("--par-x", `${x.toFixed(2)}px`);
    figureEl.style.setProperty("--par-y", `${y.toFixed(2)}px`);
    if (Math.abs(targetX - x) > 0.05 || Math.abs(targetY - y) > 0.05) {
      requestAnimationFrame(draw);
    } else {
      running = false;
    }
  };
  const kick = () => {
    if (!running) {
      running = true;
      requestAnimationFrame(draw);
    }
  };

  if (finePointer) {
    window.addEventListener(
      "pointermove",
      (event) => {
        const rect = heroEl.getBoundingClientRect();
        const nx = (event.clientX - rect.width / 2) / (rect.width / 2);
        const ny = (event.clientY - rect.height / 2) / (rect.height / 2);
        pointerX = Math.max(-1, Math.min(1, nx)) * maxX;
        pointerY = Math.max(-1, Math.min(1, ny)) * maxY;
        kick();
      },
      { passive: true }
    );
  }

  window.addEventListener(
    "scroll",
    () => {
      // The photo drifts up a little slower than the page while you scroll away.
      scrollOffset = Math.min(window.scrollY, 900) * 0.1;
      kick();
    },
    { passive: true }
  );
}

/* ---------- Glow ball that follows the cursor ---------- */
const glowEl = document.getElementById("cursorGlow");
if (glowEl && !reduceMotion.matches && finePointer) {
  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let gx = tx;
  let gy = ty;
  let glowRunning = false;

  const glowDraw = () => {
    gx += (tx - gx) * 0.12;
    gy += (ty - gy) * 0.12;
    glowEl.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
    if (Math.abs(tx - gx) > 0.3 || Math.abs(ty - gy) > 0.3) {
      requestAnimationFrame(glowDraw);
    } else {
      glowRunning = false;
    }
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      tx = event.clientX;
      ty = event.clientY;
      glowEl.classList.add("is-on");
      if (!glowRunning) {
        glowRunning = true;
        requestAnimationFrame(glowDraw);
      }
    },
    { passive: true }
  );
  document.addEventListener("mouseleave", () => glowEl.classList.remove("is-on"));
}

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
