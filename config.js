// GRAVITON · configuration — the only file you need to edit to go live.
window.GRAVITON_CONFIG = {
  // Mission #1 is played on this date (YYYY-MM-DD). Set it to your launch day.
  LAUNCH_DATE: "2026-11-30",

  // Changing the seed reshuffles the whole daily schedule. Pick one and never change it after launch.
  SEED: 20261130,

  // Public URL of the game, used in the share text. e.g. "https://playgraviton.com"
  SITE_URL: "https://thegraviton.github.io/",

  // Supabase (accounts, global bell curve, leaderboard, feedback).
  // Leave empty to run fully offline: progress lives in the browser and the curve shows your own flights.
  // The anon key is meant to be public; security comes from the row-level policies in supabase/schema.sql.
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
  // Show "Continue with Google" only after enabling the Google provider in Supabase → Authentication.
  GOOGLE_AUTH: false,

  // Optional sponsor strip at the bottom of the page. Off until someone wants to advertise.
  SPONSOR: { enabled: false, html: "", contact: "" },
};
