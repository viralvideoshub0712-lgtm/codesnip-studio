/* =========================================================
   CodeSnip Studio — Snippet Library & Live Web Playground
   Zero-dependency local-first web app (localStorage)
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "codesnip_studio_v1";

  const TEMPLATES = {
    counter: {
      html: `<div class="box">\n  <h2>Live Counter</h2>\n  <p id="count">0</p>\n  <div class="btns">\n    <button id="dec">−</button>\n    <button id="reset">Reset</button>\n    <button id="inc">+</button>\n  </div>\n</div>`,
      css: `body {\n  font-family: system-ui, sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n  margin: 0;\n  background: #0f172a;\n  color: #f8fafc;\n}\n.box {\n  text-align: center;\n  padding: 28px 36px;\n  border-radius: 16px;\n  background: #1e293b;\n  box-shadow: 0 12px 32px rgba(0,0,0,0.35);\n}\n#count { font-size: 3rem; font-weight: 800; margin: 12px 0; color: #38bdf8; }\n.btns { display: flex; gap: 10px; justify-content: center; }\nbutton {\n  padding: 10px 18px; border: none; border-radius: 8px;\n  background: #38bdf8; color: #0f172a; font-weight: 700; cursor: pointer;\n}`,
      js: `let count = 0;\nconst el = document.getElementById("count");\nconst update = () => {\n  el.textContent = count;\n  console.log("Counter updated:", count);\n};\ndocument.getElementById("inc").onclick = () => { count++; update(); };\ndocument.getElementById("dec").onclick = () => { count--; update(); };\ndocument.getElementById("reset").onclick = () => { count = 0; update(); };`
    },
    neon: {
      html: `<button class="neon-btn">Launch Project</button>`,
      css: `body { margin:0; min-height:100vh; display:grid; place-items:center; background:#09090b; }\n.neon-btn {\n  padding: 14px 32px;\n  font-size: 1.05rem;\n  font-weight: 700;\n  color: #38bdf8;\n  background: transparent;\n  border: 2px solid #38bdf8;\n  border-radius: 12px;\n  cursor: pointer;\n  box-shadow: 0 0 18px rgba(56,189,248,0.45);\n  transition: 0.2s;\n}\n.neon-btn:hover {\n  background: #38bdf8;\n  color: #09090b;\n  box-shadow: 0 0 32px rgba(56,189,248,0.85);\n}`,
      js: `document.querySelector(".neon-btn").addEventListener("click", () => {\n  console.log("Neon button clicked!");\n});`
    },
    glass: {
      html: `<div class="card">\n  <h3>Glass Card</h3>\n  <p>Layered translucency with backdrop blur and crisp borders.</p>\n</div>`,
      css: `body {\n  margin:0; min-height:100vh; display:grid; place-items:center;\n  background: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899);\n  font-family: system-ui, sans-serif; color: #fff;\n}\n.card {\n  max-width: 280px; padding: 24px;\n  border-radius: 18px;\n  background: rgba(255,255,255,0.16);\n  border: 1px solid rgba(255,255,255,0.3);\n  backdrop-filter: blur(14px);\n}`,
      js: `console.log("Glass card rendered");`
    },
    blank: {
      html: `<h1>Hello, CodeSnip Studio!</h1>`,
      css: `body { font-family: system-ui, sans-serif; padding: 24px; }`,
      js: `console.log("Ready to code!");`
    }
  };

  function uid() {
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  }

  function defaultSnippets() {
    return [
      {
        id: uid(),
        title: "Debounce Function",
        language: "JavaScript",
        tags: ["utility", "performance"],
        description: "Delays invoking a function until after a pause in calls.",
        favorite: true,
        code: `function debounce(fn, delay = 300) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}`
      },
      {
        id: uid(),
        title: "Responsive Auto-Fit Grid",
        language: "CSS",
        tags: ["layout", "grid"],
        description: "Zero media-query responsive card grid.",
        favorite: true,
        code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n}`
      },
      {
        id: uid(),
        title: "Fetch JSON Wrapper",
        language: "JavaScript",
        tags: ["async", "api"],
        description: "Clean fetch helper with automatic error handling.",
        favorite: false,
        code: `async function fetchJSON(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return res.json();\n}`
      },
      {
        id: uid(),
        title: "Group By Key (Python)",
        language: "Python",
        tags: ["dict", "helper"],
        description: "Group a list of dicts by a field name.",
        favorite: false,
        code: `from collections import defaultdict\n\ndef group_by(items, key):\n    grouped = defaultdict(list)\n    for item in items:\n        grouped[item[key]].append(item)\n    return dict(grouped)`
      },
      {
        id: uid(),
        title: "Monthly Revenue Summary",
        language: "SQL",
        tags: ["analytics", "postgres"],
        description: "Aggregate order totals grouped by month.",
        favorite: false,
        code: `SELECT DATE_TRUNC('month', created_at) AS month,\n       SUM(amount) AS total_revenue,\n       COUNT(*) AS order_count\nFROM orders\nGROUP BY 1\nORDER BY 1 DESC;`
      }
    ];
  }

  function defaultState() {
    return {
      theme: "dark",
      playground: { ...TEMPLATES.counter },
      snippets: defaultSnippets()
    };
  }

  let state = loadState();
  let currentView = "playground";
  let favOnly = false;
  let runTimer = null;
  let logCount = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const p = JSON.parse(raw);
      return {
        theme: p.theme || "dark",
        playground: p.playground || { ...TEMPLATES.counter },
        snippets: Array.isArray(p.snippets) ? p.snippets : []
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { showToast("Unable to save locally"); }
  }

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    $("#toast-container").appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    $("#theme-icon").textContent = isDark ? "☀️" : "🌙";
    $("#theme-label").textContent = isDark ? "Light mode" : "Dark mode";
  }

  function clearConsole() {
    $("#console-output").innerHTML = "";
    logCount = 0;
    $("#console-count").textContent = "0 logs";
  }

  function appendConsole(level, text) {
    const div = document.createElement("div");
    div.className = `log-line${level === "warn" ? " log-warn" : level === "error" ? " log-error" : ""}`;
    div.textContent = `[${level}] ${text}`;
    const out = $("#console-output");
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
    logCount++;
    $("#console-count").textContent = `${logCount} log${logCount === 1 ? "" : "s"}`;
  }

  function runPlayground() {
    clearConsole();
    const html = $("#ed-html").value;
    const css = $("#ed-css").value;
    const js = $("#ed-js").value;

    state.playground = { html, css, js };
    saveState();

    const bridge = `
      <script>
        (function(){
          function send(level, args){
            try {
              const text = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
              parent.postMessage({ source: 'codesnip-preview', level, text }, '*');
            } catch (e) {}
          }
          ['log','warn','error'].forEach(lvl => {
            const orig = console[lvl];
            console[lvl] = function(){ send(lvl, Array.from(arguments)); orig.apply(console, arguments); };
          });
          window.onerror = function(msg, src, line){ send('error', [msg + ' (line ' + line + ')']); };
        })();
      <\/script>
    `;

    const doc = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${css}</style></head><body>${html}${bridge}<script>${js}<\/script></body></html>`;
    $("#preview-frame").srcdoc = doc;
  }

  function renderLibrary() {
    $("#nav-snip-count").textContent = state.snippets.length;
    const q = $("#snip-search").value.trim().toLowerCase();
    const lang = $("#snip-filter-lang").value;

    const list = state.snippets.filter((s) => {
      if (favOnly && !s.favorite) return false;
      if (lang !== "all" && s.language !== lang) return false;
      if (q) {
        const hay = `${s.title} ${s.description} ${s.language} ${(s.tags || []).join(" ")} ${s.code}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grid = $("#snippets-grid");
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No snippets match your search. Click "+ New Snippet" to add one!</div>`;
      return;
    }

    grid.innerHTML = list
      .map((s) => `
        <article class="snip-card">
          <div class="snip-top">
            <div>
              <h3 class="snip-title">${esc(s.title)}</h3>
              <div class="badge-row" style="margin-top:5px;">
                <span class="badge">${esc(s.language)}</span>
                ${(s.tags || []).map((t) => `<span class="badge badge-muted">#${esc(t)}</span>`).join("")}
              </div>
            </div>
            <button class="fav-btn${s.favorite ? " is-fav" : ""}" data-fav="${esc(s.id)}" type="button">${s.favorite ? "★" : "☆"}</button>
          </div>
          ${s.description ? `<p class="snip-desc">${esc(s.description)}</p>` : ""}
          <pre class="snip-pre">${esc(s.code)}</pre>
          <div class="snip-actions">
            <div style="display:flex;gap:6px;">
              <button class="btn btn-primary btn-sm" data-copy="${esc(s.id)}" type="button">Copy</button>
              ${["HTML", "CSS", "JavaScript"].includes(s.language) ? `<button class="btn btn-secondary btn-sm" data-load="${esc(s.id)}" type="button">Playground</button>` : ""}
            </div>
            <button class="btn btn-ghost btn-sm" data-edit="${esc(s.id)}" type="button">Edit</button>
          </div>
        </article>
      `)
      .join("");

    grid.querySelectorAll("[data-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = state.snippets.find((x) => x.id === btn.dataset.fav);
        if (!s) return;
        s.favorite = !s.favorite;
        saveState();
        renderLibrary();
      });
    });
    grid.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const s = state.snippets.find((x) => x.id === btn.dataset.copy);
        if (!s) return;
        try {
          await navigator.clipboard.writeText(s.code);
          showToast(`Copied "${s.title}"!`);
        } catch {
          showToast("Could not access clipboard");
        }
      });
    });
    grid.querySelectorAll("[data-load]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = state.snippets.find((x) => x.id === btn.dataset.load);
        if (!s) return;
        if (s.language === "HTML") $("#ed-html").value = s.code;
        if (s.language === "CSS") $("#ed-css").value = s.code;
        if (s.language === "JavaScript") $("#ed-js").value = s.code;
        switchView("playground");
        runPlayground();
        showToast(`Loaded "${s.title}" into Playground`);
      });
    });
    grid.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => openSnipModal(btn.dataset.edit));
    });
  }

  function openSnipModal(id = null, prefill = null) {
    const s = id ? state.snippets.find((x) => x.id === id) : null;
    $("#snip-modal-title").textContent = s ? "Edit Snippet" : "New Snippet";
    $("#snip-id").value = s ? s.id : "";
    $("#snip-title").value = s ? s.title : prefill?.title || "";
    $("#snip-lang").value = s ? s.language : prefill?.language || "JavaScript";
    $("#snip-tags").value = s ? (s.tags || []).join(", ") : prefill?.tags || "";
    $("#snip-desc").value = s ? s.description || "" : prefill?.description || "";
    $("#snip-code").value = s ? s.code : prefill?.code || "";
    $("#snip-delete-btn").hidden = !s;
    $("#snip-modal").hidden = false;
  }

  function switchView(view) {
    currentView = view;
    $$(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    $$(".view").forEach((s) => s.classList.toggle("active", s.id === `view-${view}`));
    const meta = {
      playground: ["Live Playground", "Write HTML, CSS, and JavaScript with instant preview and console output."],
      library: ["Snippet Library", "Organize, search, and copy your reusable code snippets."],
      settings: ["Settings", "Theme preferences and local JSON backups."]
    };
    $("#page-title").textContent = meta[view][0];
    $("#page-subtitle").textContent = meta[view][1];
    if (view === "library") renderLibrary();
  }

  function enableTabIndent(textarea) {
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.slice(0, start) + "  " + textarea.value.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }
    });
  }

  function init() {
    $("#ed-html").value = state.playground.html;
    $("#ed-css").value = state.playground.css;
    $("#ed-js").value = state.playground.js;

    ["#ed-html", "#ed-css", "#ed-js"].forEach((sel) => {
      const el = $(sel);
      enableTabIndent(el);
      el.addEventListener("input", () => {
        if ($("#autorun-toggle").checked) {
          clearTimeout(runTimer);
          runTimer = setTimeout(runPlayground, 350);
        }
      });
    });

    window.addEventListener("message", (e) => {
      if (e.data && e.data.source === "codesnip-preview") {
        appendConsole(e.data.level, e.data.text);
      }
    });

    $$(".nav-item").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
    $("#theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    $$(".editor-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".editor-tab").forEach((t) => t.classList.toggle("active", t === tab));
        $$(".code-editor").forEach((ed) => ed.classList.toggle("active", ed.id === `ed-${tab.dataset.lang}`));
      });
    });

    $("#template-select").addEventListener("change", (e) => {
      const t = TEMPLATES[e.target.value];
      if (!t) return;
      $("#ed-html").value = t.html;
      $("#ed-css").value = t.css;
      $("#ed-js").value = t.js;
      runPlayground();
    });

    $("#run-btn").addEventListener("click", runPlayground);
    $("#open-tab-btn").addEventListener("click", clearConsole);
    $("#save-from-pg-btn").addEventListener("click", () => {
      const activeLang = $(".editor-tab.active").dataset.lang;
      const langMap = { html: "HTML", css: "CSS", js: "JavaScript" };
      openSnipModal(null, {
        title: "Playground Snippet",
        language: langMap[activeLang],
        tags: "playground",
        code: $(`#ed-${activeLang}`).value
      });
    });

    // Library
    $("#new-snip-btn").addEventListener("click", () => openSnipModal());
    $("#snip-search").addEventListener("input", renderLibrary);
    $("#snip-filter-lang").addEventListener("change", renderLibrary);
    $("#snip-fav-btn").addEventListener("click", (e) => {
      favOnly = !favOnly;
      e.target.classList.toggle("active-pill", favOnly);
      e.target.textContent = favOnly ? "★ Favorites" : "☆ Favorites";
      renderLibrary();
    });

    // Modal
    $("#snip-modal-close").addEventListener("click", () => { $("#snip-modal").hidden = true; });
    $("#snip-cancel-btn").addEventListener("click", () => { $("#snip-modal").hidden = true; });
    $("#snip-modal").addEventListener("click", (e) => { if (e.target.id === "snip-modal") $("#snip-modal").hidden = true; });
    $("#snip-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = $("#snip-id").value;
      const payload = {
        title: $("#snip-title").value.trim(),
        language: $("#snip-lang").value,
        tags: $("#snip-tags").value.split(",").map((t) => t.trim()).filter(Boolean),
        description: $("#snip-desc").value.trim(),
        code: $("#snip-code").value
      };
      if (id) {
        const ex = state.snippets.find((x) => x.id === id);
        if (ex) Object.assign(ex, payload);
        showToast("Snippet updated");
      } else {
        state.snippets.unshift({ id: uid(), favorite: false, ...payload });
        showToast("Snippet saved");
      }
      saveState();
      $("#snip-modal").hidden = true;
      renderLibrary();
    });
    $("#snip-delete-btn").addEventListener("click", () => {
      const id = $("#snip-id").value;
      state.snippets = state.snippets.filter((x) => x.id !== id);
      saveState();
      $("#snip-modal").hidden = true;
      renderLibrary();
      showToast("Snippet deleted");
    });

    // Settings
    $("#export-json-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "codesnip-studio-backup.json";
      a.click();
      showToast("Backup exported");
    });
    $("#import-json-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const p = JSON.parse(String(reader.result));
          if (!Array.isArray(p.snippets)) throw new Error("Invalid");
          state = { theme: p.theme || state.theme, playground: p.playground || state.playground, snippets: p.snippets };
          saveState();
          applyTheme();
          renderLibrary();
          showToast("Snippets imported");
        } catch {
          showToast("Invalid JSON file");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
    $("#load-sample-btn").addEventListener("click", () => {
      if (!confirm("Replace snippets with sample library?")) return;
      state.snippets = defaultSnippets();
      saveState();
      renderLibrary();
      showToast("Sample snippets loaded");
    });
    $("#clear-all-btn").addEventListener("click", () => {
      if (!confirm("Delete all saved snippets?")) return;
      state.snippets = [];
      saveState();
      renderLibrary();
      showToast("Library cleared");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") $("#snip-modal").hidden = true;
    });

    applyTheme();
    renderLibrary();
    runPlayground();
  }

  init();
})();
