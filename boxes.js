// Material page: a box turns round while the pointer is on it and shows what is inside; on phones each one turns once
// by itself when it is in view. At rest the plain photo is shown, so without this script nothing is missing.
// A box takes part with <div class="tile" data-turn="name"> and its faces in images/material/turn/name-….webp
(() => {
  if (!window.CSS || !CSS.supports("width", "1cqw")) return;
  const dir = new URL("images/material/turn/", document.currentScript.src).href, faces = { floor: "floor", top: "top", front: "front", side: "side", back: "back", left: "left", b1: "bfront", b2: "bside", b3: "bfront", b4: "bside" };
  const hover = matchMedia("(hover: hover)").matches, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const load = src => { const img = new Image(); img.src = src; return img.decode(); };
  document.querySelectorAll("[data-turn]").forEach((tile, k) => {
    const link = tile.closest("a"), name = tile.dataset.turn;
    const url = face => `${dir}${face === "floor" ? "" : name + "-"}${faces[face]}.webp`;
    let ready, on = false;
    // the faces are only fetched once the page itself has loaded, and the box does not turn before they are all there
    const build = () => ready = ready || Promise.all([...Object.keys(faces).map(url), dir + "shadow-rest.webp", dir + "shadow-turned.webp"].map(load)).then(() => {
      tile.insertAdjacentHTML("afterbegin", `<div class="turn" aria-hidden="true"><img class="shade a" src="${dir}shadow-rest.webp" alt=""><img class="shade b" src="${dir}shadow-turned.webp" alt=""><div class="cam"><div class="box">${
        Object.keys(faces).map(f => `<i class="${f}" style="background-image:url(${url(f)})"></i>`).join("")}</div></div></div>`);
      tile.getBoundingClientRect(); // the first turn starts from the front
    });
    const set = state => { on = state; build().then(() => link.classList.toggle("open", on)).catch(() => {}); };
    const start = () => hover && setTimeout(build, 300);
    document.readyState === "complete" ? start() : addEventListener("load", start);
    if (hover) { link.addEventListener("pointerenter", () => set(true)); link.addEventListener("pointerleave", () => set(false)); }
    else if (!still) new IntersectionObserver((entries, watch) => {
      if (!entries.some(e => e.isIntersecting)) return;
      watch.disconnect();
      build().then(() => setTimeout(() => { set(true); setTimeout(() => set(false), 3400); }, 600 + k % 2 * 700)).catch(() => {});
    }, { threshold: .95, rootMargin: "-8% 0px" }).observe(tile);
    link.addEventListener("focus", () => link.matches(":focus-visible") && set(true));
    link.addEventListener("blur", () => set(false));
  });
})();
