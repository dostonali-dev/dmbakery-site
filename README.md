# DM Bakery sayti — internetga chiqarish

Papkada nimalar bor:
- `index.html` va rasmlar (`*.webp`) — saytning o'zi
- `functions/api/order.js` — buyurtmani Telegram kanalga yuboradigan kichik server funksiyasi

## 1. Domen olish
Gabia yoki Cafe24'da `dmbakery` nomini tekshiring: `dmbakery.kr`, `dmbakery.co.kr` yoki `dmbakery.com`. Qaysi biri bo'sh bo'lsa, o'shani oling.

## 2. Telegram bot va kanal
1. @BotFather → `/newbot` → bot nomini bering → **token**ni oling. Tokenni hech kimga bermang, chatga yozmang.
2. Buyurtmalar uchun kanal oching (masalan `@dmbakery_buyurtma`).
3. Botni kanalga **admin** qilib qo'shing, unga "Post messages" huquqini bering.
4. `CHAT_ID` — kanal ochiq bo'lsa, `@dmbakery_buyurtma` ko'rinishida yoziladi. Yopiq bo'lsa, `-100…` bilan boshlanadigan raqam ishlatiladi.

## 3. Cloudflare Pages'ga joylash (bepul)
Funksiya ishlashi uchun saytni **GitHub orqali** ulash kerak. Cloudflare'ga fayllarni sudrab tashlash usulida funksiya ishlamaydi.
1. GitHub'da yangi repo oching (masalan `dmbakery-site`) va bu papkadagi hamma faylni yuklang.
2. dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → repo'ni tanlang.
3. Build sozlamalari: Framework — *None*, Build command — bo'sh qoldiring, Output directory — `/`.
4. **Settings → Variables and Secrets** bo'limiga qo'shing:
   - `BOT_TOKEN` = botingiz tokeni (turini **Secret** qiling)
   - `CHAT_ID` = `@dmbakery_buyurtma`
5. **Deployments** → **Retry deployment**: o'zgaruvchilar shundan keyin kuchga kiradi.

## 4. Domenni ulash
Pages loyihasi → **Custom domains** → `dmbakery.kr` (siz olgan domen) → Cloudflare ko'rsatgan yo'riqni bajaring. Odatda Gabia'da domenning nameserver'larini Cloudflare bergan ikkita nameserver'ga almashtirish kifoya. Bu kuchga kirishi uchun bir necha soatgacha vaqt ketishi mumkin.

## 5. Sinab ko'rish
Saytga kiring → mahsulotni savatchaga soling → "Buyurtma berish" → ism va telefoningizni yozing → yuboring. Kanalga xabar kelishi kerak. Kelmasa, `BOT_TOKEN`, `CHAT_ID` va botning admin ekanini tekshiring.

Narxlarni o'zgartirmoqchi bo'lsangiz, ikki joyni birga yangilang: `index.html` dagi `const P=[…]` va `functions/api/order.js` dagi `PRICES`.
