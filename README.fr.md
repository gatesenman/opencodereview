# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Une interface Electron multiplateforme autour de la CLI officielle `ocr` / `opencodereview`.

**Dernière version:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (préversion)

IU graphique Electron multiplateforme autour de la CLI officielle `ocr` / `opencodereview`. Cet arbre est une **source reconstruite et maintenable** (main / preload / renderer) extraite d'une distribution Windows 0.1.0 (`app.asar`), puis corrigée pour que la boucle principale corresponde à la CLI. C'est une enveloppe indépendante, pas une partie du dépôt officiel [alibaba/open-code-review](https://github.com/alibaba/open-code-review).

L'apparence d'origine barre latérale sombre + cartes est conservée (`#0f1115`, `#171a21`, accent `#4f8cff` → `#7b5cff`, barre de 220 px). Un thème clair est mis en œuvre uniquement comme substitutions de jetons de `body.light` — même disposition.

- Node.js 18+
- Un binaire officiel de CLI `ocr` / `opencodereview`. Cet arbre source **n'inclut pas** cet exécutable. Fournissez-le via `PATH`, Réglages → chemin CLI, ou (pour le développement non empaqueté) `resources/bin/opencodereview` (Windows : `opencodereview.exe`). Téléchargez une version depuis [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Ne copiez pas dans l'arbre un exe téléversé par un utilisateur.

## Captures d'écran

![Écran de revue au lancement](docs/screenshots/01-launch.webp)

*Écran de revue au lancement*

![Paramètres : préférences de l’application et chemin du CLI](docs/screenshots/03-settings.webp)

*Paramètres : préférences de l’application et chemin du CLI*

![Historique des revues et des analyses](docs/screenshots/11-history.webp)

*Historique des revues et des analyses*

![Analyse du code : périmètre et aperçu des fichiers](docs/screenshots/18-scan-preview.webp)

*Analyse du code : périmètre et aperçu des fichiers*

## Prérequis

- Node.js 18+
- Un binaire officiel de CLI `ocr` / `opencodereview`. Cet arbre source **n'inclut pas** cet exécutable. Fournissez-le via `PATH`, Réglages → chemin CLI, ou (pour le développement non empaqueté) `resources/bin/opencodereview` (Windows : `opencodereview.exe`). Téléchargez une version depuis [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Ne copiez pas dans l'arbre un exe téléversé par un utilisateur.

## Documentation

- [Fichier de licence](LICENSE)

## Contribution

Les issues et les pull requests sont les bienvenues. Si le dépôt contient CONTRIBUTING.md, SECURITY.md ou CODE_OF_CONDUCT.md, merci de les suivre.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

