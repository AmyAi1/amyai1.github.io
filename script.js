// Mobile navigation
const menu = document.querySelector("#menu"),
  nav = document.querySelector("nav");
function toggle(on) {
  menu.setAttribute("aria-expanded", on);
  nav.classList.toggle("show", on);
  menu.textContent = on ? "×" : "☰";
}
menu.onclick = () => toggle(!nav.classList.contains("show"));
nav.onclick = () => toggle(false);
document.onkeydown = (e) => {
  if (e.key === "Escape") toggle(false);
};
const find = (s) => document.querySelector(s);

// Day and night preferences
const theme = find("#theme");
function setNight(on) {
  document.documentElement.classList.toggle("night", on);
  theme.title = on ? "Switch to day" : "Switch to night";
  theme.setAttribute("aria-label", theme.title);
}
try {
  setNight(localStorage.getItem("sky") === "night");
} catch {
  setNight(false);
}
theme.onclick = () => {
  const on = !document.documentElement.classList.contains("night");
  setNight(on);
  try {
    localStorage.setItem("sky", on ? "night" : "day");
  } catch {}
};

// Water reflections, fireflies and stars
const scene = find(".scene");
function light(kind, x, y, i) {
  const dot = document.createElement("i");
  dot.className = kind;
  dot.style.cssText =
    "left:" +
    x +
    "%;top:" +
    y +
    "%;animation-delay:-" +
    i * 0.79 +
    "s;animation-duration:" +
    (3 + (i % 5)) +
    "s";
  scene.append(dot);
}
for (let i = 0; i < 18; i++) {
  light("glint", 32 + ((i * 17) % 36), 74 + ((i * 7) % 12), i);
  light("firefly", 5 + ((i * 13) % 91), 91 + ((i * 3) % 8), i);
  light("glint sky", 53 + ((i * 17) % 39), 4 + ((i * 13) % 25), i);
}

// Highlight the current section and mark visited inventory items
const sections = [...document.querySelectorAll("article")];
const links = [...nav.querySelectorAll("a")];
let destination = "";
function highlight() {
  let current = sections.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.36).pop();
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = sections.at(-1);
  const chosen = find(destination || "main");
  if (
    destination &&
    chosen &&
    chosen.getBoundingClientRect().top >= 0 &&
    chosen.getBoundingClientRect().top < innerHeight * 0.65
  )
    current = chosen;
  for (const a of links) {
    if (current && a.hash === "#" + current.id) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
}
document.querySelectorAll("nav a,.slot").forEach((a) =>
  a.addEventListener("click", () => {
    destination = a.hash;
    highlight();
  }),
);
for (const event of ["wheel", "touchmove", "keydown"])
  window.addEventListener(
    event,
    () => {
      destination = "";
    },
    { passive: true },
  );
window.addEventListener("scroll", highlight, { passive: true });
highlight();
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("enter");
        const item = find('.slot[href="#' + entry.target.id + '"]');
        if (item) item.classList.add("seen");
        observer.unobserve(entry.target);
      }
  },
  { rootMargin: "-10% 0px -18% 0px" },
);
sections.forEach((el) => observer.observe(el));

// Pause the demo when the project closes.
const video = find("#film video");
video.closest("details").addEventListener("toggle", (event) => {
  if (!event.target.open) video.pause();
});

// Each gallery reads its own list of photos from index.html.
document.querySelectorAll(".gallery").forEach((gallery) => {
  const inside = (selector) => gallery.querySelector(selector);
  const frame = inside(".photos");
  const slides = [...frame.querySelectorAll("img")];
  if (!slides.length) {
    gallery.hidden = true;
    return;
  }
  inside(".controls").hidden = slides.length === 1;
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Show photo " + (i + 1));
    inside(".pips").append(dot);
  });
  if (slides.length > 5) inside(".pips").style.display = "none";
  const dots = [...inside(".pips").children];
  let index = 0;
  function showPhoto(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((photo, n) => {
      photo.setAttribute("aria-hidden", n !== index);
      if (gallery.closest("#hobbies")) {
        const offset = (n - index + slides.length) % slides.length;
        photo.dataset.position = offset === 1 ? "right" : offset === slides.length - 1 ? "left" : "";
      }
      dots[n].setAttribute("aria-current", n === index);
    });
    inside(".controls output").textContent =
      String(index + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
  }
  dots.forEach((dot, i) => (dot.onclick = () => showPhoto(i)));
  inside(".prevPhoto").onclick = () => showPhoto(index - 1);
  inside(".nextPhoto").onclick = () => showPhoto(index + 1);
  gallery.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    showPhoto(index + (e.key === "ArrowLeft" ? -1 : 1));
  };
  let origin;
  frame.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    frame.setPointerCapture(e.pointerId);
    origin = [e.clientX, e.clientY];
  };
  frame.onpointercancel = () => (origin = null);
  frame.onpointerup = (e) => {
    if (!origin || !e.isPrimary) return;
    const x = e.clientX - origin[0],
      y = e.clientY - origin[1];
    origin = null;
    if (Math.abs(x) > 35 && Math.abs(x) > Math.abs(y)) showPhoto(index + (x < 0 ? 1 : -1));
  };
  showPhoto(0);
});

// Fencing reaction drill
const play = find(".play"),
  statusLine = find("#feedback");
let delay,
  start,
  best = Infinity;
function finish(message) {
  clearTimeout(delay);
  play.className = "play";
  play.textContent = "Try again";
  statusLine.textContent = message;
}
play.onclick = () => {
  if (play.classList.contains("wait")) return finish("Too soon! Wait for “Fence!” before tapping.");
  if (play.classList.contains("go")) {
    const ms = Math.round(performance.now() - start);
    best = Math.min(best, ms);
    return finish("Reaction time " + ms + " ms · Best " + best + " ms");
  }
  play.classList.add("wait");
  play.textContent = "En garde…";
  statusLine.textContent = "Tap the button as soon as it says “Fence!”";
  delay = setTimeout(
    () => {
      play.className = "play go";
      play.textContent = "Fence!";
      start = performance.now();
    },
    1100 + Math.random() * 2400,
  );
};
function stopDrill() {
  if (play.className !== "play") finish("Paused. Start again when you’re ready.");
}
document.addEventListener("visibilitychange", stopDrill);
play.addEventListener("blur", stopDrill);
play.onkeydown = (e) => {
  if (e.repeat) e.preventDefault();
};
