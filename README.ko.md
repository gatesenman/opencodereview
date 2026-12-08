# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

공식 `ocr` / `opencodereview` CLI를 둘러싼 크로스 플랫폼 Electron GUI.

**최신 릴리스:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (미리 보기 릴리스)

공식 `ocr` / `opencodereview` CLI를 감싸는 크로스 플랫폼 Electron GUI. 이 트리는 Windows 0.1.0 배포(`app.asar`)에서 가져온 **재구성된 유지 가능한 소스**(main / preload / renderer)이며, 메인 루프가 CLI와 맞도록 패치되었습니다. 공식 [alibaba/open-code-review](https://github.com/alibaba/open-code-review) 저장소의 일부가 아닌 독립 래퍼입니다.

원래의 어두운 사이드바 + 카드 모습은 유지됩니다(`#0f1115`, `#171a21`, 강조 `#4f8cff` → `#7b5cff`, 220px 사이드바). 밝은 테마는 `body.light` 토큰 재정의로만 구현되며 레이아웃은 같습니다.

- Node.js 18+
- 공식 `ocr` / `opencodereview` CLI 바이너리. 이 소스 트리는 **그 실행 파일을 포함하지 않습니다**. `PATH`, 설정 → CLI 경로, 또는 (패키징되지 않은 개발에서는) `resources/bin/opencodereview`(Windows: `opencodereview.exe`)로 제공하세요. 릴리스는 [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases)에서 받습니다. 사용자가 올린 exe를 트리에 복사하지 마세요.

## 스크린샷

![실행 직후의 리뷰 화면](docs/screenshots/01-launch.webp)

*실행 직후의 리뷰 화면*

![설정: 앱 환경설정과 CLI 경로](docs/screenshots/03-settings.webp)

*설정: 앱 환경설정과 CLI 경로*

![리뷰와 스캔 기록](docs/screenshots/11-history.webp)

*리뷰와 스캔 기록*

![코드 스캔: 범위와 파일 미리보기](docs/screenshots/18-scan-preview.webp)

*코드 스캔: 범위와 파일 미리보기*

## 요구 사항

- Node.js 18+
- 공식 `ocr` / `opencodereview` CLI 바이너리. 이 소스 트리는 **그 실행 파일을 포함하지 않습니다**. `PATH`, 설정 → CLI 경로, 또는 (패키징되지 않은 개발에서는) `resources/bin/opencodereview`(Windows: `opencodereview.exe`)로 제공하세요. 릴리스는 [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases)에서 받습니다. 사용자가 올린 exe를 트리에 복사하지 마세요.

## 관련 문서

- [라이선스 파일](LICENSE)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 저장소에 CONTRIBUTING.md, SECURITY.md 또는 CODE_OF_CONDUCT.md가 있으면 해당 문서를 따라 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

