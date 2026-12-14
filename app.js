(function () {
  "use strict";

  const STORE_KEY = "oc-hub-saved";
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const resultLine = document.getElementById("result-line");
  const stats = document.getElementById("stats");
  const searchInput = document.getElementById("search");
  const topicBox = document.getElementById("topics");
  const providerSelect = document.getElementById("provider");
  const savedToggle = document.getElementById("saved-toggle");
  const savedCount = document.getElementById("saved-count");

  const state = { query: "", topic: "All", provider: "All universities", savedOnly: false };

  const saved = new Set(loadSaved());

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list.filter((u) => typeof u === "string") : [];
    } catch (err) {
      return [];
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify([...saved]));
    } catch (err) {
      /* Storage may be full or blocked. The page still works. */
    }
  }

  const topics = ["All", ...new Set(COURSES.map((c) => c.topic))];

  function buildFilters() {
    topics.forEach((topic) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.textContent = topic;
      btn.setAttribute("aria-pressed", String(topic === state.topic));
      btn.addEventListener("click", () => {
        state.topic = topic;
        topicBox.querySelectorAll(".chip").forEach((c) => {
          c.setAttribute("aria-pressed", String(c.textContent === topic));
        });
        render();
      });
      topicBox.appendChild(btn);
    });

    const providers = ["All universities", ...new Set(COURSES.map((c) => c.provider))];
    providers.forEach((provider) => {
      const opt = document.createElement("option");
      opt.value = provider;
      opt.textContent = provider;
      providerSelect.appendChild(opt);
    });
    providerSelect.addEventListener("change", () => {
      state.provider = providerSelect.value;
      render();
    });
  }

  function matches(course) {
    if (state.topic !== "All" && course.topic !== state.topic) return false;
    if (state.provider !== "All universities" && course.provider !== state.provider) return false;
    if (state.savedOnly && !saved.has(course.url)) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [course.title, course.provider, course.topic, course.level, course.desc]
      .concat(course.tags || [])
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  }

  const escapeHTML = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  function highlight(text) {
    const safe = escapeHTML(text);
    const q = state.query.trim();
    if (!q) return safe;
    const words = q.split(/\s+/).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!words.length) return safe;
    const re = new RegExp("(" + words.join("|") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function card(course) {
    const el = document.createElement("article");
    el.className = "card";

    const isSaved = saved.has(course.url);
    const url = escapeHTML(course.url);

    el.innerHTML = `
      <div class="card-top">
        <span class="provider">${escapeHTML(course.provider)}</span>
        <button class="save-btn" type="button" aria-pressed="${isSaved}"
          aria-label="${isSaved ? "Remove from saved" : "Save this course"}" title="Save">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.2L5 21V4a1 1 0 0 1 1-1Zm1 2v13.1l5-3 5 3V5H7Z"/></svg>
        </button>
      </div>
      <h3><a href="${url}" target="_blank" rel="noopener">${highlight(course.title)}</a></h3>
      <p class="card-desc">${highlight(course.desc)}</p>
      <div class="card-foot">
        <div class="pills">
          <span class="pill">${escapeHTML(course.topic)}</span>
          <span class="pill">${escapeHTML(course.level)}</span>
          <span class="pill pill-free">Free</span>
        </div>
        <a class="go" href="${url}" target="_blank" rel="noopener">Open ↗</a>
      </div>`;

    const saveBtn = el.querySelector(".save-btn");
    saveBtn.addEventListener("click", () => {
      if (saved.has(course.url)) saved.delete(course.url);
      else saved.add(course.url);
      persistSaved();
      updateSavedUI();
      if (state.savedOnly) render();
      else saveBtn.setAttribute("aria-pressed", String(saved.has(course.url)));
    });

    return el;
  }

  function render() {
    const list = COURSES.filter(matches);
    
    grid.replaceChildren(...list.map(card));
    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;

    resultLine.textContent = list.length
      ? `Showing ${list.length} of ${COURSES.length} courses`
      : "";

    const total = COURSES.length;
    stats.innerHTML =
      `<b>${total}</b> free courses · <b>${new Set(COURSES.map((c) => c.provider)).size}</b> universities · <b>${new Set(COURSES.map((c) => c.topic)).size}</b> subjects`;
  }

  function updateSavedUI() {
    savedCount.textContent = String(saved.size);
    savedToggle.setAttribute("aria-pressed", String(state.savedOnly));
  }

  function clearAll() {
    state.query = "";
    state.topic = "All";
    state.provider = "All universities";
    state.savedOnly = false;
    searchInput.value = "";
    providerSelect.value = "All universities";
    topicBox.querySelectorAll(".chip").forEach((c) => {
      c.setAttribute("aria-pressed", String(c.textContent === "All"));
    });
    updateSavedUI();
    render();
  }

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    render();
  });

  savedToggle.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    updateSavedUI();
    render();
    if (state.savedOnly && saved.size === 0) {
      resultLine.textContent = "You have no saved courses yet. Tap the bookmark on any course.";
    }
  });

  document.getElementById("clear-all").addEventListener("click", clearAll);

  document.addEventListener("keydown", (e) => {
    const typing = /^(input|textarea|select)$/i.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = "";
      state.query = "";
      render();
      searchInput.blur();
    }
  });

  if (window.matchMedia("(max-width: 560px)").matches) {
    searchInput.placeholder = "Search courses…";
  }

  buildFilters();
  updateSavedUI();
  render();
})();
