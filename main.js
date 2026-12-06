(function () {
  const C = window.CONFIG;
  const page = document.body.dataset.page || "";

  /* ---------- Hintergrund-Ebenen ---------- */
  document.body.insertAdjacentHTML("afterbegin",
    '<div class="bg"></div><div class="bg-stars"></div><div class="bg-vignette"></div><canvas id="snow"></canvas>');

  /* ---------- Header ---------- */
  const links = [
    ["index.html", "Startseite", "home"],
    ["karte.html", "Karte", "karte"],
    ["stats.html", "Stats", "stats"],
    ["regelwerk.html", "Regelwerk", "regelwerk"],
    ["ueber-uns.html", "Über Uns", "about"]
  ];
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="index.html" id="brand">RICHTERS<br>SMP<b>4</b></a>
        <button class="burger" aria-label="Menü">☰</button>
        <nav class="nav">
          ${links.map(l => `<a href="${l[0]}" class="${l[2] === page ? "active" : ""}">${l[1]}</a>`).join("")}
        </nav>
      </div>`;
    header.querySelector(".burger").onclick = () => header.querySelector(".nav").classList.toggle("open");
    // Optional: eigenes Logo, wenn assets/logo-small.png existiert
    const t = new Image();
    t.onload = () => { document.getElementById("brand").innerHTML = '<img src="assets/logo-small.png" alt="Richter SMP 4">'; };
    t.src = "assets/logo-small.png";
  }

  /* ---------- Footer ---------- */
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="footer-inner">
        <div>
          © ${new Date().getFullYear()} <strong>${C.serverName}</strong><br>
          <a href="regelwerk.html">Regelwerk</a><span class="sep">|</span><a href="datenschutz.html">Datenschutz</a><span class="sep">|</span><a href="impressum.html">Impressum</a>
        </div>
        <div class="right">
          Minecraft Server von <strong>${C.serverName}</strong><br>
          Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt.
        </div>
      </div>`;
  }

  /* ---------- Hero-Logo (eigenes Bild, sonst Text-Fallback) ---------- */
  const logoBox = document.getElementById("hero-logo");
  if (logoBox) {
    // Das Logo ist bereits Teil von assets/hero-bg.jpg. Nur wenn die Datei fehlt, erscheint ein Text-Logo.
    const probe = new Image();
    probe.onerror = () => {
      logoBox.innerHTML = '<div class="logo-fallback"><span class="l1">Richter</span><span class="l2">SMP</span><span class="l3">4</span></div>';
    };
    probe.src = "assets/hero-bg.jpg";
  }

  /* ---------- Serverstatus ---------- */
  async function loadStatus() {
    try {
      const r = await fetch("https://api.mcstatus.io/v2/status/java/" + encodeURIComponent(C.serverIp));
      const d = await r.json();
      return d;
    } catch (e) { return null; }
  }
  const wantsStatus = document.querySelector("[data-online], [data-max], [data-version], [data-state], [data-players]");
  if (wantsStatus) {
    loadStatus().then(d => {
      const online = d && d.online ? d.players.online : 0;
      const max = d && d.online ? d.players.max : C.maxPlayers;
      document.querySelectorAll("[data-online]").forEach(e => e.textContent = online);
      document.querySelectorAll("[data-max]").forEach(e => e.textContent = max);
      document.querySelectorAll("[data-version]").forEach(e => e.textContent = d && d.online ? d.version.name_clean : "–");
      document.querySelectorAll("[data-state]").forEach(e => e.textContent = d && d.online ? "Online" : "Offline");
      document.querySelectorAll("[data-dot]").forEach(e => e.classList.toggle("on", !!(d && d.online)));
      const list = document.querySelector("[data-players]");
      if (list) {
        const pl = d && d.players && d.players.list ? d.players.list : [];
        list.innerHTML = pl.length ? pl.map(p => `<span class="member"><img src="https://mc-heads.net/avatar/${p.name_clean}/38" alt="">${p.name_clean}</span>`).join("")
                                   : '<span class="notice">Gerade ist niemand online.</span>';
      }
    });
  }

  /* ---------- Links aus Config ---------- */
  document.querySelectorAll("[data-discord]").forEach(a => a.href = C.discordUrl);
  document.querySelectorAll("[data-ip]").forEach(e => e.textContent = C.serverIp);

  /* ---------- Schneefall ---------- */
  const cv = document.getElementById("snow");
  const ctx = cv.getContext("2d");
  let W, H, flakes = [];
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener("resize", size);
  for (let i = 0; i < 90; i++) flakes.push({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 2.4 + .8, s: Math.random() * .8 + .3, d: Math.random() * Math.PI * 2
  });
  (function tick() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    flakes.forEach(f => {
      f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .4;
      if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    });
    requestAnimationFrame(tick);
  })();

  /* ---------- Seitenspezifisch ---------- */
  // Regelwerk
  const rules = document.getElementById("rules");
  if (rules) rules.innerHTML = C.rules.map(r => `
    <div class="card rule"><h2>${r.title}</h2><ul>${r.items.map(i => `<li>${i}</li>`).join("")}</ul></div>`).join("");

  // Karte
  const map = document.getElementById("map");
  if (map) {
    if (C.bluemapUrl) {
      map.innerHTML = `<iframe src="${C.bluemapUrl}" allowfullscreen loading="lazy"></iframe>`;
    } else {
      map.outerHTML = `<div class="map-empty"><div class="card card-center">
        <h3 style="font-family:'Russo One';text-transform:uppercase;margin:0">BlueMap noch nicht verbunden</h3>
        <p>Trage in <b>config.js</b> bei <b>bluemapUrl</b> die Adresse deiner BlueMap ein, z. B. <b>https://map.richtersm4.de</b>.</p></div></div>`;
    }
  }

  // Team
  const team = document.getElementById("team");
  if (team) team.innerHTML = C.team.map(m =>
    `<div class="member"><img src="https://mc-heads.net/avatar/${m.name}/38" alt=""><div>${m.name}<small>${m.role}</small></div></div>`).join("");

  // Stats-Tabelle
  const tbody = document.getElementById("stats-body");
  if (tbody) {
    const demo = [
      { name: "Spieler1", playtime: 128, kills: 14, deaths: 9, blocks: 48210 },
      { name: "Spieler2", playtime: 96, kills: 5, deaths: 12, blocks: 31880 },
      { name: "Spieler3", playtime: 54, kills: 21, deaths: 4, blocks: 15420 }
    ];
    let data = demo, isDemo = true;
    const render = (q = "") => {
      const rows = data.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
      tbody.innerHTML = rows.length ? rows.map((p, i) => `
        <tr><td>${i + 1}</td>
        <td><div class="head"><img src="https://mc-heads.net/avatar/${p.name}/24" alt="">${p.name}</div></td>
        <td>${p.playtime} h</td><td>${p.kills}</td><td>${p.deaths}</td><td>${Number(p.blocks).toLocaleString("de-DE")}</td></tr>`).join("")
        : '<tr><td colspan="6">Keine Spieler gefunden.</td></tr>';
      document.getElementById("demo-note").style.display = isDemo ? "block" : "none";
    };
    if (C.statsUrl) {
      fetch(C.statsUrl).then(r => r.json()).then(j => { data = j; isDemo = false; render(); }).catch(() => render());
    } else render();
    document.getElementById("search").addEventListener("input", e => render(e.target.value));
  }
})();
