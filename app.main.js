// Initialisierung
async function init() {
  await loadData();

  const list = Array.isArray(projects) ? projects : [];
  const count = list.length;

  if (count === 0) {
    setState({
      activeView: "projects",
      activeTags: [],
      selectedId: null
    });
    return;
  }

  const idx = Math.floor(Math.random() * count);
  const picked = list[idx];

  const pickedId = picked?.id != null ? String(picked.id) : null;

  const pickedTagsRaw = Array.isArray(picked?.tags) ? picked.tags : [];
  const pickedTags = pickedTagsRaw
    .filter(t => typeof t === "string" && t.trim() !== "")
    .slice(0, 2);

  setState({
    activeView: "projects",
    selectedId: pickedId,
    activeTags: pickedTags
  });
}

init();