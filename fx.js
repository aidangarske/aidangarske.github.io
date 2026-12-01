(function () {
  var hero = document.querySelector(".hero");
  if (!hero || !window.matchMedia || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var cv = document.createElement("canvas");
  cv.className = "fx-field";
  cv.setAttribute("aria-hidden", "true");
  var ctx = cv.getContext("2d");
  if (!ctx) return;
  hero.insertBefore(cv, hero.firstChild);
  hero.classList.add("fx-on");

  var GAP = 30, R = 115, PUSH = 14;
  var w = 0, h = 0, cols = 0, rows = 0, ox, oy;
  var mx = -9999, my = -9999, inside = false, raf = 0;

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / GAP); rows = Math.ceil(h / GAP);
    ox = new Float32Array(cols * rows); oy = new Float32Array(cols * rows);
    kick();
  }

  function frame() {
    raf = 0;
    ctx.clearRect(0, 0, w, h);
    var moving = false, i = 0, c, r;
    for (r = 0; r < rows; r++) {
      for (c = 0; c < cols; c++, i++) {
        var bx = c * GAP + GAP / 2, by = r * GAP + GAP / 2;
        var dx = bx - mx, dy = by - my, d = Math.sqrt(dx * dx + dy * dy);
        var tx = 0, ty = 0, near = 0;
        if (d < R && d > 0.01) {
          near = 1 - d / R;
          tx = dx / d * near * PUSH; ty = dy / d * near * PUSH;
        }
        ox[i] += (tx - ox[i]) * 0.12; oy[i] += (ty - oy[i]) * 0.12;
        if (Math.abs(tx - ox[i]) > 0.05 || Math.abs(ty - oy[i]) > 0.05) moving = true;
        ctx.fillStyle = near > 0 ? "rgba(76,200,230," + (0.08 + 0.55 * near).toFixed(3) + ")" : "rgba(255,255,255,0.05)";
        ctx.beginPath(); ctx.arc(bx + ox[i], by + oy[i], 1 + 0.7 * near, 0, 6.2832); ctx.fill();
      }
    }
    if (moving || inside) kick();
  }

  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  hero.addEventListener("mousemove", function (e) {
    var b = hero.getBoundingClientRect();
    mx = e.clientX - b.left; my = e.clientY - b.top; inside = true; kick();
    hero.style.setProperty("--px", (mx / b.width * 2 - 1).toFixed(3));
    hero.style.setProperty("--py", (my / b.height * 2 - 1).toFixed(3));
  }, { passive: true });
  hero.addEventListener("mouseleave", function () {
    mx = my = -9999; inside = false; kick();
    hero.style.setProperty("--px", "0"); hero.style.setProperty("--py", "0");
  });
  addEventListener("resize", size);
  size();
})();
