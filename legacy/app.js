const $ = (selector) => document.querySelector(selector);
const nav = $("nav"),
  menu = $("#menu"),
  dialog = $("dialog");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
const links = [...nav.children];
function track() {
  const current = links
    .filter((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.36)
    .pop();
  for (const a of links) {
    if (
      a === current &&
      scrollY + innerHeight < document.documentElement.scrollHeight - 2
    )
      a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
}
addEventListener("scroll", track, { passive: true });
track();

// Project drifting embers at different depths above the chamber.
const dust = $("#dust"),
  ctx = dust.getContext("2d"),
  motion = $("#motion");
const preference = matchMedia("(prefers-reduced-motion: reduce)");
let paused = preference.matches,
  visible = true,
  frame,
  target = 0,
  offset = 0,
  elapsed = 0,
  last = 0;
const particles = Array.from({ length: 95 }, () => [
  Math.random(),
  Math.random(),
  Math.random() + 0.2,
]);
$("#home").onpointermove = (e) =>
  (target = (e.clientX / innerWidth - 0.5) * 65);
function drift(time) {
  frame = requestAnimationFrame(drift);
  if (time - last < 33) return;
  elapsed += Math.min(time - last, 50) / 1000;
  last = time;
  offset += (target - offset) * 0.08;
  ctx.clearRect(0, 0, dust.width, dust.height);
  ctx.fillStyle = "#ff872e";
  ctx.shadowColor = "#ff5200";
  ctx.shadowBlur = 6;
  for (const [x, y, z] of particles) {
    const h = (y + elapsed * 0.035 * z) % 1;
    ctx.globalAlpha = Math.sin(h * Math.PI) * z * 0.76;
    ctx.beginPath();
    ctx.arc(
      (0.32 + x * 0.67) * dust.width +
        z * offset +
        12 * Math.sin(elapsed * z + x * 24),
      (1 - h) * dust.height,
      z * 1.45,
      0,
      7,
    );
    ctx.fill();
  }
}
function animate() {
  cancelAnimationFrame(frame);
  if (!paused && visible && !dialog.open) frame = requestAnimationFrame(drift);
  motion.setAttribute("aria-label", paused ? "Resume motion" : "Pause motion");
  motion
    .querySelector("path")
    .setAttribute("d", paused ? "M7 5L18 12 7 19Z" : "M8 5v14M16 5v14");
}
motion.onclick = () => {
  paused = !paused;
  animate();
};
preference.onchange = () => {
  paused = preference.matches;
  animate();
};
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  animate();
}).observe(dust);
new ResizeObserver(() => {
  dust.width = dust.clientWidth;
  dust.height = dust.clientHeight;
}).observe(dust);

// Three.js rotations with a Canvas renderer for GPU-independent inspection.
const model = $("#model"),
  pen = model.getContext("2d"),
  spacing = $("input");
let yaw = 0.68,
  pitch = 0.43,
  selection = 0;
function render() {
  if (!dialog.open || !window.Geometry) return;
  const { Vector3, Euler } = window.Geometry;
  const rotation = new Euler(pitch, yaw, 0);
  const ratio = Math.min(2, devicePixelRatio);
  const w = (model.width = Math.round(model.clientWidth * ratio));
  const h = (model.height = Math.round(model.clientHeight * ratio));
  const scale = Math.min(w, h) / (3.8 + spacing.value * 0.006);
  pen.translate(w / 2, h / 2);
  pen.scale(scale, scale);
  // Sort modules by depth, then draw only their camera-facing surfaces.
  const modules = [];
  for (let layer = 0; layer < 3; layer++)
    for (let x of [-0.51, 0.51])
      for (let z of [-0.51, 0.51]) {
        const center = new Vector3(
          x,
          (layer - 1) * (0.66 + spacing.value * 0.006),
          z,
        ).applyEuler(rotation);
        modules.push({ center, layer });
      }
  const axes = [
    new Vector3(0.49, 0, 0),
    new Vector3(0, 0.3, 0),
    new Vector3(0, 0, 0.49),
  ];
  axes.forEach((a) => a.applyEuler(rotation));
  for (const { center, layer } of modules.sort(
    (a, b) => a.center.z - b.center.z,
  )) {
    axes.forEach((axis, i) => {
      const c = center.clone().addScaledVector(axis, Math.sign(axis.z));
      const u = axes[(i + 1) % 3],
        v = axes[(i + 2) % 3];
      pen.save();
      pen.transform(u.x, u.y, v.x, v.y, c.x, c.y);
      const active = layer === selection;
      pen.fillStyle = active ? "#ff742a" : "#666b73";
      pen.fillRect(-1, -1, 2, 2);
      pen.fillStyle = ["#262a30", "#474d55", "#16191e"][i];
      pen.fillRect(-0.958, -0.958, 1.916, 1.916);
      pen.strokeStyle = "#090b10";
      pen.lineWidth = 0.035;
      pen.strokeRect(-0.8, -0.8, 1.6, 1.6);
      for (let k = 0; k < 7; k++)
        pen.fillRect(-0.68 + k * 0.1, -0.65, 0.05, 0.38);
      pen.fillStyle = active ? "#ff8734" : "#7b838c";
      pen.fillRect(0.15, 0.55, 0.52, 0.07);
      pen.restore();
    });
  }
}
let previous;
model.onpointerdown = (e) => {
  model.setPointerCapture(e.pointerId);
  previous = e;
};
model.onpointermove = (e) => {
  if (!model.hasPointerCapture(e.pointerId)) return;
  yaw += (e.clientX - previous.clientX) * 0.012;
  pitch -= (e.clientY - previous.clientY) * 0.012;
  previous = e;
  render();
};
model.onkeydown = (e) => {
  if (!e.key.startsWith("Arrow")) return;
  e.preventDefault();
  yaw += e.key === "ArrowRight" ? 0.12 : e.key === "ArrowLeft" ? -0.12 : 0;
  pitch += e.key === "ArrowUp" ? 0.12 : e.key === "ArrowDown" ? -0.12 : 0;
  render();
};
spacing.oninput = render;
new ResizeObserver(render).observe(model);
const choices = [...$(".choices").children],
  projects = [...document.querySelectorAll("details")];
const descriptions = [
  "MockMate checks authentication tokens before routing requests to its career coaching tools.",
  "EduTrack stores attendance records in MongoDB and limits access by role.",
  "AI Learning Adventure connects each mission to a tutor with a fallback for timeouts.",
];
function choose(i) {
  selection = i;
  choices.forEach((button, j) => button.setAttribute("aria-pressed", j === i));
  $("#info").textContent = descriptions[i];
  $("#related").textContent =
    "Explore " + projects[i].querySelector("summary").textContent + " →";
  render();
}
choices.forEach((button, i) => (button.onclick = () => choose(i)));
$("#related").onclick = () => {
  projects.forEach((item, i) => (item.open = i === selection));
  dialog.close();
};
$("#inspect").onclick = () => {
  dialog.showModal();
  animate();
  choose(selection);
  if (!window.Geometry) {
    const script = document.createElement("script");
    script.src = "geometry.js";
    script.onload = render;
    script.onerror = () => {
      $("#info").textContent =
        "Model unavailable. Select a layer to read about its project.";
    };
    document.head.append(script);
  }
};
$("#close").onclick = () => dialog.close();
dialog.onclose = animate;
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
