// "Email me" opens the visitor's email app. Some people don't have one set up,
// so the address is also copied and the button says so for a moment.
document.querySelectorAll('a.btn[href^="mailto:"]').forEach(button => {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(button.href.replace("mailto:", "")); } catch { return; }
    button.style.minWidth = button.offsetWidth + "px";
    button.textContent = "Address copied";
    setTimeout(() => { button.textContent = label; }, 2500);
  });
});
