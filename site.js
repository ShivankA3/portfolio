/* Site engine. You shouldn't need to edit this — all content lives in content.js. */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PAGE = document.body.dataset.page;               // home | work | blog | interests | post | project
/* Fill-in-once details: swaps {name}, {email}, {accent}... for their values everywhere in content.js */
const TOKENS = {
  name: SITE.name, role: SITE.role, location: SITE.location, email: SITE.email, linkedin: SITE.linkedin,
  github: SITE.github, resume: SITE.resume, blogIntro: SITE.blogIntro,
  firstName: SITE.name.trim().split(/\s+/)[0],
  handle: SITE.name.toLowerCase().replace(/\s+/g, ""),
  accent: SITE.theme.accent, accent2: SITE.theme.accent2, accent3: SITE.theme.accent3, textColor: SITE.theme.text,
};
function fill(v, depth = 0) {
  if (typeof v === "string") {
    const out = v.replace(/\{(\w+)\}/g, (m, k) => TOKENS[k] ?? m);
    return out !== v && depth < 3 ? fill(out, depth + 1) : out;   // a detail may itself use another detail
  }
  if (Array.isArray(v)) return v.map(x => fill(x));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]));
  return v;
}
const S = fill(SITE), H = S.home;
S.contact.links = S.contact.links.filter(l => l.href && l.href !== "#" && l.href !== "mailto:");   // unfilled links stay hidden
const TZ = !S.timeZone || S.timeZone === "auto" ? Intl.DateTimeFormat().resolvedOptions().timeZone : S.timeZone;
const posts = [...S.posts].sort((a, b) => b.date.localeCompare(a.date));
const readMins = p => Math.max(1, Math.round(p.body.split(/\s+/).length / 220));
const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const postUrl = p => `post.html?p=${encodeURIComponent(p.slug)}`;
const hasPage = p => !!(p.slug && (p.body || p.video));   // projects with a write-up or video get their own page
const projectUrl = p => hasPage(p) ? `project.html?p=${encodeURIComponent(p.slug)}` : p.url;
const italics = s => esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>");

/* ---------- theme + meta ---------- */
const root = document.documentElement.style, T = S.theme || {};
[["--accent", T.accent], ["--accent-2", T.accent2], ["--accent-3", T.accent3], ["--bg", T.background], ["--fg", T.text]]
  .forEach(([k, v]) => v && root.setProperty(k, v));
document.body.classList.toggle("no-grain", T.grain === false);
document.body.classList.toggle("no-cursor", T.customCursor === false);
const icon = $("link[rel=icon]");
if (icon && T.accent) icon.href = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="${T.accent}"/></svg>`);
document.head.insertAdjacentHTML("beforeend", `<meta name="description" content="${esc(S.description)}">`);

/* split text into animated letters; *x* = italic serif */
function letters(lines, step = 0.04) {
  let d = 0;
  return lines.map(line => line.split(/(\*[^*]+\*)/).map(part => {
    const it = part.startsWith("*"), txt = it ? part.slice(1, -1) : part;
    const ch = txt.split(/( +)/).map(word => !word.trim() ? word :
      `<span style="white-space:nowrap">${[...word].map(c => `<span class="ch" style="animation-delay:${(d += step).toFixed(2)}s">${esc(c)}</span>`).join("")}</span>`).join("");
    return it ? `<em>${ch}</em>` : ch;
  }).join("")).join("<br/>");
}

/* ---------- top bar + INDEX menu ---------- */
const HREF = { home: "index.html", work: "work.html", blog: "blog.html", interests: "interests.html", contact: "index.html#contact", teams: "index.html#teams" };
const COUNT = { work: S.projects.length, blog: S.posts.length, interests: S.interests.length, teams: S.teams.length };
const hasInterests = S.interests.length || S.now.length || S.stickers.length;
const NAV = S.menu.filter(m => m.show !== false && (m.page !== "interests" || hasInterests) && (m.page !== "teams" || S.teams.length));
const pageSlug = new URLSearchParams(location.search).get("p");
const TEAM = PAGE === "project" && S.teams.find(t => t.slug && t.slug === pageSlug);   // a team's own page uses project.html too
const curKey = TEAM ? "teams" : { post: "blog", project: "work" }[PAGE] || PAGE;
if (curKey !== "home" && !NAV.some(n => n.page === curKey)) location.replace("index.html");   // hidden page opened directly
const curIdx = Math.max(0, NAV.findIndex(n => n.page === curKey));
const curLabel = (NAV[curIdx] || {}).label || "";
document.title = PAGE === "post" ? S.name : `${S.name} — ${PAGE === "home" ? S.role : curLabel}`;

document.body.insertAdjacentHTML("afterbegin", `
  <div class="cursor" id="cursor"></div>
  <div class="progress" id="progress"></div>
  <div class="toast" id="toast">${esc(S.contact.copiedMessage)}</div>
  <header class="topbar">
    <a class="logo" href="index.html">${esc(S.logo)}<em>.</em></a>
    <span class="here">${esc(curLabel)} — ${String(curIdx + 1).padStart(2, "0")} / ${String(NAV.length).padStart(2, "0")}</span>
    <button class="index-btn" id="indexBtn" aria-expanded="false" aria-controls="menu"><i></i><span>Index</span></button>
  </header>
  <div class="menu" id="menu" aria-hidden="true">
    <div class="label">Index</div>
    <ol>${NAV.map((n, i) => `<li><a href="${HREF[n.page]}" class="${n.page === curKey ? "current" : ""}" style="--d:${0.25 + i * 0.07}s">
      <span class="num">${String(i + 1).padStart(2, "0")}</span>
      <span class="word">${esc(n.label)}${COUNT[n.page] ? `<sup>(${String(COUNT[n.page]).padStart(2, "0")})</sup>` : ""}</span>
      <span class="hint">${esc(n.hint)} →</span></a></li>`).join("")}</ol>
    <div class="menu-foot">
      <span>${S.contact.links.map(l => `<a href="${l.href}" target="${l.href.startsWith("http") ? "_blank" : "_self"}" rel="noopener">${esc(l.label)}</a>`).join(" · ")}</span>
      <span>${esc(S.location)}</span>
    </div>
  </div>`);

const menuBtn = $("#indexBtn");
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  $("#menu").setAttribute("aria-hidden", !open);
  menuBtn.querySelector("span").textContent = open ? "Close" : "Index";
}
menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
$$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* ---------- reveal on scroll + count-up ---------- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  en.target.querySelectorAll("b[data-n]").forEach(b => {
    const n = +b.dataset.n, s = b.dataset.s, t0 = performance.now();
    (function tick(t) {
      const k = Math.min(1, (t - t0) / 1400);
      b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + s;
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  });
  io.unobserve(en.target);
}), { threshold: 0.12 });
function afterRender() { $$(".reveal:not(.in)").forEach(el => io.observe(el)); }

/* ---------- building blocks ---------- */
function projectRow(p, i, withYear) {
  const rep = Array(6).fill(`<span>${esc(p.blurb)} ✦</span>`).join("");
  return `<a class="proj reveal" href="${esc(projectUrl(p))}" ${hasPage(p) ? "" : 'target="_blank" rel="noopener"'} data-i="${S.projects.indexOf(p)}">
    <span class="idx">${String(i + 1).padStart(2, "0")}</span>
    ${withYear ? `<span class="year">${p.year}</span>` : ""}
    <span class="name"><span class="static">${esc(p.name)}</span><span class="track"><span class="inner">${rep}${rep}</span></span></span>
    <span class="desc">${esc(p.blurb)}<small>${p.tags.map(esc).join(" · ")}</small></span>
    <span class="arrow">→</span></a>`;
}
const teamLogo = t => t.logo ? `<img class="team-logo" data-find="${esc(t.logo)}" alt="${esc(t.logoAlt || t.name)} logo" hidden>` : "";
function teamCard(t) {   // blank details are left out
  const meta = [...(t.roles || []), t.years].filter(Boolean);
  return `<article class="team reveal" style="--c:${esc(t.color || S.theme.accent)}">
    ${teamLogo(t)}
    <h3>${esc(t.name)}</h3>
    ${t.fullName ? `<div class="full">${esc(t.fullName)}</div>` : ""}
    ${meta.length ? `<div class="meta-row">${meta.map(m => `<span class="tagpill">${esc(m)}</span>`).join("")}</div>` : ""}
    ${t.text ? `<p>${esc(t.text)}</p>` : ""}
    ${t.highlights?.length ? `<ul>${t.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
    ${t.slug ? `<a class="team-page" href="project.html?p=${encodeURIComponent(t.slug)}">${esc(t.pageLabel || "Read more")} →</a>` : ""}
    ${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.linkLabel || "Learn more")} ↗</a>` : ""}</article>`;
}
function postCard(p) {
  return `<a class="card-x reveal" href="${postUrl(p)}">
    <div class="meta"><span>${p.tags.map(esc).join(" · ")}</span><span>${readMins(p)} min ↗</span></div>
    <div><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></div>
    <div class="meta"><span>${fmtDate(p.date)}</span><span style="width:10px;height:10px;border-radius:50%;background:${p.color}"></span></div></a>`;
}
function postRow(p) {
  return `<a class="post-row reveal" href="${postUrl(p)}" style="--c:${p.color}">
    <span class="date">${fmtDate(p.date)}</span>
    <div><h3>${esc(p.title)}</h3><div class="ex">${esc(p.excerpt)}</div></div>
    <span class="meta-row tags">${p.tags.map(t => `<span class="tagpill">${esc(t)}</span>`).join("")}<span>${readMins(p)} min</span></span>
    <span class="arrow">→</span></a>`;
}
function chips(el, items, onPick) {
  const counts = {};
  items.forEach(it => it.tags.forEach(t => counts[t] = (counts[t] || 0) + 1));
  el.innerHTML = `<button class="chip on" data-t="">All<sup>${items.length}</sup></button>` +
    Object.keys(counts).sort().map(t => `<button class="chip" data-t="${esc(t)}">${esc(t)}<sup>${counts[t]}</sup></button>`).join("");
  el.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    el.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
    onPick(b.dataset.t);
  });
}
const bigTitle = word => `<section class="big-title"><div class="stick"><h2>${esc(word)}</h2></div></section>`;
const pageHead = (eyebrow, cfg) => `<section class="page-head">
    <div class="eyebrow">${eyebrow}</div><h1>${letters([cfg.title], 0.06)}</h1><p class="sub">${esc(cfg.subtitle)}</p></section>`;
const showing = key => NAV.some(n => n.page === key);
const featuredPosts = () => [...posts.filter(p => p.featured), ...posts.filter(p => !p.featured)];

/* ---------- pages ---------- */
const main = $("main");

if (PAGE === "home") {
  const band = [...S.interests.map(i => `${i.emoji} ${i.title}`), ...S.stickers];
  const bandHtml = band.map(b => `<span>${esc(b)}</span><i>✦</i>`).join("");
  main.innerHTML = `
  <section class="hero" id="top">
    <div class="blob" id="blob"></div>
    <h1 id="heroTitle">${letters(H.heroLines)}</h1>
    <div class="tag"><span>${esc(S.role)}</span><span class="scroll-hint">Scroll <span>↓</span></span><span>${esc(S.location)}</span></div>
  </section>
  <section class="about solo" id="about">
    ${H.photo ? `<div class="pwrap" hidden><div class="portrait reveal">
      <img id="portraitImg" alt="Portrait of ${esc(S.name)}" />
      ${H.sticker ? `<div class="sticker">${esc(H.sticker)}</div>` : ""}
    </div></div>` : ""}
    <div>
      <p class="statement" id="statement">${H.statement.split(/(\[\[[^\]]+\]\])/).flatMap(part =>
        part.startsWith("[[") ? [`<span class="w hl">${esc(part.slice(2, -2))}</span>`]
        : part.split(/(\s+)/).map(w => /^\s+$/.test(w) || !w ? w : `<span class="w">${esc(w)}</span>`)).join("")}</p>
      ${H.stats.length ? `<div class="stats">${H.stats.map(s => `<div class="stat reveal"><b data-n="${s.number}" data-s="${esc(s.suffix)}">0${esc(s.suffix)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>` : ""}
    </div>
  </section>
  ${showing("interests") && band.length ? `<a class="band" href="interests.html" aria-label="${esc(H.interestsBand)}">
    <span class="band-label">${esc(H.interestsBand)} →</span>
    <div class="band-track"><div class="band-inner">${bandHtml}${bandHtml}</div></div></a>` : ""}
  ${showing("work") ? `${bigTitle(NAV.find(n => n.page === "work").label)}
  <section class="projects" id="work">
    <p class="intro-line reveal">${esc(H.workIntro)}</p>
    <div>${S.projects.filter(p => p.featured).map((p, i) => projectRow(p, i)).join("")}</div>
    <a class="see-all" href="work.html">All ${S.projects.length} projects <span>→</span></a>
  </section>` : ""}
  ${showing("teams") ? `<section class="teams" id="teams">
    <h2 class="reveal">${italics(S.teamsSection.title)}</h2>
    <p class="intro-line reveal">${esc(S.teamsSection.subtitle)}</p>
    <div class="team-grid">${S.teams.map(teamCard).join("")}</div>
  </section>` : ""}
  ${showing("blog") ? `${bigTitle(NAV.find(n => n.page === "blog").label)}
  <section id="blog" style="padding-bottom:20vh">
    <p class="intro-line reveal">${esc(S.blogIntro)}</p>
    <div class="cards" style="padding-bottom:0">${featuredPosts().slice(0, H.blogHighlights || 3).map(postCard).join("")}</div>
    <a class="see-all" href="blog.html">Read all ${S.posts.length} posts <span>→</span></a>
  </section>` : ""}`;

  const img = $("#portraitImg");
  if (img) {
    // the portrait only appears once its file exists
    img.onload = () => { $(".pwrap").hidden = false; $("#about").classList.remove("solo"); };
    img.onerror = () => $(".pwrap").remove();
    img.src = H.photo;
  }

  const chars = $$(".hero .ch");
  addEventListener("mousemove", e => {
    if (reduce || scrollY > innerHeight) return;
    chars.forEach(ch => {
      const r = ch.getBoundingClientRect();
      const dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY;
      const d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 160);
      ch.style.transform = f ? `translate(${dx / d * f * 30}px, ${dy / d * f * 30}px) rotate(${dx / d * f * 14}deg)` : "";
    });
  });
}

if (PAGE === "work") {
  main.innerHTML = `${pageHead(`Selected projects · ${S.projects.length} total`, S.workPage)}
  <section class="projects"><div class="toolbar" id="chips"></div><div id="projAll"></div></section>`;
  const draw = tag => {
    const items = S.projects.filter(p => !tag || p.tags.includes(tag));
    $("#projAll").innerHTML = items.map((p, i) => projectRow(p, i, true)).join("") || `<p class="empty">Nothing here yet.</p>`;
    afterRender();
  };
  chips($("#chips"), S.projects, draw);
  draw("");
}

if (PAGE === "blog") {
  const [lead, ...rest] = featuredPosts();
  main.innerHTML = `${pageHead(`${S.posts.length} posts · latest ${posts[0] ? fmtDate(posts[0].date) : "—"}`, S.blogPage)}
  <section>
    ${lead ? `<a class="feature reveal" href="${postUrl(lead)}">
      <div class="cover" style="background:${lead.color}"><span class="flag">Featured</span><b>${esc(lead.title[0])}</b></div>
      <div class="body">
        <div class="meta-row"><span>${fmtDate(lead.date)}</span><span>${readMins(lead)} min read</span></div>
        <div><h2>${esc(lead.title)}</h2><p>${esc(lead.excerpt)}</p></div>
        <div class="meta-row">${lead.tags.map(t => `<span class="tagpill">${esc(t)}</span>`).join("")}</div>
      </div></a>` : ""}
    <div class="toolbar"><div id="chips" style="display:contents"></div><input class="search" id="search" placeholder="Search posts…" /></div>
    <div id="blogList" style="padding-bottom:16vh"></div>
  </section>`;
  let tag = "", q = "";
  const draw = () => {
    const pool = tag || q ? posts : rest;
    const items = pool.filter(p => (!tag || p.tags.includes(tag)) &&
      (!q || (p.title + " " + p.excerpt + " " + p.body).toLowerCase().includes(q)));
    $("#blogList").innerHTML = items.map(postRow).join("") || `<p class="empty">No posts match that.</p>`;
    afterRender();
  };
  chips($("#chips"), S.posts, t => { tag = t; draw(); });
  $("#search").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); draw(); });
  draw();
}

if (PAGE === "interests") {
  const P = S.interestsPage;
  main.innerHTML = `${pageHead(`${S.interests.length} obsessions · ${S.stickers.length} small joys`, P)}
  ${S.interests.length ? `<section class="int-sec">
    <h3 class="sec-label reveal">${esc(P.cardsHeading)}</h3>
    <div class="bento">${S.interests.map((it, i) => `
      <div class="flip reveal ${it.size || ""}" tabindex="0" style="--c:${it.color}; transition-delay:${i * 0.06}s">
        <div class="flip-inner">
          <div class="face front"><span class="emo">${esc(it.emoji)}</span><div><h4>${esc(it.title)}</h4><p>${esc(it.text)}</p></div><span class="turn">↻</span></div>
          <div class="face back"><span class="emo">${esc(it.emoji)}</span><p>${esc(it.back)}</p></div>
        </div>
      </div>`).join("")}</div>
  </section>` : ""}
  ${S.now.length ? `<section class="int-sec">
    <h3 class="sec-label reveal">${esc(P.nowHeading)} <span class="pulse"></span></h3>
    <div>${S.now.map(n => `<div class="now-row reveal"><span class="now-label">${esc(n.label)}</span><span class="now-item">${esc(n.item)}</span><span class="now-note">${esc(n.note)}</span></div>`).join("")}</div>
  </section>` : ""}
  ${S.stickers.length ? `<section class="int-sec">
    <h3 class="sec-label reveal">${esc(P.stickersHeading)} <small>${esc(P.stickersHint)}</small></h3>
    <div class="board reveal" id="board">${S.stickers.map(s => `<span class="stk">${esc(s)}</span>`).join("")}</div>
  </section>` : ""}`;

  // tap to flip on touch screens
  $$(".flip").forEach(f => f.addEventListener("click", () => f.classList.toggle("flipped")));

  // scatter + drag stickers
  const board = $("#board");
  if (board) {
    const colors = [S.theme.accent, S.theme.accent2, S.theme.accent3, S.theme.text, ...S.interests.map(i => i.color)];
    let z = 10;
    const place = () => $$(".stk").forEach((s, i) => {
      const bw = board.clientWidth - s.offsetWidth - 10, bh = board.clientHeight - s.offsetHeight - 10;
      s.style.left = Math.random() * bw + 5 + "px"; s.style.top = Math.random() * bh + 5 + "px";
      s.style.setProperty("--r", (Math.random() * 24 - 12).toFixed(1) + "deg");
      s.style.background = colors[i % colors.length];
    });
    place();
    $$(".stk").forEach(s => s.addEventListener("pointerdown", e => {
      e.preventDefault(); s.setPointerCapture(e.pointerId); s.classList.add("drag"); s.style.zIndex = ++z;
      const ox = e.clientX - s.offsetLeft, oy = e.clientY - s.offsetTop;
      const move = ev => {
        s.style.left = Math.min(board.clientWidth - s.offsetWidth, Math.max(0, ev.clientX - ox)) + "px";
        s.style.top = Math.min(board.clientHeight - s.offsetHeight, Math.max(0, ev.clientY - oy)) + "px";
      };
      const up = () => { s.classList.remove("drag"); s.removeEventListener("pointermove", move); s.removeEventListener("pointerup", up); };
      s.addEventListener("pointermove", move); s.addEventListener("pointerup", up);
    }));
  }
}

if (PAGE === "post") {
  const slug = new URLSearchParams(location.search).get("p");
  const i = posts.findIndex(p => p.slug === slug), p = posts[i];
  if (!p) {
    main.innerHTML = `<section class="post-head"><a class="back" href="blog.html">← All posts</a><h1>Post not found.</h1></section>`;
  } else {
    document.title = `${p.title} — ${S.name}`;
    const newer = posts[i - 1], older = posts[i + 1];
    main.innerHTML = `
    <section class="post-head">
      <a class="back" href="blog.html">← All posts</a>
      <h1>${esc(p.title)}</h1>
      <div class="meta-row"><span>${fmtDate(p.date)}</span><span>${readMins(p)} min read</span>${p.tags.map(t => `<span class="tagpill">${esc(t)}</span>`).join("")}</div>
    </section>
    <section><div class="post-cover" style="background:${p.color}"></div><article class="prose">${renderBody(p.body)}</article>
      <div class="pager">
        ${older ? `<a href="${postUrl(older)}"><small>← Older</small><b>${esc(older.title)}</b></a>` : "<span></span>"}
        ${newer ? `<a class="next" href="${postUrl(newer)}"><small>Newer →</small><b>${esc(newer.title)}</b></a>` : ""}
      </div>
    </section>`;
  }
}

if (PAGE === "project") {
  const p = TEAM ? { ...TEAM, blurb: TEAM.fullName, year: TEAM.years, tags: TEAM.roles || [] }
    : S.projects.find(x => hasPage(x) && x.slug === pageSlug);
  const back = TEAM ? `<a class="back" href="index.html#teams">← ${esc(curLabel)}</a>` : `<a class="back" href="work.html">← All projects</a>`;
  if (!p) {
    main.innerHTML = `<section class="post-head"><a class="back" href="work.html">← All projects</a><h1>Project not found.</h1></section>`;
  } else {
    document.title = `${p.name} — ${S.name}`;
    main.innerHTML = `
    <section class="post-head">
      ${back}
      ${TEAM ? teamLogo(TEAM) : ""}
      <h1>${esc(p.name)}</h1>
      <p class="proj-sub">${esc(p.blurb)}</p>
      <div class="meta-row"><span>${esc(p.year)}</span>${p.tags.map(t => `<span class="tagpill">${esc(t)}</span>`).join("")}</div>
    </section>
    <section><div class="post-cover" style="background:${p.color}"></div>
      ${p.video ? `<div class="video">${videoEmbed(p.video, p.name)}</div>` : ""}
      ${p.body || p.stages ? `<article class="prose">${renderBody(p.body || "")}${stagesHtml(p)}</article>` : ""}
      ${p.portfolio ? `<div class="proj-link" id="portfolio" hidden><a class="magnet primary" href="${esc(p.portfolio)}" target="_blank" rel="noopener">${esc(p.portfolioLabel || "Read our portfolio")} <span>↗</span></a></div>` : ""}
      ${p.url && p.url !== "#" ? `<div class="proj-link"><a class="magnet primary" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.linkLabel || "Visit project")} <span>↗</span></a></div>` : ""}
    </section>`;
  }
}

/* the portfolio button only appears once its file has been added */
if ($("#portfolio")) fetch($("#portfolio a").getAttribute("href"), { method: "HEAD" })
  .then(r => { if (r.ok) $("#portfolio").hidden = false; }).catch(() => {});

/* design stages: what went wrong, what changed, how it turned out. Unfilled stages and blanks are left out */
function stagesHtml(p) {
  const parts = [["problem", "The problem"], ["change", "What we changed"], ["result", "How it turned out"]];
  const done = (p.showStages === false ? [] : p.stages || []).filter(s => s.photo || parts.some(([k]) => s[k]));
  const written = s => parts.some(([k]) => s[k]);   // a stage with only a photo waits for that photo
  return !done.length ? "" : `<h2 class="stages-head" ${done.some(written) ? "" : "hidden"}>${esc(p.stagesHeading)}</h2><ol class="stages" style="--c:${esc(p.color)}">${done.map((s, i) => `<li ${written(s) ? "" : "hidden"}>
    <small>Stage</small>${s.title ? `<h3>${esc(s.title)}</h3>` : ""}
    ${s.photo ? `<figure hidden><img data-find="${esc(s.photo)}" alt="${esc(s.title || `Stage ${i + 1}`)}"></figure>` : ""}
    ${parts.filter(([k]) => s[k]).map(([k, label]) => `<p><strong>${label}:</strong> ${esc(s[k])}</p>`).join("")}</li>`).join("")}</ol>`;
}

/* Vimeo link, YouTube link, or a video file in this folder */
function videoEmbed(url, name) {
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/), yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]+)/);
  const src = vimeo ? `https://player.vimeo.com/video/${vimeo[1]}?title=0&byline=0&portrait=0` : yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : "";
  return src ? `<iframe src="${src}" title="${esc(name)} video" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`
    : `<video src="${esc(url)}" controls playsinline></video>`;
}

/* tiny markdown for blog posts and project pages */
function renderBody(md) {
  const inline = s => esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${/^(https?:|mailto:|[\w./#?=-]+$)/.test(u) ? u : "#"}">${t}</a>`);
  return md.trim().split(/\n\s*\n/).map(b => {
    b = b.trim();
    if (b.startsWith("## ")) return `<h2>${inline(b.slice(3))}</h2>`;
    const imgs = b.split("\n").map(l => l.trim().match(/^!\[(.*)\]\(([^)\s]+)\)$/));   // ![caption](photo.jpg), one per line
    if (imgs.every(Boolean)) {
      const figs = imgs.map(m => `<figure><img src="${esc(m[2])}" alt="${esc(m[1].replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"))}" loading="lazy"><figcaption>${inline(m[1])}</figcaption></figure>`).join("");
      return figs && imgs.length > 1 ? `<div class="photo-row">${figs}</div>` : figs;
    }
    const demo = b.match(/^@\[(.*)\]\(([\w-]+\.html)\)$/);   // @[title](page.html) = an interactive page from this folder
    if (demo) return `<iframe class="demo" src="${demo[2]}?embed" title="${esc(demo[1])}"></iframe>`;
    if (b.startsWith("> ")) return `<blockquote>${inline(b.replace(/^> ?/gm, ""))}</blockquote>`;
    if (/^- /.test(b)) return `<ul>${b.split("\n").map(l => `<li>${inline(l.replace(/^- /, ""))}</li>`).join("")}</ul>`;
    return `<p>${inline(b)}</p>`;
  }).join("");
}

/* interactive diagrams: grow to fit their content, and hide the custom cursor while the mouse is inside */
$$("iframe.demo").forEach(f => {
  f.addEventListener("load", () => {
    const inner = f.contentDocument?.querySelector("main");
    if (inner) new ResizeObserver(() => { f.style.height = Math.ceil(inner.getBoundingClientRect().height) + 4 + "px"; }).observe(inner);
  });
  f.addEventListener("mouseenter", () => { $("#cursor").style.opacity = 0; });
  f.addEventListener("mouseleave", () => { $("#cursor").style.opacity = ""; });
});

/* photos named without an ending ("ftc-logo"): find the uploaded file whatever its type, and stay hidden until it exists */
$$("img[data-find]").forEach(async img => {
  const name = img.dataset.find;
  const tries = /\.\w+$/.test(name) ? [name] : ["jpeg", "jpg", "png", "JPG", "PNG", "JPEG", "webp", "svg"].map(x => `${name}.${x}`);
  const works = src => new Promise(ok => { const t = new Image(); t.onload = () => ok(true); t.onerror = () => ok(false); t.src = src; });
  for (const src of tries) if (await works(src)) {
    img.src = src; img.hidden = false;
    const fig = img.closest("figure"), li = img.closest("li");
    if (fig) fig.hidden = false;
    if (li) { li.hidden = false; $(".stages-head").hidden = false; }
    return;
  }
});

/* a photo whose file isn't uploaded yet shows a "coming soon" box until it is */
$$(".prose figure img:not([data-find])").forEach(img => {
  const soon = () => img.replaceWith(Object.assign(document.createElement("div"), { className: "photo-soon", textContent: "Photo coming soon" }));
  if (img.complete && !img.naturalWidth && img.loading !== "lazy") soon(); else img.addEventListener("error", soon);
  img.loading = "eager";
});

/* ---------- contact + footer on every page ---------- */
main.insertAdjacentHTML("beforeend", `
  <section class="contact" id="contact">
    <h2 class="reveal">${S.contact.heading.map(italics).join("<br/>")}</h2>
    <div class="contact-row reveal">${S.contact.links.map((l, i) => `<a class="magnet${l.primary ? " primary" : ""}" href="${l.href}" data-i="${i}" target="${l.href.startsWith("http") ? "_blank" : "_self"}" rel="noopener">${esc(l.label)} <span>↗</span></a>`).join("")}</div>
    <footer>
      <span>© ${new Date().getFullYear()} ${esc(S.name)}</span>
      <span>Local time <span class="clock" id="clock"></span> <span id="tzLabel"></span></span>
      <a href="#" onclick="scrollTo({top:0});return false">Back to top ↑</a>
    </footer>
  </section>`);
document.body.insertAdjacentHTML("beforeend", `<div class="preview" id="preview"><div class="card" id="previewCard"></div></div>`);
afterRender();

/* ---------- cursor, project preview, card tilt ---------- */
const cursor = $("#cursor"), preview = $("#preview"), pcard = $("#previewCard");
let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, px = mx, py = my, hoverRow = null;
function setHoverRow(row) {
  if (row === hoverRow) return;
  hoverRow = row;
  if (!row) return preview.classList.remove("show");
  const p = S.projects[row.dataset.i];
  pcard.style.background = p.color;
  pcard.innerHTML = p.image ? `<img src="${p.image}" alt="">` : esc(p.name);
  preview.classList.add("show");
}
addEventListener("mousemove", e => {
  mx = e.clientX; my = e.clientY;
  cursor.classList.toggle("big", !!e.target.closest("a, button, .proj, .card-x, input, .flip, .stk"));
  setHoverRow(e.target.closest(".proj"));
  const c = e.target.closest(".card-x");
  $$(".card-x").forEach(o => { if (o !== c) o.style.transform = ""; });
  if (c) {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
    if (!reduce) c.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg)`;
  }
});
(function loop() {
  cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
  cursor.style.left = cx + "px"; cursor.style.top = cy + "px";
  px += (mx + 180 - px) * 0.12; py += (my - py) * 0.12;
  preview.style.left = px + "px"; preview.style.top = py + "px";
  requestAnimationFrame(loop);
})();

/* magnetic buttons + copy email */
$$(".magnet").forEach(b => {
  b.addEventListener("mousemove", e => {
    if (reduce) return;
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.35}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  });
  b.addEventListener("mouseleave", () => b.style.transform = "");
  const l = S.contact.links[b.dataset.i];
  if (l?.copy) b.addEventListener("click", () => navigator.clipboard?.writeText(l.copy).then(() => {
    $("#toast").classList.add("show"); setTimeout(() => $("#toast").classList.remove("show"), 1800);
  }));
});

/* ---------- scroll-driven effects ---------- */
function onScroll() {
  const h = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
  const st = $("#statement");
  if (st) {
    const r = st.getBoundingClientRect(), w = st.querySelectorAll(".w");
    const k = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.3)));
    w.forEach((el, i) => el.classList.toggle("on", i / w.length < k));
  }
  $$(".big-title").forEach(t => {
    const r = t.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    t.querySelector("h2").style.setProperty("--p", (p * 120 - 10) + "%");
  });
  const blob = $("#blob");
  if (blob) blob.style.transform = `translateY(${scrollY * 0.3}px) scale(${1 + scrollY / 2000})`;
  if (!document.elementFromPoint(mx, my)?.closest(".proj")) setHoverRow(null);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- rolling-digit live clock ---------- */
const fmt = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: TZ });
$("#tzLabel").textContent = new Intl.DateTimeFormat("en-US", { timeZoneName: "short", timeZone: TZ })
  .formatToParts(new Date()).find(p => p.type === "timeZoneName")?.value || "";
$("#clock").innerHTML = "00:00:00".split("").map(c => c === ":" ? "<span>:</span>"
  : `<span class="digit"><span class="col">${[...Array(10).keys()].map(n => `<span>${n}</span>`).join("")}</span></span>`).join("");
const cols = $$("#clock .col");
function tickClock() {
  fmt.format(new Date()).replace(/^24/, "00").replace(/:/g, "").split("").forEach((d, i) => {
    cols[i].style.transform = `translateY(${-d * 1.2}em)`;
  });
}
tickClock(); setInterval(tickClock, 1000);

/* jump to #contact etc. once the page is built */
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
