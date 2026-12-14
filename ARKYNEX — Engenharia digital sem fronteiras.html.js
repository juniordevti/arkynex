(function () {
  var c = document.getElementById("bg"),
    x = c.getContext("2d"),
    W,
    H,
    P = [],
    S = [],
    m = { x: -999, y: -999 },
    D = Math.min(devicePixelRatio || 1, 2);
  function rs() {
    W = innerWidth;
    H = innerHeight;
    c.width = W * D;
    c.height = H * D;
    x.setTransform(D, 0, 0, D, 0, 0);
    var n = Math.min(110, Math.floor((W * H) / 14000));
    P = [];
    for (var i = 0; i < n; i++)
      P.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      });
  }
  addEventListener("resize", rs);
  rs();
  addEventListener("pointermove", function (e) {
    m.x = e.clientX;
    m.y = e.clientY;
  });
  function star() {
    S.push({
      x: Math.random() * W * 1.2,
      y: -20,
      l: 80 + Math.random() * 120,
      v: 4 + Math.random() * 6,
      h: Math.random() < 0.5 ? 190 : 280,
    });
  }
  setInterval(function () {
    if (S.length < 7) star();
  }, 700);
  function f() {
    x.clearRect(0, 0, W, H);
    var g = x.createRadialGradient(W / 2, H * 0.3, 0, W / 2, H * 0.3, H);
    g.addColorStop(0, "rgba(60,40,140,.22)");
    g.addColorStop(1, "rgba(5,7,15,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    for (var i = 0; i < P.length; i++) {
      var a = P[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > W) a.vx *= -1;
      if (a.y < 0 || a.y > H) a.vy *= -1;
      x.fillStyle = "rgba(0,229,255,.8)";
      x.beginPath();
      x.arc(a.x, a.y, 1.4, 0, 6.3);
      x.fill();
      for (var j = i + 1; j < P.length; j++) {
        var b = P[j],
          dx = a.x - b.x,
          dy = a.y - b.y,
          d = dx * dx + dy * dy;
        if (d < 19600) {
          x.strokeStyle = "rgba(0,229,255," + 0.22 * (1 - d / 19600) + ")";
          x.lineWidth = 0.7;
          x.beginPath();
          x.moveTo(a.x, a.y);
          x.lineTo(b.x, b.y);
          x.stroke();
        }
      }
      var mx = a.x - m.x,
        my = a.y - m.y,
        md = mx * mx + my * my;
      if (md < 32400) {
        x.strokeStyle = "rgba(255,61,242," + 0.5 * (1 - md / 32400) + ")";
        x.beginPath();
        x.moveTo(a.x, a.y);
        x.lineTo(m.x, m.y);
        x.stroke();
      }
    }
    for (var k = S.length - 1; k >= 0; k--) {
      var s = S[k];
      s.x -= s.v * 0.55;
      s.y += s.v;
      var t = x.createLinearGradient(s.x, s.y, s.x + s.l * 0.55, s.y - s.l);
      t.addColorStop(0, "hsla(" + s.h + ",100%,75%,.95)");
      t.addColorStop(1, "hsla(" + s.h + ",100%,60%,0)");
      x.strokeStyle = t;
      x.lineWidth = 1.6;
      x.beginPath();
      x.moveTo(s.x, s.y);
      x.lineTo(s.x + s.l * 0.55, s.y - s.l);
      x.stroke();
      if (s.y > H + 60 || s.x < -200) S.splice(k, 1);
    }
    requestAnimationFrame(f);
  }
  f();
  // digitação
  var w = [
      '"sites que impressionam"',
      '"sistemas sob medida"',
      '"lojas que vendem"',
      '"o seu próximo projeto"',
    ],
    wi = 0,
    ci = 0,
    del = false,
    el = document.getElementById("typed");
  (function ty() {
    var s = w[wi];
    el.textContent = s.slice(0, ci);
    if (!del && ci < s.length) {
      ci++;
      setTimeout(ty, 70);
    } else if (!del) {
      del = true;
      setTimeout(ty, 1500);
    } else if (ci > 0) {
      ci--;
      setTimeout(ty, 35);
    } else {
      del = false;
      wi = (wi + 1) % w.length;
      setTimeout(ty, 300);
    }
  })();
  // devs
  var F = {
      jp: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',
      de: '<rect width="30" height="6.7" fill="#000"/><rect y="6.7" width="30" height="6.7" fill="#d00"/><rect y="13.4" width="30" height="6.6" fill="#ffce00"/>',
      ar: '<rect width="30" height="20" fill="#74acdf"/><rect y="6.7" width="30" height="6.6" fill="#fff"/><circle cx="15" cy="10" r="2" fill="#f6b40e"/>',
      cl: '<rect width="30" height="20" fill="#d52b1e"/><rect width="30" height="10" fill="#fff"/><rect width="10" height="10" fill="#0039a6"/><polygon fill="#fff" points="5,2 5.9,4.2 8.3,4.3 6.4,5.8 7.1,8.1 5,6.8 2.9,8.1 3.6,5.8 1.7,4.3 4.1,4.2"/>',
      br: '<rect width="30" height="20" fill="#009c3b"/><polygon points="15,1.5 27,10 15,18.5 3,10" fill="#ffdf00"/><circle cx="15" cy="10" r="4.2" fill="#002776"/>',
      pt: '<rect width="30" height="20" fill="#ff0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="3" fill="#ffdf00"/>',
      gr: '<rect width="30" height="20" fill="#0d5eaf"/><g fill="#fff"><rect y="2.2" width="30" height="2.2"/><rect y="6.7" width="30" height="2.2"/><rect y="11.1" width="30" height="2.2"/><rect y="15.6" width="30" height="2.2"/></g><rect width="11.1" height="11.1" fill="#0d5eaf"/><rect x="4.4" width="2.2" height="11.1" fill="#fff"/><rect y="4.4" width="11.1" height="2.2" fill="#fff"/>',
    },
    us = '<rect width="30" height="20" fill="#fff"/>';
  for (var q = 0; q < 7; q++)
    us +=
      '<rect y="' + q * 3.08 + '" width="30" height="1.54" fill="#b22234"/>';
  F.us = us + '<rect width="12" height="10.8" fill="#3c3b6e"/>';
  // EDITE AQUI: nome, nível, país, bandeira (us, jp, gr, de, ar, cl, br, pt) e foto (img: 'link-da-foto.jpg')
  var DEVS = [
      {
        n: "Michael Carter",
        l: "Premium",
        c: "Estados Unidos",
        f: "us",
        img: "",
      },
      { n: "Haruto Tanaka", l: "Sênior", c: "Japão", f: "jp", img: "" },
      { n: "Nikos Papadakis", l: "Pleno", c: "Grécia", f: "gr", img: "" },
      { n: "Lukas Weber", l: "Sênior", c: "Alemanha", f: "de", img: "" },
      { n: "Mateo Fernández", l: "Pleno", c: "Argentina", f: "ar", img: "" },
      { n: "Camila Rojas", l: "Júnior", c: "Chile", f: "cl", img: "" },
      { n: "Lucas Almeida", l: "Júnior", c: "Brasil", f: "br", img: "" },
      { n: "Inês Carvalho", l: "Premium", c: "Portugal", f: "pt", img: "" },
    ],
    LC = { Premium: "l1", Sênior: "l2", Pleno: "l4", Júnior: "l3" },
    CL = [
      ["#ff3df2", "#7c5cff"],
      ["#7c5cff", "#2b6bff"],
      ["#00e5ff", "#2b6bff"],
      ["#2dff9a", "#00b3ff"],
    ];
  function rd(fl) {
    var o = "";
    DEVS.forEach(function (d, i) {
      if (fl && fl !== "Todos" && d.l !== fl) return;
      var k = CL[i % 4],
        ini = d.n
          .split(" ")
          .map(function (p) {
            return p[0];
          })
          .slice(0, 2)
          .join(""),
        a = d.img ? '<img src="' + d.img + '" alt="' + d.n + '">' : ini;
      o +=
        '<article class="dev" style="animation-delay:' +
        i * 0.05 +
        's"><div class="av" style="--a:' +
        k[0] +
        ";--b:" +
        k[1] +
        '">' +
        a +
        "</div><h3>" +
        d.n +
        '</h3><span class="lvl mono ' +
        LC[d.l] +
        '">◆ ' +
        d.l.toUpperCase() +
        '</span><div class="ct"><svg viewBox="0 0 30 20">' +
        F[d.f] +
        "</svg>" +
        d.c +
        "</div></article>";
    });
    document.getElementById("dg").innerHTML = o;
  }
  var fb = "";
  ["Todos", "Premium", "Sênior", "Pleno", "Júnior"].forEach(function (t, i) {
    fb += '<button class="fl' + (i ? "" : " on") + '">' + t + "</button>";
  });
  var fe = document.getElementById("fls");
  fe.innerHTML = fb;
  fe.addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") return;
    fe.querySelectorAll(".fl").forEach(function (b) {
      b.classList.remove("on");
    });
    e.target.classList.add("on");
    rd(e.target.textContent);
  });
  rd();
  // ticker
  var cities = [
      "São Paulo",
      "Lisboa",
      "Berlim",
      "Tóquio",
      "Toronto",
      "Nairóbi",
      "Sydney",
      "Buenos Aires",
      "Dubai",
      "Londres",
      "Singapura",
      "Cidade do México",
    ],
    h = "";
  for (var r = 0; r < 2; r++)
    cities.forEach(function (n) {
      h += "<span>● " + n + " · online</span>";
    });
  document.getElementById("tk").innerHTML = h;
  // reveal + contadores
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".rv").forEach(function (e, i) {
    e.style.transitionDelay = (i % 4) * 0.08 + "s";
    io.observe(e);
  });
  document.querySelectorAll("[data-n]").forEach(function (e) {
    var n = +e.dataset.n,
      v = 0,
      st = setInterval(function () {
        v += Math.ceil(n / 50);
        if (v >= n) {
          v = n;
          clearInterval(st);
        }
        e.textContent = v + (n > 30 && n !== 24 ? "+" : "");
      }, 30);
  });
  // brilho que segue o mouse nos cards
  document.querySelectorAll(".card").forEach(function (cd) {
    cd.addEventListener("pointermove", function (e) {
      var r = cd.getBoundingClientRect();
      cd.style.setProperty("--x", e.clientX - r.left + "px");
      cd.style.setProperty("--y", e.clientY - r.top + "px");
    });
  });
})();
