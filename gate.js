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
  const style = document.createElement("style");
  style.textContent = `
    html.locked body > :not(.gate):not(.cursor-dot) { visibility: hidden; }
    html.locked { overflow: hidden; }
    .gate, .gate button, .gate input::placeholder { text-transform: lowercase; }
    .gate { position: fixed; inset: 0; z-index: 900; display: grid; place-content: center; justify-items: center; gap: 28px;
            background: #fff; color: #151515; font: 500 14px/1.5 "Inter Tight", "Helvetica Neue", Arial, sans-serif; text-align: center; padding: 24px; }
    .gate svg { height: 40px; width: auto; }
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
      <svg viewBox="0 0 1018.53 416" role="img" aria-label="ow"><path fill="currentColor" fill-rule="evenodd" d="M0 208a208 208 0 1 0 416 0a208 208 0 1 0 -416 0ZM64.8 208a143.2 143.2 0 1 0 286.4 0a143.2 143.2 0 1 0 -286.4 0ZM584.48 408 472 8H538.53L620.91 315.33L716.75 8H776.16L871.21 315.33L954.38 8H1018.53L905.27 408H840.32L745.27 100.67L650.22 408Z"/></svg>
      <p>${intro}</p>
      <form>
        <input type="password" placeholder="${word}" aria-label="${word}" autocomplete="current-password" autofocus>
        <button class="to" type="submit">${enter}</button>
      </form>
      <p class="wrong" role="status"></p>`;
    document.body.appendChild(gate);
    gate.querySelector("form").addEventListener("submit", async e => {
      e.preventDefault();
      const input = gate.querySelector("input");
      if (await sha256(input.value) === HASH) {
        try { localStorage.setItem(KEY, HASH); } catch {}
        input.blur(); // closes the keyboard before the page appears
        gate.remove();
        root.classList.remove("locked");
      } else {
        gate.querySelector(".wrong").textContent = wrong;
        input.select();
      }
    });
  });
})();
