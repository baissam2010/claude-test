const arena = document.getElementById("arena");
const target = document.getElementById("target");
const scoreEl = document.getElementById("score");

let score = 0;

function moveTarget() {
  const maxX = arena.clientWidth - target.offsetWidth;
  const maxY = arena.clientHeight - target.offsetHeight;
  target.style.left = `${Math.max(0, Math.random() * maxX)}px`;
  target.style.top = `${Math.max(0, Math.random() * maxY)}px`;
}

target.addEventListener("pointerdown", () => {
  score += 1;
  scoreEl.textContent = String(score);
  moveTarget();
});
window.addEventListener("resize", moveTarget);
