function keepInside() {
  const maxX = arena.clientWidth - target.offsetWidth;
  const maxY = arena.clientHeight - target.offsetHeight;
  target.style.left = `${Math.max(0, Math.min(target.offsetLeft, maxX))}px`;
  target.style.top = `${Math.max(0, Math.min(target.offsetTop, maxY))}px`;
}

window.addEventListener("resize", keepInside);
