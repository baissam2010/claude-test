const arena = document.getElementById("arena");
const target = document.getElementById("target");
const scoreEl = document.getElementById("score");
let score = 0;

function moveTarget() {
  const maxX = arena.clientWidth - target.offsetWidth;
  const maxY = arena.clientHeight - target.offsetHeight;
  target.style.left = `${Math.random() * maxX}px`;
  target.style.top = `${Math.random() * maxY}px`;
}

function keepInside() {
  const maxX = arena.clientWidth - target.offsetWidth;
  const maxY = arena.clientHeight - target.offsetHeight;
  target.style.left = `${Math.max(0, Math.min(target.offsetLeft, maxX))}px`;
  target.style.top = `${Math.max(0, Math.min(target.offsetTop, maxY))}px`;
}

target.addEventListener("click", () => {
  score += 1;
  scoreEl.textContent = score;
  moveTarget();
});

window.addEventListener("resize", keepInside);
