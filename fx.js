(function () {
  if (!window.matchMedia || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var GAP = 30, R = 115, PUSH = 14, IDLE = "rgba(255,255,255,0.11)";

  function field(cv, area, scrolls) {
    var ctx = cv.getContext("2d");
    if (!ctx) return null;
    var w = 0, h = 0, cols = 0, rows = 0, ox, oy, mx = -9999, my = -9999, live = false, raf = 0;

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = scrolls ? innerWidth : area.clientWidth;
      h = scrolls ? innerHeight : area.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1; rows = Math.ceil(h / GAP) + 2;
      ox = new Float32Array(cols * rows); oy = new Float32Array(cols * rows);
      kick();
    }

    function frame() {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      var shift = scrolls ? -(scrollY % GAP) : 0, moving = false, i = 0, c, r;
      for (r = 0; r < rows; r++) {
        for (c = 0; c < cols; c++, i++) {
          var bx = c * GAP + GAP / 2, by = r * GAP + GAP / 2 + shift;
          var dx = bx - mx, dy = by - my, d = Math.sqrt(dx * dx + dy * dy);
          var tx = 0, ty = 0, near = 0;
          if (d < R && d > 0.01) {
            near = 1 - d / R;
            tx = dx / d * near * PUSH; ty = dy / d * near * PUSH;
          }
          ox[i] += (tx - ox[i]) * 0.12; oy[i] += (ty - oy[i]) * 0.12;
          if (Math.abs(tx - ox[i]) > 0.05 || Math.abs(ty - oy[i]) > 0.05) moving = true;
          ctx.fillStyle = near > 0 ? "rgba(76,200,230," + (0.14 + 0.55 * near).toFixed(3) + ")" : IDLE;
          ctx.beginPath(); ctx.arc(bx + ox[i], by + oy[i], 1 + 0.7 * near, 0, 6.2832); ctx.fill();
        }
      }
      if (moving || live) kick();
    }

    function kick() { if (!raf) raf = requestAnimationFrame(frame); }

    addEventListener("resize", size);
    size();
    return {
      at: function (x, y) { mx = x; my = y; live = true; kick(); },
      off: function () { mx = my = -9999; live = false; kick(); },
      kick: kick
    };
  }

  var bg = document.createElement("canvas");
  bg.id = "fx-bg";
  bg.setAttribute("aria-hidden", "true");
  document.body.insertBefore(bg, document.body.firstChild);
  var page = field(bg, null, true);
  if (!page) return;
  document.documentElement.classList.add("fx");
  addEventListener("mousemove", function (e) { page.at(e.clientX, e.clientY); }, { passive: true });
  addEventListener("scroll", page.kick, { passive: true });
  document.addEventListener("mouseleave", page.off);

  var hero = document.querySelector(".hero");
  if (!hero) return;
  var hc = document.createElement("canvas");
  hc.className = "fx-field";
  hc.setAttribute("aria-hidden", "true");
  hero.insertBefore(hc, hero.firstChild);
  var top = field(hc, hero, false);
  if (!top) return;
  hero.classList.add("fx-on");
  hero.addEventListener("mousemove", function (e) {
    var b = hero.getBoundingClientRect();
    top.at(e.clientX - b.left, e.clientY - b.top);
    hero.style.setProperty("--px", ((e.clientX - b.left) / b.width * 2 - 1).toFixed(3));
    hero.style.setProperty("--py", ((e.clientY - b.top) / b.height * 2 - 1).toFixed(3));
  }, { passive: true });
  hero.addEventListener("mouseleave", function () {
    top.off();
    hero.style.setProperty("--px", "0"); hero.style.setProperty("--py", "0");
  });
})();
