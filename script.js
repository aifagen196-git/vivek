// ===== THEME TOGGLE (persisted) =====
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const saved = localStorage.getItem("theme");
if (saved) root.setAttribute("data-theme", saved);
const syncIcon = () => {
  themeToggle.textContent = root.getAttribute("data-theme") === "dark" ? "🌙" : "☀️";
};
syncIcon();
themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  syncIcon();
});

// ===== MOBILE NAV =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") navLinks.classList.remove("open");
});

// ===== SCROLL PROGRESS BAR =====
const progress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  progress.style.width = pct + "%";
  backToTop.classList.toggle("show", h.scrollTop > 400);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== REVEAL ON SCROLL + STAT COUNTERS =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      entry.target.querySelectorAll(".stat-num").forEach(animateCount);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

function animateCount(el) {
  const target = Number(el.dataset.target);
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const tick = () => {
    n += step;
    if (n >= target) { el.textContent = target + "+"; return; }
    el.textContent = n;
    requestAnimationFrame(tick);
  };
  tick();
}

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll("section[id]");
const linkFor = {};
document.querySelectorAll(".nav-links a").forEach((a) => (linkFor[a.getAttribute("href").slice(1)] = a));
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-links a").forEach((a) => a.classList.remove("active"));
      linkFor[entry.target.id]?.classList.add("active");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach((s) => navObserver.observe(s));

// ===== PROJECT FILTER =====
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    const f = btn.dataset.filter;
    document.querySelectorAll(".card").forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("hide", !show);
    });
  });
});

// ===== TYPING EFFECT =====
const ROLES = ["Network Engineer", "SD-WAN Specialist", "Cloud Network Engineer", "Network Automation Engineer"];
const typed = document.getElementById("typed");
let ri = 0, ci = 0, deleting = false;
function type() {
  const cur = ROLES[ri];
  typed.textContent = cur.slice(0, ci);
  if (!deleting && ci < cur.length) { ci++; setTimeout(type, 85); }
  else if (deleting && ci > 0) { ci--; setTimeout(type, 40); }
  else { deleting = !deleting; if (!deleting) ri = (ri + 1) % ROLES.length; setTimeout(type, deleting ? 1300 : 300); }
}
type();

// ===== FOOTER YEAR =====
document.getElementById("year").textContent = new Date().getFullYear();
