/* =========================================================
   ILARGI — DIGITAL ARCHIVE · script.js

   PART 1 (top of this file) is the ONLY part you need to edit:
     - SITE      your Instagram link
     - PROJECTS  the cards in the gallery
     - CREATING  the lines in "Currently Creating"

   PART 2 (below the line) makes everything work.
   ========================================================= */


/* =========================================================
   PART 1 — EDIT ME
   ========================================================= */

/* ---------- Your Instagram ----------
   Replace the placeholder with your real link, e.g.
   url: "https://instagram.com/yourname"
   Until then, visitors see "Instagram link coming soon". */
const SITE = {
  instagramUrl: "https://www.instagram.com/ilargihh?hvrq=MXQ0bXJ4ZmY1MTl3cw==",
  instagramLabel: "@ilargihh"       // text shown on the button once the link is real
};


/* ---------- Your projects ----------
   HOW TO ADD A NEW PROJECT
   1. Copy one whole block from { to } (including the comma after it).
   2. Paste it before the closing ] and change the words.

   Fields:
     name         the title on the card
     category     the little tag, e.g. "Dark Academia"
     description  one or two short sentences
     url          the full website link, starting with https://
                  (leave it as "" or a PLACEHOLDER to show "Coming Soon")
     art          pixel picture used as the thumbnail: "bunny", "heart" or "star"
     theme        thumbnail colour: "rose", "cyber", "violet" or "silver"
     image        (optional) path to your own preview picture, e.g. "images/hug.png".
                  If set, it replaces the pixel picture. Leave "" to skip.
*/
const PROJECTS = [
  {
    name: "A Little Hug For You",
    category: "Friendship / Kawaii",
    description: "A tiny digital hug filled with adorable bunnies, hearts and sweet animations.",
    url: "https://indhulekhaaaa.github.io/a-little-hug-for-you/",
    art: "bunny",
    theme: "rose",
    image: ""
  },
  {
    name: "Pixel Hearts",
    category: "Y2K / Cybercore",
    description: "A playful interactive digital experience with retro internet-inspired aesthetics.",
    url: "https://indhulekhaaaa.github.io/pixel-hearts.exe/",
    art: "heart",
    theme: "cyber",
    image: ""
  }
 /* ===== START: GOLDEN VALLEY PROJECT ===== */
  ,{
    name: "Golden Valley",
    category: "Nature",
    year: "2026",
    description: "A little animated world where animals run, play and live freely in a beautiful green valley.",
    url: "https://indhulekhaaaa.github.io/Golden-Vally/",
    buttonText: "OPEN PROJECT",
    art: "star",
    theme: "violet",
    image: "images/golden-valley.svg"
  }
  /* ===== END: GOLDEN VALLEY PROJECT ===== */
  /* ← paste new projects here, e.g.:
  ,{
    name: "My Next Little World",
    category: "Dark Academia",
    description: "A short sentence about it.",
    url: "https://your-name.github.io/your-repo/",
    art: "star",
    theme: "violet",
    image: ""
  }
  */
];


/* ---------- "Currently Creating" lines ----------
   Change the text freely (these are just examples). */
const CREATING = [
  { text: "a secret garden website", state: "sketching" },
  { text: "a midnight playlist page", state: "daydreaming" },
  { text: "something with candles", state: "coding" }
];


/* =========================================================
   PART 2 — HOW IT WORKS (you don't need to change anything below)
   ========================================================= */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SVG_NS = "http://www.w3.org/2000/svg";


/* ---------- Helpers ---------- */

// A link only counts as "real" if it starts with http:// or https://.
// This also blocks unsafe links and means PLACEHOLDER_... shows "Coming Soon".
function hasRealUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

// Small helper to create an element with a class and optional text
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}


/* ---------- Pixel art thumbnails ----------
   Each letter is a pixel; "." is empty. Colours come from the CSS variables. */
const PIXEL_ART = {
  bunny: {
    rows: [
      "..XX...XX..",
      "..XI...IX..",
      "..XI...IX..",
      "..XX...XX..",
      "..XXXXXXX..",
      ".XXXXXXXXX.",
      ".XXXXXXXXX.",
      ".XXOXXXOXX.",
      ".XXXXPXXXX.",
      ".XXXXXXXXX.",
      "..XXXXXXX.."
    ],
    colors: { X: "var(--silver)", I: "var(--rose)", O: "var(--black)", P: "var(--rose)" }
  },
  heart: {
    rows: [
      ".XX...XX.",
      "XXXX.XXXX",
      "XXXXXXXXX",
      "XXXXXXXXX",
      ".XXXXXXX.",
      "..XXXXX..",
      "...XXX...",
      "....X...."
    ],
    colors: { X: "var(--rose)" }
  },
  star: {
    rows: [
      "...X...",
      "...X...",
      "..XXX..",
      "XXXXXXX",
      "..XXX..",
      "...X...",
      "...X..."
    ],
    colors: { X: "var(--lavender)" }
  }
};

function pixelArt(name) {
  const art = PIXEL_ART[name] || PIXEL_ART.star;
  const height = art.rows.length;
  const width = art.rows[0].length;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 " + width + " " + height);
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  art.rows.forEach(function (row, y) {
    Array.from(row).forEach(function (char, x) {
      const color = art.colors[char];
      if (!color) return;                       // "." = empty pixel
      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", x);
      rect.setAttribute("y", y);
      rect.setAttribute("width", 1);
      rect.setAttribute("height", 1);
      rect.style.fill = color;
      svg.appendChild(rect);
    });
  });
  return svg;
}


/* ---------- Project gallery ---------- */
function buildCard(project, index) {
  const live = hasRealUrl(project.url);

  const wrap = el("li", "card-wrap");
  wrap.style.setProperty("--i", index);

  const card = el("article", "card");
  card.appendChild(el("span", "tape"));

  // Thumbnail: your own image if given, otherwise the pixel picture
  const thumb = el("div", "thumb theme-" + (project.theme || "violet"));
  if (project.image) {
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.name + " preview";
    img.loading = "lazy";
    img.addEventListener("error", function () {   // broken image path → pixel art instead
      img.remove();
      thumb.prepend(pixelArt(project.art));
    });
    thumb.appendChild(img);
  } else {
    thumb.appendChild(pixelArt(project.art));
  }
  if (!live) thumb.appendChild(el("span", "ribbon", "COMING SOON"));
  card.appendChild(thumb);

  card.appendChild(el("span", "tag", project.category || "Project"));
  card.appendChild(el("h3", "card-title", project.name));
  card.appendChild(el("p", "card-desc", project.description));

  if (live) {
    const link = el("a", "btn btn-open", "OPEN PROJECT");
    link.href = project.url.trim();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Open project: " + project.name + " (opens in a new tab)");
    card.appendChild(link);
  } else {
    // No URL yet → a calm label instead of a broken link
    card.appendChild(el("span", "btn btn-soon", "COMING SOON"));
  }
/* ===== START: GOLDEN VALLEY CARD EXTRAS ===== */
  if (project.year) {
    card.querySelector(".tag").textContent += " · " + project.year;
  }
  if (project.subtitle) {
    card.querySelector(".card-title").after(el("p", "card-subtitle", project.subtitle));
  }
  const mainLink = card.querySelector(".btn-open");
  if (mainLink && project.buttonText) {
    mainLink.textContent = project.buttonText;
    mainLink.classList.add("btn-long");
  }
  if (hasRealUrl(project.sourceUrl)) {
    const source = el("a", "card-source", "</> GitHub source");
    source.href = project.sourceUrl.trim();
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.setAttribute("aria-label", "Source code for " + project.name + " on GitHub (opens in a new tab)");
    card.appendChild(source);
  }
  /* ===== END: GOLDEN VALLEY CARD EXTRAS ===== */
  wrap.appendChild(card);
  return wrap;
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const count = document.getElementById("project-count");
  if (!grid) return;

  grid.textContent = "";                          // clears the <noscript> message
  PROJECTS.forEach(function (project, index) {
    grid.appendChild(buildCard(project, index));
  });

  if (count) {
    count.textContent = PROJECTS.length + (PROJECTS.length === 1 ? " world catalogued" : " worlds catalogued");
  }

  // Cards fade in as they scroll into view
  const cards = grid.querySelectorAll(".card-wrap");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    cards.forEach(function (card) { card.classList.add("in"); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  cards.forEach(function (card) { observer.observe(card); });
}


/* ---------- Currently Creating ---------- */
function renderCreating() {
  const box = document.getElementById("creating-list");
  if (!box) return;

  CREATING.forEach(function (item) {
    const line = el("p", "line");
    line.appendChild(el("span", "prompt", ">"));
    line.appendChild(el("span", "", item.text));
    line.appendChild(el("span", "state", "[" + item.state + "]"));
    box.appendChild(line);
  });
  // A blinking cursor after the last line
  if (box.lastElementChild) box.lastElementChild.classList.add("blink");
}


/* ---------- Instagram link ---------- */
function setupInstagram() {
  const link = document.getElementById("instagram-link");
  const label = document.getElementById("instagram-label");
  if (!link) return;

  if (hasRealUrl(SITE.instagramUrl)) {
    link.href = SITE.instagramUrl.trim();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (label) label.textContent = SITE.instagramLabel || "INSTAGRAM";
  } else {
    link.removeAttribute("href");
    link.classList.add("is-soon");
    link.setAttribute("aria-disabled", "true");
    if (label) label.textContent = "LINK COMING SOON";
  }
}


/* ---------- Navigation (hamburger menu on phones) ---------- */
function setupNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu");
  if (!header || !toggle || !menu) return;

  function setOpen(open) {
    header.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setOpen(!header.classList.contains("open"));
  });
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);          // close after choosing a link
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
  document.addEventListener("click", function (event) {
    if (!header.contains(event.target)) setOpen(false);     // tap outside = close
  });
}


/* ---------- Back-to-top button ---------- */
function setupBackToTop() {
  const button = document.getElementById("to-top");
  if (!button) return;

  let waiting = false;
  function update() {
    button.classList.toggle("show", window.scrollY > 600);
    waiting = false;
  }
  window.addEventListener("scroll", function () {
    if (!waiting) { waiting = true; requestAnimationFrame(update); }   // keeps scrolling smooth
  }, { passive: true });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
  update();
}


/* ---------- Guestbook (DEMO ONLY: nothing is saved or sent anywhere) ---------- */
function setupGuestbook() {
  const form = document.getElementById("guest-form");
  const nameInput = document.getElementById("guest-name");
  const messageInput = document.getElementById("guest-message");
  const counter = document.getElementById("guest-counter");
  const list = document.getElementById("guest-entries");
  const empty = document.getElementById("guest-empty");
  const status = document.getElementById("guest-status");
  if (!form || !list) return;

  const MAX_ENTRIES = 20;

  function updateCounter() {
    counter.textContent = messageInput.value.length + "/" + messageInput.maxLength;
  }
  messageInput.addEventListener("input", updateCounter);

  form.addEventListener("submit", function (event) {
    event.preventDefault();                                  // stay on the page

    const message = messageInput.value.trim();
    if (!message) {
      status.textContent = "Write a few words first.";
      messageInput.focus();
      return;
    }
    const name = nameInput.value.trim() || "a quiet visitor";
    const date = new Date().toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

    // textContent (not innerHTML) keeps typed text harmless
    const entry = el("li");
    const head = el("div", "entry-head");
    head.appendChild(el("span", "entry-name", name));
    head.appendChild(el("span", "entry-date", date));
    entry.appendChild(head);
    entry.appendChild(el("p", "entry-text", message));

    list.prepend(entry);
    while (list.children.length > MAX_ENTRIES) list.lastElementChild.remove();

    empty.hidden = true;
    form.reset();
    updateCounter();
    status.textContent = "Added to this page only. It will vanish when you refresh.";
  });
}


/* ---------- Twinkling stars (canvas) ---------- */
function setupStars() {
  const canvas = document.getElementById("stars");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");

  const COLORS = ["#c9c4cf", "#b8a5d9", "#cf8fa0"];
  let width = 0, height = 0, stars = [];

  function makeStar() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.3 + 0.4,                 // size
      phase: Math.random() * Math.PI * 2,           // twinkle offset
      speed: 0.4 + Math.random() * 1.2,             // twinkle speed
      drift: 0.02 + Math.random() * 0.06,           // slow float upwards
      plus: Math.random() < 0.18,                   // some stars are little crosses
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);   // capped to stay light
    const widthChanged = window.innerWidth !== width;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Only re-scatter stars when the width changes (phones resize when the address bar hides)
    if (widthChanged || stars.length === 0) {
      const count = Math.round(Math.min(70, (width * height) / 14000));
      stars = Array.from({ length: count }, makeStar);
    }
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(function (s) {
      if (!prefersReducedMotion) {
        s.y -= s.drift;
        if (s.y < -5) { s.y = height + 5; s.x = Math.random() * width; }
      }
      ctx.globalAlpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * 0.001 * s.speed + s.phase));
      ctx.fillStyle = s.color;
      if (s.plus) {
        ctx.fillRect(s.x - s.r * 2, s.y - 0.5, s.r * 4, 1);
        ctx.fillRect(s.x - 0.5, s.y - s.r * 2, 1, s.r * 4);
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function loop(time) {
    draw(time);
    requestAnimationFrame(loop);
  }

  resize();
  let resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { resize(); if (prefersReducedMotion) draw(0); }, 200);
  });

  if (prefersReducedMotion) draw(0);               // one still frame, no animation
  else requestAnimationFrame(loop);
}


/* ---------- Cursor decoration ----------
   A soft ring that follows the mouse + tiny sparkles. The real cursor stays visible.
   Skipped on touch screens (phones) and for reduced-motion users. */
function setupCursor() {
  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!hasMouse || prefersReducedMotion) return;

  const ring = el("div", "cursor-ring");
  ring.setAttribute("aria-hidden", "true");
  document.body.appendChild(ring);

  let targetX = 0, targetY = 0, x = 0, y = 0;
  let lastSparkX = 0, lastSparkY = 0;
  let running = false, sparkCount = 0;

  function follow() {
    x += (targetX - x) * 0.18;
    y += (targetY - y) * 0.18;
    ring.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
      requestAnimationFrame(follow);
    } else {
      running = false;                              // stop working when the mouse is still
    }
  }

  function sparkle(px, py) {
    if (sparkCount >= 12) return;
    sparkCount++;
    const star = el("span", "sparkle", Math.random() < 0.5 ? "✦" : "✧");
    star.setAttribute("aria-hidden", "true");
    star.style.left = px + "px";
    star.style.top = py + "px";
    star.style.setProperty("--dx", (Math.random() * 36 - 18) + "px");
    star.style.setProperty("--dy", (10 + Math.random() * 22) + "px");
    star.addEventListener("animationend", function () { star.remove(); sparkCount--; });
    document.body.appendChild(star);
  }

  window.addEventListener("mousemove", function (event) {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!ring.classList.contains("on")) { x = targetX; y = targetY; ring.classList.add("on"); }
    if (!running) { running = true; requestAnimationFrame(follow); }

    // grow the ring over clickable things
    ring.classList.toggle("big", !!event.target.closest("a[href], button, input, textarea"));

    // leave a sparkle every ~40px of movement
    const dx = targetX - lastSparkX, dy = targetY - lastSparkY;
    if (dx * dx + dy * dy > 1600) {
      sparkle(targetX, targetY);
      lastSparkX = targetX;
      lastSparkY = targetY;
    }
  }, { passive: true });

  document.documentElement.addEventListener("mouseleave", function () { ring.classList.remove("on"); });
}


/* ---------- Start everything ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderProjects();
  renderCreating();
  setupInstagram();
  setupNav();
  setupBackToTop();
  setupGuestbook();
  setupStars();
  setupCursor();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
