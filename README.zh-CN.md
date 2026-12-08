# OpenCodeReview Desktop 0.2.13

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

OpenCodeReview desktop application

**最新发行版:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (预发布)

OpenCodeReview desktop application

## 界面截图

![启动后的代码审查界面](docs/screenshots/01-launch.webp)

*启动后的代码审查界面*

![设置：应用偏好与 CLI 路径](docs/screenshots/03-settings.webp)

*设置：应用偏好与 CLI 路径*

![审查与扫描历史](docs/screenshots/11-history.webp)

*审查与扫描历史*

![扫描代码：范围与文件预览](docs/screenshots/18-scan-preview.webp)

*扫描代码：范围与文件预览*

## 运行环境

- Node.js 18+
- An official `ocr` / `opencodereview` CLI binary. This source tree does **not** ship that executable. Provide it via `PATH`, Settings → CLI path, or (for unpackaged dev) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Download a release from [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Do not copy a user-uploaded exe into the tree.

## 相关文档

- [许可证文件](LICENSE)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/opencodereview/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本仓库包含 [LICENSE](LICENSE) 文件，声明本桌面应用使用 Apache-2.0 许可，与原 open-code-review-desktop 0.1.0 的包元数据一致。该文件是简短声明，并不包含完整的官方 Apache-2.0 许可文本。本草稿不改写这些条款。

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

