// Language of the first page. The start page opens in English when German is not among the languages set in the browser;
// whoever has used "de / en" gets that choice again. Only nachmitternacht.de itself decides: a link to any other page
// shows the language it was sent in. Loaded first in <head>, so the wrong language never flashes up.
(() => {
  const KEY = "ow-lang", root = document.documentElement;
  document.addEventListener("click", e => {
    const a = e.target.closest(".lang a");
    if (a) try { localStorage.setItem(KEY, a.hreflang); } catch {}
  });

  if (root.lang !== "de" || !/^\/(index\.html)?$/.test(location.pathname)) return;
  // coming from another page of this site: stay in its language
  if (document.referrer.startsWith(location.origin + "/")) return;
  // search engines read with an English browser and must still find the German page
  if (/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return;
  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch {}
  const languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "de"];
  if (!choice) choice = languages.some(l => /^de\b/i.test(l)) ? "de" : "en";
  if (choice === "en") location.replace("en/" + location.search + location.hash);
})();
