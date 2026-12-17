/* Direction 1. P, PL, R, HIRE, TREE come from finder-data.js */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const url = id => `https://tamkeen.bh/en/programs/${P[id].u}/`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = v => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const MOD = "M51.05,648.34l410.05-316.28c57.89-43.42,92.26-112.76,92.26-185.13V48.34L143.32,364.62c-57.89,43.42-92.26,112.76-92.26,185.13v98.59Z";

/* ---------- finder: the answers to each question are visible straight away, then one program ---------- */
let path = [];
const hero = $(".hero"), results = $("#results"), answers = $("#answers");
const nodeAt = p => p.reduce((n, i) => n.o[i].x, TREE);
const short = id => P[id].n.replace(/ \(.*\)/, "");
const options = n => n.o.map((o, i) => `<button style="animation-delay:${i * 40}ms" data-opt="${i}">${o.l}</button>`).join("");
const others = n => [...new Set([...n.top.slice(1), ...n.also])];
const more = n => others(n).length ? `<div class="more"><h3>${others(n).length > 1 ? "Other programs that may fit" : "Another program that may fit"}</h3><div>${others(n).map(id => `<a href="${url(id)}" target="_blank" rel="noopener"><b>${short(id)}</b><i aria-hidden="true">→</i></a>`).join("")}</div></div>` : "";
function result(n) {
  const id = n.top[0], p = P[id];
  return `<article class="fit"><span class="pl">${PL[p.pl]}</span><h2>${short(id)}</h2><p>${p.d}</p><div class="act"><a class="btn" href="${url(id)}" target="_blank" rel="noopener">View program →</a><p class="after">Not sure this is right? <a href="#contact">Talk to a Tamkeen advisor</a>.</p></div></article>${more(n)}`;
}
function render() {
  const n = nodeAt(path), done = !!n.r, first = !path.length;
  $("#q").textContent = done ? (others(n).length ? "Your best match" : "This program fits you") : n.q;
  hero.classList.toggle("has-res", done);
  $("#back").hidden = first;
  $("#back").textContent = done ? "↺ Start over" : "← Back";
  answers.hidden = done;
  answers.innerHTML = done ? "" : options(n);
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

/* outline marks that drift with the pointer */
$("#marks").innerHTML = [["4%", "18%", 190, 18], ["82%", "58%", 280, -26], ["70%", "12%", 90, 34], ["14%", "72%", 120, -40]]
  .map(([x, y, w, k]) => `<svg viewBox="49 46 507 605" width="${w}" style="left:${x};top:${y}" data-k="${k}"><path d="${MOD}" vector-effect="non-scaling-stroke"/></svg>`).join("");
if (!reduce) hero.addEventListener("pointermove", e => {
  const dx = e.clientX / innerWidth - .5, dy = e.clientY / innerHeight - .5;
  $$("#marks svg").forEach(s => s.style.transform = `translate(${dx * s.dataset.k}px,${dy * s.dataset.k}px)`);
});

/* ---------- pillar cards (built before the "all programs" buttons are bound) ---------- */
const CARDS = [
  ["ind", "Individual Support", "Individual Support Programs", "Training, certificates and fellowships to move your own career forward.", "../assets/img/pdf30_0.jpg"],
  ["tal", "Talent Empowerment", "Talent Empowerment Programs", "Jobs, apprenticeships and wage support that bring Bahrainis into work.", "img/talent.jpg"],
  ["ent", "Enterprise Growth", "Enterprise Growth Programs", "Funding, digital tools and advice to help your business grow.", "../assets/img/Business-Growth-copy_-copy-1.jpg"]
];
$("#cards").innerHTML = CARDS.map(([k, short, title, text, img], i) => {
  const count = Object.values(P).filter(p => p.pl === k).length;
  return `<article class="card" style="--i:${i}"><button class="spine" data-card="${i}" aria-label="Show ${title}"><b>0${i + 1}</b><span>${short}</span></button><div class="cbody"><div><h2>${title}</h2><p>${text}</p><a class="btn ghost" href="#">${count} programs →</a></div><img src="${img}" alt=""></div></article>`;
}).join("");

/* ---------- all programs ---------- */
const box = $("#allbox"); let tab = "all";
function fillAll() {
  $("#tabs").innerHTML = [["all", "All"], ...Object.entries(PL)].map(([k, v]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}">${v}</button>`).join("");
  $("#grid").innerHTML = Object.keys(P).filter(id => tab === "all" || P[id].pl === tab).map(id => `<a href="${url(id)}" target="_blank" rel="noopener">${P[id].n.replace(/ \(.*\)/, "")}<span>→</span></a>`).join("");
}
$$("[data-all]").forEach(b => b.addEventListener("click", () => { fillAll(); box.showModal(); }));
box.addEventListener("click", e => {
  if (e.target === box || e.target.closest("[data-close]")) box.close();
  const t = e.target.closest("[data-tab]"); if (t) { tab = t.dataset.tab; fillAll(); }
});

/* ---------- partners ---------- */
const LOGOS = ["bbk", "bibf", "coursera", "export-bahrain", "general-assembly", "hope", "kfh", "localized", "skills-union", "zoho"];
$("#logos").innerHTML = LOGOS.map(l => `<div><img class="${l}" src="../assets/img/partners/${l}.png" alt="${l.replace(/-/g, " ")}"></div>`).join("");

/* ---------- success stories: video cards in a horizontal slider ---------- */
/* stills stand in for the videos; names and roles from the stories published on tamkeen.bh/en/success-stories */
const CASES = [
  ["Malak Faisal", "Data Analyst – BNET", "Individuals", "Malak-Faisal-BNET-729x486.jpg", "bnet-ga-alumni"],
  ["Kawthar Alsaffar", "Founder – Mint Mail Box", "Enterprises", "Kawthar-Alsaffar-729x513.jpg", "founder-of-mint-mail-box"],
  ["Isa Almannai", "Cyber Security Specialist – BEYON Cyber", "Individuals", "Isa-Al-Mannai-729x491.jpg", "sans-alumni"],
  ["Nezar Al-Saie", "Founder – Kalaam Telecom", "Enterprises", "Nezar-Al-Saie-729x474.jpg", "kalaam-telecom"],
  ["Hamza AlGhatam", "CEO – FACEKI", "Enterprises", "FACEKI-Hamza-AlGhatam-729x486.jpg", "ceo-of-faceki"]
];
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.500v11l9-5.500z"/></svg>';
$("#vrail").innerHTML = CASES.map(([who, role, kind, img, page]) => `<article class="vcard">
  <a class="vid" href="https://tamkeen.bh/en/success-stories/${page}/" target="_blank" rel="noopener" aria-label="Watch the story of ${who}"><img src="../assets/img/${img}" alt=""><i>${PLAY}</i></a>
  <div class="vinfo"><div><span class="kind">${kind}</span><h3>${who}</h3><p>${role}</p></div><a class="pill" href="https://tamkeen.bh/en/success-stories/${page}/" target="_blank" rel="noopener">Read story <span aria-hidden="true">→</span></a></div>
</article>`).join("");

/* ---------- sliders: arrows and mouse drag (touch swipes natively) ---------- */
function slider(rail, prev, next) {
  const ends = () => { prev.disabled = rail.scrollLeft < 4; next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4; };
  const move = dir => rail.scrollBy({ left: dir * Math.min(620, rail.clientWidth * .8), behavior: reduce ? "auto" : "smooth" });
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  rail.addEventListener("scroll", ends, { passive: true });
  let from = null, dragged = false;
  rail.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) { from = [e.clientX, rail.scrollLeft]; dragged = false; } });
  addEventListener("pointermove", e => {
    if (!from) return;
    const dx = e.clientX - from[0];
    if (Math.abs(dx) > 5) { dragged = true; rail.classList.add("dragging"); }
    rail.scrollLeft = from[1] - dx;
  });
  addEventListener("pointerup", () => { from = null; rail.classList.remove("dragging"); });
  rail.addEventListener("click", e => { if (dragged) { e.preventDefault(); dragged = false; } }, true);
  rail.addEventListener("dragstart", e => e.preventDefault());
  addEventListener("resize", ends);
  ends();
}
slider($("#vrail"), $("#sprev"), $("#snext"));

/* ---------- footer feedback (prototype) ---------- */
$("#useful").addEventListener("click", e => { if (e.target.closest("button")) $("#useful").innerHTML = "<b>Thank you. This is a prototype, nothing was sent.</b>"; });

/* ---------- reveals and split headings ---------- */
$$(".split").forEach(h => h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><i style="transition-delay:${i * 70}ms">${w.replace("&", "&amp;")}</i></span>`).join(" "));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
$$(".rv,.split").forEach(el => io.observe(el));

/* ---------- scroll story ---------- */
const hd = $("#hd"), zoom = $(".zoom"), media = $(".zoom .media"), photo = $(".zoom .media img"), over = $(".over"), sides = $$(".side"),
  stack = $("#pillars"), cards = $$(".card"), stats = $("#impact"), nums = $$("#impact [data-to]"), tiles = $$(".stat");
const progress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
const narrow = () => innerWidth <= 720;

/* the brand mark point by point (0..1). The photo window is always this exact shape: it only grows until it covers the screen */
const FROM = [[0, 1], [.8163, .4729], [.9316, .4005], [1, .2849], [1, .1643], [1, 0], [.1837, .5271], [.0684, .5995], [0, .7151], [0, .8357]];
function shape(open) {
  const W = media.clientWidth, H = media.clientHeight;
  const h = Math.min(H * .74, W * .84 * 600 / 502);
  /* height at which the diagonal body of the mark contains all four corners of the screen */
  const full = Math.max((H / 2 + .646 * 600 / 502 * W / 2) / .176, W * 600 / 502 / .62) * 1.03;
  const s = Math.pow(full / h, open); /* geometric growth feels even to the eye */
  const p = FROM.map(([x, y]) => `${(W / 2 + (x - .5) * h * 502 / 600 * s).toFixed(1)},${(H / 2 + (y - .5) * h * s).toFixed(1)}`);
  return `path("M${p[0]} L${p[1]} C${p[2]} ${p[3]} ${p[4]} L${p[5]} L${p[6]} C${p[7]} ${p[8]} ${p[9]} Z")`;
}

/* about: eased towards the scroll position, so wheel steps do not make it jump */
let zNow = null, zRaf = 0;
function paintZoom(z) {
  const open = ease(clamp((z - .04) / .58)), k = 1 - open, say = clamp((z - .62) / .2);
  media.style.clipPath = open > .999 ? "none" : shape(open);
  photo.style.transform = `translateY(${k * (narrow() ? 17 : 15)}%) scale(${1 + .04 * k})`;
  media.style.setProperty("--dim", say);
  sides.forEach((s, i) => { s.style.opacity = clamp(1 - open * 2.2); if (!narrow()) s.style.transform = `translate(${(i ? 1 : -1) * open * 320}px,-50%)`; });
  over.style.opacity = say; over.style.transform = `translateY(${(1 - say) * 50}px)`; over.classList.toggle("live", say > .9);
}
function glide() {
  const target = progress(zoom);
  zNow = zNow === null || reduce ? target : zNow + (target - zNow) * .11;
  if (Math.abs(target - zNow) < .0008) zNow = target;
  paintZoom(zNow);
  zRaf = zNow === target ? 0 : requestAnimationFrame(glide);
}

/* pillar cards: each one slides from the right edge to its place on the left */
const SPINE = 76;
function pillars() {
  if (narrow()) return;
  const W = stack.firstElementChild.clientWidth, p = progress(stack) * 2;
  cards.forEach((c, i) => {
    if (i) c.style.transform = `translateX(${lerp(W - (3 - i) * SPINE, i * SPINE, ease(clamp(p - (i - 1))))}px)`;
  });
}
stack.addEventListener("click", e => {
  const b = e.target.closest("[data-card]"); if (!b || narrow()) return;
  scrollTo({ top: stack.offsetTop + (stack.offsetHeight - innerHeight) * b.dataset.card / 2, behavior: reduce ? "auto" : "smooth" });
});

/* stats: numbers count and cards rise with the scroll */
function counters(p) {
  nums.forEach((n, i) => {
    const t = reduce ? 1 : clamp((p - (i ? .24 + i * .08 : 0)) / (i ? .3 : .36));
    const to = +n.dataset.to, dec = (n.dataset.to.split(".")[1] || "").length;
    n.textContent = (to * (1 - Math.pow(1 - t, 3))).toFixed(dec);
  });
  tiles.forEach((c, i) => {
    const t = reduce ? 1 : clamp((p - .24 - i * .09) / .22);
    c.style.opacity = t; c.style.transform = `translateY(${(1 - ease(t)) * 140}px)`;
  });
}

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${scrollY / max})`;
  hd.classList.toggle("solid", scrollY > 30);
  hd.classList.toggle("onlight", $$("[data-tone=light]").some(s => { const r = s.getBoundingClientRect(); return r.top <= 42 && r.bottom > 42; }));

  if (!zRaf) zRaf = requestAnimationFrame(glide);

  pillars();
  counters(progress(stats));
}
let tick = false;
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; onScroll(); }); } }, { passive: true });
addEventListener("resize", onScroll);
addEventListener("load", onScroll);
onScroll();
