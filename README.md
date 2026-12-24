# Reedii ElectroTech - Telegram Website

Website kana keessatti customer ergaa, booking request, yaada fi komii erguu danda'a. Ergaan server irraa Telegram channel/group irratti darba.

## 1. Telegram bot qopheessi
1. Telegram keessatti `@BotFather` bani.
2. `/newbot` barreessi, maqaa fi username bot keetiif kenni.
3. BotFather irraa **bot token** argatta. Token kana nama biraatti hin kennin.
4. Bot kee channel `@Reediielectrotech` irratti admin godhi, permission **Post Messages** kenni.
5. Yoo group fayyadamte, bot sana group keessa galchi. Chat ID sirrii `.env` keessatti kaa'i.

> Channel username kee `@Reediielectrotech` dha. Channel irratti bot ergaa maxxansuuf admin ta'uu qaba. Token malee website ergaa Telegram erguu hin danda'u.

## 2. Website jalqabi
Node.js 18+ install godhi. Folder kana terminal keessatti bani, achiis:

```bash
npm install
```

`.env.example` copy godhi, maqaa isaa `.env` godhi. Token kee keessa kaa'i:

```env
TELEGRAM_BOT_TOKEN=BOT_TOKEN_KEE
TELEGRAM_CHAT_ID=@Reediielectrotech
PORT=3000
```

Achiin booda:

```bash
npm start
```

Browser keessatti `http://localhost:3000` bani.

## 3. Internet irratti maxxansi
Server Node.js deeggaru irratti deploy godhi (Render, Railway, VPS, kkf). Environment variables `TELEGRAM_BOT_TOKEN` fi `TELEGRAM_CHAT_ID` dashboard hosting keessatti kaa'i.

## Nageenya
- `.env` ykn bot token website frontend keessatti hin kaa'in.
- `.env` GitHub irratti hin upload godhin.
- Website public taanaan HTTPS fayyadami.
- Kun starter project dha; domain fi hosting mataa keetii irratti deploy gochuun barbaachisa.
