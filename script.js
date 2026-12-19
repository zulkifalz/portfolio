document.documentElement.classList.add("js");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Typed roles in hero
(function () {
  const el = document.getElementById("typed");
  const words = ["full-stack web platforms.", "secure student portals.", "audit management systems.", "software that solves real problems."];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = words[0]; return; }
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 28 : 55);
  })();
})();

// Scroll reveal with small stagger inside grids, plus counters
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(count);
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => {
  const sibs = [...el.parentNode.children].filter((n) => n.classList.contains("reveal"));
  el.style.setProperty("--d", (sibs.indexOf(el) % 3) * 0.09 + "s");
  io.observe(el);
});
function count(el) {
  const end = +el.dataset.count;
  let n = 0;
  const t = setInterval(() => {
    n++; el.textContent = n;
    if (n >= end) clearInterval(t);
  }, 140);
}

// Mobile menu
const nav = document.getElementById("nav"), toggle = document.getElementById("menu-toggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("active");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("active"); toggle.setAttribute("aria-expanded", false);
}));

// Scroll progress, back-to-top, active nav link
const topBtn = document.createElement("button");
topBtn.className = "scroll-top"; topBtn.innerHTML = "&uarr;"; topBtn.setAttribute("aria-label", "Back to top");
document.body.appendChild(topBtn);
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
const bar = document.getElementById("progress");
const links = [...document.querySelectorAll("nav a")];
const secs = [...document.querySelectorAll("main > section")];
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (scrollY / (h.scrollHeight - innerHeight)) * 100 + "%";
  topBtn.classList.toggle("show", scrollY > 500);
  let cur = "home";
  secs.forEach((s) => { if (scrollY >= s.offsetTop - 160) cur = s.id; });
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
}, { passive: true });

// Screenshot lightbox with gallery navigation
const lb = document.getElementById("lightbox"), lbImg = document.getElementById("lb-img");
let list = [], idx = 0;
function show() { lbImg.src = list[idx]; lb.classList.toggle("single", list.length < 2); }
function openLb(el) {
  const loaded = [...el.querySelectorAll("img")].every((i) => i.complete && i.naturalWidth > 0);
  if (el.classList.contains("empty") || !loaded) return;
  list = el.dataset.gallery.split(",").map((s) => s.trim());
  idx = 0; show();
  lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
}
function closeLb() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
function step(d) { idx = (idx + d + list.length) % list.length; show(); }
lbImg.onerror = () => { list.splice(idx, 1); if (!list.length) return closeLb(); idx %= list.length; show(); };
document.querySelectorAll(".shot").forEach((s) => {
  s.addEventListener("click", () => openLb(s));
  s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(s); } });
});
document.getElementById("lb-x").onclick = closeLb;
document.getElementById("lb-prev").onclick = () => step(-1);
document.getElementById("lb-next").onclick = () => step(1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});
