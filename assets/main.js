(function () {
  const S = window.SITE;
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (d) => {
    if (!d) return "";
    const [y, m, day] = d.split("-");
    const month = m ? new Date(y, m - 1).toLocaleString("en", { month: "short" }) : "";
    return [day && +day, month, y].filter(Boolean).join(" ");
  };
  const byDateDesc = (a, b) => String(b.date).localeCompare(String(a.date));
  const tagHtml = (t) => `<span class="tag ${esc(t)}">${esc(t)}</span>`;
  const exampleBadge = (x) => (x.example ? ' <span class="example">example</span>' : "");

  // theme toggle (shared with post.html)
  const toggle = $(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const root = document.documentElement;
      const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
      const next = current === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // simple text bindings
  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = S.profile[el.dataset.bind] ?? "";
  });
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  if (!$("#project-list")) return; // not the home page

  // hero
  $("#focus").innerHTML = S.profile.focus.map(esc).join('<span class="sep">/</span>');
  const L = S.profile.links;
  const heroLinks = [
    S.profile.email && `<a class="btn primary" href="mailto:${esc(S.profile.email)}">Contact</a>`,
    L.github && `<a class="btn" href="${esc(L.github)}" target="_blank" rel="noopener">GitHub</a>`,
    L.linkedin && `<a class="btn" href="${esc(L.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    L.tryhackme && `<a class="btn" href="${esc(L.tryhackme)}" target="_blank" rel="noopener">TryHackMe</a>`,
    L.hackthebox && `<a class="btn" href="${esc(L.hackthebox)}" target="_blank" rel="noopener">Hack The Box</a>`,
  ];
  $("#hero-links").innerHTML = heroLinks.filter(Boolean).join("");
  const fe = $("#footer-email");
  fe.textContent = S.profile.email;
  fe.href = "mailto:" + S.profile.email;

  // projects + filters
  const projects = [...S.projects].sort(byDateDesc);
  const allTags = [...new Set(projects.flatMap((p) => p.tags))];
  const preferred = ["appsec", "cloud"].filter((t) => allTags.includes(t));
  const filterTags = ["all", ...preferred, ...allTags.filter((t) => !preferred.includes(t))];
  let active = "all";

  function renderProjects() {
    const list = projects.filter((p) => active === "all" || p.tags.includes(active));
    $("#project-list").innerHTML = list.length
      ? list.map((p) => `
        <article class="card">
          <div class="card-top"><h3>${esc(p.title)}${exampleBadge(p)}</h3><span class="meta">${esc(fmtDate(p.date))}</span></div>
          <p>${esc(p.summary)}</p>
          <div class="tags">${p.tags.map(tagHtml).join("")}</div>
          <div class="card-links">
            ${p.links?.code ? `<a href="${esc(p.links.code)}" target="_blank" rel="noopener">code →</a>` : ""}
            ${p.links?.demo ? `<a href="${esc(p.links.demo)}" target="_blank" rel="noopener">demo →</a>` : ""}
            ${p.links?.post ? `<a href="post.html?p=${esc(p.links.post)}">write-up →</a>` : ""}
          </div>
        </article>`).join("")
      : `<p class="empty">No projects yet.</p>`;
    $("#project-filters").innerHTML = (projects.length ? filterTags : [])
      .map((t) => `<button class="filter${t === active ? " active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`)
      .join("");
  }
  $("#project-filters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    active = b.dataset.tag;
    renderProjects();
  });
  renderProjects();

  // events
  const events = [...S.events].sort(byDateDesc);
  $("#event-list").innerHTML = events.length
    ? events.map((ev) => `
      <li>
        <span class="meta">${esc(fmtDate(ev.date))}</span>
        <h3>${ev.link ? `<a href="${esc(ev.link)}" target="_blank" rel="noopener">${esc(ev.title)}</a>` : esc(ev.title)}
          <span class="type">${esc(ev.type)}</span>${exampleBadge(ev)}</h3>
        ${ev.result ? `<p class="result">${esc(ev.result)}</p>` : ""}
        ${ev.note ? `<p class="note">${esc(ev.note)}</p>` : ""}
      </li>`).join("")
    : `<p class="empty">No events yet.</p>`;

  // posts
  const posts = [...S.posts].sort(byDateDesc);
  $("#post-list").innerHTML = posts.length
    ? posts.map((p) => `
      <a class="post-row" href="post.html?p=${encodeURIComponent(p.slug)}">
        <span class="meta">${esc(fmtDate(p.date))}</span>
        <div>
          <h3>${esc(p.title)}</h3>
          ${p.summary ? `<p>${esc(p.summary)}</p>` : ""}
          <div class="tags">${(p.tags || []).map(tagHtml).join("")}</div>
        </div>
      </a>`).join("")
    : `<p class="empty">No write-ups yet.</p>`;

  // certifications
  const statusLabel = { earned: "earned", "in-progress": "in progress", planned: "planned" };
  $("#cert-list").innerHTML = S.certifications.length
    ? S.certifications.map((c) => `
      <li>
        <div><strong>${esc(c.name)}</strong><span class="issuer">${esc(c.issuer)}${c.date ? " · " + esc(fmtDate(c.date)) : ""}</span></div>
        <span class="status ${esc(c.status)}">${esc(statusLabel[c.status] || c.status)}</span>
      </li>`).join("")
    : `<p class="empty">Coming soon.</p>`;

  // skills
  $("#skill-list").innerHTML = Object.entries(S.skills)
    .map(([group, items]) => `
      <div class="skill-group"><h4>${esc(group)}</h4><div class="tags">${items.map((i) => `<span class="tag">${esc(i)}</span>`).join("")}</div></div>`)
    .join("");
})();
