# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Кроссплатформенный графический интерфейс Electron вокруг официальной CLI `ocr` / `opencodereview`.

**Последний выпуск:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (предварительный выпуск)

Кроссплатформенный графический интерфейс Electron вокруг официальной CLI `ocr` / `opencodereview`. Это дерево — **восстановленный сопровождаемый исходный код** (main / preload / renderer), взятый из дистрибутива Windows 0.1.0 (`app.asar`) и затем исправленный так, чтобы главный цикл совпадал с CLI. Это независимая оболочка, не часть официального репозитория [alibaba/open-code-review](https://github.com/alibaba/open-code-review).

Сохранён исходный вид тёмной боковой панели и карточек (`#0f1115`, `#171a21`, акцент `#4f8cff` → `#7b5cff`, боковая панель 220 пикселей). Светлая тема реализована только как переопределения токенов `body.light` — та же компоновка.

- Node.js 18+
- Официальный двоичный файл CLI `ocr` / `opencodereview`. Это дерево исходников **не** поставляет этот исполняемый файл. Предоставьте его через `PATH`, Параметры → путь CLI или (для неупакованной разработки) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Скачайте выпуск с [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Не копируйте в дерево exe, загруженный пользователем.

## Снимки экрана

![Экран ревью при запуске](docs/screenshots/01-launch.webp)

*Экран ревью при запуске*

![Настройки: параметры приложения и путь к CLI](docs/screenshots/03-settings.webp)

*Настройки: параметры приложения и путь к CLI*

![История проверок и сканирований](docs/screenshots/11-history.webp)

*История проверок и сканирований*

![Сканирование кода: область и предпросмотр файлов](docs/screenshots/18-scan-preview.webp)

*Сканирование кода: область и предпросмотр файлов*

## Требования

- Node.js 18+
- Официальный двоичный файл CLI `ocr` / `opencodereview`. Это дерево исходников **не** поставляет этот исполняемый файл. Предоставьте его через `PATH`, Параметры → путь CLI или (для неупакованной разработки) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Скачайте выпуск с [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Не копируйте в дерево exe, загруженный пользователем.

## Документация

- [Файл лицензии](LICENSE)

## Участие

Приветствуются обращения и запросы на слияние. Если в репозитории есть CONTRIBUTING.md, SECURITY.md или CODE_OF_CONDUCT.md, следуйте этим документам.

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

