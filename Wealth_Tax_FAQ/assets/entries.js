function revealLinkedEntry() {
  if (!location.hash) return;
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  const entry = document.getElementById(id)?.closest("details.entry");
  if (entry && !entry.open) {
    entry.open = true;
    entry.scrollIntoView({ block: "start" });
  }
}
window.addEventListener("hashchange", revealLinkedEntry);
window.addEventListener("pageshow", revealLinkedEntry);
document.addEventListener("DOMContentLoaded", revealLinkedEntry);
