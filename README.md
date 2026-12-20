# Alliance Strategy Bot

Automated trading signal platform focused on **Gold (XAU/USD)**, crypto, and **Solana meme coins**.

Built as a full-stack web app + Telegram Mini App with Arabic RTL interface, dark/light mode, authentication, subscriptions, and real-time signals.

---

## Overview (EN)

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS v4
- **Backend**: Express + TypeScript (`tsx`) with persistent SQLite (`node:sqlite`)
- **Auth & Billing**: Server-side sessions (HMAC-SHA256), roles, balances, deposit intents, and subscriptions
- **Meme Coins (Solana)**: Cached DexScreener proxy, risk scoring (0–100), personal watchlists, Telegram notifications
- **Telegram**: Fully integrated Mini App + bot notifications

> **Disclaimer**: All signals and analysis are for educational/informational purposes only and do not constitute financial advice. Crypto and meme coin trading involves high risk of capital loss.

---

## نظرة عامة (AR)

منصة تحليل كمي متكاملة لتوصيات الذهب (`XAU/USD`) والعملات الرقمية وعملات ميم شبكة **Solana**.

- واجهة عربية كاملة `RTL` مع وضع ليلي/نهاري
- تعمل كتطبيق ويب مستقل + تطبيق مصغّر داخل تيليغرام
- نظام مصادقة وصلاحيات واشتراكات وأرصدة كامل من جانب الخادم
- قسم مخصص لعملات الميم مع درجة مخاطرة شفافة وإشارات محفوظة

---

## Requirements

- **Node.js** `>= 22.13.0` (required for built-in `node:sqlite`)

## Quick Start

```bash
# 1. Clone & install
git clone https://github.com/Amarov007/Alliance_strategy_bot.git
cd Alliance_strategy_bot
npm install

# 2. Environment
cp .env.example .env
# Edit .env and set at least:
# SESSION_SECRET, ADMIN_EMAILS, ADMIN_PASSWORD, DATA_DIR

# 3. Run
npm run dev
```

### Production

```bash
npm run build
npm start
```

---

## Key Environment Variables

| Variable | Description |
|----------|-------------|
| `SESSION_SECRET` | Long random secret for signing sessions |
| `ADMIN_EMAILS` | Admin email(s), comma-separated |
| `ADMIN_PASSWORD` | Initial admin password (≥ 8 chars) |
| `DATA_DIR` | Persistent data folder (default `./data`) |
| `TELEGRAM_BOT_TOKEN` | Required in production |
| `TELEGRAM_BOT_USERNAME` | Bot username |
| `TELEGRAM_WEBHOOK_SECRET` | Webhook security |

---

## License

Private / All rights reserved.
