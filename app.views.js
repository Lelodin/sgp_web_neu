// --------------------
// Render Views
// --------------------

function renderProjectsView(items) {
  const header = `
    <div class="list-header list-grid typo-subtitle">
      <div>Jahr</div>
      <div>Projekt</div>
      <div class="col-ort">Ort</div>
      <div class="col-typ">Typ</div>
    </div>
  `;

  if (!items || items.length === 0) {
    return header + `<div class="typo-text">Keine Projekte gefunden.</div>`;
  }

  const rows = items.map(p => {
    const id = String(p?.id ?? "");
    const isActive = id && state.selectedId === id;

    // Details kommen später (Bild/Thumbs). Struktur ist schon da.
    const detailHtml = "";

    return `
      <div class="item">
        <div class="list-row list-grid typo-text is-selectable${isActive ? " is-active" : ""}" data-id="${escapeHtml(id)}">
          <div>${escapeHtml(p.year ?? "")}</div>
          <div>${escapeHtml(p.name ?? "")}</div>
          <div class="col-ort">${escapeHtml(p.location ?? "")}</div>
          <div class="col-typ">${escapeHtml(p.type ?? "")}</div>
        </div>
        ${isActive && detailHtml ? `<div class="item-detail typo-text">${detailHtml}</div>` : ""}
      </div>
    `;
  }).join("");

  return header + rows;
}

function renderTeamView(items) {
  const header = `
    <div class="list-header list-grid typo-subtitle">
      <div>Name</div>
      <div class="team-col-edu">Ausbildung</div>
      <div class="team-col-role">Bürofunktion</div>
    </div>
  `;

  if (!items || items.length === 0) {
    return header + `<div class="typo-text">Keine Mitarbeitenden gefunden.</div>`;
  }

  const rows = items.map(m => {
    const id = String(m?.id ?? "");
    const isActive = id && state.selectedId === id;

    const email = String(m?.email ?? "").trim();
    const detailHtml = email ? escapeHtml(email) : "";

    return `
      <div class="item">
        <div class="list-row list-grid typo-text is-selectable${isActive ? " is-active" : ""}" data-id="${escapeHtml(id)}">
          <div>${escapeHtml(m.name ?? "")}</div>
          <div class="team-col-edu">${escapeHtml(m.education ?? "")}</div>
          <div class="team-col-role">${escapeHtml(m.role ?? "")}</div>
        </div>
        ${isActive && detailHtml ? `<div class="item-detail typo-text">${detailHtml}</div>` : ""}
      </div>
    `;
  }).join("");

  return header + rows;
}

function renderOfficeView(data) {
  const s1 = data?.section1;
  const s2 = data?.section2;
  const s3L = data?.section3?.left;
  const s3R = data?.section3?.right;

  const hasAnyContent =
    (s1 && (s1.title || s1.text)) ||
    (s2 && (s2.title || s2.text)) ||
    (s3L && (s3L.title || s3L.text)) ||
    (s3R && (s3R.title || s3R.text));

  if (!hasAnyContent) {
    return `<div class="typo-text">Keine Büroinformationen verfügbar.</div>`;
  }

  return `
    <section>
      <div class="typo-subtitle">
        ${escapeHtml(s1?.title ?? "")}
      </div>
      <div class="typo-text">
        ${nl2br(s1?.text ?? "")}
      </div>
    </section>

    <section>
      <div class="typo-subtitle">
        ${escapeHtml(s2?.title ?? "")}
      </div>
      <div class="typo-text">
        ${nl2br(s2?.text ?? "")}
      </div>
    </section>

    <section>
      <div class="office-section-title-split typo-subtitle">
        <span>${escapeHtml(s3L?.title ?? "")}</span>
        <span>${escapeHtml(s3R?.title ?? "")}</span>
      </div>

      <div class="office-section-split">
        <div class="typo-text">
          ${nl2br(s3L?.text ?? "")}
        </div>
        <div class="typo-text">
          ${nl2br(s3R?.text ?? "")}
        </div>
      </div>
    </section>
  `;
}