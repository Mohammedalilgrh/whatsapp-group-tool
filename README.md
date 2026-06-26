# 💬 WhatsApp Group Tool — Scrape & DM Invite Link

**🇺🇸 English | 🇸🇦 العربية**

Scrape members from any WhatsApp group and send them your group invite link via DM. They click → they join. Unlimited join capacity.

---
---

## 🇺🇸 ENGLISH — Full Setup Guide

### 🔹 What This Tool Does

```
1. You scan QR code to connect your WhatsApp (like WhatsApp Web)
2. Tool scrapes all members from a SOURCE group you're in
3. Sends each member a DM with your group's invite link
4. They click the link → join your group (unlimited joins)
5. Runs daily at ~100 DMs per account (safe limit)
6. Random 3-7 second delays between DMs (looks human)
```

**Difference from Telegram:** WhatsApp does NOT allow force-adding strangers to groups. Instead, you DM them an invite link and THEY CHOOSE to join. This is the only method that works long-term without getting banned.

**Example — 1 account running daily:**

```
Day 1: → 100 DMs sent → 15 people join your group
Day 2: → 100 DMs sent → 20 people join your group  
Day 3: → 100 DMs sent → 12 people join your group
...
After 30 days: ~400+ new members in your group ✅
```

---

### 🔹 How It Works (Step By Step)

| Step | What happens |
|---|---|
| **1. Connect** | Scan QR code from dashboard (like WhatsApp Web) |
| **2. Scrape** | Tool gets all members from your source group |
| **3. Filter** | Skips admins (they're already in groups) |
| **4. DM** | Sends each member your invite link one-by-one |
| **5. Join** | They click the link and join your group |
| **6. Reset** | Daily counter resets at midnight |

---

### 🔹 Prerequisites (what you need before starting)

| # | Item | Where to get it |
|---|---|---|
| 1 | **GitHub account** | [github.com](https://github.com) |
| 2 | **Render account** | [render.com](https://render.com) — free |
| 3 | **WhatsApp account** | Any active WhatsApp number |
| 4 | **Your group invite link** | Open your group → Invite via Link → Copy |
| 5 | **Source group name** | The name of a group you're in (to scrape members) |

---

### 🔹 Step 1: Deploy on Render (free)

1. Go to **[render.com](https://render.com)** → Sign up (free)
2. Click **New +** → **Web Service**
3. Connect your GitHub → choose `whatsapp-group-tool`
4. Fill the form:

| Field | Value |
|---|---|
| **Name** | `whatsapp-group-tool` |
| **Region** | Choose closest to you |
| **Branch** | `master` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `node app.js` |
| **Plan** | **Free** |

5. Click **Advanced** → **Add Environment Variables**

---

### 🔹 Step 2: Set Environment Variables

Add these **one by one** on Render:

| Variable | Value | Required? |
|---|---|---|
| `TOKEN` | Make up a password (e.g. `mySecret123`) | ✅ Yes |
| `INVITE_LINK` | Your group invite link | ✅ Yes |
| `SOURCE_GROUP` | Name of group to scrape members from | ✅ Yes |
| `DAILY_LIMIT` | `100` (max DMs per day) | Optional |

**How to get INVITE_LINK:**
- Open WhatsApp → your target group
- Tap group name → **Invite via Link** → **Copy Link**
- It looks like: `https://chat.whatsapp.com/xxx`

6. Click **Create Web Service** → Wait 2-3 minutes for build

---

### 🔹 Step 3: Keep Alive with UptimeRobot (free)

Render free web services **sleep after 15 minutes of inactivity**. UptimeRobot pings every 5 minutes to keep it awake.

1. Go to **[uptimerobot.com](https://uptimerobot.com)** → Sign up (free)
2. Click **Add New Monitor**
3. Settings:

| Field | Value |
|---|---|
| **Monitor Type** | `HTTP(s)` |
| **Friendly Name** | `WhatsApp Tool` |
| **URL (or IP)** | `https://your-app-name.onrender.com/health` |
| **Monitoring Interval** | `Every 5 minutes` |

4. Click **Create Monitor** → Done

---

### 🔹 Step 4: Open Dashboard

1. Open this URL in your browser:

```
https://your-app-name.onrender.com/?token=YOUR_TOKEN
```

Replace `your-app-name` with your Render app name.
Replace `YOUR_TOKEN` with the password you set in env vars.

2. You'll see:

```
┌─────────────────────────────────────┐
│ 💬 WA Tool                          │
│ 📊 Stats (Sent today, Remaining)    │
│ ▶ Send Invites                      │
│ ⚙️ Config                           │
│ 👥 Test Scrape                      │
│ 📋 Last Run                         │
└─────────────────────────────────────┘
```

---

### 🔹 Step 5: Connect WhatsApp (Scan QR)

1. You'll see a **QR code** section on the dashboard
2. Open WhatsApp on your phone
3. Tap **⋮ (menu)** → **Linked Devices** → **Link a Device**
4. Scan the QR code on your screen
5. ✅ Dashboard shows **"Connected"** in green

> If QR code doesn't show, wait 10 seconds — it refreshes automatically every 5 seconds until you scan.

---

### 🔹 Step 6: Test Scrape (check if it works)

1. In the **Test Scrape** section, enter the name of a group you're in
2. Example: `My Friends Group`
3. Click **Scrape**
4. You'll see a list of members:
```
50 members found
[
  {"jid": "12345@s.whatsapp.net", "name": "Ahmed"},
  {"jid": "67890@s.whatsapp.net", "name": "Sara"},
  ...
]
```

If you see members → scraping works. ✅

---

### 🔹 Step 7: Run — Send Invites

1. Click **▶ Send Invites**
2. The tool will:
   - ✅ Scrape members from source group
   - ✅ Skip admins
   - ✅ DM each member with your invite link (3-7s delay)
   - ✅ Stop at daily limit (default 100)

3. Members receive:
```
Hey! 👋 Join our group: https://chat.whatsapp.com/xxx
```

4. They click → they join your group (unlimited)

---

### 🔹 What Members See on Their Phone

```
────────────────────────────────
  Ahmed                         2:30 PM
│                              │
│ Hey! 👋 Join our group:      │
│ https://chat.whatsapp.com/xxx│
│                              │
│         [ Tap to open ]      │
│                              │
────────────────────────────────
```

When they tap, WhatsApp opens → they see your group → **Join**.

---

### 🔹 Automatic Daily Schedule

The tool doesn't have a built-in scheduler like the Telegram version. Instead:

- **UptimeRobot** keeps the app alive 24/7
- You can click **Send Invites** anytime from anywhere
- The daily counter resets automatically at midnight

**Pro tip:** Set a daily alarm on your phone to open the dashboard and click "Send Invites" once per day.

---

### 🔹 Understanding Safety Limits

| Setting | Default | What it does |
|---|---|---|
| `DAILY_LIMIT` | 100 | Max DMs per day |
| Delay between DMs | 3-7 seconds (random) | Looks human, avoids spam detection |
| Skips admins | Built-in | Don't DM people who can already add to groups |

**Why 100 DMs/day?** WhatsApp flags accounts that DM 200+ strangers per day. 100 is the safe zone for long-term use.

**Can I increase it?** You can change `DAILY_LIMIT` to 150-200, but expect temporary bans (24-72h).

---

### 🔹 Multi-Account Setup (for more DMs/day)

Want to DM more people per day? Use multiple WhatsApp accounts:

```
1 account  × 100/day =  100 DMs/day
3 accounts × 100/day =  300 DMs/day
5 accounts × 100/day =  500 DMs/day
```

However, the current version of this tool supports **one WhatsApp connection at a time**. To run multiple accounts, you'd deploy multiple instances of this app (one per Render service, each with a different account connected).

---

### 🔹 Dashboard Sections Explained

| Section | What it does |
|---|---|
| **📊 Stats** | Shows DMs sent today, remaining, all-time total |
| **📱 QR** | Scan to connect your WhatsApp |
| **▶ Send Invites** | Scrape group + DM all members with invite link |
| **⚙️ Config** | Change source group, invite link, daily limit |
| **👥 Test Scrape** | Test scraping members from a group |
| **📋 Last Run** | Shows result of last run |

---

### 🔹 FAQ

**Q: Can I force-add members like Telegram?**
A: No. WhatsApp doesn't allow force-adding. Their privacy settings let users choose "Nobody" or "My Contacts only." The safe method is DM invite links.

**Q: Will my WhatsApp account get banned?**
A: At 100 DMs/day with delays, it's safe. Pushing 200+ DMs/day to strangers risks a 24-72h temporary ban. Permanent bans happen if you keep violating after warnings.

**Q: What message do people receive?**
A: "Hey! 👋 Join our group: [your invite link]". You can customize this by editing `app.js`.

**Q: Can I send a different message?**
A: Yes. Edit line 129 in `app.js` where it says `"Hey! Join our group: "` to whatever you want.

**Q: Does Render cost money?**
A: No. The free tier works. UptimeRobot keeps it from sleeping.

**Q: Can I run it on my own computer?**
A: Yes. Install Node.js, run `npm install`, then `node app.js`. Open `http://localhost:8000`.

**Q: What if the QR code expires?**
A: Just refresh the page. A new QR code appears. You can re-scan anytime. Your session is saved in `data/auth/`.

**Q: How do I disconnect?**
A: Open WhatsApp → Linked Devices → tap your session → Log Out.

---

### 🔹 Project Files

```
whatsapp-group-tool/
├── app.js              ← Main application (Node.js + Baileys)
├── package.json        ← Dependencies
├── dashboard.html      ← HTML dashboard page
├── Procfile            ← Render start command
├── render.yaml         ← Render blueprint
├── README.md           ← This file
└── .gitignore
```

---

---

## 🇸🇦 ARABIC — دليل الإعداد الكامل

### 🔹 ماذا تفعل هذه الأداة؟

```
1. تمسح رمز QR لتوصيل واتسابك (مثل واتساب ويب)
2. الأداة تسحب جميع الأعضاء من مجموعة SOURCE التي أنت فيها
3. ترسل لكل عضو رسالة خاصة (DM) تحتوي على رابط دعوة مجموعتك
4. يضغطون على الرابط ← ينضمون إلى مجموعتك (عدد غير محدود)
5. تشغيل يومي بحوالي 100 رسالة خاصة لكل حساب (حد آمن)
6. تأخير عشوائي 3-7 ثوانٍ بين الرسائل (يبدو بشرياً)
```

**الفرق عن تيليجرام:** واتساب لا يسمح بإضافة الغرباء قسراً إلى المجموعات. بدلاً من ذلك، ترسل لهم رابط دعوة وهم يختارون الانضمام. هذه هي الطريقة الوحيدة التي تعمل على المدى الطويل دون حظر.

**مثال — حساب واحد يعمل يومياً:**

```
اليوم 1: ← 100 رسالة أرسلت → 15 شخصاً انضموا
اليوم 2: ← 100 رسالة أرسلت → 20 شخصاً انضموا
اليوم 3: ← 100 رسالة أرسلت → 12 شخصاً انضموا
...
بعد 30 يوماً: ~400+ عضو جديد في مجموعتك ✅
```

---

### 🔹 كيف تعمل (خطوة بخطوة)

| الخطوة | ماذا يحدث |
|---|---|
| **1. الاتصال** | امسح رمز QR من لوحة التحكم (مثل واتساب ويب) |
| **2. السحب** | الأداة تحصل على جميع أعضاء مجموعة المصدر |
| **3. التصفية** | تتخطى المشرفين (هم بالفعل في مجموعات) |
| **4. الإرسال** | ترسل لكل عضو رابط دعوتك واحداً تلو الآخر |
| **5. الانضمام** | يضغطون على الرابط وينضمون إلى مجموعتك |
| **6. إعادة الضبط** | عداد اليوم يعاد ضبطه عند منتصف الليل |

---

### 🔹 المتطلبات الأساسية

| # | الشيء | أين تحصل عليه |
|---|---|---|
| 1 | **حساب GitHub** | [github.com](https://github.com) |
| 2 | **حساب Render** | [render.com](https://render.com) — مجاني |
| 3 | **حساب واتساب** | أي رقم واتساب نشط |
| 4 | **رابط دعوة مجموعتك** | افتح مجموعتك → دعوة عبر الرابط → نسخ |
| 5 | **اسم مجموعة المصدر** | اسم مجموعة أنت عضو فيها (لسحب الأعضاء) |

---

### 🔹 الخطوة 1: النشر على Render (مجاني)

1. اذهب إلى **[render.com](https://render.com)** → سجل (مجاني)
2. اضغط **New +** → **Web Service**
3. اتصّل بحساب GitHub → اختر `whatsapp-group-tool`
4. املأ النموذج:

| الحقل | القيمة |
|---|---|
| **Name** | `whatsapp-group-tool` |
| **Region** | اختر الأقرب لك |
| **Branch** | `master` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `node app.js` |
| **Plan** | **Free** |

5. اضغط **Advanced** ← **Add Environment Variables**

### 🔹 الخطوة 2: إضافة متغيرات البيئة

أضف هذه **واحدة تلو الأخرى** على Render:

| المتغير | القيمة | مطلوب؟ |
|---|---|---|
| `TOKEN` | اختر كلمة سر (مثلاً `mySecret123`) | ✅ نعم |
| `INVITE_LINK` | رابط دعوة مجموعتك | ✅ نعم |
| `SOURCE_GROUP` | اسم مجموعة المصدر لسحب الأعضاء | ✅ نعم |
| `DAILY_LIMIT` | `100` (أقصى رسائل في اليوم) | اختياري |

**كيف تحصل على INVITE_LINK:**
- افتح واتساب → مجموعتك المستهدفة
- اضغط على اسم المجموعة → **دعوة عبر الرابط** → **نسخ الرابط**
- سيكون شبيهاً بـ: `https://chat.whatsapp.com/xxx`

6. اضغط **Create Web Service** → انتظر 2-3 دقائق

---

### 🔹 الخطوة 3: إبقاء التطبيق حياً مع UptimeRobot (مجاني)

خدمات Render المجانية **تنام بعد 15 دقيقة من عدم النشاط**.

1. اذهب إلى **[uptimerobot.com](https://uptimerobot.com)** → سجل (مجاني)
2. اضغط **Add New Monitor**
3. الإعدادات:

| الحقل | القيمة |
|---|---|
| **Monitor Type** | `HTTP(s)` |
| **URL** | `https://your-app-name.onrender.com/health` |
| **Monitoring Interval** | `Every 5 minutes` |

4. اضغط **Create Monitor**

---

### 🔹 الخطوة 4: فتح لوحة التحكم

```
https://your-app-name.onrender.com/?token=YOUR_TOKEN
```

استبدل `your-app-name` باسم تطبيقك.
استبدل `YOUR_TOKEN` بكلمة السر.

---

### 🔹 الخطوة 5: توصيل واتساب (مسح QR)

1. ستظهر شاشة **QR code** في لوحة التحكم
2. افتح واتساب على هاتفك
3. اضغط **⋮ (القائمة)** → **الأجهزة المرتبطة** → **ربط جهاز**
4. امسح رمز QR الذي يظهر على الشاشة
5. ✅ لوحة التحكم تظهر **"Connected"** باللون الأخضر

---

### 🔹 الخطوة 6: اختبار السحب

1. في قسم **Test Scrape**، أدخل اسم مجموعة أنت فيها
2. مثال: `مجموعة الأصدقاء`
3. اضغط **Scrape**
4. ستظهر قائمة بالأعضاء

إذا رأيت أعضاء → السحب يعمل ✅

---

### 🔹 الخطوة 7: التشغيل — إرسال الدعوات

1. اضغط **▶ Send Invites**
2. الأداة سوف:
   - ✅ تسحب الأعضاء من مجموعة المصدر
   - ✅ تتخطى المشرفين
   - ✅ ترسل لكل عضو رابط دعوتك (تأخير 3-7 ثوانٍ)
   - ✅ تتوقف عند الحد اليومي (100 افتراضياً)

3. الأعضاء يستلمون:
```
مرحباً! 👋 انضم إلى مجموعتنا: https://chat.whatsapp.com/xxx
```

4. يضغطون ← ينضمون إلى مجموعتك (عدد غير محدود)

---

### 🔹 ماذا يرى الأعضاء على هواتفهم؟

```
────────────────────────────────
  أحمد                          2:30 م
│                               │
│ مرحباً! 👋 انضم إلى مجموعتنا: │
│ https://chat.whatsapp.com/xxx │
│                               │
│          [ اضغط للفتح ]       │
│                               │
────────────────────────────────
```

عندما يضغطون، يفتح واتساب → يرون مجموعتك → **انضمام**.

---

### 🔹 حدود الأمان

| الإعداد | الافتراضي | ماذا يفعل |
|---|---|---|
| `DAILY_LIMIT` | 100 | أقصى عدد رسائل في اليوم |
| التأخير بين الرسائل | 3-7 ثوانٍ (عشوائي) | يبدو بشرياً، يمنع اكتشاف السبام |
| تخطي المشرفين | مدمج | لا ترسل لأشخاص يمكنهم الإضافة |

**لماذا 100 رسالة في اليوم؟** واتساب يضع علامة على الحسابات التي ترسل 200+ رسالة للغرباء يومياً. 100 هي المنطقة الآمنة للاستخدام الطويل.

---

### 🔹 الأسئلة الشائعة

**س: هل يمكنني إضافة أعضاء قسراً مثل تيليجرام؟**
ج: لا. واتساب لا يسمح بالإضافة القسرية. الطريقة الآمنة هي إرسال روابط الدعوة.

**س: هل سيتم حظر حساب واتساب الخاص بي؟**
ج: عند 100 رسالة في اليوم مع تأخيرات، هو آمن. الدفع بـ 200+ رسالة للغرباء في اليوم يسبب حظراً مؤقتاً (24-72 ساعة).

**س: ما هي الرسالة التي يستلمها الناس؟**
ج: "مرحباً! 👋 انضم إلى مجموعتنا: [رابط دعوتك]"

**س: هل يمكنني تغيير الرسالة؟**
ج: نعم. عدل السطر 129 في ملف `app.js`.

**س: هل Render يكلف مالاً؟**
ج: لا. الباقة المجانية تعمل.

**س: ماذا لو انتهت صلاحية رمز QR؟**
ج: فقط حدث الصفحة. يظهر رمز QR جديد. يمكنك إعادة المسح في أي وقت.

---

### 🔹 ملفات المشروع

```
whatsapp-group-tool/
├── app.js              ← التطبيق الرئيسي
├── package.json        ← المكتبات
├── dashboard.html      ← صفحة لوحة التحكم
├── Procfile            ← أمر تشغيل Render
├── render.yaml         ← إعدادات Render
├── README.md           ← هذا الملف
└── .gitignore
```
