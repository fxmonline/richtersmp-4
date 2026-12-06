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

  // Plan-Button
  const planCard = document.getElementById("plan-card");
  if (planCard && C.planUrl) {
    planCard.style.display = "";
    planCard.querySelector("[data-plan]").href = C.planUrl;
  }

  // Stats-Tabelle
  // Plan (planApi) liefert live Spielzeit, Sitzungen und "zuletzt online".
  // Blöcke, Distanz, Kills und Tode kommen optional aus der eigenen stats.json (statsUrl), Zuordnung per Spielername.
  const tbody = document.getElementById("stats-body");
  if (tbody) {
    const board = document.getElementById("board");
    const thead = document.getElementById("stats-head");
    const fmtH = h => (Math.round(h * 10) / 10).toLocaleString("de-DE") + " h";
    const fmtDate = ms => ms ? new Date(ms).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" }) : "–";
    const num = n => n == null ? "–" : Number(n).toLocaleString("de-DE");
    const km = d => d == null ? "–" : (Math.round(d * 10) / 10).toLocaleString("de-DE") + " km";
    const face = n => `<div class="head"><img src="https://mc-heads.net/avatar/${encodeURIComponent(n)}/24" alt="">${n}</div>`;

    const COL = {
      rank:   ["#",              (p, i) => i + 1],
      name:   ["Spieler",        p => face(p.name)],
      play:   ["Spielzeit",      p => fmtH(p.playtime)],
      sess:   ["Sitzungen",      p => p.sessions ?? "–"],
      last:   ["Zuletzt online", p => fmtDate(p.lastSeen)],
      kills:  ["Kills",          p => num(p.kills)],
      deaths: ["Tode",           p => num(p.deaths)],
      blocks: ["Blöcke abgebaut", p => num(p.blocks)],
      dist:   ["Distanz",        p => km(p.distance)]
    };
    let data = [], cols = [];

    const render = (q = "") => {
      thead.innerHTML = "<tr>" + cols.map(k => `<th>${COL[k][0]}</th>`).join("") + "</tr>";
      const rows = data.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
      tbody.innerHTML = rows.length
        ? rows.map((p, i) => "<tr>" + cols.map(k => `<td>${COL[k][1](p, i)}</td>`).join("") + "</tr>").join("")
        : `<tr><td colspan="${cols.length}">Keine Spieler gefunden.</td></tr>`;
    };
    const fail = () => {
      cols = ["rank", "name"]; data = [];
      render(); tbody.innerHTML = '<tr><td colspan="2">Die Spielerdaten konnten gerade nicht geladen werden.</td></tr>';
      board.style.display = "";
    };

    board.style.display = "none";
    const getJson = url => fetch(url).then(r => r.json());

    if (C.planApi) {
      Promise.all([
        getJson(C.planApi),
        C.statsUrl ? getJson(C.statsUrl).catch(() => []) : Promise.resolve([])
      ]).then(([plan, extra]) => {
        const byName = {};
        extra.forEach(e => { byName[String(e.name).toLowerCase()] = e; });
        let matched = false;
        data = (plan.players || []).map(p => {
          const e = byName[String(p.playerName).toLowerCase()];
          if (e) matched = true;
          return {
            name: p.playerName,
            playtime: (p.playtimeActive || 0) / 3600000,   // Millisekunden -> Stunden
            sessions: p.sessionCount || 0,
            lastSeen: p.lastSeen || 0,
            blocks: e ? e.blocks : null, distance: e ? e.distance : null
          };
        }).sort((a, b) => b.playtime - a.playtime);
        cols = ["rank", "name", "play", "sess", "last"].concat(matched ? ["blocks", "dist"] : []);
        render(); board.style.display = "";
      }).catch(fail);
    } else if (C.statsUrl) {
      getJson(C.statsUrl).then(j => {
        data = j; cols = ["rank", "name", "play", "kills", "deaths", "blocks", "dist"];
        render(); board.style.display = "";
      }).catch(fail);
    }
    document.getElementById("search").addEventListener("input", e => render(e.target.value));
  }
})();
