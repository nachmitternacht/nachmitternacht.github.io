// Shared by all pages: the phone menu. It is put together from the header and footer of the page,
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
