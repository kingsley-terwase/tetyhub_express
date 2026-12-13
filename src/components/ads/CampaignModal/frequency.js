const KEY = "tetyhub_landing_modal_seen";
let shownThisLoad = false;

/** frequency: "visit" = every full page load · "session" = once per browser tab session · "daily" = once per 24h */
export function canShowLanding(frequency) {
  try {
    if (frequency === "session") return !sessionStorage.getItem(KEY);
    if (frequency === "daily") { const t = Number(localStorage.getItem(KEY)); return !t || Date.now() - t > 864e5; }
  } catch { /* storage unavailable → just show it */ }
  return !shownThisLoad;
}

export function markLandingShown() {
  shownThisLoad = true;
  try { sessionStorage.setItem(KEY, "1"); localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ }
}
