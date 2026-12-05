// DM Bakery — server
//   /api/products          — mahsulotlar (narx, sotuvda bor/yo'q)
//   /api/order             — buyurtma: bazaga saqlanadi + Telegram'ga yuboriladi
//   /api/admin/*           — admin panel (ADMIN_PASSWORD bilan)
//   qolgan hamma narsa     — sayt fayllari (index.html, admin.html, rasmlar)
// Sozlamalar (Settings > Variables and Secrets): BOT_TOKEN, CHAT_ID, ADMIN_PASSWORD
import { DurableObject } from "cloudflare:workers";

const SEED = [
  { id: "qulupnay", name: "Qulupnay", price: 4900 },
  { id: "shokolad", name: "Shokolad", price: 5200 },
  { id: "pistachio", name: "Dubai pistachio", price: 6900 },
  { id: "klassik", name: "Klassik", price: 4900 },
  // yangi mahsulotlar — narxini admin paneldan qo'ying (0 = hali sotilmaydi)
  { id: "rogalik", name: "Rogalik", price: 0 },
  { id: "bulochka", name: "Bulochka", price: 0 },
  { id: "ekler", name: "Ekler", price: 0 },
  { id: "eklerchoco", name: "Ekler choco", price: 0 },
  { id: "trubochka", name: "Vafelniy trubochka", price: 0 },
];
const STATUSES = ["new", "cooking", "done", "cancelled"];

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const won = (n) => "₩" + n.toLocaleString("en-US");
const clean = (v, max) => String(v ?? "").trim().slice(0, max);

export class Store extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, name TEXT, price INTEGER, available INTEGER, sort INTEGER)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, created INTEGER, name TEXT, phone TEXT,
      address TEXT, note TEXT, items TEXT, total INTEGER, status TEXT)`);
    try { this.sql.exec(`ALTER TABLE products ADD COLUMN stock INTEGER`); } catch {}
    this.sql.exec(`DELETE FROM products WHERE id = 'mix'`);
    SEED.forEach((p, i) =>
      this.sql.exec(`INSERT OR IGNORE INTO products (id, name, price, available, sort) VALUES (?, ?, ?, 1, ?)`, p.id, p.name, p.price, i));
  }
  products() {
    return this.sql.exec(`SELECT id, name, price, available, stock FROM products ORDER BY sort`).toArray()
      .map((p) => ({ ...p, available: !!p.available, stock: p.stock ?? null }));
  }
  updateProduct(id, patch) {
    const cur = this.sql.exec(`SELECT * FROM products WHERE id = ?`, id).toArray()[0];
    if (!cur) return null;
    const price = Number.isInteger(patch.price) && patch.price >= 0 && patch.price < 1e7 ? patch.price : cur.price;
    const available = typeof patch.available === "boolean" ? (patch.available ? 1 : 0) : cur.available;
    let stock = cur.stock ?? null;
    if ("stock" in patch) stock = patch.stock === null ? null : Number.isInteger(patch.stock) && patch.stock >= 0 && patch.stock < 1e6 ? patch.stock : stock;
    this.sql.exec(`UPDATE products SET price = ?, available = ?, stock = ? WHERE id = ?`, price, available, stock, id);
    return { id, name: cur.name, price, available: !!available, stock };
  }
  createOrder(o) {
    const byId = Object.fromEntries(this.products().map((p) => [p.id, p]));
    const unavailable = o.items.filter((i) => !byId[i.id] || !byId[i.id].available || !(byId[i.id].price > 0)).map((i) => i.id);
    if (unavailable.length) return { error: "unavailable", ids: unavailable };
    const short = o.items.filter((i) => byId[i.id].stock !== null && i.qty > byId[i.id].stock)
      .map((i) => ({ id: i.id, left: byId[i.id].stock }));
    if (short.length) return { error: "stock", items: short };
    const items = o.items.map((i) => ({ id: i.id, name: byId[i.id].name, qty: i.qty, price: byId[i.id].price }));
    const total = items.reduce((a, i) => a + i.price * i.qty, 0);
    const created = Date.now();
    const id = this.sql.exec(
      `INSERT INTO orders (created, name, phone, address, note, items, total, status) VALUES (?, ?, ?, ?, ?, ?, ?, 'new') RETURNING id`,
      created, o.name, o.phone, o.address, o.note, JSON.stringify(items), total).one().id;
    for (const i of items) this.sql.exec(`UPDATE products SET stock = MAX(stock - ?, 0) WHERE id = ? AND stock IS NOT NULL`, i.qty, i.id);
    return { id, created, items, total };
  }
  ordersByPhone(digits) {
    return this.sql.exec(`SELECT id, created, phone, items, total, status FROM orders ORDER BY id DESC LIMIT 2000`).toArray()
      .filter((r) => String(r.phone).replace(/\D/g, "") === digits).slice(0, 10)
      .map((r) => ({ id: r.id, created: r.created, total: r.total, status: r.status,
        items: JSON.parse(r.items).map((i) => ({ name: i.name, qty: i.qty })) }));
  }
  orders(status) {
    const rows = STATUSES.includes(status)
      ? this.sql.exec(`SELECT * FROM orders WHERE status = ? ORDER BY id DESC LIMIT 300`, status).toArray()
      : this.sql.exec(`SELECT * FROM orders ORDER BY id DESC LIMIT 300`).toArray();
    return rows.map((r) => ({ ...r, items: JSON.parse(r.items) }));
  }
  setStatus(id, status) {
    if (!STATUSES.includes(status)) return false;
    const cur = this.sql.exec(`SELECT status, items FROM orders WHERE id = ?`, id).toArray()[0];
    if (!cur) return false;
    // bekor qilinsa — qoldiq qaytadi; bekordan qaytarilsa — yana ayriladi
    const sign = cur.status !== "cancelled" && status === "cancelled" ? 1 : cur.status === "cancelled" && status !== "cancelled" ? -1 : 0;
    if (sign) for (const i of JSON.parse(cur.items))
      this.sql.exec(`UPDATE products SET stock = MAX(stock + ?, 0) WHERE id = ? AND stock IS NOT NULL`, sign * i.qty, i.id);
    this.sql.exec(`UPDATE orders SET status = ? WHERE id = ?`, status, id);
    return true;
  }
}

async function sameSecret(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(a)), crypto.subtle.digest("SHA-256", enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

async function telegram(env, text) {
  if (!env.BOT_TOKEN || !env.CHAT_ID) return false;
  try {
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text, parse_mode: "HTML" }),
    });
    return r.ok;
  } catch { return false; }
}

async function order(request, env, store, ctx) {
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: "bad request" }, 400); }
  const o = {
    name: clean(d.name, 60), phone: clean(d.phone, 20), address: clean(d.address, 200), note: clean(d.note, 300),
    items: (Array.isArray(d.items) ? d.items : []).slice(0, 10)
      .map((i) => ({ id: clean(i.id, 20), qty: Math.max(0, Math.min(99, parseInt(i.qty, 10) || 0)) }))
      .filter((i) => i.qty > 0),
  };
  if (!o.name || !/^[0-9+\-\s()]{7,20}$/.test(o.phone) || o.address.length < 5) return json({ ok: false, error: "name/phone/address" }, 400);
  if (!o.items.length) return json({ ok: false, error: "empty" }, 400);
  const r = await store.createOrder(o);
  if (r.error) return json({ ok: false, ...r }, 409);
  const text =
    `<b>Yangi buyurtma #${r.id} — DM Bakery</b>\n` +
    `Ism: ${esc(o.name)}\nTelefon: ${esc(o.phone)}\nManzil: ${esc(o.address)}\n` +
    (o.note ? `Izoh: ${esc(o.note)}\n` : "") + `\n` +
    r.items.map((i) => `• ${esc(i.name)} × ${i.qty} quti = ${won(i.price * i.qty)}`).join("\n") +
    `\n\n<b>Jami: ${won(r.total)}</b>`;
  ctx.waitUntil(telegram(env, text));
  return json({ ok: true, id: r.id, total: r.total });
}

async function admin(request, env, store, path) {
  if (!env.ADMIN_PASSWORD) return json({ ok: false, error: "ADMIN_PASSWORD sozlanmagan" }, 503);
  const key = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!key || !(await sameSecret(key, env.ADMIN_PASSWORD))) return json({ ok: false, error: "unauthorized" }, 401);
  const m = request.method;
  if (path === "/api/admin/ping") return json({ ok: true });
  if (path === "/api/admin/orders" && m === "GET") return json({ ok: true, orders: await store.orders(new URL(request.url).searchParams.get("status")) });
  if (path === "/api/admin/products" && m === "GET") return json({ ok: true, products: await store.products() });
  let mm = path.match(/^\/api\/admin\/orders\/(\d+)$/);
  if (mm && m === "POST") {
    const d = await request.json().catch(() => ({}));
    return (await store.setStatus(Number(mm[1]), d.status)) ? json({ ok: true }) : json({ ok: false }, 400);
  }
  mm = path.match(/^\/api\/admin\/products\/([a-z]+)$/);
  if (mm && m === "POST") {
    const d = await request.json().catch(() => ({}));
    const p = await store.updateProduct(mm[1], d);
    return p ? json({ ok: true, product: p }) : json({ ok: false }, 404);
  }
  return json({ ok: false, error: "not found" }, 404);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p.startsWith("/api/")) {
      const store = env.STORE.get(env.STORE.idFromName("main"));
      if (p === "/api/products" && request.method === "GET") return json({ ok: true, products: await store.products() });
      if (p === "/api/my-orders" && request.method === "GET") {
        const digits = (url.searchParams.get("phone") || "").replace(/\D/g, "");
        if (digits.length < 9 || digits.length > 15) return json({ ok: false, error: "phone" }, 400);
        return json({ ok: true, orders: await store.ordersByPhone(digits) });
      }
      if (p === "/api/order") return request.method === "POST" ? order(request, env, store, ctx) : json({ ok: false }, 405);
      if (p.startsWith("/api/admin/")) return admin(request, env, store, p);
      return json({ ok: false, error: "not found" }, 404);
    }
    return env.ASSETS.fetch(request);
  },
};
