# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Eine plattformübergreifende Electron-Oberfläche um die offizielle `ocr`- / `opencodereview`-CLI.

**Aktuelle Version:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (Vorabversion)

Plattformübergreifende Electron-GUI um die offizielle `ocr` / `opencodereview`-CLI. Dieser Baum ist **rekonstruierter wartbarer Quellcode** (main / preload / renderer) aus einer Windows-0.1.0-Verteilung (`app.asar`), dann so geflickt, dass die Hauptschleife zur CLI passt. Es ist eine unabhängige Hülle, kein Teil des offiziellen Repositories [alibaba/open-code-review](https://github.com/alibaba/open-code-review).

Das ursprüngliche dunkle Seitenleisten- + Karten-Aussehen bleibt erhalten (`#0f1115`, `#171a21`, Akzent `#4f8cff` → `#7b5cff`, 220-px-Seitenleiste). Ein helles Thema ist nur als Token-Überschreibungen von `body.light` umgesetzt — dieselbe Anordnung.

- Node.js 18+
- Eine offizielle `ocr` / `opencodereview`-CLI-Binärdatei. Dieser Quellenbaum liefert **diese ausführbare Datei nicht** mit. Stellen Sie sie über `PATH`, Einstellungen → CLI-Pfad oder (für ungepackte Entwicklung) `resources/bin/opencodereview` (Windows: `opencodereview.exe`) bereit. Laden Sie eine Version von [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases) herunter. Kopieren Sie keine von einem Benutzer hochgeladene exe in den Baum.

## Screenshots

![Review-Bildschirm nach dem Start](docs/screenshots/01-launch.webp)

*Review-Bildschirm nach dem Start*

![Einstellungen: App-Optionen und CLI-Pfad](docs/screenshots/03-settings.webp)

*Einstellungen: App-Optionen und CLI-Pfad*

![Verlauf von Reviews und Scans](docs/screenshots/11-history.webp)

*Verlauf von Reviews und Scans*

![Code scannen: Umfang und Dateivorschau](docs/screenshots/18-scan-preview.webp)

*Code scannen: Umfang und Dateivorschau*

## Voraussetzungen

- Node.js 18+
- Eine offizielle `ocr` / `opencodereview`-CLI-Binärdatei. Dieser Quellenbaum liefert **diese ausführbare Datei nicht** mit. Stellen Sie sie über `PATH`, Einstellungen → CLI-Pfad oder (für ungepackte Entwicklung) `resources/bin/opencodereview` (Windows: `opencodereview.exe`) bereit. Laden Sie eine Version von [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases) herunter. Kopieren Sie keine von einem Benutzer hochgeladene exe in den Baum.

## Dokumentation

- [Lizenzdatei](LICENSE)

## Mitwirken

Issues und Pull Requests sind willkommen. Wenn das Repository CONTRIBUTING.md, SECURITY.md oder CODE_OF_CONDUCT.md enthält, folgen Sie bitte diesen Dateien.

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.
