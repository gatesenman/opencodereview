# OpenCodeReview Desktop 0.2.13

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Cross-platform Electron GUI around the official `ocr` / `opencodereview` CLI.

**Latest release:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (pre-release)

Cross-platform Electron GUI around the official `ocr` / `opencodereview` CLI. This tree is **reconstructed maintainable source** (main / preload / renderer) taken from a Windows 0.1.0 distribution (`app.asar`), then patched so the main loop matches the CLI. It is an independent wrapper, not part of the official [alibaba/open-code-review](https://github.com/alibaba/open-code-review) repository.

The original dark sidebar + card look is kept (`#0f1115`, `#171a21`, accent `#4f8cff` → `#7b5cff`, 220px sidebar). A Light theme is implemented as `body.light` token overrides only — same layout.

- Node.js 18+
- An official `ocr` / `opencodereview` CLI binary. This source tree does **not** ship that executable. Provide it via `PATH`, Settings → CLI path, or (for unpackaged dev) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Download a release from [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Do not copy a user-uploaded exe into the tree.

## Screenshots

![Review screen on launch](docs/screenshots/01-launch.webp)

*Review screen on launch*

![Settings: app preferences and CLI path](docs/screenshots/03-settings.webp)

*Settings: app preferences and CLI path*

![History of reviews and scans](docs/screenshots/11-history.webp)

*History of reviews and scans*

![Scan code: scope and file preview](docs/screenshots/18-scan-preview.webp)

*Scan code: scope and file preview*

## Requirements

- Node.js 18+
- An official `ocr` / `opencodereview` CLI binary. This source tree does **not** ship that executable. Provide it via `PATH`, Settings → CLI path, or (for unpackaged dev) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Download a release from [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Do not copy a user-uploaded exe into the tree.

## Documentation

- [License file](LICENSE)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/opencodereview/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This repository includes a [LICENSE](LICENSE) file stating that the desktop application is licensed under Apache-2.0, matching the original open-code-review-desktop 0.1.0 package metadata. The file is a short declaration and does not contain the full official Apache-2.0 license text. This draft does not change those terms.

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

