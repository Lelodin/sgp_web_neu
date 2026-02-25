// --------------------
// View Switch
// --------------------

const viewEl = document.getElementById("view");
const tagsEl = document.getElementById("tags");
const navButtons = document.querySelectorAll('[data-role="nav"]');

function getProjectTagIds(p) {
  return Array.isArray(p?.tags)
    ? p.tags.filter(t => typeof t === "string" && t.trim() !== "")
    : [];
}

function projectMatchesActiveTags(p, activeTags) {
  if (!Array.isArray(activeTags) || activeTags.length === 0) return true;
  const pTags = getProjectTagIds(p);
  return activeTags.every(t => pTags.includes(t));
}

function getFilteredProjects(activeTags) {
  const useTags = Array.isArray(activeTags) ? activeTags : state.activeTags;
  return (projects || []).filter(p => projectMatchesActiveTags(p, useTags));
}

function tagWouldYieldResults(tagId) {
  const base = state.activeTags;
  const next = base.includes(tagId) ? base : [...base, tagId];
  return (projects || []).some(p => projectMatchesActiveTags(p, next));
}

function renderTagsBar() {
  if (!tagsEl) return;

  if (state.activeView !== "projects") {
    tagsEl.innerHTML = "";
    return;
  }

  const active = state.activeTags;

  const visibleTags = (tags || []).filter(t => {
    const id = String(t?.id ?? "");
    if (!id) return false;

    const isActive = active.includes(id);
    return active.length === 0 || isActive || tagWouldYieldResults(id);
  });

  const html = visibleTags.map((t, idx) => {
    const id = String(t?.id ?? "");
    const label = String(t?.label ?? id);
    const isActive = active.includes(id);
    const isLast = idx === visibleTags.length - 1;

    return `
      <span class="tag-item">
        <button
          type="button"
          class="nav-btn typo-subtitle is-selectable${isActive ? " is-active" : ""}"
          data-role="tag"
          data-tag="${escapeHtml(id)}"
        >
          <span>${escapeHtml(label)}</span>
        </button>
        ${isLast ? "" : `<span class="tag-sep" aria-hidden="true">|</span>`}
      </span>
    `;
  }).join("");

  tagsEl.innerHTML = html;
}

if (tagsEl) {
  tagsEl.addEventListener("click", (e) => {
    const btn = e.target.closest('button[data-role="tag"]');
    if (!btn || !tagsEl.contains(btn)) return;

    const tagId = btn.getAttribute("data-tag");
    if (!tagId) return;

    const prev = state.activeTags;
    const has = prev.includes(tagId);
    const nextTags = has ? prev.filter(t => t !== tagId) : [...prev, tagId];

    const filtered = getFilteredProjects(nextTags);
    const currentSelected = state.selectedId;

    const stillVisible = currentSelected
      ? filtered.some(p => String(p?.id ?? "") === currentSelected)
      : false;

    setState({
      activeTags: nextTags,
      selectedId: stillVisible ? currentSelected : null
    });
  });
}

// List selection (state-driven)
if (viewEl) {
  viewEl.addEventListener("click", (e) => {
    const row = e.target.closest(".list-row.is-selectable");
    if (!row || !viewEl.contains(row)) return;

    const id = row.getAttribute("data-id") || null;
    const nextId = (id && state.selectedId === id) ? null : id;

    setState({ selectedId: nextId });
  });
}

function setActiveNav(viewName) {
  navButtons.forEach(btn => {
    const isActive = btn.getAttribute("data-view") === viewName;
    btn.classList.toggle("is-active", isActive);
  });
}

function render() {
  if (!viewEl) return;

  renderTagsBar();

  const viewName = state.activeView;

  // View-Klasse für CSS-Spaltensteuerung
  viewEl.classList.toggle("view--projects", viewName === "projects");
  viewEl.classList.toggle("view--team", viewName === "team");
  viewEl.classList.toggle("view--office", viewName === "office");

  switch (viewName) {
    case "projects": {
      const filtered = getFilteredProjects(state.activeTags);
      viewEl.innerHTML = renderProjectsView(filtered);
      break;
    }
    case "team":
      viewEl.innerHTML = renderTeamView(team);
      break;
    case "office":
      viewEl.innerHTML = renderOfficeView(office);
      break;
    default:
      console.warn(`Unbekannte View: ${viewName}. Render-Fallback auf "projects" (state bleibt unverändert).`);
      viewEl.classList.add("view--projects");
      viewEl.classList.remove("view--team", "view--office");
      viewEl.innerHTML = renderProjectsView(getFilteredProjects(state.activeTags));
      break;
  }

  // Nav-Markierung folgt weiterhin dem state (auch im Fallback-Fall)
  setActiveNav(viewName);
}

// Click wiring
navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const viewName = btn.getAttribute("data-view") || "projects";

    // Beim Navigieren: keine Auto-Selection mehr.
    // Projekte-Tab: alles leeren (Tags + Selection).
    if (viewName === "projects") {
      setState({ activeView: "projects", selectedId: null, activeTags: [] });
      return;
    }

    // Team/Office: Selection leeren, Tags leer (Tags-Bereich bleibt leer).
    setState({ activeView: viewName, selectedId: null, activeTags: [] });
  });
});