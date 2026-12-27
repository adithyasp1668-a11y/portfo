const categories = [
  "VLSI",
  "Full-stack",
  "Embedded",
  "Vision",
  "VLSI",
  "Data science",
  "AI",
  "Cloud",
  "Web · 3D",
  "FPGA",
  "CAD",
  "Robotics",
  "PCB",
  "RF · IoT",
  "Edge AI",
  "AI",
  "VLSI",
  "VLSI",
  "Full-stack",
  "Mobile",
  "Full-stack",
  "IoT",
  "AI",
  "Web",
  "IoT",
  "Web",
  "Web",
];
const grid = document.querySelector("#projects .grid"),
  more = document.querySelector("#more"),
  panel = document.querySelector("#preview"),
  modal = document.querySelector("#detail");
const desktop = matchMedia("(min-width:951px) and (hover:hover)");
const url = (p) => "https://github.com/adithyasp1668-a11y/" + p.repo;
const num = (i) => String(i + 1).padStart(2, "0");
const picture = (p) =>
  p.image
    ? '<img loading="lazy" class="' + (p.fit ? "fit" : "") + '" alt="' + p.name + '" src="' + p.image + '">'
    : '<div class="art" aria-hidden="true">&lt;' + p.name.slice(0, 2) + "/&gt;</div>";
function demoLink(p, compact = false) {
  return p.live
    ? `<a class="${compact ? "demo" : "btn"}" target="_blank" rel="noopener noreferrer" href="${p.live}">Live demo ↗</a>`
    : "";
}
function sheet(i, large = false) {
  const p = projects[i],
    [why, one, two, three, note, tools] = stories[p.repo];
  return `<div class="sheet">${large && p.image ? picture(p) : ""}
 <div class="label">Project ${num(i)} / ${projects.length}</div>
 <h3>${p.name}</h3>
 <h4>Why it matters</h4><p>${why}</p>
 <h4>How it works</h4><ol>${[one, two, three].map((t) => "<li>" + t + "</li>").join("")}</ol>
 <h4>Tools &amp; technologies</h4><div class="skills">${[...new Set((p.tech + " · " + tools).split(" · "))].map((t) => "<span>" + t + "</span>").join("")}</div>
 <h4>Engineering notes</h4><p class="note">${note}</p>
 <a class="btn fill" target="_blank" rel="noopener" href="${url(p)}">View on GitHub ↗</a> ${demoLink(p)}
 ${large && p.secondImage ? '<h4>Patient sign-in · Demo</h4><img src="' + p.secondImage + '" alt="CareFlow demo sign-in for Lotus Hospital">' : ""} 
 ${p.repo === "rescue-drone" ? '<a class="btn" href="https://www.youtube.com/watch?v=_5looDQ8a0s" target="_blank" rel="noopener noreferrer" aria-label="Watch the Smart India Hackathon rescue drone on YouTube">▶ Watch on YouTube</a>' : ""}</div>`;
}
function select(i) {
  if (panel.dataset.project === String(i)) return;
  panel.dataset.project = i;
  grid.querySelector(".active")?.classList.remove("active");
  grid.children[i].classList.add("active");
  panel.innerHTML = sheet(i);
  panel.scrollTop = 0;
}
function openDetails(i) {
  select(i);
  modal.querySelector(".body").innerHTML = sheet(i, true);
  modal.setAttribute("aria-label", projects[i].name + " project details");
  modal.showModal();
  modal.scrollTop = 0;
}
modal.querySelector("button").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
function hint() {
  document.querySelector("#hint").textContent = desktop.matches
    ? "Hover or focus a project to preview it. Click to open the full story."
    : "Tap a project to explore how it works.";
}
desktop.addEventListener("change", hint);
hint();
function show(all) {
  grid.replaceChildren();
  more.hidden = false;
  projects.slice(0, all ? projects.length : 6).forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<button aria-haspopup="dialog" aria-label="Explore ${p.name}">${picture(p)}<span class="tag">${num(i)}</span><strong>${p.name}</strong></button><p>${p.description}</p><div class="bar"><button aria-haspopup="dialog" aria-label="Read about ${p.name}">Details ＋</button>${demoLink(p, true)}<a href="${url(p)}" target="_blank" rel="noopener" aria-label="${p.name} on GitHub">GitHub ↗</a></div>`;
    card.querySelector(".tag").textContent = num(i) + " / " + categories[i];
    const tech = document.createElement("small");
    tech.textContent = p.tech;
    card.querySelector(".bar").before(tech);
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "touch" && !modal.open) select(i);
    });
    card.addEventListener("focusin", () => select(i));
    card.addEventListener("click", (e) => {
      if (!e.target.closest("a")) {
        if (!e.target.closest("button")) card.querySelector("button").focus({ preventScroll: true });
        openDetails(i);
      }
    });
    grid.append(card);
  });
  delete panel.dataset.project;
  select(0);
  more.textContent = all ? "Show fewer ↑" : "View all " + projects.length + " projects ↓";
  more.setAttribute("aria-expanded", all);
  more.onclick = () => {
    show(!all);
    grid.children[all ? 0 : 6].querySelector("button").focus({ preventScroll: true });
    grid.children[all ? 0 : 6].scrollIntoView({ block: "center" });
  };
}
show(false);
