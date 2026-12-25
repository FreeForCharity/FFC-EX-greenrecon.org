document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  toggle?.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });
  const boxes = [...document.querySelectorAll("#items input[type=checkbox]")];
  const progress = document.querySelector("#progress");
  const label = document.querySelector("#progress-label");
  const update = () => {
    const done = boxes.filter(box => box.checked).length;
    if (progress) progress.value = done;
    if (label) label.textContent = done + " of " + boxes.length + " complete";
  };
  boxes.forEach(box => box.addEventListener("change", update));
  window.addEventListener("pageshow", update);
  document.querySelector("#print-checklist")?.addEventListener("click", () => window.print());
});
