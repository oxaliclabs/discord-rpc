const fs = require("fs");
const path = require("path");
const { Client } = require("@xhayper/discord-rpc");

let cfg;
try {
  cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
} catch (e) {
  console.log("config.json is invalid: " + e.message);
  console.log("Tip: JSON does not allow comments (# or //), and every line except the last one in a block needs a comma.");
  process.exit(1);
}

const TYPES = { playing: 0, listening: 2, watching: 3, competing: 5 };

if (!cfg.client_id || String(cfg.client_id).includes("PASTE")) {
  console.log("Fillup your client_id in config.json (Application ID from developer portal)");
  process.exit(1);
}

const startMs = Date.now() - (Number(cfg.start_hours_ago) || 0) * 3600 * 1000;

function buildActivity() {
  const a = { type: TYPES[String(cfg.type || "watching").toLowerCase()] ?? 3 };
  if (cfg.details) a.details = cfg.details;
  if (cfg.state) a.state = cfg.state;
  if (cfg.large_image) a.largeImageKey = cfg.large_image;
  if (cfg.large_text) a.largeImageText = cfg.large_text;
  if (cfg.small_image) a.smallImageKey = cfg.small_image;
  if (cfg.small_text) a.smallImageText = cfg.small_text;
  if (cfg.show_timer !== false) a.startTimestamp = new Date(startMs);
  const buttons = (cfg.buttons || []).filter((b) => b.label && /^https?:\/\//.test(b.url)).slice(0, 2);
  if (buttons.length) a.buttons = buttons;
  return a;
}

function connect() {
  const client = new Client({ clientId: String(cfg.client_id) });
  let retrying = false;

  const retry = (why) => {
    if (retrying) return;
    retrying = true;
    console.log(`${why} - retry in 10 seconds (Is your discord desktop app open?)`);
    try { client.destroy(); } catch {}
    setTimeout(connect, 10000);
  };

  client.on("ready", async () => {
    try {
      await client.user.setActivity(buildActivity());
      console.log("RPC live. To stop RPC, close your window or press Ctrl+C.");
    } catch (e) {
      console.log("setActivity error:", e.message);
    }
  });

  client.on("disconnected", () => retry("Disconnected"));
  client.login().catch((e) => retry(`Login error: ${e.message}`));
}

connect();