# OpenCodeReview Desktop 0.2.13

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Uma interface Electron multiplataforma em torno da CLI oficial `ocr` / `opencodereview`.

**Última versão:** [v0.2.13](https://github.com/gatesenman/opencodereview/releases/tag/v0.2.13) (pré-lançamento)

IU gráfica Electron multiplataforma em torno da CLI oficial `ocr` / `opencodereview`. Esta árvore é **código-fonte reconstruído e mantível** (main / preload / renderer) retirado de uma distribuição Windows 0.1.0 (`app.asar`) e depois corrigido para que o ciclo principal corresponda à CLI. É um invólucro independente, não faz parte do repositório oficial [alibaba/open-code-review](https://github.com/alibaba/open-code-review).

O aspeto original de barra lateral escura + cartões é mantido (`#0f1115`, `#171a21`, acento `#4f8cff` → `#7b5cff`, barra de 220 px). Um tema claro está implementado apenas como substituições de tokens de `body.light` — o mesmo esquema.

- Node.js 18+
- Um binário oficial de CLI `ocr` / `opencodereview`. Esta árvore de código **não** inclui esse executável. Forneça-o via `PATH`, Definições → caminho CLI, ou (para desenvolvimento não empacotado) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Transfira uma versão de [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Não copie para a árvore um exe enviado por um utilizador.

## Capturas de ecrã

![Ecrã de revisão ao iniciar](docs/screenshots/01-launch.webp)

*Ecrã de revisão ao iniciar*

![Definições: preferências da app e caminho do CLI](docs/screenshots/03-settings.webp)

*Definições: preferências da app e caminho do CLI*

![Histórico de revisões e análises](docs/screenshots/11-history.webp)

*Histórico de revisões e análises*

![Analisar código: âmbito e pré-visualização de ficheiros](docs/screenshots/18-scan-preview.webp)

*Analisar código: âmbito e pré-visualização de ficheiros*

## Requisitos

- Node.js 18+
- Um binário oficial de CLI `ocr` / `opencodereview`. Esta árvore de código **não** inclui esse executável. Forneça-o via `PATH`, Definições → caminho CLI, ou (para desenvolvimento não empacotado) `resources/bin/opencodereview` (Windows: `opencodereview.exe`). Transfira uma versão de [alibaba/open-code-review](https://github.com/alibaba/open-code-review/releases). Não copie para a árvore um exe enviado por um utilizador.

## Documentação

- [Ficheiro de licença](LICENSE)

## Contribuir

Issues e pull requests são bem-vindos. Se o repositório incluir CONTRIBUTING.md, SECURITY.md ou CODE_OF_CONDUCT.md, siga esses documentos.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

