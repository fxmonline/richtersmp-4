/* ============================================================
   RICHTERSM4 – Einstellungen (hier alles Wichtige anpassen)
   ============================================================ */
window.CONFIG = {
  serverName: "Richtersm4",
  serverIp: "richtersmp3.g-portal.game",          // <- deine Server-IP / Domain
  maxPlayers: 30,
  discordUrl: "https://discord.gg/3nUmVnxv7", // <- dein Discord-Einladungslink
  bluemapUrl: "http://richtersmp3.g-portal.game:8100/?utm_source=chatgpt.com#world:-24:0:81:1639:0:0:0:0:perspective",                            // <- z.B. "https://map.richtersm4.de" (leer = Hinweis anzeigen)
  statsUrl: "",                              // <- optional: JSON-Endpoint mit Spielerstats (siehe README)

  rules: [
    {
      title: "1. Allgemeines Verhalten",
      items: [
        "Sei respektvoll gegenüber allen Spielern und dem Team.",
        "Beleidigungen, Rassismus, Diskriminierung und Mobbing sind verboten.",
        "Den Anweisungen des Teams ist Folge zu leisten.",
        "Spam und Werbung für andere Server sind nicht erlaubt."
      ]
    },
    {
      title: "2. Bauen & Griefing",
      items: [
        "Griefing, Diebstahl und das Zerstören fremder Bauten sind verboten.",
        "Halte Abstand zu fremden Basen und Bauwerken.",
        "Keine Lag-Maschinen oder absichtlich serverbelastenden Farmen."
      ]
    },
    {
      title: "3. PvP & Fairplay",
      items: [
        "PvP ist nur mit gegenseitigem Einverständnis erlaubt.",
        "Spawnkilling und Fallenstellen an Spawnpunkten sind verboten.",
        "Hacks, Cheats, X-Ray und unerlaubte Mods führen zum Bann.",
        "Das Ausnutzen von Bugs ist zu melden und nicht zu nutzen."
      ]
    },
    {
      title: "4. Chat & Discord",
      items: [
        "Im Chat gilt ein freundlicher Umgangston.",
        "Keine Links zu unseriösen Seiten und keine privaten Daten anderer posten.",
        "Probleme bitte per Ticket im Discord melden."
      ]
    }
  ],

  team: [
    { name: "Richtersm4", role: "Owner" }
    // { name: "Name", role: "Admin" },
  ]
};
