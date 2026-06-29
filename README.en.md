# VSCode Proxy Toggler

Toggle VS Code proxy settings with a single click.

![Version](https://img.shields.io/badge/version-1.0.2-blue)

## Features

- Status bar button: green `Proxy: ON` / gray `Proxy: OFF`
- One click to enable or disable `http.proxy`
- Automatically restores your saved proxy address
- Prompts to reload VS Code after each toggle

## Requirements

- VS Code `^1.80.0`

## Installation

```bash
git clone https://github.com/your-username/vscode-proxy-toggler.git
cd vscode-proxy-toggler
npm run package
```

Then in VS Code: `Extensions` → `...` → `Install from VSIX...` — select the generated `.vsix` file.

## Configuration

Set your proxy address in VS Code settings:

```
File → Preferences → Settings → Proxy Toggler
```

Or directly in `settings.json`:

```json
"proxyToggler.savedProxy": "http://your-proxy:8080"
```

Default value: `http://example.com`

## Usage

1. Configure your proxy address (see above)
2. Click `Proxy: OFF` in the bottom-right status bar
3. Confirm the window reload

Proxy is now on. To turn it off — click `Proxy: ON`.

## Commands

| ID | Title |
|---|---|
| `proxy-toggler.toggle` | Toggle Proxy |

Available via command palette (`Ctrl+Shift+P` → "Toggle Proxy").

## Keyboard Shortcuts

Not assigned by default. To bind one:

1. `Ctrl+K Ctrl+S` (open keyboard shortcuts)
2. Find "Toggle Proxy"
3. Assign a key combination

## How It Works

The extension reads VS Code's built-in `http.proxy` setting:

- If proxy is **not empty** — clears it
- If proxy is **empty** — inserts the value from `proxyToggler.savedProxy`

After each toggle it prompts a reload, because `http.proxy` only takes effect after restart.

## Packaging

```
npm run package
```

Uses `@vscode/vsce` to produce a `.vsix` file in the project root.

## License

MIT
