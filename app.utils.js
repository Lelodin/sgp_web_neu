// --------------------
// Helpers
// --------------------

function escapeHtml(str) {
  const s = String(str);
  return s
    .split("&").join("&amp;")
    .split("<").join("&lt;")
    .split(">").join("&gt;")
    .split('"').join("&quot;")
    .split("'").join("&#039;");
}

function nl2br(str) {
  return escapeHtml(str).split("\n").join("<br>");
}