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
/* one line icon per persona, in the order of TREE.o */
const ICONS = [
  "M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-9 16-9 16 0",
  "M4 8h16v12H4zM9 8V4h6v4M4 13h16",
  "M12 21v-8M12 13C12 8 9 6 4 6c0 5 3 7 8 7zM12 11c0-5 3-7 8-7 0 5-3 7-8 7z"
];
const depth = n => n.r ? 0 : 1 + Math.max(...n.o.map(o => depth(o.x)));
function render() {
  const n = nodeAt(path), done = !!n.r, first = !path.length;
  $("#q").textContent = done ? "Your best match" : n.q;
  $("#steps").innerHTML = Array.from({ length: path.length + depth(n) }, (_, i) => `<i class="${i < path.length ? "on" : ""}"></i>`).join("");
  $("#finder").classList.toggle("done", done);
  $("#back").hidden = first;
  $("#back").textContent = done ? "↺ Start over" : "← Back";
  answers.hidden = done;
  answers.classList.toggle("first", first);
  answers.innerHTML = done ? "" : n.o.map((o, i) => `<button style="animation-delay:${i * 40}ms" data-opt="${i}">${first ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[i]}"/></svg>` : ""}<span><b>${o.l}</b>${o.s ? `<small>${o.s}</small>` : ""}</span><i aria-hidden="true">→</i></button>`).join("");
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

/* ---------- programs: three tall photo cards, each opens its own list ---------- */
const CARDS = [
  ["ind", "Individual Support Programs", "Explore programs that enable individuals to develop their skills, gain practical experience, and pursue career paths.", "../assets/img/pdf30_0.jpg"],
  ["tal", "Talent Empowerment Programs", "Discover programs that strengthen Bahraini talent through career progression, employment, and professional advancement.", "img/talent.jpg"],
  ["ent", "Enterprise Growth Programs", "Access tailored support programs to help enterprises enhance their capabilities, embrace innovation, accelerate digital transformation, and drive sustainable growth.", "../assets/img/Business-Growth-copy_-copy-1.jpg"]
];
$("#acc").innerHTML = CARDS.map(([k, title, text, img]) => `<button class="pt pt-${k}" data-all="${k}" aria-haspopup="dialog">
  <span class="pt-ph"><img src="${img}" alt=""></span><b>${title}</b><span class="pt-x">${text}</span><i aria-hidden="true">View programs →</i></button>`).join("");

/* ---------- all programs ---------- */
const box = $("#allbox"); let tab = "all";
function fillAll() {
  $("#tabs").innerHTML = [["all", "All"], ...Object.entries(PL)].map(([k, v]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}">${v}</button>`).join("");
  $("#grid").innerHTML = Object.keys(P).filter(id => tab === "all" || P[id].pl === tab).map(id => `<a href="${url(id)}" target="_blank" rel="noopener">${short(id)}<span>→</span></a>`).join("");
}
$$("[data-all]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.all || "all"; fillAll(); box.showModal(); }));
box.addEventListener("click", e => {
  if (e.target === box || e.target.closest("[data-close]")) box.close();
  const t = e.target.closest("[data-tab]"); if (t) { tab = t.dataset.tab; fillAll(); }
});

/* ---------- success stories: the row moves on by one screenful at a time ---------- */
/* names, roles and pages from tamkeen.bh/en/success-stories; video flags and the first four photos follow the mockup */
const PEOPLE = [
  ["Individuals", "Malak Faisal", "Data Analyst, BNET", "img/story-malak.jpg", "bnet-ga-alumni", 1, "50% 20%"],
  ["Enterprises", "Kawthar Alsaffar", "Founder, Mint Mail Box", "img/story-kawthar.jpg", "founder-of-mint-mail-box", 0, "50% 20%"],
  ["Individuals", "Isa Almannai", "Cyber Security Specialist, BEYON Cyber", "img/story-isa.jpg", "sans-alumni", 0, "50% 35%"],
  ["Enterprises", "Nezar Al-Saie", "Founder, Kalaam Telecom", "img/story-nezar.jpg", "kalaam-telecom", 1, "50% 20%"],
  ["Enterprises", "Hamza AlGhatam", "CEO, FACEKI", "../assets/img/FACEKI-Hamza-AlGhatam-729x486.jpg", "ceo-of-faceki", 1, "50% 30%"],
  ["Individuals", "Heba Mahdi", "Sports helmet designer, Racing Force Group", "../assets/img/Hiba-Mahdi-729x513.jpg", "", 0, "50% 20%"],
  ["Individuals", "Sara Khalaf", "Information Security Officer, Khaleeji Bank", "../assets/img/Sarah-Khalaf-729x489.jpg", "", 0, "50% 20%"]
];
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.500v11l9-5.500z"/></svg>';
const cards = copy => PEOPLE.map(([kind, who, role, img, page, video, pos]) => `<a class="who${video ? " v" : ""}" href="https://tamkeen.bh/en/success-stories/${page ? page + "/" : ""}" target="_blank" rel="noopener"${copy ? ' aria-hidden="true" tabindex="-1"' : ""}>
  <span class="ph"><img src="${img}" alt="" style="object-position:${pos}"><small>${kind}</small>${video ? `<em>${PLAY}</em>` : ""}<s aria-hidden="true">↗</s></span>
  <b>${who}</b><i>${role}</i></a>`).join("");
const strip = $("#reel"), reel = strip.parentElement, total = PEOPLE.length;
strip.innerHTML = cards(true) + cards(false) + cards(true);
const whos = [...strip.children];
let first = total;
function place(animate) {
  if (reduce) return;
  strip.style.transition = animate ? "" : "none";
  strip.style.transform = `translateX(${whos[0].offsetLeft - whos[first].offsetLeft}px)`;
}
function nextPack() {
  const room = strip.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(strip).paddingLeft);
  let n = first + 1;
  while (n + 1 < whos.length && whos[n].offsetLeft + whos[n].offsetWidth - whos[first].offsetLeft <= room) n++;
  first = n; place(true);
}
function prevPack() {
  if (first <= total) { first += total; place(false); strip.offsetWidth; }
  const room = strip.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(strip).paddingLeft);
  let n = first - 1;
  while (n > 0 && whos[first].offsetLeft - whos[n - 1].offsetLeft <= room) n--;
  first = n; place(true);
}
$$("[data-reel]").forEach(b => b.addEventListener("click", () => {
  const dir = +b.dataset.reel;
  if (reduce) return reel.scrollBy({ left: dir * reel.clientWidth * .8 });
  dir > 0 ? nextPack() : prevPack();
}));
/* once a pack lands in the last copy, jump back to the same cards in the middle one */
strip.addEventListener("transitionend", e => { if (e.target === strip && first >= 2 * total) { first -= total; place(false); } });
setInterval(() => { if (!reduce && !document.hidden && !reel.closest("section").matches(":hover, :focus-within")) nextPack(); }, 4500);
addEventListener("resize", () => place(false));
reel.addEventListener("focusin", e => { reel.scrollLeft = 0; const i = whos.indexOf(e.target.closest(".who")); if (i >= 0) { first = i; place(true); } });
place(false);

/* ---------- latest: cards that take turns ---------- */
/* tag, title, text, image, image focus, program: the client fills these in */
const NEWS = [
  ["Announcement", "AI Training Program Initiative", "AI Generalist, AI Specialist and AI for Executives tracks for Bahraini professionals are now open.", "img/banner-man.jpg", "50% 40%", "ai"],
  ["Now open", "Apprenticeship Program", "30% study, 70% on-the-job training in trades, IT and cybersecurity.", "img/banner-man.jpg", "50% 40%", "appr"],
  ["New initiative", "Freelancers Support Initiative", "A pathway to a virtual CR (Sijili) for jobseekers who want to freelance.", "img/banner-man.jpg", "50% 40%", "freelance"]
];
const car = $("#slides"), rail = car.querySelector(".bnrail"), dots = car.querySelector(".dots");
rail.innerHTML = NEWS.map(([tag, title, text, img, pos, id]) => `<article class="bn"><div><small>${tag}</small><h3>${title}</h3><p>${text}</p><a class="btn" href="${url(id)}" target="_blank" rel="noopener">Learn more →</a></div><img src="${img}" alt="" style="object-position:${pos}"></article>`).join("");
dots.innerHTML = NEWS.map(([, title], i) => `<button data-slide="${i}" aria-label="${title}"></button>`).join("");
let at = 0;
function show(i) {
  at = (i + NEWS.length) % NEWS.length;
  rail.style.transform = `translateX(calc(${-at} * (100% + var(--gap))))`;
  [...rail.children].forEach((f, k) => f.inert = k !== at);
  [...dots.children].forEach((d, k) => { d.classList.toggle("on", k === at); d.setAttribute("aria-current", k === at); });
}
car.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  show(b.dataset.slide !== undefined ? +b.dataset.slide : at + +b.dataset.step);
});
setInterval(() => { if (!reduce && !document.hidden && !car.matches(":hover, :focus-within")) show(at + 1); }, 6000);
show(0);

/* ---------- get in touch: the cards move the map ---------- */
$$(".place").forEach(b => b.addEventListener("click", () => {
  $("#map").src = b.dataset.map;
  $$(".place").forEach(p => { p.classList.toggle("on", p === b); p.setAttribute("aria-pressed", p === b); });
}));

/* ---------- partners: two identical runs make a seamless loop ---------- */
const LOGOS = ["bbk", "bibf", "coursera", "export-bahrain", "general-assembly", "hope", "kfh", "localized", "skills-union", "zoho"];
const run = hidden => LOGOS.map(l => `<div${hidden ? ' aria-hidden="true"' : ""}><img class="${l}" src="../assets/img/partners/${l}.png" alt="${hidden ? "" : l.replace(/-/g, " ")}"></div>`).join("");
$("#logos").innerHTML = run(false) + run(true);

/* ---------- resources: a chip filters the row, a second click shows everything again ---------- */
$$(".filters button").forEach(b => b.addEventListener("click", () => {
  const f = b.classList.contains("on") ? null : b.dataset.f;
  $$(".filters button").forEach(x => { x.classList.toggle("on", x.dataset.f === f); x.setAttribute("aria-pressed", x.dataset.f === f); });
  $$(".feedrow .fc").forEach(c => c.hidden = !!f && c.dataset.kind !== f);
  $$(".fbtns [data-for]").forEach(a => a.hidden = !!f && a.dataset.for !== f);
  $(".feedrow").scrollLeft = 0;
}));

$$("[data-feed]").forEach(b => b.addEventListener("click", () => {
  const row = $(".feedrow");
  row.scrollBy({ left: +b.dataset.feed * (row.clientWidth + 20), behavior: reduce ? "auto" : "smooth" });
}));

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
const field = $("#field");
const MARK = new Path2D("M0 600 L409.8 283.7 C467.7 240.3 502 171 502 98.6 L502 0 L92.2 316.3 C34.3 359.7 0 429 0 501.4 Z");
const hit = document.createElement("canvas").getContext("2d"), pts2 = [];
for (let y = 9; y < 600; y += 23) for (let x = 9; x < 502; x += 23) if (hit.isPointInPath(MARK, x, y)) pts2.push([x, y]);
pts2.sort((a, b) => a[1] - b[1] || b[0] - a[0]); /* they light up from the top */
field.innerHTML = `<svg viewBox="0 0 502 600">${pts2.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8"${i % 7 === 3 ? ' class="hot"' : ""}/>`).join("")}</svg>`;
const squares = [...field.querySelectorAll("circle")];
if (reduce) squares.forEach(d => d.classList.add("on"));
function countScroll() {
  if (reduce) return;
  nums.forEach(el => {
    const t = clamp((innerHeight - el.parentElement.getBoundingClientRect().top) / (innerHeight * .3));
    el.textContent = (+el.dataset.to * t).toFixed((el.dataset.to.split(".")[1] || "").length);
    if (el.dataset.to === "300") squares.forEach((d, i) => d.classList.toggle("on", i < squares.length * t));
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
