// Shared by all pages: the phone menu, and keeping one's place when the device is turned.
// The menu is put together from the header and footer of the page,
// so links only have to be changed there.
(() => {
  const root = document.documentElement, button = document.querySelector(".menu-button");
  const en = root.lang === "en", copy = selector => document.querySelector(selector).cloneNode(true).outerHTML;
  const [open, close] = en ? ["Menu", "Close"] : ["Menü", "Schließen"];

  const menu = document.createElement("div");
  menu.className = "menu";
  menu.id = "menu";
  menu.innerHTML = `
    <nav class="links" aria-label="${open}">${document.querySelector(".nav").innerHTML.replace(/ aria-current="\w+"/g, "")}</nav>
    <div class="foot">${copy(".foot .social")}${copy(".foot .legal")}${copy(".top .tools")}</div>
    <div class="owow" aria-hidden="true"></div>`;
  document.querySelector(".top").after(menu);

  const set = on => {
    root.classList.toggle("menu-open", on);
    button.textContent = on ? close : open;
    button.setAttribute("aria-expanded", on);
  };
  button.addEventListener("click", () => set(!root.classList.contains("menu-open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("menu-open")) { set(false); button.focus(); } });
  // turning a tablet or widening the window past the phone layout closes it
  matchMedia("(min-width: 721px)").addEventListener("change", () => set(false));
  // coming back with the browser's back button must not show an open menu
  addEventListener("pageshow", () => set(false));
})();

// Turning a phone or tablet makes every page longer or shorter. So that nobody ends up somewhere else, the thing that was
// being looked at (a third of the way down the screen) is put back there afterwards.
(() => {
  const main = document.querySelector("main"), line = () => innerHeight / 3;
  let width = innerWidth, place = null, timer;
  const note = () => {
    if (innerWidth !== width) return; // already turning: keep the place from before
    if (scrollY < 10) { place = null; return; } // at the very top one stays at the top
    // at the start of a section (the list of projects) one stays at its start
    const section = [...main.querySelectorAll("section")].find(s => Math.abs(s.getBoundingClientRect().top) < 60);
    if (section) { place = { el: section, start: true }; return; }
    const el = document.elementFromPoint(innerWidth / 2, line());
    if (!el || !main.contains(el)) return;
    const box = el.getBoundingClientRect();
    place = { el, part: (line() - box.top) / (box.height || 1) };
  };
  addEventListener("scroll", () => { clearTimeout(timer); timer = setTimeout(note, 80); }, { passive: true });
  addEventListener("resize", () => {
    if (innerWidth === width) return; // only the height changed: address bar or keyboard
    width = innerWidth;
    if (!place || !place.el.isConnected) return;
    const box = place.el.getBoundingClientRect();
    scrollBy(0, place.start ? box.top : box.top + place.part * box.height - line());
  });
})();
