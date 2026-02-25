// --------------------
// Daten (global)
// --------------------

var projects = [];
var team = [];
var office = {};
var tags = [];

// --------------------
// Daten laden
// --------------------

async function loadData() {
  try {
    const [projectsRes, teamRes, officeRes, tagsRes] = await Promise.all([
      fetch("data/projects.json", { cache: "no-store" }),
      fetch("data/team.json", { cache: "no-store" }),
      fetch("data/office.json", { cache: "no-store" }),
      fetch("data/tags.json", { cache: "no-store" })
    ]);

    if (!projectsRes.ok) throw new Error(`projects.json HTTP ${projectsRes.status}`);
    if (!teamRes.ok) throw new Error(`team.json HTTP ${teamRes.status}`);
    if (!officeRes.ok) throw new Error(`office.json HTTP ${officeRes.status}`);
    if (!tagsRes.ok) throw new Error(`tags.json HTTP ${tagsRes.status}`);

    projects = await projectsRes.json();
    team = await teamRes.json();
    office = await officeRes.json();
    tags = await tagsRes.json();

    if (!Array.isArray(projects)) projects = [];
    if (!Array.isArray(team)) team = [];
    if (!office || typeof office !== "object") office = {};
    if (!Array.isArray(tags)) tags = [];
  } catch (err) {
    console.error("Daten konnten nicht geladen werden:", err);
    projects = [];
    team = [];
    office = {};
    tags = [];
  }
}