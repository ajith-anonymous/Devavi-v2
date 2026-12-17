// Counts in-site page changes so "back" style links can step back through the browser
// history (returning the visitor to exactly where they were) when they arrived from
// another page of this site, and fall back to a fixed page when they landed directly.
let pages = 0;

export function notePageView() {
  pages += 1;
}

export function cameFromSite() {
  return pages > 1;
}

// A home-page section to open at once the home page has finished loading.
let pendingSection: string | null = null;

export function openHomeAt(id: string) {
  pendingSection = id;
}

export function takePendingSection() {
  const id = pendingSection;
  pendingSection = null;
  return id;
}
