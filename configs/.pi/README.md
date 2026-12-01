# Pi config

Global pi configuration managed by this dotfiles repo and stowed into `~/.pi`.

## What is tracked here

This package currently tracks a small, selected subset of the reference `.temp-slop/.pi` config:

- `agent/AGENTS.md` — symlink to the shared, harness-agnostic instructions in `configs/.agents/AGENTS.md`.
- `agent/cloak.json` — patterns consumed by the local `pi-cloak` extension to mask secrets in read-tool output.
- `agent/extensions/answer.ts` — `/answer` command and `Ctrl+.` shortcut for answering extracted assistant questions.
- `agent/extensions/git-interceptor.ts` — prevents git editor hangs and blocks `--no-verify`.
- `agent/extensions/model-bar.ts` — shows the active provider and model above the prompt.
- `agent/extensions/pi-cloak/index.ts` — read-output secret masking extension.
- `agent/extensions/whimsical.ts` — playful working-status messages.
- `agent/themes/catppuccin-macchiato.json` — custom TUI theme.

Personal settings (`agent/settings.json`) and runtime state such as `agent/auth.json`, `agent/sessions/`, `agent/npm/`, `agent/git/`, and `node_modules/` are intentionally not tracked.

## Optional: Claude subscription in Pi

[pi-claude-cli](https://github.com/dmmulroy/pi-claude-cli) uses your Claude Pro or Max subscription through Claude Code. It requires macOS or Linux, Node.js 22.18+, and `pi` and Claude Code 2.1.265+ (`claude`) on `PATH`.

After linking `~/.pi` to this config, run from the dotfiles root:

```bash
mise run pi-claude-cli
```

The task adds the package to your personal Pi settings without changing your default provider or model. It skips the install if the package is already configured.

If you aren't signed in to Claude Code, run `claude auth login`. Then start Pi (or run `/reload` in an open session), check `/pi-claude-cli-status`, and choose a model under `pi-claude-cli` with `/model`. Claude Code manages its own login; Pi's `/login` isn't needed.

To update just this package:

```bash
pi update git:github.com/dmmulroy/pi-claude-cli
```

## Per-project models

Add `.pi/settings.json` in the directory where you start Pi for the project. For example, to start new sessions on Claude through Claude Code:

```json
{
  "defaultProvider": "pi-claude-cli",
  "defaultModel": "claude-sonnet-4-6"
}
```

Start a new Pi session there and approve the project settings when prompted. Use `pi --list-models` to find exact provider and model IDs. Resuming an existing session restores its saved model when available. If you also set `enabledModels` or pass `--models`, Pi starts new sessions on the first matching scoped model instead.

The bar above Pi’s prompt shows the active `provider/model` and updates when you switch with `/model` or cycle with `Ctrl+P`. It uses the terminal’s background color for the text. The bar and its right-side symbol identify the provider: orange `✷` for Anthropic and `pi-claude-cli`, gray `◎` for OpenAI and Codex, blue `✦` for Google, and purple `⇄` for OpenRouter. Other providers get the Pi theme’s accent and `◇`. The icons span two rows in panes at least 40 columns wide and use compact Unicode symbols in narrower panes. No extra font or Rex assets are needed. Run `/reload` in an open Pi session to load the bar.

## Dependency workspace

This directory is an npm workspace root so the TypeScript extensions can be checked from the dotfiles checkout.

Install or refresh dependencies:

```bash
cd configs/.pi
npm install
```

Run checks:

```bash
npm run check
```

After changing extension code, reload pi with `/reload`.

## Notes

- Pi package dependencies listed in `agent/settings.json` are installed/managed by pi itself, not by this workspace `package.json`.
- The OpenCode Cloudflare provider, MCP config, web tools, save-md, and skill-toggle extensions from the reference config were not imported.
- There are no `agent/skills/` checked into this config. Global skills still load from pi's normal global skill locations, such as `~/.agents/skills/`.
- Keep provider/model changes in `agent/settings.json` deliberate; the current provider and model defaults are preserved from this machine's existing config.
