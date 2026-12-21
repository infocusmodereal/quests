// A local illustration. The website never connects to Codex or the queue.
const run = document.getElementById("run");
const map = document.querySelector(".map");
const statusLine = document.getElementById("status");
const nodes = [...map.querySelectorAll(".node")];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const steps = [
  { active: [0], label: "Reading brief" },
  { active: [1, 2], label: "Checking in parallel" },
  { active: [3], label: "Combining results" },
  { active: [], label: "4 of 4 succeeded" }
];

function advance(index) {
  const { active, label } = steps[index];
  map.dataset.stage = String(index + 1);
  statusLine.textContent = label;
  nodes.forEach((node, i) => {
    node.classList.toggle("running", active.includes(i));
    node.classList.toggle("done", !active.length || i < active[0]);
  });
  if (index < steps.length - 1) {
    setTimeout(() => advance(index + 1), reduced.matches ? 850 : 1450);
  } else {
    run.disabled = false;
    run.querySelector("span").textContent = "Run again";
  }
}

run.hidden = false;
run.addEventListener("click", () => {
  run.disabled = true;
  run.querySelector("span").textContent = "Simulating";
  advance(0);
});

const video = document.querySelector("video");
document.querySelector(".watch").addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  // Browser playback policies may still require the native play control.
  video.play().catch(() => video.focus({ preventScroll: true }));
});

const canvas = document.getElementById("terrain");
const ctx = canvas.getContext("2d");

// Contours of a virtual landscape. Render only when its dimensions change.
function drawTerrain() {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height || !ctx) return;
  const density = Math.min(2, devicePixelRatio);
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  ctx.scale(density, density);
  const rows = Math.round(Math.min(height / 4.8, 155));
  const hill = (x, z, a, b, sx, sz) =>
    Math.exp(-(((x - a) / sx) ** 2 + ((z - b) / sz) ** 2));
  const fade = ctx.createLinearGradient(0, 0, 0, height);
  fade.addColorStop(0, "#17488200");
  fade.addColorStop(.24, "#558cd658");
  fade.addColorStop(.47, "#62aaff9c");
  fade.addColorStop(.74, "#357ede87");
  fade.addColorStop(1, "#336db504");
  for (let j = 0; j <= rows; j++) {
    const z = j / rows;
    ctx.beginPath();
    for (let u = 0; u <= width + 2; u += 2) {
      const x = u / width;
      const q = x + .024 * Math.sin(11 * z + 9 * x) + .016 * Math.cos(24 * x - 3 * z);
      const y = .17 + z * 1.14
        - .4 * hill(q, z, .5, .31, .131, .158)
        - .32 * hill(q, z, .83, .32, .152, .216)
        - .31 * hill(q, z, .33, .61, .186, .205)
        - .43 * hill(q, z, .735, .68, .183, .213)
        - .25 * hill(q, z, .47, .885, .164, .131)
        + .03 * Math.sin(19 * x + z * 8) + .014 * Math.sin(36 * x - z * 13);
      ctx.lineTo(u, y * height);
    }
    ctx.globalAlpha = Math.min(1, j / 18);
    ctx.strokeStyle = fade;
    ctx.lineWidth = j % 6 ? .75 : 1.45;
    ctx.stroke();
  }
}
new ResizeObserver(drawTerrain).observe(canvas);
