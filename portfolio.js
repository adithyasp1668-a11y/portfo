(() => {
  const menu = document.querySelector("#menu"),
    nav = document.querySelector("#nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "×" : "☰";
  }
  menu.onclick = () => setMenu(!nav.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  const motion = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
  document.addEventListener("pointermove", (e) => {
    if (!motion.matches || e.pointerType !== "mouse") return;
    const tile = e.target.closest(".tilt,.card");
    if (!tile) return;
    const box = tile.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width,
      y = (e.clientY - box.top) / box.height;
    tile.style.setProperty("--x", 100 * x + "%");
    tile.style.setProperty("--y", 100 * y + "%");
    tile.style.setProperty("--rx", (0.5 - y) * 4 + "deg");
    tile.style.setProperty("--ry", (x - 0.5) * 5 + "deg");
  });
  document.addEventListener("pointerout", (e) => {
    const tile = e.target.closest(".tilt,.card");
    if (tile && !tile.contains(e.relatedTarget)) {
      for (const key of ["--rx", "--ry"]) tile.style.removeProperty(key);
    }
  });
})();
