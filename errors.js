// Error messages that pop up around the mouse when it moves over the headline.
// Edit the list here: [text, colour].
const errors = [
  ["Error 404: Not found", "yellow"], ["Server error 500", "red"], ["Transaction declined: 05", "coral"],
  ["403 Forbidden", "blue"], ["Insufficient funds: 51", "red"], ["504 Gateway timeout", "yellow"],
  ["CVV mismatch: N7", "coral"], ["401 Unauthorized", "blue"]
];
const headline = document.querySelector("#about h1");
let nextError = 0, lastX = -999, lastY = -999;

function popError(x, y) {
  const [text, colour] = errors[nextError++ % errors.length];
  const chip = document.createElement("span");
  chip.className = "oops";
  chip.textContent = text;
  chip.setAttribute("aria-hidden", "true"); // decoration only, so screen readers skip it
  chip.style.setProperty("--c", `var(--${colour})`);
  chip.style.setProperty("--tilt", (nextError % 2 ? -1 : 1) * (3 + nextError % 4) + "deg");
  document.body.append(chip);
  // Sit just above or below the mouse in turn, and stay inside the window.
  const w = chip.offsetWidth, h = chip.offsetHeight, room = document.documentElement.clientWidth - w - 12;
  chip.style.left = Math.max(12, Math.min(x - w / 2, room)) + "px";
  chip.style.top = Math.max(8, nextError % 2 ? y - h - 22 : y + 26) + "px";
  setTimeout(() => chip.remove(), 1500);
}

// With a mouse: a new error each time it has travelled a little further.
headline.addEventListener("pointermove", e => {
  if (e.pointerType === "touch" || Math.hypot(e.clientX - lastX, e.clientY - lastY) < 95) return;
  lastX = e.clientX; lastY = e.clientY;
  popError(lastX, lastY);
});
headline.addEventListener("pointerleave", () => { lastX = lastY = -999; });
// On a phone: one error per tap.
headline.addEventListener("click", e => popError(e.clientX, e.clientY));
