(() => {
  const C = window.SITE_CONFIG;
  const app = document.getElementById("app");
  if (!C || !app) return;

  const S = (inner, extra = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"') =>
    `<svg viewBox="0 0 24 24" ${extra} aria-hidden="true" focusable="false">${inner}</svg>`;
  const ICONS = {
    instagram: S('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/>'),
    linkedin: S('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>'),
    github: S('<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12.297c0-6.627-5.373-12-12-12"/>', 'fill="currentColor"'),
    mail: S('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7.5 8.5 6 8.5-6"/>'),
    globe: S('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9S9.4 5.8 12 3z"/>'),
    arrow: S('<path d="M9 6l6 6-6 6"/>'),
    copy: S('<rect x="9" y="9" width="11" height="11" rx="3"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>'),
    check: S('<path d="M5 12.5l4.5 4.5L19 7.5"/>')
  };

  let order = 0;
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  };
  const text = (tag, cls, t) => { const n = el(tag, cls); n.textContent = t; return n; };
  const reveal = (n) => { n.dataset.reveal = ""; n.style.setProperty("--i", order++); return n; };

  function card(l) {
    const isEmail = l.type === "email";
    const email = (C.settings && C.settings.email || "").trim();
    const a = el("a", "card");
    const live = !isEmail || email;
    if (live) {
      a.href = isEmail ? "mailto:" + email : l.href;
      if (!isEmail) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    } else {
      a.setAttribute("role", "link");
      a.setAttribute("aria-disabled", "true");
      console.warn("Add your email in public/config.js (settings.email).");
    }
    a.setAttribute("aria-label", l.label + (live ? ": " + l.desc : ": coming soon"));
    a.appendChild(el("span", "icon", ICONS[l.icon] || ICONS.globe));
    const t = el("span", "txt");
    t.append(text("span", "name", l.label), text("span", "desc", live ? l.desc : "Email coming soon."));
    a.appendChild(t);
    a.appendChild(el("span", "arrow", ICONS.arrow));
    if (!live) a.addEventListener("click", (e) => e.preventDefault());
    return reveal(a);
  }

  /* top bar */
  const top = el("div", "topbar");
  const copyBtn = el("button", "copy", ICONS.copy + "<span>Copy link</span>");
  copyBtn.type = "button";
  top.appendChild(copyBtn);
  app.appendChild(reveal(top));

  /* profile */
  const p = C.profile;
  const prof = el("header", "profile");
  const av = el("div", "avatar");
  const inner = el("div", "avatar-in");
  inner.appendChild(text("b", "", p.initials || ""));
  if (p.photo) {
    const img = new Image();
    img.alt = p.name; img.width = 240; img.height = 240; img.decoding = "async";
    img.setAttribute("fetchpriority", "high");
    img.addEventListener("load", () => inner.appendChild(img));
    img.src = p.photo;
  }
  av.appendChild(inner);
  prof.append(av, text("h1", "", p.name), text("p", "user", p.username), text("p", "role", p.role), text("p", "intro", p.intro));
  const st = el("div", "status");
  st.appendChild(el("span", "dot"));
  st.appendChild(text("span", "", p.status));
  st.setAttribute("role", "status");
  prof.appendChild(st);
  app.appendChild(reveal(prof));

  /* main links */
  const nav = el("nav", "links");
  nav.setAttribute("aria-label", "Links");
  C.links.forEach((l) => nav.appendChild(card(l)));
  app.appendChild(nav);

  /* business */
  const b = C.business;
  const biz = el("section", "biz");
  const head = el("div", "biz-head");
  head.append(text("h2", "", b.heading), text("p", "", b.text));
  const bl = el("div", "links");
  b.links.forEach((l) => bl.appendChild(card(l)));
  biz.append(head, bl);
  app.appendChild(reveal(biz));

  app.appendChild(reveal(text("footer", "", "© " + new Date().getFullYear() + " " + p.name)));

  /* copy profile URL */
  const toast = el("div", "toast"); toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  let timer;
  const say = (m) => { toast.textContent = m; toast.classList.add("show"); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove("show"), 2000); };
  async function copy(t) {
    try { await navigator.clipboard.writeText(t); return true; }
    catch {
      const ta = document.createElement("textarea");
      ta.value = t; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta);
      ta.select(); let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      ta.remove(); return ok;
    }
  }
  copyBtn.addEventListener("click", async () => {
    const ok = await copy((C.settings && C.settings.siteUrl) || location.href);
    say(ok ? "Link copied" : "Couldn't copy. Long-press the address bar instead.");
    if (ok) {
      const lbl = copyBtn.querySelector("span");
      copyBtn.firstElementChild.outerHTML = ICONS.check;
      lbl.textContent = "Copied";
      setTimeout(() => { copyBtn.firstElementChild.outerHTML = ICONS.copy; lbl.textContent = "Copy link"; }, 2000);
    }
  });

  /* page load animation */
  const go = () => setTimeout(() => document.body.classList.add("ready"), 350);
  document.readyState === "complete" ? go() : addEventListener("load", go);
  setTimeout(() => document.body.classList.add("ready"), 2500);
})();
