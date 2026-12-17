/* Direction 2. P, PL, R, HIRE, TREE come from finder-data.js */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const url = id => `https://tamkeen.bh/en/programs/${P[id].u}/`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = v => Math.min(1, Math.max(0, v));
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const stacked = () => innerWidth <= 720 || innerHeight > innerWidth; /* words above and below the mark */

/* ---------- quiz: answers are visible from the first question ---------- */
let path = [];
const results = $("#results"), answers = $("#answers");
const nodeAt = p => p.reduce((n, i) => n.o[i].x, TREE);
const short = id => P[id].n.replace(/ \(.*\)/, "");
/* every other matching program, best first: the rest of "top", then "also" */
const others = n => [...new Set([...n.top.slice(1), ...n.also])];
const more = n => others(n).length ? `<div class="res-more"><h4>${others(n).length > 1 ? "Other programs that may fit" : "Another program that may fit"}</h4><div>${others(n).map(id => `<a href="${url(id)}" target="_blank" rel="noopener"><b>${short(id)}</b><i aria-hidden="true">→</i></a>`).join("")}</div></div>` : "";
function result(n) {
  const id = n.top[0], p = P[id];
  return `<article class="res"><h3>${short(id)}</h3>
    <p class="res-d">${p.d}</p>
    <div class="res-act"><a class="btn" href="${url(id)}" target="_blank" rel="noopener">View program →</a><p>Not sure this is right? <a href="#contact">Talk to a Tamkeen advisor</a>.</p></div>${more(n)}</article>`;
}
/* one line icon per first answer, in the order of TREE.o */
const ICONS = [
  "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  "M2 9l10-5 10 5-10 5zM6 11.5V17c3 2.5 9 2.5 12 0v-5.500M22 9v6",
  "M12 21v-8M12 13C12 8 9 6 4 6c0 5 3 7 8 7zM12 11c0-5 3-7 8-7 0 5-3 7-8 7z",
  "M4 20h16M6 20v-6M11 20V10M16 20v-9M4 10l6-6 4 3 6-4",
  "M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2 20c0-8 14-8 14 0M16 4.500a3.500 3.500 0 010 6.500M18 14.500c2.500.8 4 2.800 4 5.500"
];
const depth = n => n.r ? 0 : 1 + Math.max(...n.o.map(o => depth(o.x)));
function render() {
  const n = nodeAt(path), done = !!n.r, first = !path.length;
  $("#q").textContent = done ? (others(n).length ? "Your best match" : "This program fits you") : n.q;
  $("#steps").innerHTML = Array.from({ length: path.length + depth(n) }, (_, i) => `<i class="${i < path.length ? "on" : ""}"></i>`).join("");
  $("#finder").classList.toggle("done", done);
  $("#back").hidden = first;
  $("#back").textContent = done ? "↺ Start over" : "← Back";
  answers.hidden = done;
  answers.innerHTML = done ? "" : n.o.map((o, i) => `<button style="animation-delay:${i * 40}ms" data-opt="${i}">${first ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[i]}"/></svg>` : `<i aria-hidden="true">0${i + 1}</i>`}<span>${o.l}</span></button>`).join("");
  $("#allmore").hidden = done;
  results.innerHTML = done ? result(n) : "";
}
$("#finder").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.opt !== undefined) path.push(+b.dataset.opt);
  else if (b.id === "back") path = nodeAt(path).r ? [] : path.slice(0, -1);
  else return;
  render();
});
render();

/* ---------- programs: click a folded card to open it ---------- */
const CARDS = [
  ["ind", "Individual Support", "Individual Support Programs", "Training, certificates and fellowships to move your own career forward.", "../assets/img/pdf30_0.jpg"],
  ["tal", "Talent Empowerment", "Talent Empowerment Programs", "Jobs, apprenticeships and wage support that bring Bahrainis into work.", "img/talent.jpg"],
  ["ent", "Enterprise Growth", "Enterprise Growth Programs", "Funding, digital tools and advice to help your business grow.", "../assets/img/Business-Growth-copy_-copy-1.jpg"]
];
$("#acc").innerHTML = CARDS.map(([k, tab, title, text, img], i) => {
  const count = Object.values(P).filter(p => p.pl === k).length;
  return `<article class="pc${i ? "" : " on"}"><button class="pc-tab" aria-expanded="${!i}" aria-label="Show ${title}"><b>0${i + 1}</b><span>${tab}</span></button><div class="pc-body"><div class="pc-text"><h3>${title}</h3><p>${text}</p><a class="btn ghost" href="#">${count} programs →</a></div><img src="${img}" alt=""></div></article>`;
}).join("");
$("#acc").addEventListener("click", e => {
  const b = e.target.closest(".pc-tab"); if (!b) return;
  $$(".pc").forEach(c => {
    const on = c.contains(b);
    c.classList.toggle("on", on);
    c.querySelector(".pc-tab").setAttribute("aria-expanded", on);
  });
});

/* ---------- all programs ---------- */
const box = $("#allbox"); let tab = "all";
function fillAll() {
  $("#tabs").innerHTML = [["all", "All"], ...Object.entries(PL)].map(([k, v]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}">${v}</button>`).join("");
  $("#grid").innerHTML = Object.keys(P).filter(id => tab === "all" || P[id].pl === tab).map(id => `<a href="${url(id)}" target="_blank" rel="noopener">${short(id)}<span>→</span></a>`).join("");
}
$$("[data-all]").forEach(b => b.addEventListener("click", () => { fillAll(); box.showModal(); }));
box.addEventListener("click", e => {
  if (e.target === box || e.target.closest("[data-close]")) box.close();
  const t = e.target.closest("[data-tab]"); if (t) { tab = t.dataset.tab; fillAll(); }
});

/* ---------- case studies: one per view ---------- */
/* facts summarised from the stories published on tamkeen.bh/en/success-stories */
const CASES = [
  { who: "Malak Faisal", role: "Data Analyst, BNET", tag: "Individual Support", img: "Malak-Faisal-BNET-729x486.jpg", page: "bnet-ga-alumni",
    text: "Malak Faisal joined a General Assembly training program and moved into a data analyst position at BNET immediately after graduating.",
    result: "Data analyst at BNET straight after graduation" },
  { who: "Kawthar Alsaffar", role: "Founder, Mint Mail Box", tag: "Enterprise Growth", img: "Kawthar-Alsaffar-729x513.jpg", page: "founder-of-mint-mail-box",
    text: "Kawthar Alsaffar turned a personal experience into Mint Mail Box, with training and mentorship from the Mashroo3i program.",
    result: "Mint Mail Box, launched as a business" },
  { who: "Isa Almannai", role: "Cyber Security Specialist, BEYON Cyber", tag: "Talent Empowerment", img: "Isa-Al-Mannai-729x491.jpg", page: "sans-alumni",
    text: "After a computer science degree, Isa Almannai joined SANS cyber security training in 2020 and moved into a specialist role at BEYON Cyber.",
    result: "Cyber security specialist at BEYON Cyber" },
  { who: "Nezar Al-Saie", role: "Founder, Kalaam Telecom", tag: "Enterprise Growth", img: "Nezar-Al-Saie-729x474.jpg", page: "kalaam-telecom",
    text: "Kalaam Telecom grew its regional business with Bahraini employees who built their skills through Tamkeen's training and employment programs.",
    result: "6 branches, 5,000+ companies served, 4 acquisitions in 5 years" },
  { who: "Hamza AlGhatam", role: "CEO, FACEKI", tag: "Enterprise Growth", img: "FACEKI-Hamza-AlGhatam-729x486.jpg", page: "ceo-of-faceki",
    text: "FACEKI is an AI-powered identity verification platform. Tamkeen was its launch customer and supported its early growth.",
    result: "1,000+ clients across 98 countries" }
];
/* dummy quotes until the client sends real ones */
const QUOTES = [
  "The training gave me the skills and the confidence to step straight into a data role.",
  "I had an idea from my own experience. The mentoring helped me turn it into a business.",
  "The cyber security training opened the door to the specialist job I wanted.",
  "Building our team's skills has been part of how we grew across the region.",
  "Early support let us launch our product and take it to clients abroad."
];
const say = $("#say");
const story = c => `https://tamkeen.bh/en/success-stories/${c.page}/`;
say.innerHTML = `<div class="shots">${CASES.map(c => `<img src="../assets/img/${c.img}" alt="${c.who}">`).join("")}</div>
  <div class="said">
    <div class="quotes">${CASES.map((c, i) => `<figure><blockquote>“${QUOTES[i]}”</blockquote><figcaption><b>${c.who}</b><span>${c.role}</span></figcaption><a class="btn" href="${story(c)}" target="_blank" rel="noopener" aria-label="Read the story of ${c.who}">Read story →</a></figure>`).join("")}</div>
    <div class="turn"><div class="dots" aria-hidden="true">${CASES.map(() => "<i></i>").join("")}</div><div class="arrows"><button data-step="-1" aria-label="Previous story">←</button><button data-step="1" aria-label="Next story">→</button></div></div>
  </div>`;
const shots = [...say.querySelectorAll(".shots img")], quotes = [...say.querySelectorAll(".quotes figure")], dots = [...say.querySelectorAll(".dots i")];
let at = 0;
function show(i) {
  at = (i + CASES.length) % CASES.length;
  [shots, quotes, dots].forEach(set => set.forEach((el, k) => el.classList.toggle("on", k === at)));
  quotes.forEach((q, k) => q.inert = k !== at);
}
say.addEventListener("click", e => { const b = e.target.closest("[data-step]"); if (b) show(at + +b.dataset.step); });
show(0);

/* ---------- partners: two identical runs make a seamless loop ---------- */
const LOGOS = ["bbk", "bibf", "coursera", "export-bahrain", "general-assembly", "hope", "kfh", "localized", "skills-union", "zoho"];
const run = hidden => LOGOS.map(l => `<div${hidden ? ' aria-hidden="true"' : ""}><img class="${l}" src="../assets/img/partners/${l}.png" alt="${hidden ? "" : l.replace(/-/g, " ")}"></div>`).join("");
$("#logos").innerHTML = run(false) + run(true);

/* ---------- footer feedback (prototype) ---------- */
$("#useful").addEventListener("click", e => { if (e.target.closest("button")) $("#useful").innerHTML = "<b>Thank you. This is a prototype, nothing was sent.</b>"; });

/* ---------- reveals and split headings ---------- */
$$(".split").forEach(h => h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><i style="transition-delay:${i * 70}ms">${w.replace("&", "&amp;")}</i></span>`).join(" "));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  io.unobserve(e.target);
}), { threshold: .15 });
$$(".rv,.split").forEach(el => io.observe(el));

/* ---------- impact: each number counts with the scroll, from the bottom edge up to 70% of the screen ---------- */
const nums = $$("[data-to]");
function countScroll() {
  if (reduce) return;
  nums.forEach(el => {
    const t = clamp((innerHeight - el.parentElement.getBoundingClientRect().top) / (innerHeight * .3));
    el.textContent = (+el.dataset.to * t).toFixed((el.dataset.to.split(".")[1] || "").length);
  });
}

/* ---------- banner: the brand mark opens into the description ---------- */
const hd = $("#hd"), zoom = $(".zoom"), media = $(".zoom .media"), photo = $(".zoom .media img"), over = $(".over"), sides = $$(".side");
const progress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };

/* the brand mark point by point (0..1). The photo window is always this exact shape: it only grows until it covers the screen */
const FROM = [[0, 1], [.8163, .4729], [.9316, .4005], [1, .2849], [1, .1643], [1, 0], [.1837, .5271], [.0684, .5995], [0, .7151], [0, .8357]];
function shape(open) {
  const W = media.clientWidth, H = media.clientHeight;
  const h = stacked() ? Math.min(H * .57,W * .84 * 600 / 502) : Math.min(H * .68, W * .34 * 600 / 502);
  /* height at which the diagonal body of the mark contains all four corners of the screen */
  const full = Math.max((H / 2 + .646 * 600 / 502 * W / 2) / .176, W * 600 / 502 / .62) * 1.03;
  const s = Math.pow(full / h, open); /* geometric growth feels even to the eye */
  const p = FROM.map(([x, y]) => `${(W / 2 + (x - .5) * h * 502 / 600 * s).toFixed(1)},${(H / 2 + (y - .5) * h * s).toFixed(1)}`);
  return `path("M${p[0]} L${p[1]} C${p[2]} ${p[3]} ${p[4]} L${p[5]} L${p[6]} C${p[7]} ${p[8]} ${p[9]} Z")`;
}

/* eased towards the scroll position, so wheel steps do not make it jump */
let zNow = null, zRaf = 0;
function paintZoom(z) {
  const open = ease(clamp((z - .04) / .58)), k = 1 - open, say = clamp((z - .62) / .2);
  media.style.clipPath = open > .999 ? "none" : shape(open);
  photo.style.transform = `translateY(${k * (stacked() ? 17 : 15)}%) scale(${1 + .04 * k})`;
  media.style.setProperty("--dim", say);
  sides.forEach((s, i) => { s.style.opacity = clamp(1 - open * 2.2); if (!stacked()) s.style.transform = `translate(${(i ? 1 : -1) * open * 320}px,-50%)`; });
  over.style.opacity = say; over.style.transform = `translateY(${(1 - say) * 50}px)`; over.classList.toggle("live", say > .9);
}
function glide() {
  const target = progress(zoom);
  zNow = zNow === null || reduce ? target : zNow + (target - zNow) * .11;
  if (Math.abs(target - zNow) < .0008) zNow = target;
  paintZoom(zNow);
  zRaf = zNow === target ? 0 : requestAnimationFrame(glide);
}

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${scrollY / max})`;
  hd.classList.toggle("solid", scrollY > 30);
  hd.classList.toggle("onlight", $$("[data-tone=light]").some(s => { const r = s.getBoundingClientRect(); return r.top <= 42 && r.bottom > 42; }));
  countScroll();
  if (!zRaf) zRaf = requestAnimationFrame(glide);
}
let tick = false;
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; onScroll(); }); } }, { passive: true });
addEventListener("resize", onScroll);
addEventListener("load", onScroll);
onScroll();
