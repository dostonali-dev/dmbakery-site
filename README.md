# DM Bakery sayti — internetga chiqarish

Papkada nimalar bor:
- `index.html` va rasmlar (`*.webp`) — saytning o'zi
- `src/worker.js` — buyurtmani Telegram guruhga yuboradigan server kodi
- `wrangler.jsonc`, `.assetsignore` — Cloudflare Worker sozlamalari

## 1. Domen olish
Gabia yoki Cafe24'da `dmbakery` nomini tekshiring: `dmbakery.kr`, `dmbakery.co.kr` yoki `dmbakery.com`. Qaysi biri bo'sh bo'lsa, o'shani oling.

## 2. Telegram bot va kanal
1. @BotFather → `/newbot` → bot nomini bering → **token**ni oling. Tokenni hech kimga bermang, chatga yozmang.
2. Buyurtmalar uchun kanal oching (masalan `@dmbakery_buyurtma`).
3. Botni kanalga **admin** qilib qo'shing, unga "Post messages" huquqini bering.
4. `CHAT_ID` — kanal ochiq bo'lsa, `@dmbakery_buyurtma` ko'rinishida yoziladi. Yopiq bo'lsa, `-## 3. Cloudflare Workers'ga joylash (bepul)
1. Hamma faylni GitHub repo'ning **ildiziga** yuklang (`src/worker.js` faqat `src` papkasida bo'lsin).
2. dash.cloudflare.com → **Workers & Pages** → **Create application** → **From Git repository** → repo'ni tanlang.
3. Build command — bo'sh, Deploy command — `npx wrangler deploy` → **Deploy**.
4. **Settings → Variables and Secrets** bo'limida `BOT_TOKEN`, `CHAT_ID` va `ADMIN_PASSWORD` ni **Secret** sifatida qo'shing.

## Admin panel
`https://dmbakery.kr/admin` — `ADMIN_PASSWORD` bilan kiriladi. Buyurtmalar holati (Yangi / Tayyorlanmoqda / Yetkazildi / Bekor), mahsulot narxi va sotuvda bor-yo'qligi shu yerdan boshqariladi.

 o'zgaruvchilar shundan keyin kuchga kiradi.

## 4. Domenni ulash
Worker → **Settings → Domains & Routes → Add → Custom domain** → `dmbakery.kr` (siz olgan domen) → Cloudflare ko'rsatgan yo'riqni bajaring. Odatda Gabia'da domenning nameserver'larini Cloudflare bergan ikkita nameserver'ga almashtirish kifoya. Bu kuchga kirishi uchun bir necha soatgacha vaqt ketishi mumkin.

## 5. Sinab ko'rish
Saytga kiring → mahsulotni savatchaga soling → "Buyurtma berish" → ism va telefoningizni yozing → yuboring. Kanalga xabar kelishi kerak. Kelmasa, `BOT_TOKEN`, `CHAT_ID` va botning admin ekanini tekshiring.

Narx va sotuvdagi mahsulotlarni admin paneldan o'zgartiring. Yangi mahsulot qo'shish uchun `src/worker.js` dagi `SEED` va `index.html` dagi `META` ga qo'shiladi.
