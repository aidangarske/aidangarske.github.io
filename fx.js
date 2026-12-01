(function () {
  if (!window.matchMedia || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var doc = document.documentElement;
  var cv = document.createElement("canvas");
  cv.id = "fx-field";
  cv.setAttribute("aria-hidden", "true");
  var ctx = cv.getContext("2d");
  if (!ctx) return;
  document.body.insertBefore(cv, document.body.firstChild);
  doc.classList.add("fx");

  var GAP = 30, R = 130, PUSH = 22;
  var w = 0, h = 0, dpr = 1, cols = 0, rows = 0, ox, oy;
  var mx = -9999, my = -9999, active = false, raf = 0;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    cv.style.width = w + "px"; cv.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / GAP) + 1; rows = Math.ceil(h / GAP) + 1;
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
          var f = near * near * PUSH;
          tx = dx / d * f; ty = dy / d * f;
        }
        ox[i] += (tx - ox[i]) * 0.16; oy[i] += (ty - oy[i]) * 0.16;
        if (Math.abs(tx - ox[i]) > 0.05 || Math.abs(ty - oy[i]) > 0.05) moving = true;
        var x = bx + ox[i], y = by + oy[i];
        if (near > 0.02) {
          var t = Math.min(1, near * 1.4), mixr = bx / w;
          ctx.fillStyle = "rgba(" + Math.round(232 - 156 * mixr) + "," + Math.round(97 + 103 * mixr) + "," + Math.round(58 + 172 * mixr) + "," + (0.2 + 0.75 * t).toFixed(3) + ")";
          ctx.beginPath(); ctx.arc(x, y, 1.1 + 1.3 * t, 0, 6.2832); ctx.fill();
        } else {
          ctx.fillStyle = "rgba(237,241,238,0.06)";
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    }
    if (moving || active) kick();
  }

  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  var hero = document.querySelector(".hero");
  addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY; active = true; kick();
    if (hero) {
      var b = hero.getBoundingClientRect();
      if (e.clientY < b.bottom) {
        hero.style.setProperty("--px", ((e.clientX - b.left) / b.width * 2 - 1).toFixed(3));
        hero.style.setProperty("--py", ((e.clientY - b.top) / b.height * 2 - 1).toFixed(3));
      }
    }
  }, { passive: true });
  document.addEventListener("mouseleave", function () { mx = my = -9999; active = false; kick(); });
  addEventListener("blur", function () { active = false; });
  addEventListener("resize", size);
  size();
})();
