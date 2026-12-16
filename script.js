// ===== YOUR DETAILS =====
// Contact details used by the buttons on the contact page.
const EMAIL = "godwinmbusa80@gmail.com";
const WHATSAPP = "256785541468"; // digits only, starting with 256


// ===== HELPERS =====
// $ finds one item on the page, $$ finds all matching items
const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s);
// Gives a hidden button its link and makes it visible
function show(id, href) {
  const a = document.getElementById(id);
  if (a) {
    a.href = href;
    a.classList.remove("hide");
  }
}
if (EMAIL) show("mail", "mailto:" + EMAIL);
if (WHATSAPP) show("wa", "https://wa.me/" + WHATSAPP);

// ===== PHONE MENU: opens and closes the links on small screens =====
$("#menu").onclick = (e) =>
  e.currentTarget.setAttribute("aria-expanded", $("nav").classList.toggle("open"));

// ===== DARK MODE: the choice is remembered for the next visit =====
const root = document.documentElement;
function theme(t) {
  root.dataset.theme = t;
  $("#mode").textContent = t === "dark" ? "Light" : "Dark";
}
let saved;
try {
  saved = localStorage.getItem("theme");
} catch (e) {}
theme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("#mode").onclick = () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  theme(t);
  try {
    localStorage.setItem("theme", t);
  } catch (e) {}
};

// ===== FADE IN: cards appear as you scroll to them =====
const seen = new IntersectionObserver((list) =>
  list.forEach((x) => {
    if (x.isIntersecting) {
      x.target.classList.add("in");
      seen.unobserve(x.target);
    }
  }),
);
$$(".reveal").forEach((el) => seen.observe(el));

// ===== BACK TO TOP: button shows after scrolling down =====
addEventListener("scroll", () => $("#up").classList.toggle("show", scrollY > 400));
$("#up").onclick = () => scrollTo({ top: 0 });

// ===== TYPING HEADLINE: home page only =====
// Change the words below to change what gets typed.
// w = which word, n = letters showing, d = typing (1) or deleting (-1)
const typed = $("#typed");
if (typed && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const words = ["schools", "churches", "businesses"];
  let w = 0,
    n = words[0].length,
    d = -1;
  (function tick() {
    n += d;
    typed.textContent = words[w].slice(0, n);
    let wait = d > 0 ? 100 : 55;
    if (n === 0) {
      d = 1;
      w = (w + 1) % words.length;
    } else if (n === words[w].length) {
      d = -1;
      wait = 1600;
    }
    setTimeout(tick, wait);
  })();
}

// ===== PROJECT FILTER: shows only the chosen type of project =====
$$("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-filter]").forEach((x) => x.classList.toggle("on", x === b));
      $$("[data-type]").forEach(
        (c) =>
          (c.hidden = b.dataset.filter !== "all" && c.dataset.type !== b.dataset.filter),
      );
    }),
);

// ===== CONTACT FORM: counts the characters in the message =====
const msg = $("textarea");
if (msg) {
  msg.maxLength = 1000;
  msg.oninput = () => ($("#count").textContent = msg.value.length + " / 1000");
}

// ===== SOCIAL LINKS (bottom of every page) =====
// Paste your full profile links between the quotes. Each link appears once filled in.
const SOCIAL = {
  TikTok: "https://www.tiktok.com/@mbusagodwin743",
  Facebook: "https://www.facebook.com/profile.php?id=61551090203184",
  LinkedIn: "https://www.linkedin.com/in/mbusa-godwin-6977a2395/",
};
for (const [name, url] of Object.entries(SOCIAL)) {
  if (!url) continue;
  const a = Object.assign(document.createElement("a"), {
    href: url,
    textContent: name,
    target: "_blank",
    rel: "noopener",
  });
  $("footer .wrap").append(a);
}
