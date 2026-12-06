# Richter SMP 4 – Website

## Schnellstart
1. Ordner auf deinen Webspace hochladen (oder lokal `index.html` öffnen).
2. In `config.js` anpassen: Server-IP, Discord-Link, BlueMap-URL, Regeln, Team.

## Design 1:1 wie im Screenshot
Das große weihnachtliche Hintergrundbild und das Logo sind Bilddateien und lassen sich nicht aus einem Screenshot herauslösen. Lege sie einfach in den Ordner `assets/`:

| Datei                  | Zweck                                                |
|------------------------|------------------------------------------------------|
| `assets/hero-bg.jpg`   | Hintergrundbild inkl. Logo (aktuell aus deinem Screenshot ausgeschnitten, 1672 px breit) |
| `assets/logo-small.png`| Kleines Logo links im Header (transparent, PNG, ca. 42 px hoch) |

Fehlen die Dateien, zeigt die Seite einen Nachthimmel-Verlauf und ein Text-Logo als Platzhalter.

## BlueMap
In `config.js`: `bluemapUrl: "https://map.deinedomain.de"`.
Falls die Karte nicht lädt, muss dein Webserver das Einbetten erlauben (kein `X-Frame-Options: DENY`).

## Stats
Ohne `statsUrl` werden Beispieldaten gezeigt. Eigene Daten: JSON-Endpoint, der ein Array liefert:
`[{"name":"Spieler","playtime":12,"kills":3,"deaths":1,"blocks":1234}]`
Live-Spielerzahl kommt automatisch über mcstatus.io.

## Rechtliches
Impressum und Datenschutz sind Platzhalter und müssen mit deinen echten Angaben ersetzt werden.
