// DM Bakery: /api/order -> Telegram; qolgan hamma narsa — sayt fayllari
// Sozlamalar (Settings > Variables and Secrets): BOT_TOKEN, CHAT_ID
const PRICES = { "Qulupnay": 4900, "Shokolad": 5200, "Dubai pistachio": 6900, "Klassik": 4900, "Mix": 5500 };

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const won = (n) => "₩" + n.toLocaleString("en-US");

async function order(request, env) {
  if (!env.BOT_TOKEN || !env.CHAT_ID) return json({ ok: false, error: "server not configured" }, 500);
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: "bad request" }, 400); }
  const name = String(d.name || "").trim().slice(0, 60);
  const phone = String(d.phone || "").trim().slice(0, 20);
  const address = String(d.address || "").trim().slice(0, 200);
  const note = String(d.note || "").trim().slice(0, 300);
  if (!name || !/^[0-9+\-\s()]{7,20}$/.test(phone) || address.length < 5) return json({ ok: false, error: "name/phone/address" }, 400);
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 10)
    .map((i) => ({ name: String(i.name), qty: Math.max(0, Math.min(99, parseInt(i.qty, 10) || 0)) }))
    .filter((i) => PRICES[i.name] && i.qty > 0);
  if (!items.length) return json({ ok: false, error: "empty" }, 400);
  const total = items.reduce((a, i) => a + PRICES[i.name] * i.qty, 0);
  const text =
    `<b>Yangi buyurtma — DM Bakery</b>\n` +
    `Ism: ${esc(name)}\nTelefon: ${esc(phone)}\nManzil: ${esc(address)}\n` +
    (note ? `Izoh: ${esc(note)}\n` : "") + `\n` +
    items.map((i) => `• ${esc(i.name)} × ${i.qty} quti = ${won(PRICES[i.name] * i.qty)}`).join("\n") +
    `\n\n<b>Jami: ${won(total)}</b>`;
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: env.CHAT_ID, text, parse_mode: "HTML" }),
  });
  if (!r.ok) return json({ ok: false, error: "telegram" }, 502);
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/order") {
      return request.method === "POST" ? order(request, env) : new Response("Method not allowed", { status: 405 });
    }
    return env.ASSETS.fetch(request);
  },
};
