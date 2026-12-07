# Custom Discord Rich Presence

A lightweight, config-driven Discord Rich Presence (RPC) tool built with Node.js. Show a custom **"Watching …"** card on your Discord profile with a title, subtitle, image, live timer and up to two link buttons, all controlled from a single `config.json`.

> Created by **Jasprit Singh Chopra** (`@__void.py__`)

```
Watching Your App Name
┌──────────┐  Title line (details)
│  image   │  Subtitle line (state)
└──────────┘  ⏱ 05:00:00
[ Button 1 ]  [ Button 2 ]
```

---

## Features

- **Fully config-driven:** change text, image, buttons and timer without touching any code
- **Activity types:** Watching, Playing, Listening, Competing
- **Up to 2 link buttons** (Discord server, store, Spotify, website, etc.)
- **Custom timer:** start from now or from any number of hours ago
- **Auto-reconnect:** recovers if Discord restarts or the connection drops
- **Clear error messages** if `config.json` is written incorrectly
- **One-click launch** on Windows via `run.bat`

---

## Requirements

| Requirement | Notes |
| --- | --- |
| [Node.js](https://nodejs.org) 18 or newer | LTS recommended |
| Discord **desktop app** | The web version is not supported |
| A Discord Application ID | Free, created in the Developer Portal |

> The script must run on the **same computer** as your Discord desktop app. It will not work on a VPS or hosting panel.

---

## Quick Start

### 1. Create the Discord application
1. Open the [Discord Developer Portal](https://discord.com/developers/applications) and click **New Application**.
2. Set the **application name**. This is the text shown after "Watching" (for example `Your App Name` shows as *Watching Your App Name*).
3. Copy the **Application ID** from the *General Information* page.

### 2. (Optional) Upload your image
Go to **Rich Presence → Art Assets**, upload an image and give it a key such as `logo`. You can then use `"logo"` as `large_image` in the config.

### 3. Configure
Open `config.json` and replace **every placeholder** (the values written in capital letters such as `YOUR_MAIN/BOLD_LINE_HERE`) with your own values. See the reference below.

### 4. Run
- **Windows:** double-click `run.bat`. Dependencies are installed automatically on the first run.
- **Any OS:**
  ```bash
  npm install
  node rpc.js
  ```

Keep the window open. The presence disappears when the script is closed.

---

## Configuration Reference

All settings live in `config.json`.

| Key | Type | Description |
| --- | --- | --- |
| `client_id` | string | Your Discord Application ID. **Required.** |
| `type` | string | `watching`, `playing`, `listening` or `competing`. |
| `details` | string | Main (bold, top) line of the card. |
| `state` | string | Second line, shown under `details`. |
| `large_image` | string | Art Asset key (for example `logo`) or a direct image URL. |
| `large_text` | string | Tooltip shown when hovering the large image. |
| `small_image` | string | Optional small badge image (asset key or URL). Leave `""` to disable. |
| `small_text` | string | Tooltip for the small image. Leave `""` to disable. |
| `show_timer` | boolean | `true` to show an elapsed-time counter, `false` to hide it. |
| `start_hours_ago` | number | Timer start offset in hours, for example `5`. Use `0` to start from now. |
| `buttons` | array | Up to 2 objects: `{ "label": "...", "url": "https://..." }`. |

### Example

```json
{
    "client_id": "123456789012345678",
    "type": "watching",
    "details": "Forge the future",
    "state": "Join Devs",
    "large_image": "logo",
    "large_text": "Your App Name",
    "small_image": "",
    "small_text": "",
    "show_timer": true,
    "start_hours_ago": 5,
    "buttons": [
        { "label": "Join now", "url": "https://discord.gg/yourinvite" },
        { "label": "Listen music", "url": "https://open.spotify.com/user/your-id" }
    ]
}
```

After editing `config.json`, close the running window and start `run.bat` again to apply the changes.

---

## Editing `config.json` Safely

`config.json` is strict JSON. Most startup errors come from these mistakes:

- **No comments.** Do not write `#` or `//` notes inside the file.
- **Commas matter.** Every line needs a comma at the end, except the last item in a block.
- **Double quotes only.** Use `"text"`, not `'text'`.
- **Numbers have no quotes.** Write `"start_hours_ago": 5`, not `"5"`.
- **Do not rename keys.** Keep them exactly as in the reference table.
- **Unused button?** Delete the whole `{ ... }` line (and mind the commas), or leave its URL as a placeholder and it will be ignored.

If the file is invalid, the script prints the reason and stops instead of crashing silently.

---

## Good to Know

- **Buttons are not visible on your own profile.** Discord only shows them to other users. Check with an alt account or a friend.
- **Button limits:** maximum 2 buttons, labels up to 32 characters, URLs must start with `http://` or `https://`.
- **Avoid temporary image links.** Discord attachment URLs (`cdn.discordapp.com/attachments/...`) expire after a while. Upload the image to **Art Assets** for a permanent result.
- **The "Watching ___" name** comes from the application name in the Developer Portal, not from `config.json`.
- **Timer reset:** the timer is calculated at launch, so restarting the script resets it to `start_hours_ago`.

---

## Run on Windows Startup

1. Press `Win + R`, type `shell:startup` and press Enter.
2. Create a shortcut to `run.bat` inside that folder.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Nothing shows on my profile | Make sure the Discord **desktop app** is running, your status is not *Invisible*, and **Settings → Activity Privacy → Share my detected activity** is enabled. |
| `config.json is invalid` | Check the tips in *Editing config.json Safely*: remove comments and fix missing commas or quotes. |
| `Fillup your client_id` message | Replace `PASTE_APPLICATION_ID_HERE` with your real Application ID. |
| `Login error` / keeps retrying | Start (or restart) the Discord desktop app. The script reconnects automatically every 10 seconds. |
| `npm install` fails | Check your internet connection and that Node.js is installed, then run `run.bat` again. |
| Image not showing | Use an uploaded Art Asset key or a valid direct image URL. Assets can take a few minutes to become available after upload. |
| Wrong text after "Watching" | Rename the application in the Developer Portal. |
| Buttons missing | They are hidden on your own profile. Verify from another account. |
| `npm` is not recognized | Install Node.js and reopen `run.bat`. |

---

## Project Structure

```
RPC/
├── rpc.js          # Main script
├── config.json     # Your settings (edit this)
├── package.json    # Dependencies
├── run.bat         # One-click launcher for Windows
└── README.md
```

---

## How It Works

The script connects to the Discord desktop client through its official local IPC channel using [`@xhayper/discord-rpc`](https://www.npmjs.com/package/@xhayper/discord-rpc) and sets your activity. It does not log in to your account, does not use your token and sends nothing to third-party servers.

---

## Author

Created by **Jasprit Singh Chopra**.

- **Discord:** `@__void.py__`
- **Discord server:** https://discord.gg/4puuEMfU3m

Developed with the approval of the owner, `@wavieo`.

---

## Disclaimer

This project is not affiliated with or endorsed by Discord Inc. It uses Discord's local Rich Presence interface as intended. Use it responsibly and in line with the [Discord Terms of Service](https://discord.com/terms).
