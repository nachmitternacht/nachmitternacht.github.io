// TEMPORARY password screen while the site is being set up — remove before launch:
// delete this file and the <script src="gate.js"> line (plus the "noindex" meta tag) in every page.
// Note: this only keeps casual visitors out. The site's code is public on GitHub, so it is not real protection.
(() => {
  // SHA-256 of the password (the password itself is not stored in the code)
  const HASH = "94bce2228e683795b5b4f2942f34995ed64a573a92123706b64246160f6eefe3";
  const KEY = "nm-unlocked";

  const unlocked = () => { try { return localStorage.getItem(KEY) === HASH; } catch { return false; } };
  if (unlocked()) return;

  // hide the page straight away so nothing flashes before the screen appears
  const root = document.documentElement;
  const [intro, word, enter, wrong] = root.lang === "en"
    ? ["This website is still being set up.", "Password", "Enter", "Wrong password."]
    : ["Diese Website wird noch eingerichtet.", "Passwort", "Weiter", "Falsches Passwort."];
  root.classList.add("locked");
  history.scrollRestoration = "manual"; // a place remembered from an earlier visit would move the page behind the screen
  const style = document.createElement("style");
  style.textContent = `
    html.locked body > :not(.gate):not(.cursor-dot) { visibility: hidden; }
    html.locked { overflow: hidden; }
    .gate, .gate button, .gate input::placeholder { text-transform: lowercase; }
    .gate { position: fixed; inset: 0; z-index: 900; display: grid; place-content: center; justify-items: center; gap: 28px;
            background: #fff; color: #151515; font: 500 14px/1.5 "Inter Tight", "Helvetica Neue", Arial, sans-serif; text-align: center; padding: 24px; }
    .gate svg { height: 64px; width: auto; }
    .gate p { color: #6b6b68; }
    /* both lines sit on the same height: same line height and same space below the text */
    .gate form { display: flex; gap: 14px; align-items: flex-end; }
    .gate input, .gate button { display: block; height: 28px; line-height: 21px; padding: 0 0 6px; margin: 0; }
    /* 16px: iPhones zoom into fields with smaller type and stay zoomed in */
    .gate input { font: inherit; font-size: 16px; color: #151515; background: transparent; border: 0; border-bottom: 1px solid #e4e4e4;
                  width: 180px; outline: none; border-radius: 0; transition: border-color .2s; }
    .gate input:focus { border-bottom-color: #151515; }
    .gate button { font: inherit; color: #151515; background: none; border: 0; border-bottom: 1px solid currentColor; }
    .gate .wrong { min-height: 1.5em; }`;
  document.head.appendChild(style);

  const sha256 = async text => {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  };

  addEventListener("DOMContentLoaded", () => {
    const gate = document.createElement("div");
    gate.className = "gate";
    gate.innerHTML = `
      <svg viewBox="0 0 592 868" role="img" aria-label="ow"><path fill="currentColor" fill-rule="evenodd" d="M88 208a208 208 0 1 0 416 0a208 208 0 1 0 -416 0ZM193 208a103 103 0 1 0 206 0a103 103 0 1 0 -206 0ZM0.00 468.00L109.00 468.00L181.00 670.82L253.00 468.00L339.00 468.00L411.00 670.82L483.00 468.00L592.00 468.00L450.00 868.00L372.00 868.00L296.00 653.92L220.00 868.00L142.00 868.00Z"/></svg>
      <p>${intro}</p>
      <form>
        <input type="password" placeholder="${word}" aria-label="${word}" autocomplete="current-password">
        <button class="to" type="submit">${enter}</button>
      </form>
      <p class="wrong" role="status"></p>`;
    document.body.appendChild(gate);
    gate.querySelector("input").focus({ preventScroll: true });
    // The keyboard and the field push the page behind the screen up. So once the screen is gone the page goes back to its beginning (or to the
    // part named in the address), and stays there while the keyboard is still closing, unless the visitor scrolls
    const toStart = () => {
      const go = () => {
        const part = location.hash && document.getElementById(location.hash.slice(1));
        part ? part.scrollIntoView({ block: "start", behavior: "instant" }) : scrollTo({ top: 0, behavior: "instant" });
      };
      const view = window.visualViewport, own = ["touchstart", "wheel", "keydown", "mousedown"];
      const stop = () => {
        removeEventListener("scroll", go);
        if (view) view.removeEventListener("resize", go);
        own.forEach(type => removeEventListener(type, stop));
        history.scrollRestoration = "auto";
      };
      go();
      addEventListener("scroll", go);
      if (view) view.addEventListener("resize", go);
      own.forEach(type => addEventListener(type, stop, { passive: true }));
      setTimeout(stop, 1200);
    };
    gate.querySelector("form").addEventListener("submit", async e => {
      e.preventDefault();
      const input = gate.querySelector("input");
      if (await sha256(input.value) === HASH) {
        try { localStorage.setItem(KEY, HASH); } catch {}
        input.blur(); // closes the keyboard before the page appears
        gate.remove();
        root.classList.remove("locked");
        toStart();
      } else {
        gate.querySelector(".wrong").textContent = wrong;
        input.select();
      }
    });
  });
})();
