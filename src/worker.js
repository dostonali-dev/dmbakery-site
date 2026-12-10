// DM Bakery — server
//   /api/products          — mahsulotlar (narx, sotuvda bor/yo'q)
//   /api/order             — buyurtma: bazaga saqlanadi + Telegram'ga yuboriladi
//   /api/admin/*           — admin panel (ADMIN_PASSWORD bilan)
//   qolgan hamma narsa     — sayt fayllari (index.html, admin.html, rasmlar)
// Sozlamalar (Settings > Variables and Secrets): BOT_TOKEN, CHAT_ID, ADMIN_PASSWORD
import { DurableObject } from "cloudflare:workers";

const OR = "Oreshka — bir qutida 7 dona, sof ogʻirligi 130 g.";
const DESC_I18N = {"rulet":["안디잔식 전통 맛 롤케이크: 부드러운 시트와 크림. 원재료: 달걀, 설탕, 밀가루, 버터, 가당연유. 알레르기: 달걀, 밀, 우유 함유. 냉장 보관. 중량 395g ± 10.", "Андижанский рулет с национальным вкусом: нежный бисквит и сливочный крем. Состав: яйца, сахар, мука, сливочное масло, сгущённое молоко. Аллергены: яйца, пшеница, молоко. Хранить в холодильнике. Вес 395 г ± 10."],"qulupnay": ["딸기맛 오레슈카. 한 박스에 7개, 순중량 130g.", "Орешки со вкусом клубники. В коробке 7 шт., вес нетто 130 г."], "shokolad": ["초콜릿맛 오레슈카. 한 박스에 7개, 순중량 130g.", "Орешки со вкусом шоколада. В коробке 7 шт., вес нетто 130 г."], "pistachio": ["두바이 피스타치오맛 오레슈카. 한 박스에 7개, 순중량 130g.", "Орешки со вкусом дубайской фисташки. В коробке 7 шт., вес нетто 130 г."], "klassik": ["클래식맛 오레슈카. 한 박스에 7개, 순중량 130g.", "Классические орешки. В коробке 7 шт., вес нетто 130 г."], "rogalik": ["가족 레시피로 손수 만든 로갈릭, 슈가파우더를 뿌렸어요. 한 박스에 4개.", "Рогалики ручной работы по семейному рецепту, посыпаны сахарной пудрой. В коробке 4 шт."], "bulochka": ["부드럽고 황금빛 껍질의 빵. 한 박스에 4개.", "Мягкие булочки с золотистой корочкой. В коробке 4 шт."], "ekler": ["슈가파우더를 뿌린 클래식 에클레어, 속은 크림. 한 박스에 3개.", "Классические эклеры с кремом, посыпаны сахарной пудрой. В коробке 3 шт."], "eklerchoco": ["초콜릿 글레이즈와 화이트 초콜릿 줄무늬 에클레어. 한 박스에 3개.", "Эклеры в шоколадной глазури с полосками белого шоколада. В коробке 3 шт."], "trubochka": ["바삭한 웨이퍼 롤.", "Хрустящие вафельные трубочки."], "paxlava": ["호두와 건포도를 넣은 겹겹이 파흘라바, 위에 꿀 시럽. 1조각 가격이에요.", "Слоёная пахлава с грецким орехом и изюмом, сверху медовый сироп. Цена за 1 кусок."], "finskaya": ["그물 케이싱의 반훈제 살라미. 아침 식사와 샌드위치용. 500g.", "Полукопчёная салями в сетчатой оболочке. Для завтрака и бутербродов. 500 г."], "doktorskaya": ["Lazzat Food. 부드러운 고급 삶은 소시지. 1kg.", "Lazzat Food. Варёная нежная колбаса высшего сорта. 1 кг."], "servklassik": ["Lazzat Food. 클래식 세르벨라트, 포장에 할랄 인증 표시. 800g.", "Lazzat Food. Классический сервелат, на упаковке знак халяль. 800 г."], "osobaya": ["Lazzat Food. 반훈제 살라미, 포장에 할랄 인증 표시. 500g.", "Lazzat Food. Полукопчёная салями, на упаковке знак халяль. 500 г."], "servelat": ["Lazzat Food. 샌드위치와 식탁에 잘 어울리는 세르벨라트. 500g.", "Lazzat Food. Вкусный сервелат — для бутербродов и стола. 500 г."], "ohotnichi": ["Lazzat Food. 반훈제 사냥꾼 소시지, 진공 포장. 할랄·HACCP 인증 표시.", "Lazzat Food. Полукопчёные охотничьи колбаски в вакуумной упаковке. Знаки халяль и HACCP."], "armavir": ["실로 묶은 훈제 아르마비르 소시지. 800g.", "Копчёная армавирская колбаса, перевязанная нитью. 800 г."], "registon": ["Lazzat Food. 동양 무늬 포장의 인기 소시지. 800g.", "Lazzat Food. Популярная колбаса в упаковке с восточным узором. 800 г."], "samar500": ["Lazzat Food. 사마르칸트 무늬 포장의 프리미엄 소시지. 500g.", "Lazzat Food. Колбаса премиум-класса в упаковке с самаркандским узором. 500 г."], "samar1": ["Lazzat Food. 프리미엄 소시지, 큰 사이즈. 포장에 할랄 인증 표시. 1kg.", "Lazzat Food. Колбаса премиум-класса, большой размер. На упаковке знак халяль. 1 кг."], "minsk500": ["Lazzat Food. 반훈제 고기 소시지, 포장에 한국 할랄 인증 표시. 500g.", "Lazzat Food. Полукопчёная мясная колбаса, на упаковке знак Korea Halal. 500 г."], "minsk1": ["Lazzat Food. 반훈제 소시지, 큰 사이즈. 1kg.", "Lazzat Food. Полукопчёная колбаса, большой размер. 1 кг."], "toplatte": ["에스프레소 베이스 바닐라 라떼, 알루미늄 보틀. 따뜻하게도 차갑게도 OK. 275ml, 카페인 함유.", "Ванильный латте на основе эспрессо в алюминиевой бутылке. Можно пить горячим или холодным. 275 мл, с кофеином."], "cokelime": ["레몬·라임맛 제로 코카콜라. 캔, 차갑게 마시면 더 맛있어요.", "Coca-Cola без сахара со вкусом лимона и лайма. Банка, особенно вкусна холодной."], "spritecan": ["무설탕 레몬·라임맛 탄산음료. 캔.", "Газировка без сахара со вкусом лимона и лайма. Банка."], "sprite500": ["무설탕·제로 칼로리 탄산음료. 500ml 페트.", "Газировка без сахара и калорий. Бутылка 500 мл."], "clicku": ["서울우유 커피우유, 팩. 200ml, 카페인 함유.", "Кофейный молочный напиток Seoul Milk в пакетике. 200 мл, с кофеином."], "cokezero": ["무설탕·무카페인 코카콜라. 저녁에도 부담 없이. 병.", "Coca-Cola без сахара и кофеина. Можно пить и вечером. Бутылка."]};
const DESC_EN = {"rulet":"Andijan-style roll cake with a traditional taste: soft sponge and creamy filling. Ingredients: eggs, sugar, flour, butter, condensed milk. Allergens: egg, wheat, milk. Keep refrigerated. Weight 395 g ± 10.","qulupnay": "Strawberry-flavoured oreshki. 7 pcs per box, net weight 130 g.", "shokolad": "Chocolate-flavoured oreshki. 7 pcs per box, net weight 130 g.", "pistachio": "Dubai pistachio-flavoured oreshki. 7 pcs per box, net weight 130 g.", "klassik": "Classic oreshki. 7 pcs per box, net weight 130 g.", "rogalik": "Handmade rogaliki from our family recipe, dusted with powdered sugar. 4 pcs per box.", "bulochka": "Soft buns with a golden crust. 4 pcs per box.", "ekler": "Classic cream-filled éclairs dusted with powdered sugar. 3 pcs per box.", "eklerchoco": "Éclairs with chocolate glaze and white chocolate stripes. 3 pcs per box.", "trubochka": "Crispy wafer rolls.", "paxlava": "Layered pakhlava with walnuts and raisins, topped with honey syrup. Price per piece.", "finskaya": "Semi-smoked salami in a net casing. For breakfast and sandwiches. 500 g.", "doktorskaya": "Lazzat Food. Tender boiled sausage, premium grade. 1 kg.", "servklassik": "Lazzat Food. Classic cervelat, halal mark on the pack. 800 g.", "osobaya": "Lazzat Food. Semi-smoked salami, halal mark on the pack. 500 g.", "servelat": "Lazzat Food. Tasty cervelat for sandwiches and the table. 500 g.", "ohotnichi": "Lazzat Food. Semi-smoked hunter's sausages, vacuum packed. Halal and HACCP marks on the pack.", "armavir": "Smoked Armavir sausage tied with string. 800 g.", "registon": "Lazzat Food. Popular sausage in an oriental-pattern pack. 800 g.", "samar500": "Lazzat Food. Premium sausage in a Samarkand-pattern pack. 500 g.", "samar1": "Lazzat Food. Premium sausage, large size. Halal mark on the pack. 1 kg.", "minsk500": "Lazzat Food. Semi-smoked meat sausage, Korea Halal mark on the pack. 500 g.", "minsk1": "Lazzat Food. Semi-smoked sausage, large size. 1 kg.", "toplatte": "Espresso-based vanilla latte in an aluminium bottle. Enjoy hot or cold. 275 ml, contains caffeine.", "cokelime": "Sugar-free Coca-Cola with lemon and lime. Can, best served cold.", "spritecan": "Sugar-free lemon-lime soda. Can.", "sprite500": "Sugar-free, zero-calorie soda. 500 ml bottle.", "clicku": "Seoul Milk coffee milk drink in a carton. 200 ml, contains caffeine.", "cokezero": "Coca-Cola with no sugar and no caffeine. Fine even in the evening. Bottle."};
const SEED = [
  { id: "qulupnay", name: "Qulupnay", price: 4900, cat: "pishiriq", unit: "quti", kr: "오레슈카 딸기맛", img: "/qulupnay.webp", tint: "#ffe3e6", desc: "Qulupnay taʼmli oreshka. " + OR },
  { id: "shokolad", name: "Shokolad", price: 5200, cat: "pishiriq", unit: "quti", kr: "오레슈카 초콜릿맛", img: "/shokolad.webp", tint: "#f4e6dc", desc: "Shokolad taʼmli oreshka. " + OR },
  { id: "pistachio", name: "Dubai pistachio", price: 6900, cat: "pishiriq", unit: "quti", kr: "오레슈카 두바이 피스타치오맛", img: "/pistachio.webp", tint: "#e9f4dc", desc: "Dubai pistachio taʼmli oreshka. " + OR },
  { id: "klassik", name: "Klassik", price: 4900, cat: "pishiriq", unit: "quti", kr: "오레슈카 클래식맛", img: "/klassik.webp", tint: "#fff0d8", desc: "Klassik taʼmli oreshka. " + OR },
  { id: "rogalik", name: "Rogalik", price: 5000, cat: "pishiriq", unit: "quti", kr: "로갈릭", img: "/rogalik_box.webp", tint: "#f6ece2", desc: "Oilaviy retsept bilan qoʻlda tayyorlangan rogalik, shakar kukuni sepilgan. Bir qutida 4 dona." },
  { id: "bulochka", name: "Bulochka", price: 4000, cat: "pishiriq", unit: "quti", kr: "불로치카", img: "/bulochka_box.webp", tint: "#fbe9d4", desc: "Yumshoq, tilla rang qobiqli bulochka. Bir qutida 4 dona." },
  { id: "ekler", name: "Ekler", price: 5000, cat: "pishiriq", unit: "quti", kr: "에클레어", img: "/ekler_box.webp", tint: "#fdf0e0", desc: "Shakar kukuni sepilgan klassik ekler, ichi krem. Bir qutida 3 dona." },
  { id: "eklerchoco", name: "Ekler choco", price: 0, cat: "pishiriq", unit: "quti", kr: "초코 에클레어", img: "/eklerchoco_box.webp", tint: "#f1e2d8", desc: "Shokolad glazuri va oq shokolad chiziqlari bilan ekler. Bir qutida 3 dona." },
  { id: "trubochka", name: "Vafelniy trubochka", price: 0, cat: "pishiriq", unit: "dona", kr: "와플 트루보치카", img: "/trubochka.webp", tint: "#fbeadb", desc: "Qarsildoq vafli trubochka." },
  { id: "paxlava", name: "Paxlava", price: 3000, cat: "pishiriq", unit: "dona", kr: "파흘라바", img: "/paxlava.webp", tint: "#f7e2c8", desc: "Yongʻoq va mayiz bilan qatlamli paxlava, ustidan asal shirasi. Narxi 1 boʻlak uchun." },
  { id: "rulet", name: "Andijon rulet (milliy taʼm)", price: 4900, cat: "tort", unit: "dona", kr: "안디잔 롤케이크", img: "/rulet.webp", tint: "#f8e6c4", desc: "Andijoncha milliy taʼmdagi rulet: yumshoq biskvit va qaymoqli krem. Tarkibi: tuxum, shakar, un, sariyogʻ, quyultirilgan sut. Allergenlar: tuxum, bugʻdoy, sut. Sovutgichda saqlang. Ogʻirligi 395 g ± 10." },
  // kolbasalar — narxini admin paneldan qo'ying
  { id: "finskaya", name: "Салями «Финская» 500 g", price: 0, cat: "kolbasa", unit: "dona", kr: "핀란드 살라미 500g", img: "/k_finskaya.webp", tint: "#f8e1dc", desc: "Yarim dudlangan salyami, toʻrli qobiqda. Nonushta va buterbrod uchun. 500 g." },
  { id: "doktorskaya", name: "Докторская 1 kg", price: 0, cat: "kolbasa", unit: "dona", kr: "독토르스카야 소시지 1kg", img: "/k_doktorskaya.webp", tint: "#f6e9e4", desc: "Lazzat Food. Qaynatilgan, yumshoq kolbasa, oliy nav. 1 kg." },
  { id: "servklassik", name: "Сервелат «Классический» 800 g", price: 0, cat: "kolbasa", unit: "dona", kr: "세르벨라트 클래식 800g", img: "/k_servklassik.webp", tint: "#f9e4d8", desc: "Lazzat Food. Klassik servelat, qadoqda halal belgisi bor. 800 g." },
  { id: "osobaya", name: "Салями «Особая» 500 g", price: 0, cat: "kolbasa", unit: "dona", kr: "살라미 오소바야 500g", img: "/k_osobaya.webp", tint: "#f8e3dc", desc: "Lazzat Food. Yarim dudlangan salyami, qadoqda halal belgisi bor. 500 g." },
  { id: "servelat", name: "Сервелат 500 g", price: 0, cat: "kolbasa", unit: "dona", kr: "세르벨라트 500g", img: "/k_servelat.webp", tint: "#f4e2da", desc: "Lazzat Food. Mazali servelat — buterbrod va dasturxon uchun. 500 g." },
  { id: "ohotnichi", name: "Охотничьи колбаски", price: 0, cat: "kolbasa", unit: "dona", kr: "사냥꾼 소시지", img: "/k_ohotnichi.webp", tint: "#f3e3d8", desc: "Lazzat Food. Yarim dudlangan ovchi kolbaschalari, vakuum qadoqda. Qadoqda halal va HACCP belgilari bor." },
  { id: "armavir", name: "Армавирская 800 g", price: 14000, cat: "kolbasa", unit: "dona", kr: "아르마비르스카야 800g", img: "/k_armavir.webp", tint: "#f8e4da", desc: "Dudlangan Armavir kolbasasi, ip bilan bogʻlangan. 800 g." },
  { id: "registon", name: "Регистон 800 g", price: 0, cat: "kolbasa", unit: "dona", kr: "레기스톤 800g", img: "/k_registon.webp", tint: "#f9e1d8", desc: "Lazzat Food. Sharqona naqshli qadoqdagi mashhur kolbasa. 800 g." },
  { id: "samar500", name: "Самаркандская Premium 500 g", price: 0, cat: "kolbasa", unit: "dona", kr: "사마르칸트스카야 프리미엄 500g", img: "/k_samar500.webp", tint: "#f9e2d6", desc: "Lazzat Food. Premium sinfdagi kolbasa, Samarqand naqshli qadoqda. 500 g." },
  { id: "samar1", name: "Самаркандская Premium 1 kg", price: 0, cat: "kolbasa", unit: "dona", kr: "사마르칸트스카야 프리미엄 1kg", img: "/k_samar1.webp", tint: "#f9e2d6", desc: "Lazzat Food. Premium sinfdagi kolbasa, katta oʻlchami. Qadoqda halal belgisi bor. 1 kg." },
  { id: "minsk500", name: "Минская 500 g", price: 0, cat: "kolbasa", unit: "dona", kr: "민스카야 500g", img: "/k_minsk500.webp", tint: "#f8e3da", desc: "Lazzat Food. Yarim dudlangan goʻshtli kolbasa, qadoqda Korea Halal belgisi bor. 500 g." },
  { id: "minsk1", name: "Минская 1 kg", price: 0, cat: "kolbasa", unit: "dona", kr: "민스카야 1kg", img: "/k_minsk1.webp", tint: "#f4e2d9", desc: "Lazzat Food. Yarim dudlangan kolbasa, katta oʻlchami. 1 kg." },
  // ichimliklar — narxini admin paneldan qo'ying
  { id: "toplatte", name: "Maxim T.O.P Vanilla Latte", price: 0, cat: "ichimlik", unit: "dona", kr: "맥심 티오피 바닐라 라떼 275ml", img: "/d_toplatte.webp", tint: "#fbeccd", desc: "Espresso asosidagi vanilli latte, qulay alyumin shishada. Issiq yoki sovuq holda ichish mumkin. 275 ml, kofeinli." },
  { id: "cokelime", name: "Coca-Cola Zero Lemon-Lime", price: 0, cat: "ichimlik", unit: "dona", kr: "코카콜라 제로 레몬라임", img: "/d_cokelime.webp", tint: "#f3f6dc", desc: "Shakarsiz Coca-Cola, limon va laym taʼmi bilan. Banka, sovuq holda ayniqsa mazali." },
  { id: "spritecan", name: "Sprite Zero (banka)", price: 0, cat: "ichimlik", unit: "dona", kr: "스프라이트 제로 캔", img: "/d_spritecan.webp", tint: "#e3f3e2", desc: "Shakarsiz, limon-laym taʼmli gazli ichimlik. Banka." },
  { id: "sprite500", name: "Sprite Zero 500 ml", price: 0, cat: "ichimlik", unit: "dona", kr: "스프라이트 제로 500ml", img: "/d_sprite500.webp", tint: "#e6f4e8", desc: "Shakarsiz, kaloriyasiz gazli ichimlik. 500 ml shisha." },
  { id: "clicku", name: "Seoul Milk Click U kofe", price: 0, cat: "ichimlik", unit: "dona", kr: "서울우유 클릭유 커피 200mL", img: "/d_clicku.webp", tint: "#f1e6d6", desc: "Seoul Milk sutli kofe ichimligi, qutichada. 200 ml, kofeinli." },
  { id: "cokezero", name: "Coca-Cola Zero (kofeinsiz)", price: 0, cat: "ichimlik", unit: "dona", kr: "코카콜라 제로 제로카페인", img: "/d_cokezero.webp", tint: "#f8e2dc", desc: "Shakarsiz va kofeinsiz Coca-Cola. Kechqurun ham bemalol ichish mumkin. Shisha." },
];
const CATS = ["pishiriq", "tort", "salat", "kolbasa", "ichimlik"];
const UNITS = ["dona", "quti", "kg", "litr", "porsiya"];
const TINTS = ["#ffe3e6", "#f4e6dc", "#e9f4dc", "#fff0d8", "#f6ece2", "#fbe9d4", "#efe8f8", "#e3f1f6"];
const IMG_TYPES = ["image/webp", "image/jpeg", "image/png"];
const MAX_IMGS = 4;
const DELIVERY = 4000; // pochta (yetkazib berish) puli, majburiy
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
    for (const col of ["stock INTEGER", "cat TEXT", "unit TEXT", "kr TEXT", "descr TEXT", "tint TEXT", "img TEXT", "deleted INTEGER DEFAULT 0", "imgs TEXT", "likes INTEGER DEFAULT 0", "sale INTEGER", "sale_until INTEGER", "descr_ko TEXT", "descr_ru TEXT", "descr_en TEXT"])
      try { this.sql.exec(`ALTER TABLE products ADD COLUMN ${col}`); } catch {}
    this.sql.exec(`CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, type TEXT, data BLOB, updated INTEGER)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS receipts (id TEXT PRIMARY KEY, type TEXT, data BLOB, created INTEGER, order_id INTEGER)`);
    try { this.sql.exec(`ALTER TABLE orders ADD COLUMN receipt TEXT`); } catch {}
    try { this.sql.exec(`ALTER TABLE orders ADD COLUMN delivery INTEGER DEFAULT 0`); } catch {}
    for (const col of ["gift INTEGER DEFAULT 0", "gift_msg TEXT", "pickup_at TEXT", "shop TEXT"]) try { this.sql.exec(`ALTER TABLE orders ADD COLUMN ${col}`); } catch {}
    this.sql.exec(`CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER UNIQUE, name TEXT,
      rating INTEGER, text TEXT, img TEXT, items TEXT, created INTEGER, hidden INTEGER DEFAULT 0)`);
    this.sql.exec(`DELETE FROM products WHERE id = 'mix'`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)`);
    this.once = (key, fn) => { if (!this.sql.exec(`SELECT 1 FROM meta WHERE k = ?`, key).toArray().length) { fn(); this.sql.exec(`INSERT INTO meta (k, v) VALUES (?, '1')`, key); } };
    SEED.forEach((p, i) => {
      this.sql.exec(`INSERT OR IGNORE INTO products (id, name, price, available, sort) VALUES (?, ?, ?, 1, ?)`, p.id, p.name, p.price, i);
      this.sql.exec(`UPDATE products SET cat = ?, unit = ?, kr = ?, descr = ?, tint = ?, img = ? WHERE id = ? AND cat IS NULL`,
        p.cat, p.unit, p.kr, p.desc, p.tint, p.img, p.id);
    });
    // bir martalik: ichimliklarga vaqtincha 1,500 won (keyin admin paneldan o'zgartiriladi)
    this.once("paxlava-imgs", () => this.sql.exec(`UPDATE products SET imgs = ? WHERE id = 'paxlava'`, JSON.stringify(["/paxlava.webp", "/paxlava2.webp", "/paxlava3.webp"])));
    // bir martalik: qutidagi pishiriqlar — asosiy rasm yopiq quti, narx, birlik
    this.once("boxes-1", () => {
      for (const [id, price, desc, add] of [
      ["rogalik", 5000, "Oilaviy retsept bilan qoʻlda tayyorlangan rogalik, shakar kukuni sepilgan. Bir qutida 4 dona.", ["/rogalik_box.webp", "/rogalik_open.webp"]],
      ["bulochka", 4000, "Yumshoq, tilla rang qobiqli bulochka. Bir qutida 4 dona.", ["/bulochka_box.webp", "/bulochka_open.webp"]],
      ["ekler", 5000, "Shakar kukuni sepilgan klassik ekler, ichi krem. Bir qutida 3 dona.", ["/ekler_box.webp", "/ekler_open.webp"]],
      ["eklerchoco", null, "Shokolad glazuri va oq shokolad chiziqlari bilan ekler. Bir qutida 3 dona.", ["/eklerchoco_box.webp", "/eklerchoco_open.webp"]],
      ]) {
        const p = this.sql.exec(`SELECT img, imgs FROM products WHERE id = ?`, id).toArray()[0];
        if (!p) continue;
        const old = this.imgsOf(p).filter((u) => !add.includes(u));
        const list = [...add, ...old].slice(0, MAX_IMGS);
        this.sql.exec(`UPDATE products SET imgs = ?, img = ?, unit = 'quti', descr = ? WHERE id = ?`, JSON.stringify(list), list[0], desc, id);
        if (price) this.sql.exec(`UPDATE products SET price = ? WHERE id = ?`, price, id);
      }
    });
    // bir martalik: taʼriflarning koreyscha va ruscha tarjimasi (taʼrif hali asl holida boʻlsa)
    this.once("desc-i18n-1", () => SEED.forEach((p) => {
      const tr = DESC_I18N[p.id];
      if (tr) this.sql.exec(`UPDATE products SET descr_ko = ?, descr_ru = ? WHERE id = ? AND descr = ?`, tr[0], tr[1], p.id, p.desc);
    }));
    // bir martalik: oreshkalarga plastik qadoqdagi rasm — 2-rasm boʻlib
    this.once("oreshka-pack-1", () => {
      for (const id of ["qulupnay", "shokolad", "pistachio", "klassik"]) {
        const p = this.sql.exec(`SELECT img, imgs FROM products WHERE id = ?`, id).toArray()[0];
        if (!p) continue;
        const add = `/o_${id}_pack.webp`, list = this.imgsOf(p).filter((u) => u !== add);
        list.splice(1, 0, add);
        this.sql.exec(`UPDATE products SET imgs = ?, img = ? WHERE id = ?`, JSON.stringify(list.slice(0, MAX_IMGS)), list[0], id);
      }
    });
    this.once("desc-en-1", () => SEED.forEach((p) => {
      if (DESC_EN[p.id]) this.sql.exec(`UPDATE products SET descr_en = ? WHERE id = ? AND descr = ?`, DESC_EN[p.id], p.id, p.desc);
    }));
    this.once("rulet-price-1", () => this.sql.exec(`UPDATE products SET price = 4900, name = 'Andijon rulet (milliy taʼm)' WHERE id = 'rulet'`));
    this.once("rulet-1", () => this.sql.exec(`UPDATE products SET imgs = ?, descr_ko = ?, descr_ru = ?, descr_en = ? WHERE id = 'rulet'`,
      JSON.stringify(["/rulet.webp", "/rulet2.webp"]), DESC_I18N.rulet[0], DESC_I18N.rulet[1], DESC_EN.rulet));
    this.once("drinks-1500", () => this.sql.exec(`UPDATE products SET price = 1500 WHERE cat = 'ichimlik' AND price = 0`));
  }
  imgsOf(p) { try { const a = JSON.parse(p.imgs || "null"); if (Array.isArray(a)) return a; } catch {} return p.img ? [p.img] : []; }
  ratings() {
    const r = {};
    for (const v of this.sql.exec(`SELECT rating, items FROM reviews WHERE IFNULL(hidden, 0) = 0`).toArray())
      for (const id of JSON.parse(v.items || "[]")) { const x = r[id] || (r[id] = { s: 0, n: 0 }); x.s += v.rating; x.n++; }
    return r;
  }
  alsoBought() { // qaysi mahsulotlar birga olinadi
    const pair = {};
    for (const o of this.sql.exec(`SELECT items FROM orders WHERE status != 'cancelled' ORDER BY id DESC LIMIT 400`).toArray()) {
      const ids = [...new Set(JSON.parse(o.items).map((i) => i.id))];
      for (const a of ids) for (const b of ids) if (a !== b) { const m = pair[a] || (pair[a] = {}); m[b] = (m[b] || 0) + 1; }
    }
    const out = {};
    for (const a in pair) out[a] = Object.entries(pair[a]).sort((x, y) => y[1] - x[1]).slice(0, 4).map((x) => x[0]);
    return out;
  }
  products(all) {
    const now = Date.now(), rt = this.ratings();
    return this.sql.exec(`SELECT * FROM products ${all ? "" : "WHERE IFNULL(deleted, 0) = 0"} ORDER BY sort`).toArray()
      .map((p) => ({ id: p.id, name: p.name, price: p.price, available: !!p.available, stock: p.stock ?? null,
        rating: rt[p.id] ? Math.round(rt[p.id].s / rt[p.id].n * 10) / 10 : null, reviews: rt[p.id] ? rt[p.id].n : 0,
        saleUntil: p.sale_until || null, saleSet: p.sale || null,
        cat: p.cat || "pishiriq", unit: p.unit || "dona", kr: p.kr || "", desc: p.descr || "", descKo: p.descr_ko || "", descRu: p.descr_ru || "", descEn: p.descr_en || "", tint: p.tint || "#fbeadb",
        imgs: this.imgsOf(p), img: this.imgsOf(p)[0] || "", likes: p.likes || 0,
        sale: p.sale > 0 && p.sale < p.price && (!p.sale_until || p.sale_until > now) ? p.sale : null }));
  }
  one(id) { return this.products().find((p) => p.id === id) || null; }
  createProduct(d) {
    const id = "p" + Date.now().toString(36);
    const sort = (this.sql.exec(`SELECT MAX(sort) AS m FROM products`).one().m ?? 0) + 1;
    const n = this.sql.exec(`SELECT COUNT(*) AS c FROM products`).one().c;
    this.sql.exec(`INSERT INTO products (id, name, price, available, sort, cat, unit, kr, descr, tint, img, deleted) VALUES (?, ?, 0, 1, ?, 'pishiriq', 'dona', '', '', ?, '', 0)`,
      id, "Yangi mahsulot", sort, TINTS[n % TINTS.length]);
    return this.updateProduct(id, d);
  }
  like(id, on) {
    const r = this.sql.exec(`UPDATE products SET likes = MAX(IFNULL(likes, 0) + ?, 0) WHERE id = ? AND IFNULL(deleted, 0) = 0`, on ? 1 : -1, id).rowsWritten;
    return r ? this.sql.exec(`SELECT likes FROM products WHERE id = ?`, id).one().likes : null;
  }
  deleteProduct(id) {
    const p = this.one(id);
    const r = this.sql.exec(`UPDATE products SET deleted = 1, available = 0 WHERE id = ?`, id).rowsWritten;
    if (p) for (const u of p.imgs) this.dropBlob(u);
    return r > 0;
  }
  saveImgs(id, list) { this.sql.exec(`UPDATE products SET imgs = ?, img = ? WHERE id = ?`, JSON.stringify(list), list[0] || "", id); }
  dropBlob(url) { const m = String(url).match(/^\/img\/([a-z0-9]+)/); if (m) this.sql.exec(`DELETE FROM images WHERE id = ?`, m[1]); }
  addImage(id, type, data) {
    const p = this.one(id);
    if (!p) return null;
    if (p.imgs.length >= MAX_IMGS) return { error: "max" };
    const key = id + "x" + Date.now().toString(36);
    this.sql.exec(`INSERT OR REPLACE INTO images (id, type, data, updated) VALUES (?, ?, ?, ?)`, key, type, data, Date.now());
    this.saveImgs(id, [...p.imgs, `/img/${key}`]);
    return this.one(id);
  }
  removeImage(id, url) {
    const p = this.one(id);
    if (!p || !p.imgs.includes(url)) return null;
    this.dropBlob(url);
    this.saveImgs(id, p.imgs.filter((u) => u !== url));
    return this.one(id);
  }
  image(id) {
    const r = this.sql.exec(`SELECT type, data FROM images WHERE id = ?`, id).toArray()[0];
    return r ? { type: r.type, data: r.data } : null;
  }
  updateProduct(id, patch) {
    const cur = this.sql.exec(`SELECT * FROM products WHERE id = ? AND IFNULL(deleted, 0) = 0`, id).toArray()[0];
    if (!cur) return null;
    const txt = (k, max) => (typeof patch[k] === "string" ? clean(patch[k], max) : null);
    const name = txt("name", 60) || cur.name, kr = txt("kr", 60) ?? cur.kr, descr = txt("desc", 400) ?? cur.descr,
      dko = txt("descKo", 400) ?? cur.descr_ko, dru = txt("descRu", 400) ?? cur.descr_ru, den = txt("descEn", 400) ?? cur.descr_en;
    const cat = CATS.includes(patch.cat) ? patch.cat : cur.cat, unit = UNITS.includes(patch.unit) ? patch.unit : cur.unit;
    if (Array.isArray(patch.imgs)) { // faqat tartibni o'zgartirish
      const have = this.imgsOf(cur), want = patch.imgs.map(String);
      if (want.length === have.length && want.every((u) => have.includes(u))) this.saveImgs(id, want);
    }
    this.sql.exec(`UPDATE products SET name = ?, kr = ?, descr = ?, descr_ko = ?, descr_ru = ?, descr_en = ?, cat = ?, unit = ? WHERE id = ?`, name, kr, descr, dko, dru, den, cat, unit, id);
    const price = Number.isInteger(patch.price) && patch.price >= 0 && patch.price < 1e7 ? patch.price : cur.price;
    const available = typeof patch.available === "boolean" ? (patch.available ? 1 : 0) : cur.available;
    let sale = cur.sale ?? null;
    if ("sale" in patch) sale = patch.sale === null || patch.sale === 0 ? null : Number.isInteger(patch.sale) && patch.sale > 0 && patch.sale < 1e7 ? patch.sale : sale;
    let until = cur.sale_until ?? null;
    if ("saleUntil" in patch) until = Number.isInteger(patch.saleUntil) && patch.saleUntil > 0 ? patch.saleUntil : null;
    if (!sale) until = null;
    this.sql.exec(`UPDATE products SET sale = ?, sale_until = ? WHERE id = ?`, sale, until, id);
    let stock = cur.stock ?? null;
    if ("stock" in patch) stock = patch.stock === null ? null : Number.isInteger(patch.stock) && patch.stock >= 0 && patch.stock < 1e6 ? patch.stock : stock;
    this.sql.exec(`UPDATE products SET price = ?, available = ?, stock = ? WHERE id = ?`, price, available, stock, id);
    return this.one(id);
  }
  createOrder(o) {
    const byId = Object.fromEntries(this.products().map((p) => [p.id, p]));
    const unavailable = o.items.filter((i) => !byId[i.id] || !byId[i.id].available || !(byId[i.id].price > 0)).map((i) => i.id);
    if (unavailable.length) return { error: "unavailable", ids: unavailable };
    const short = o.items.filter((i) => byId[i.id].stock !== null && i.qty > byId[i.id].stock)
      .map((i) => ({ id: i.id, left: byId[i.id].stock }));
    if (short.length) return { error: "stock", items: short };
    const items = o.items.map((i) => ({ id: i.id, name: byId[i.id].name, qty: i.qty, price: byId[i.id].sale || byId[i.id].price,
      ...(byId[i.id].sale ? { was: byId[i.id].price } : {}) }));
    if (!o.shop) {
      const rc = this.sql.exec(`SELECT id FROM receipts WHERE id = ? AND order_id IS NULL`, o.receipt).toArray()[0];
      if (!rc) return { error: "receipt" };
    }
    const del = o.pickupAt || o.shop ? 0 : DELIVERY;
    const total = items.reduce((a, i) => a + i.price * i.qty, 0) + del;
    const created = Date.now();
    const id = this.sql.exec(
      `INSERT INTO orders (created, name, phone, address, note, items, total, status, receipt, delivery, gift, gift_msg, pickup_at, shop) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?, ?, ?, ?) RETURNING id`,
      created, o.name, o.phone, o.address, o.note, JSON.stringify(items), total, o.shop ? null : o.receipt, del, o.gift ? 1 : 0, o.giftMsg || null, o.pickupAt || null,
      o.shop ? JSON.stringify(o.shop) : null).one().id;
    if (!o.shop) this.sql.exec(`UPDATE receipts SET order_id = ? WHERE id = ?`, id, o.receipt);
    for (const i of items) this.sql.exec(`UPDATE products SET stock = MAX(stock - ?, 0) WHERE id = ? AND stock IS NOT NULL`, i.qty, i.id);
    return { id, created, items, total, delivery: del };
  }
  addReceipt(type, data) {
    // eski, buyurtmaga bog'lanmagan cheklarni tozalash (1 kundan eski)
    this.sql.exec(`DELETE FROM receipts WHERE order_id IS NULL AND created < ?`, Date.now() - 86400000);
    const b = new Uint8Array(16); crypto.getRandomValues(b);
    const id = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
    this.sql.exec(`INSERT INTO receipts (id, type, data, created) VALUES (?, ?, ?, ?)`, id, type, data, Date.now());
    return id;
  }
  receipt(id) {
    const r = this.sql.exec(`SELECT type, data FROM receipts WHERE id = ?`, id).toArray()[0];
    return r ? { type: r.type, data: r.data } : null;
  }
  ordersByPhone(digits) {
    const done = new Set(this.sql.exec(`SELECT order_id FROM reviews`).toArray().map((r) => r.order_id));
    return this.sql.exec(`SELECT id, created, phone, items, total, status FROM orders ORDER BY id DESC LIMIT 2000`).toArray()
      .filter((r) => String(r.phone).replace(/\D/g, "") === digits).slice(0, 10)
      .map((r) => ({ id: r.id, created: r.created, total: r.total, status: r.status, reviewed: done.has(r.id),
        items: JSON.parse(r.items).map((i) => ({ id: i.id, name: i.name, qty: i.qty })) }));
  }
  addReviewImage(type, data) {
    const b = new Uint8Array(10); crypto.getRandomValues(b);
    const key = "rv" + [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
    this.sql.exec(`INSERT INTO images (id, type, data, updated) VALUES (?, ?, ?, ?)`, key, type, data, Date.now());
    return `/img/${key}`;
  }
  canReview(orderId, phone) {
    const o = this.sql.exec(`SELECT phone, status FROM orders WHERE id = ?`, orderId).toArray()[0];
    return !!o && o.status === "done" && String(o.phone).replace(/\D/g, "") === phone && !this.sql.exec(`SELECT 1 FROM reviews WHERE order_id = ?`, orderId).toArray().length;
  }
  addReview(d) {
    const o = this.sql.exec(`SELECT id, name, phone, items, status FROM orders WHERE id = ?`, d.orderId).toArray()[0];
    if (!o || String(o.phone).replace(/\D/g, "") !== d.phone) return { error: "order" };
    if (o.status !== "done") return { error: "status" };
    if (this.sql.exec(`SELECT 1 FROM reviews WHERE order_id = ?`, o.id).toArray().length) return { error: "exists" };
    const ids = [...new Set(JSON.parse(o.items).map((i) => i.id))];
    const first = String(o.name || "").trim().split(/\s+/)[0].slice(0, 20);
    this.sql.exec(`INSERT INTO reviews (order_id, name, rating, text, img, items, created) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      o.id, first, d.rating, d.text, d.img || null, JSON.stringify(ids), Date.now());
    return { ok: true };
  }
  reviews(productId, all) {
    return this.sql.exec(`SELECT * FROM reviews ${all ? "" : "WHERE IFNULL(hidden, 0) = 0"} ORDER BY id DESC LIMIT 300`).toArray()
      .map((r) => ({ id: r.id, orderId: r.order_id, name: r.name, rating: r.rating, text: r.text, img: r.img, created: r.created,
        items: JSON.parse(r.items || "[]"), hidden: !!r.hidden }))
      .filter((r) => !productId || r.items.includes(productId)).slice(0, all ? 300 : 30)
      .map((r) => (all ? r : { name: r.name, rating: r.rating, text: r.text, img: r.img, created: r.created }));
  }
  setReview(id, hidden) { return this.sql.exec(`UPDATE reviews SET hidden = ? WHERE id = ?`, hidden ? 1 : 0, id).rowsWritten > 0; }
  deleteReview(id) {
    const r = this.sql.exec(`SELECT img FROM reviews WHERE id = ?`, id).toArray()[0];
    if (!r) return false;
    if (r.img) this.dropBlob(r.img);
    this.sql.exec(`DELETE FROM reviews WHERE id = ?`, id);
    return true;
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

async function telegram(env, text, photo) {
  if (!env.BOT_TOKEN || !env.CHAT_ID) return false;
  try {
    if (photo && text.length <= 1000) {
      const fd = new FormData();
      fd.append("chat_id", env.CHAT_ID); fd.append("caption", text); fd.append("parse_mode", "HTML");
      fd.append("photo", new Blob([photo.data], { type: photo.type }), "chek." + (photo.type.split("/")[1] || "jpg"));
      const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendPhoto`, { method: "POST", body: fd });
      if (r.ok) return true;
    }
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text, parse_mode: "HTML" }),
    });
    return r.ok;
  } catch { return false; }
}

function pickupLabel(v) {
  const [d, tm] = v.split(" "), dt = new Date(d + "T00:00:00Z");
  const wd = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"][dt.getUTCDay()];
  const mo = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"][dt.getUTCMonth()];
  return `${dt.getUTCDate()}-${mo} (${wd}), ${tm}`;
}
async function order(request, env, store, ctx) {
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: "bad request" }, 400); }
  const o = {
    name: clean(d.name, 60), phone: clean(d.phone, 20), address: clean(d.address, 200), note: clean(d.note, 300), receipt: clean(d.receipt, 40),
    gift: d.gift === true, giftMsg: d.gift === true ? clean(d.giftMsg, 300) : "",
    shop: d.shop === true && clean(d.shopName, 80) && clean(d.shopCity, 60) ? { name: clean(d.shopName, 80), city: clean(d.shopCity, 60) } : null,
    pickupAt: d.pickup !== true ? "" : d.pickup === true && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(String(d.pickupAt || "")) ? String(d.pickupAt) : "",
    items: (Array.isArray(d.items) ? d.items : []).slice(0, 10)
      .map((i) => ({ id: clean(i.id, 20), qty: Math.max(0, Math.min(99, parseInt(i.qty, 10) || 0)) }))
      .filter((i) => i.qty > 0),
  };
  if (d.pickup === true && !o.pickupAt) return json({ ok: false, error: "pickup" }, 400);
  if (d.shop === true && !o.shop) return json({ ok: false, error: "shop" }, 400);
  if (o.shop) { o.pickupAt = ""; o.gift = false; o.address = `🏪 ${o.shop.name}, ${o.shop.city}`; }
  if (o.pickupAt) o.address = "🏠 Oʻzi olib ketadi";
  if (!o.name || !/^[0-9+\-\s()]{7,20}$/.test(o.phone) || o.address.length < 5) return json({ ok: false, error: "name/phone/address" }, 400);
  if (!o.items.length) return json({ ok: false, error: "empty" }, 400);
  if (!o.shop && !/^[0-9a-f]{32}$/.test(o.receipt)) return json({ ok: false, error: "receipt" }, 400);
  const r = await store.createOrder(o);
  if (r.error) return json({ ok: false, ...r }, 409);
  const text =
    `<b>Yangi buyurtma #${r.id} — DM Bakery</b>\n` +
    `Ism: ${esc(o.name)}\nTelefon: ${esc(o.phone)}\n` +
    (o.shop ? `🏪 <b>DOʻKON BUYURTMASI</b>\nDoʻkon: <b>${esc(o.shop.name)}</b>\nShahar: <b>${esc(o.shop.city)}</b>\n` : o.pickupAt ? `🏠 <b>UYDAN OLIB KETADI</b>\n🕒 Vaqti: <b>${esc(pickupLabel(o.pickupAt))}</b>\n` : `Manzil: ${esc(o.address)}\n`) +
    (o.note ? `Izoh: ${esc(o.note)}\n` : "") +
    (o.gift ? `🎁 <b>SOVGʻA</b> — chiroyli qadoqlang${o.giftMsg ? `\nKartochkaga: «${esc(o.giftMsg)}»` : ""}\n` : "") + `\n` +
    r.items.map((i) => `• ${esc(i.name)} × ${i.qty} = ${won(i.price * i.qty)}`).join("\n") +
    (r.delivery ? `\n• Pochta (yetkazib berish) = ${won(r.delivery)}` : "") +
    `\n\n<b>Jami: ${won(r.total)}</b>\n` + (o.shop ? `💬 Toʻlov va yetkazib berish doʻkon bilan kelishiladi` : `✅ Toʻlov cheki ilova qilingan`);
  const photo = o.shop ? null : await store.receipt(o.receipt);
  ctx.waitUntil(telegram(env, text, photo));
  return json({ ok: true, id: r.id, total: r.total });
}

async function admin(request, env, store, path) {
  if (!env.ADMIN_PASSWORD) return json({ ok: false, error: "ADMIN_PASSWORD sozlanmagan" }, 503);
  const key = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!key || !(await sameSecret(key, env.ADMIN_PASSWORD))) return json({ ok: false, error: "unauthorized" }, 401);
  const m = request.method;
  if (path === "/api/admin/ping") return json({ ok: true });
  if (path === "/api/admin/orders" && m === "GET") return json({ ok: true, orders: await store.orders(new URL(request.url).searchParams.get("status")) });
  if (path === "/api/admin/reviews" && m === "GET") return json({ ok: true, reviews: await store.reviews(null, true) });
  const rv = path.match(/^\/api\/admin\/reviews\/(\d+)$/);
  if (rv && m === "DELETE") return (await store.deleteReview(Number(rv[1]))) ? json({ ok: true }) : json({ ok: false }, 404);
  if (rv && m === "POST") {
    const d = await request.json().catch(() => ({}));
    return (await store.setReview(Number(rv[1]), d.hidden === true)) ? json({ ok: true }) : json({ ok: false }, 404);
  }
  if (path === "/api/admin/products" && m === "GET") return json({ ok: true, products: await store.products() });
  if (path === "/api/admin/products" && m === "POST") {
    const d = await request.json().catch(() => ({}));
    return json({ ok: true, product: await store.createProduct(d) });
  }
  let im = path.match(/^\/api\/admin\/products\/([a-z0-9]+)\/image$/);
  if (im && m === "DELETE") {
    const d = await request.json().catch(() => ({}));
    const p = await store.removeImage(im[1], String(d.url || ""));
    return p ? json({ ok: true, product: p }) : json({ ok: false }, 404);
  }
  if (im && m === "POST") {
    const type = (request.headers.get("content-type") || "").split(";")[0];
    if (!IMG_TYPES.includes(type)) return json({ ok: false, error: "rasm turi" }, 415);
    const buf = await request.arrayBuffer();
    if (!buf.byteLength || buf.byteLength > 1500000) return json({ ok: false, error: "rasm hajmi" }, 413);
    const p = await store.addImage(im[1], type, buf);
    if (p && p.error) return json({ ok: false, error: "rasmlar soni" }, 409);
    return p ? json({ ok: true, product: p }) : json({ ok: false }, 404);
  }
  const rm = path.match(/^\/api\/admin\/receipt\/([0-9a-f]{32})$/);
  if (rm && m === "GET") {
    const r = await store.receipt(rm[1]);
    return r ? new Response(r.data, { headers: { "content-type": r.type, "cache-control": "private, max-age=3600" } }) : json({ ok: false }, 404);
  }
  let mm = path.match(/^\/api\/admin\/orders\/(\d+)$/);
  if (mm && m === "POST") {
    const d = await request.json().catch(() => ({}));
    return (await store.setStatus(Number(mm[1]), d.status)) ? json({ ok: true }) : json({ ok: false }, 400);
  }
  mm = path.match(/^\/api\/admin\/products\/([a-z0-9]+)$/);
  if (mm && m === "DELETE") return (await store.deleteProduct(mm[1])) ? json({ ok: true }) : json({ ok: false }, 404);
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
    const ip = p.match(/^\/img\/([a-z0-9]+)$/);
    if (ip && request.method === "GET") {
      const img = await env.STORE.get(env.STORE.idFromName("main")).image(ip[1]);
      return img ? new Response(img.data, { headers: { "content-type": img.type, "cache-control": "public, max-age=31536000, immutable" } })
        : new Response("not found", { status: 404 });
    }
    if (p.startsWith("/api/")) {
      const store = env.STORE.get(env.STORE.idFromName("main"));
      if (p === "/api/products" && request.method === "GET")
        return json({ ok: true, products: await store.products(), delivery: DELIVERY, also: await store.alsoBought(), now: Date.now() });
      if (p === "/api/reviews" && request.method === "GET")
        return json({ ok: true, reviews: await store.reviews(clean(url.searchParams.get("product"), 20)) });
      if (p === "/api/review-image" && request.method === "POST") {
        const type = (request.headers.get("content-type") || "").split(";")[0];
        if (!IMG_TYPES.includes(type)) return json({ ok: false, error: "rasm turi" }, 415);
        const oid = parseInt(url.searchParams.get("order"), 10) || 0, ph = String(url.searchParams.get("phone") || "").replace(/\D/g, "");
        if (!(await store.canReview(oid, ph))) return json({ ok: false, error: "order" }, 403);
        const buf = await request.arrayBuffer();
        if (!buf.byteLength || buf.byteLength > 1500000) return json({ ok: false, error: "rasm hajmi" }, 413);
        return json({ ok: true, url: await store.addReviewImage(type, buf) });
      }
      if (p === "/api/review" && request.method === "POST") {
        const d = await request.json().catch(() => ({}));
        const r = {
          orderId: parseInt(d.orderId, 10) || 0, phone: String(d.phone || "").replace(/\D/g, ""),
          rating: Math.max(1, Math.min(5, parseInt(d.rating, 10) || 0)), text: clean(d.text, 500),
          img: /^\/img\/rv[0-9a-f]{20}$/.test(String(d.img || "")) ? d.img : null,
        };
        if (!r.orderId || r.phone.length < 9) return json({ ok: false, error: "order" }, 400);
        const res = await store.addReview(r);
        return res.ok ? json({ ok: true }) : json({ ok: false, error: res.error }, 409);
      }
      if (p === "/api/my-orders" && request.method === "GET") {
        const digits = (url.searchParams.get("phone") || "").replace(/\D/g, "");
        if (digits.length < 9 || digits.length > 15) return json({ ok: false, error: "phone" }, 400);
        return json({ ok: true, orders: await store.ordersByPhone(digits) });
      }
      if (p === "/api/like" && request.method === "POST") {
        const d = await request.json().catch(() => ({}));
        const n = await store.like(clean(d.id, 20), d.on !== false);
        return n === null ? json({ ok: false }, 404) : json({ ok: true, likes: n });
      }
      if (p === "/api/receipt" && request.method === "POST") {
        const type = (request.headers.get("content-type") || "").split(";")[0];
        if (!IMG_TYPES.includes(type)) return json({ ok: false, error: "rasm turi" }, 415);
        const buf = await request.arrayBuffer();
        if (!buf.byteLength || buf.byteLength > 1500000) return json({ ok: false, error: "rasm hajmi" }, 413);
        return json({ ok: true, id: await store.addReceipt(type, buf) });
      }
      if (p === "/api/order") return request.method === "POST" ? order(request, env, store, ctx) : json({ ok: false }, 405);
      if (p.startsWith("/api/admin/")) return admin(request, env, store, p);
      return json({ ok: false, error: "not found" }, 404);
    }
    const res = await env.ASSETS.fetch(request);
    const ct = res.headers.get("content-type") || "";
    if (!/text\/html|javascript/.test(ct)) return res;
    const h = new Headers(res.headers); h.set("cache-control", "no-cache"); // telefon har doim yangi versiyani olsin
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  },
};
