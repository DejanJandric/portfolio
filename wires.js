// Draws the curved lines between cards. Each page sets its own `links` and `phoneLinks`:
// [from id, to id, dot colour, true if a pulse travels along it]
function drawWires() {
  const svg = document.getElementById("wires"), o = svg.getBoundingClientRect(), phone = matchMedia("(max-width: 760px)").matches;
  svg.innerHTML = (phone ? phoneLinks : links).map(([from, to, colour, first]) => {
    const a = document.getElementById(from).getBoundingClientRect(), b = document.getElementById(to).getBoundingClientRect();
    let x1, y1, x2, y2, d;
    if (b.left >= a.right) {
      x1 = a.right; y1 = a.top + a.height * (from === "w-billing" ? .3 : .5); x2 = b.left; y2 = b.top + b.height * .5;
      const m = (x2 - x1) * .6;
      [x1, x2, y1, y2] = [x1 - o.left, x2 - o.left, y1 - o.top, y2 - o.top];
      d = `M${x1} ${y1}C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`;
    } else {
      const wide = b.width > a.width * 1.2;
      x1 = a.left + a.width * (phone ? .3 : .5); x2 = b.left + b.width * (phone ? .7 : wide ? .5 : .6);
      y1 = a.bottom; y2 = b.top;
      const m = (y2 - y1) * .6;
      [x1, x2, y1, y2] = [x1 - o.left, x2 - o.left, y1 - o.top, y2 - o.top];
      d = `M${x1} ${y1}C${x1} ${y1 + m} ${x2} ${y2 - m} ${x2} ${y2}`;
    }
    return `<path d="${d}"/>${first ? `<path class="pulse" d="${d}"/>` : ""}`
      + [[x1, y1], [x2, y2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" style="fill:var(--${colour})"/>`).join("");
  }).join("");
}
