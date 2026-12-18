// Mirrors this tab's in-site history so "back" style links can return the visitor to
// exactly where they were, and fall back to a fixed page when they landed directly.
// Each history entry is numbered in history.state; a page whose entry already has a number
// was reached with back/forward, otherwise it is a new entry.
const trail: (string | undefined)[] = [];
let cur = -1;
let back = false;

const here = () => location.pathname + location.hash;

/** Brings the mirror up to date with the current history entry. Safe to call repeatedly. */
export function syncHistory() {
  const st = history.state;
  const i = st && typeof st.__i === 'number' ? (st.__i as number) : null;
  if (i === null) {
    cur += 1;
    trail.length = cur;
    trail[cur] = here();
    back = false;
    history.replaceState({ ...(st || {}), __i: cur }, '');
  } else if (i !== cur || trail[cur] !== here()) {
    back = i < cur;
    cur = i;
    trail[cur] = here();
  }
}

/** True once, right after the visitor came to this page with the back button. */
export function takeWentBack() {
  syncHistory();
  const b = back;
  back = false;
  return b;
}

export function cameFromSite() {
  syncHistory();
  return cur > 0 && trail[cur - 1] !== undefined;
}

const isCase = (p: string | undefined) => !!p && /\/work\/[^/?#]+/.test(p);

/** How many steps back lead out of the run of case study pages ending at this page, or 0
 *  when the page before that run is unknown (the visitor landed directly on a case study). */
export function stepsOutOfCaseStudies() {
  syncHistory();
  let k = 0;
  while (cur - k >= 0 && isCase(trail[cur - k])) k++;
  return cur - k >= 0 && trail[cur - k] !== undefined ? k : 0;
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
