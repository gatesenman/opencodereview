# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

公式の `ocr` / `opencodereview` CLI を囲むクロスプラットフォーム Electron GUI。

**最新リリース:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (プレリリース)

公式の `ocr` / `opencodereview` CLI を包むクロスプラットフォームの Electron GUI。このツリーは、Windows 0.1.0 配布（`app.asar`）から取り出した**再構築された保守可能なソース**（main / preload / renderer）で、メインループが CLI と合うようにパッチされています。公式の [alibaba/open-code-review](https://github.com/alibaba/open-code-review) リポジトリの一部ではない、独立したラッパです。

元の暗いサイドバー + カードの見た目は保たれています（`#0f1115`、`#171a21`、アクセント `#4f8cff` → `#7b5cff`、220px のサイドバー）。ライトテーマは `body.light` のトークン上書きとしてだけ実装され、レイアウトは同じです。

- Node.js 18+
- 公式の `ocr` / `opencodereview` CLI バイナリ。このソースツリーは**その実行ファイルを同梱しません**。`PATH`、設定 → CLI パス、または（未パッケージの開発では）`resources/bin/opencodereview`（Windows：`opencodereview.exe`）で用意してください。リリースは [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases) から入手します。ユーザーがアップロードした exe をツリーにコピーしないでください。

## スクリーンショット

![起動時のレビュー画面](docs/screenshots/01-launch.webp)

*起動時のレビュー画面*

![設定：アプリの設定と CLI パス](docs/screenshots/03-settings.webp)

*設定：アプリの設定と CLI パス*

![レビューとスキャンの履歴](docs/screenshots/11-history.webp)

*レビューとスキャンの履歴*

![コードスキャン：範囲とファイルプレビュー](docs/screenshots/18-scan-preview.webp)

*コードスキャン：範囲とファイルプレビュー*

## 動作環境

- Node.js 18+
- 公式の `ocr` / `opencodereview` CLI バイナリ。このソースツリーは**その実行ファイルを同梱しません**。`PATH`、設定 → CLI パス、または（未パッケージの開発では）`resources/bin/opencodereview`（Windows：`opencodereview.exe`）で用意してください。リリースは [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases) から入手します。ユーザーがアップロードした exe をツリーにコピーしないでください。

## 関連ドキュメント

- [ライセンスファイル](LICENSE)

## 貢献

Issue とプルリクエストを歓迎します。リポジトリに CONTRIBUTING.md、SECURITY.md、または CODE_OF_CONDUCT.md がある場合は、それらに従ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

