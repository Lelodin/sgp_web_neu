// --------------------
// State (SSOT minimal)
// --------------------

const state = {
  activeView: "projects",
  selectedId: null,
  activeTags: []
};

function setState(patch) {
  Object.assign(state, patch);

  // Normalisierung: activeTags ist immer ein Array (SSOT stabil)
  if (!Array.isArray(state.activeTags)) state.activeTags = [];

  render();
}