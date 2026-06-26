// WhatsApp Group Tool — One file. Deploy on Render.
// QR scan to login → scrape members from groups → DM invite link.
//
// ENV VARS: TOKEN, INVITE_LINK, SOURCE_GROUP, DAILY_LIMIT

import express from "express";
import { makeWASocket, useMultiFileAuthState, Browsers, DisconnectReason } from "baileys";
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import QR from "qrcode";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 8000;
const TOKEN = process.env.TOKEN || process.env.DASHBOARD_TOKEN || "admin";
let INVITE = process.env.INVITE_LINK || "";
let DAILY_LIMIT = parseInt(process.env.DAILY_LIMIT || "100");
let SOURCE = process.env.SOURCE_GROUP || "";

const DATA_DIR = join(__dirname, "data");
if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });

function loadJSON(p, d = {}) {
  try { return JSON.parse(readFileSync(p, "utf-8")); } catch { return d; }
}
function saveJSON(p, data) { writeFileSync(p, JSON.stringify(data, null, 2)); }

let st = loadJSON(join(DATA_DIR, "state.json"), {
  today: "", todayCount: 0, totalAll: 0, lastRun: "never", lastStatus: "idle", lastError: "",
});

function saveSt() {
  const d = new Date().toISOString().slice(0, 10);
  if (st.today !== d) { st.today = d; st.todayCount = 0; }
  saveJSON(join(DATA_DIR, "state.json"), st);
}

function canSend() {
  const d = new Date().toISOString().slice(0, 10);
  if (st.today !== d) { st.today = d; st.todayCount = 0; }
  return st.todayCount < DAILY_LIMIT;
}

function info() {
  const d = new Date().toISOString().slice(0, 10);
  if (st.today !== d) { st.today = d; st.todayCount = 0; saveSt(); }
  return {
    today: st.todayCount, limit: DAILY_LIMIT,
    remaining: Math.max(0, DAILY_LIMIT - st.todayCount),
    totalAll: st.totalAll, lastRun: st.lastRun,
    lastStatus: st.lastStatus, lastError: st.lastError,
    connected: sock?.user ? true : false,
    inviteLink: INVITE, sourceGroup: SOURCE,
  };
}

let sock = null;
let qrData = "";
let qrReady = false;

async function startSock() {
  const { state: authState, saveCreds } = await useMultiFileAuthState(join(DATA_DIR, "auth"));
  qrReady = false;
  sock = makeWASocket({
    auth: authState,
    browser: Browsers.windows("Chrome"),
    printQRInTerminal: false,
    logger: { info() {}, warn() {}, error() {}, debug() {} },
  });
  sock.ev.on("creds.update", saveCreds);
  sock.ev.on("connection.update", async (up) => {
    const { connection, lastDisconnect, qr } = up;
    if (qr && !qrReady) {
      qrReady = true;
      try { qrData = await QR.toDataURL(qr); console.log("QR ready"); }
      catch (e) { console.error("QR error"); }
    }
    if (connection === "close") {
      console.log("Disconnected, reconnecting...");
      setTimeout(startSock, 5000);
    }
    if (connection === "open") console.log("WhatsApp connected");
  });
}
startSock();

async function scrapeGroup(name) {
  if (!sock?.user) throw new Error("Not connected. Scan QR first.");
  const groups = await sock.groupFetchAllParticipating();
  const group = Object.values(groups).find(g =>
    g.subject?.toLowerCase().includes(name.toLowerCase())
  );
  if (!group) throw new Error('No group found matching "' + name + '"');
  const meta = await sock.groupMetadata(group.id);
  return (meta.participants || []).map(m => ({
    jid: m.id, name: m.name || "", admin: m.admin || "",
  }));
}

async function sendDM(jid, msg) {
  if (!sock?.user) throw new Error("Not connected");
  await sock.sendMessage(jid, { text: msg });
}

// ─── Express ──────────────────────────────────────────────────────────────
const app = express();
app.use(express.json());

function auth(req, res) {
  const t = req.headers["x-token"] || req.query.token;
  if (t !== TOKEN) { res.status(401).json({ error: "Bad token" }); return false; }
  return true;
}

let html = readFileSync(join(__dirname, "dashboard.html"), "utf-8").replace("___TOKEN___", TOKEN);

app.get("/health", (req, res) => res.json({ ok: true, connected: sock?.user ? true : false }));

app.get("/", (req, res) => {
  if (req.query.token !== TOKEN) {
    return res.send('<!DOCTYPE html><html><body style="background:#0f0f13;color:#dfe6e9;display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif"><form method=get style="background:#1a1a24;padding:2rem;border-radius:12px"><h2 style="margin:0 0 1rem">Access</h2><input name=token placeholder="Token" style="padding:.5rem;width:100%;margin-bottom:1rem;background:#2d2d3d;border:none;border-radius:6px;color:white"><button style="padding:.5rem 1rem;background:#25d366;color:black;border:none;border-radius:6px;cursor:pointer">Enter</button></form></body></html>');
  }
  res.send(html);
});

app.get("/api/qr", (req, res) => {
  if (!auth(req, res)) return;
  res.json({ qr: qrData || "" });
});

app.get("/api/state", (req, res) => {
  if (!auth(req, res)) return;
  res.json(info());
});

app.post("/api/run", async (req, res) => {
  if (!auth(req, res)) return;
  if (!sock?.user) return res.status(400).json({ error: "Not connected. Scan QR first." });
  if (!INVITE) return res.status(400).json({ error: "Set INVITE_LINK in dashboard" });
  if (!SOURCE) return res.status(400).json({ error: "Set source group" });

  st.lastRun = new Date().toISOString();
  let sent = 0, failed = 0, errs = [];

  try {
    const members = await scrapeGroup(SOURCE);
    if (!members.length) throw new Error("No members found");

    for (const m of members) {
      if (!canSend()) { errs.push("Daily limit"); break; }
      if (m.admin) continue;
      try {
        await sendDM(m.jid, "Hey! Join our group: " + INVITE);
        st.todayCount++; st.totalAll++; sent++;
        await new Promise(r => setTimeout(r, 3000 + Math.random() * 4000));
      } catch (e) {
        failed++; errs.push((e.message || "").slice(0, 60));
      }
    }
    st.lastStatus = sent > 0 ? "ok" : "failed";
    if (errs.length) st.lastError = errs.slice(0, 3).join(", ");
    saveSt();
    res.json({ sent, failed, total: members.length, errors: errs.slice(0, 5) });
  } catch (e) {
    st.lastStatus = "error"; st.lastError = e.message; saveSt();
    res.status(400).json({ error: e.message });
  }
});

app.post("/api/config", (req, res) => {
  if (!auth(req, res)) return;
  const { source, invite, limit } = req.body;
  if (source) SOURCE = source;
  if (invite) INVITE = invite;
  if (limit) DAILY_LIMIT = parseInt(limit);
  res.json({ ok: true });
});

app.post("/api/scrape", async (req, res) => {
  if (!auth(req, res)) return;
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Name required" });
  try {
    const members = await scrapeGroup(name);
    res.json({ members, count: members.length });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

app.listen(PORT, () => console.log("WA Tool on :" + PORT));
