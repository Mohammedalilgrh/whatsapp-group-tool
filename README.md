# WhatsApp Group Tool — DM Invite Link to Members

**Same concept as the Telegram tool, but for WhatsApp.**

## How it works

1. Scan QR code from dashboard (like WhatsApp Web)
2. Tool scrapes members from your source group
3. DMs each member with your group's invite link
4. They click and join — unlimited, no rate limits on joins

## Deploy (3 mins)

1. Push to GitHub → **[render.com](https://render.com)** → New Web Service
2. Set env vars:

| Variable | Value |
|---|---|
| `TOKEN` | Make up a password |
| `INVITE_LINK` | Your group invite: `https://chat.whatsapp.com/xxx` |
| `SOURCE_GROUP` | Name of group to scrape members from |

3. Deploy. Open `https://your-app.onrender.com/?token=xxx`
4. Scan QR with WhatsApp → click **Send Invites**

## Keep alive

**[uptimerobot.com](https://uptimerobot.com)** → Monitor → URL: `https://your-app.onrender.com/health` → 5 min

## Why this works

| Method | Limit |
|---|---|
| Sending DMs | ~100/day before WhatsApp rate limits |
| Users clicking invite link | **Unlimited** (they join on their own) |

WhatsApp will rate-limit DM sending at ~100-150/day per account. But when users click the invite link themselves, there's zero limit on joins.
