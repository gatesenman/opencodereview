# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Una GUI Electron multiplataforma alrededor de la CLI oficial `ocr` / `opencodereview`.

**Última versión:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (prelanzamiento)

IU gráfica Electron multiplataforma alrededor de la CLI oficial `ocr` / `opencodereview`. Este árbol es **código fuente reconstruido y mantenible** (main / preload / renderer) tomado de una distribución Windows 0.1.0 (`app.asar`) y luego parcheado para que el bucle principal coincida con la CLI. Es un envoltorio independiente, no forma parte del repositorio oficial [alibaba/open-code-review](https://github.com/alibaba/open-code-review).

Se conserva el aspecto original de barra lateral oscura + tarjetas (`#0f1115`, `#171a21`, acento `#4f8cff` → `#7b5cff`, barra de 220 px). Un tema claro está implementado solo como anulaciones de tokens de `body.light` — el mismo diseño.

- Node.js 18+
- Un binario oficial de CLI `ocr` / `opencodereview`. Este árbol de código **no** incluye ese ejecutable. Provéalo a través de `PATH`, Ajustes → ruta CLI, o (para desarrollo sin empaquetar) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Descargue una versión de [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). No copie un exe subido por un usuario al árbol.

## Capturas de pantalla

![Pantalla de revisión al iniciar](docs/screenshots/01-launch.webp)

*Pantalla de revisión al iniciar*

![Ajustes: preferencias de la app y ruta del CLI](docs/screenshots/03-settings.webp)

*Ajustes: preferencias de la app y ruta del CLI*

![Historial de revisiones y escaneos](docs/screenshots/11-history.webp)

*Historial de revisiones y escaneos*

![Escanear código: alcance y vista previa de archivos](docs/screenshots/18-scan-preview.webp)

*Escanear código: alcance y vista previa de archivos*

## Requisitos

- Node.js 18+
- Un binario oficial de CLI `ocr` / `opencodereview`. Este árbol de código **no** incluye ese ejecutable. Provéalo a través de `PATH`, Ajustes → ruta CLI, o (para desarrollo sin empaquetar) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Descargue una versión de [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). No copie un exe subido por un usuario al árbol.

## Documentación

- [Archivo de licencia](LICENSE)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Si el repositorio incluye CONTRIBUTING.md, SECURITY.md o CODE_OF_CONDUCT.md, sígalos.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/opencodereview/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/opencodereview/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

