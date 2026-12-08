# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenCodeReview desktop application

**最新發行版:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (預先發行)

OpenCodeReview desktop application

## 介面截圖

![啓動後的程式碼審查介面](docs/screenshots/01-launch.webp)

*啓動後的程式碼審查介面*

![設定：應用偏好與 CLI 路徑](docs/screenshots/03-settings.webp)

*設定：應用偏好與 CLI 路徑*

![審查與掃描歷史](docs/screenshots/11-history.webp)

*審查與掃描歷史*

![掃描程式碼：範圍與文件預覽](docs/screenshots/18-scan-preview.webp)

*掃描程式碼：範圍與文件預覽*

## 執行環境

- Node.js 18+
- An official `ocr` / `opencodereview` CLI binary. This source tree does **not** ship that executable. Provide it via `PATH`, Settings → CLI path, or (for unpackaged dev) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Download a release from [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Do not copy a user-uploaded exe into the tree.

## 相關文件

- [許可證文件](LICENSE)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/opencodereview/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本儲存庫包含 [LICENSE](LICENSE) 檔案，聲明本桌面應用使用 Apache-2.0 授權，與原 open-code-review-desktop 0.1.0 的套件元數據一致。該檔案是簡短聲明，並不包含完整的官方 Apache-2.0 授權文本。本草稿不改寫這些條款。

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

