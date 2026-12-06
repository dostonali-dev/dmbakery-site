// DM Bakery — 3 til: oʻzbek (asosiy), 한국어, русский
(function () {
  const D = [
    ["DM Bakery — xush kelibsiz", "DM Bakery에 오신 것을 환영해요", "Добро пожаловать в DM Bakery"],
    ["Yangi, mazali", "갓 구운, 맛있는", "Свежая, вкусная"],
    ["va halol", "할랄 베이커리", "и халяльная"],
    ["Oilaviy retsept bilan, har biri qoʻlda tayyorlanadi", "가족 레시피로 하나하나 손으로 만들어요", "По семейному рецепту, каждая — ручной работы"],
    ["Oreshkadan", "오레시카부터", "От орешков"],
    ["tortgacha", "케이크까지", "до тортов"],
    ["Pishiriqlar, tortlar, salatlar va ichimliklar — bir joyda", "빵·케이크·샐러드·음료를 한곳에서", "Выпечка, торты, салаты и напитки — в одном месте"],
    ["Buyurtma bering —", "주문하세요 —", "Закажите —"],
    ["biz yetkazamiz", "배송해 드려요", "мы доставим"],
    ["Bir necha bosish — va buyurtmangiz bizda", "몇 번의 터치로 주문 완료", "Пара касаний — и заказ у нас"],
    ["Oʻtkazish", "건너뛰기", "Пропустить"],
    ["Keyingi", "다음", "Далее"],
    ["Boshlash", "시작하기", "Начать"],
    ["Halal · Oilaviy bakery", "할랄 · 가족 베이커리", "Халяль · Семейная пекарня"],
    ["Halal · Oilaviy retsept", "할랄 · 가족 레시피", "Халяль · Семейный рецепт"],
    ["Sevimlilar", "찜 목록", "Избранное"],
    ["Mening buyurtmalarim", "내 주문", "Мои заказы"],
    ["Savatcha", "장바구니", "Корзина"],
    ["Bugun nima tatib koʻramiz?", "오늘은 무엇을 맛볼까요?", "Что попробуем сегодня?"],
    ["Oreshka, rogalik, bulochka, ekler va vafli trubochka — oilaviy retsept bilan, qoʻlda tayyorlangan.", "오레시카, 로갈릭, 번, 에클레어, 웨이퍼 롤 — 가족 레시피로 손수 만들었어요.", "Орешки, рогалики, булочки, эклеры и вафельные трубочки — по семейному рецепту, ручная работа."],
    ["Menyuni koʻrish", "메뉴 보기", "Смотреть меню"],
    ["Mahsulotni koʻrish", "상품 보기", "Смотреть товар"],
    ["Kunning taklifi", "오늘의 특가", "Предложение дня"],
    ["Tugashiga", "종료까지", "До конца"],
    ["Chegirma tugashiga:", "할인 종료까지:", "До конца скидки:"],
    ["Mahsulot qidiring…", "상품 검색…", "Поиск товара…"],
    ["Qidirish", "검색", "Поиск"],
    ["Kategoriyalar", "카테고리", "Категории"],
    ["Mahsulotlar", "상품", "Товары"],
    ["Barchasi", "전체", "Все"],
    ["Pishiriqlar", "빵·과자", "Выпечка"],
    ["Tortlar", "케이크", "Торты"],
    ["Salatlar", "샐러드", "Салаты"],
    ["Kolbasalar", "소시지", "Колбасы"],
    ["Ichimliklar", "음료", "Напитки"],
    ["Nega DM Bakery?", "왜 DM Bakery일까요?", "Почему DM Bakery?"],
    ["Halal", "할랄", "Халяль"],
    ["ishonch va halollik", "믿을 수 있는 할랄", "доверие и честность"],
    ["Oilaviy", "가족", "Семейная"],
    ["oʻz retseptimiz", "우리만의 레시피", "свой рецепт"],
    ["Qoʻlda", "수제", "Вручную"],
    ["har biri qoʻlda tayyorlanadi", "하나하나 손으로", "каждая вручную"],
    ["Har kuni", "매일", "Каждый день"],
    ["yangi pishiriqlar", "갓 구운 빵", "свежая выпечка"],
    ["Savollar boʻlsa, qoʻngʻiroq qiling", "문의는 전화 주세요", "Вопросы? Звоните"],
    ["Orqaga", "뒤로", "Назад"],
    ["Taʼrif:", "설명:", "Описание:"],
    ["Savatchaga", "장바구니 담기", "В корзину"],
    ["Hozircha tugagan", "품절", "Нет в наличии"],
    ["Tez orada", "곧 출시", "Скоро"],
    ["Narxi tez orada eʼlon qilinadi", "가격은 곧 공개돼요", "Цена скоро появится"],
    ["Ulashish", "공유", "Поделиться"],
    ["Havola", "링크", "Ссылка"],
    ["Havola nusxalandi", "링크가 복사됐어요", "Ссылка скопирована"],
    ["Sharhlar", "리뷰", "Отзывы"],
    ["Mijoz", "고객", "Клиент"],
    ["Hali sharh yoʻq. Birinchi boʻlib baho qoldiring — buyurtma yetkazilgach, «Mening buyurtmalarim» sahifasida.", "아직 리뷰가 없어요. 배송 완료 후 「내 주문」에서 첫 리뷰를 남겨 주세요.", "Отзывов пока нет. Оставьте первый — после доставки, на странице «Мои заказы»."],
    ["Sizga yoqishi mumkin", "이런 상품은 어때요?", "Вам может понравиться"],
    ["Sevimlilarim", "내 찜 목록", "Моё избранное"],
    ["Yoqqan mahsulotlaringiz shu yerda saqlanadi.", "♡ 누른 상품이 여기에 저장돼요.", "Здесь хранятся понравившиеся товары."],
    ["Buyurtma bergan telefon raqamingizni kiriting — holatini shu yerda kuzatasiz.", "주문할 때 쓴 전화번호를 입력하면 주문 상태를 볼 수 있어요.", "Введите номер телефона, указанный в заказе, — здесь видно его статус."],
    ["Telefon raqami", "전화번호", "Номер телефона"],
    ["Koʻrish", "조회", "Показать"],
    ["Yopish", "닫기", "Закрыть"],
    ["Bularni ham olishadi", "함께 많이 사요", "С этим также берут"],
    ["Qoʻshish", "추가", "Добавить"],
    ["🚚 Pochta (yetkazib berish)", "🚚 배송비", "🚚 Доставка"],
    ["Jami", "합계", "Итого"],
    ["Jami:", "합계:", "Итого:"],
    ["Ismingiz", "이름", "Ваше имя"],
    ["Telefon raqamingiz", "전화번호", "Ваш телефон"],
    ["Yetkazib berish manzili", "배송 주소", "Адрес доставки"],
    ["Koʻcha yoki bino nomini qidiring", "도로명 또는 건물명 검색", "Найдите улицу или здание"],
    ["Batafsil: dong / ho, qavat (masalan 101동 1203호)", "상세주소: 동/호수 (예: 101동 1203호)", "Подробно: дон / хо, этаж (напр. 101동 1203호)"],
    ["Batafsil manzil", "상세주소", "Подробный адрес"],
    ["Manzilni qoʻlda yozing", "주소를 직접 입력하세요", "Введите адрес вручную"],
    ["Manzil", "주소", "Адрес"],
    ["Qidiruv ishlamayaptimi? Qoʻlda yozing", "검색이 안 되나요? 직접 입력", "Поиск не работает? Введите вручную"],
    ["Manzilni qidiruv orqali tanlash", "주소 검색으로 선택", "Выбрать адрес через поиск"],
    ["Maʼlumotlarimni shu qurilmada eslab qol", "이 기기에 내 정보 저장", "Запомнить мои данные на этом устройстве"],
    ["Sovgʻa sifatida yuborish", "선물로 보내기", "Отправить как подарок"],
    ["Chiroyli qadoqlaymiz va kartochka qoʻshamiz", "예쁘게 포장하고 카드를 넣어 드려요", "Красиво упакуем и добавим открытку"],
    ["Kartochkaga tabrik soʻzi", "카드에 쓸 메시지", "Текст поздравления на открытке"],
    ["Tugʻilgan kuningiz bilan, aziz onajon!", "생일 축하해요, 사랑하는 엄마!", "С днём рождения, дорогая мама!"],
    ["Izoh", "요청사항", "Комментарий"],
    ["(ixtiyoriy)", "(선택)", "(необязательно)"],
    ["Qulay vaqt, eshik kodi…", "편한 시간, 공동현관 비밀번호…", "Удобное время, код домофона…"],
    ["Toʻlov", "결제", "Оплата"],
    ["Buyurtma berishdan oldin summani shu hisobga oʻtkazing va toʻlov chekining rasmini yuklang.", "주문 전에 아래 계좌로 입금하고 이체 확인 화면을 올려 주세요.", "Перед заказом переведите сумму на этот счёт и загрузите фото чека."],
    ["Bank", "은행", "Банк"],
    ["Hisob raqami", "계좌번호", "Номер счёта"],
    ["Nusxalash", "복사", "Копировать"],
    ["Qabul qiluvchi", "예금주", "Получатель"],
    ["Toʻlov chekini yuklash", "이체 확인 화면 올리기", "Загрузить чек оплаты"],
    ["Skrinshot yoki rasm", "스크린샷 또는 사진", "Скриншот или фото"],
    ["✓ Chek yuklandi — almashtirish uchun bosing", "✓ 업로드 완료 — 누르면 변경", "✓ Чек загружен — нажмите, чтобы заменить"],
    ["Chekni yuborish va buyurtma berish", "주문하기", "Отправить чек и заказать"],
    ["Yuborilmoqda…", "보내는 중…", "Отправка…"],
    ["Onlayn yuborib boʻlmadi.", "온라인 주문을 보내지 못했어요.", "Не удалось отправить онлайн."],
    ["Matnni nusxalab, 010-3943-2233 raqamiga yuboring.", "내용을 복사해 010-3943-2233으로 보내 주세요.", "Скопируйте текст и отправьте на 010-3943-2233."],
    ["Matnni nusxalash", "내용 복사", "Скопировать текст"],
    ["Tayyor", "완료", "Готово"],
    ["Buyurtma berish", "주문하기", "Оформить заказ"],
    ["Rahmat! Yana kelib turing", "감사합니다! 또 오세요", "Спасибо! Приходите ещё"],
    ["Xayr!", "안녕히 가세요!", "До встречи!"],
    ["Buyurtmamni kuzatish", "내 주문 보기", "Отследить заказ"],
    ["Savatcha boʻsh", "장바구니가 비어 있어요", "Корзина пуста"],
    ["Hech narsa topilmadi.", "검색 결과가 없어요.", "Ничего не найдено."],
    ["Qabul qilindi", "접수됨", "Принят"],
    ["Tayyorlanmoqda", "준비 중", "Готовится"],
    ["Yetkazildi", "배송 완료", "Доставлен"],
    ["Bekor qilindi", "취소됨", "Отменён"],
    ["Qayta buyurtma", "다시 주문", "Повторить заказ"],
    ["Baho qoldirish", "리뷰 쓰기", "Оставить отзыв"],
    ["Baho", "별점", "Оценка"],
    ["Sharhingiz uchun rahmat!", "리뷰 감사합니다!", "Спасибо за отзыв!"],
    ["Taʼmi, yetkazib berish qanday boʻldi?", "맛과 배송은 어땠나요?", "Как вкус и доставка?"],
    ["Rasm qoʻshish (ixtiyoriy)", "사진 추가 (선택)", "Добавить фото (необязательно)"],
    ["Yuborish", "보내기", "Отправить"],
    ["Yulduzchani tanlang.", "별점을 선택해 주세요.", "Выберите оценку."],
    ["Rahmat! Sharhingiz qoʻshildi", "감사합니다! 리뷰가 등록됐어요", "Спасибо! Отзыв добавлен"],
    ["Bu buyurtmaga sharh allaqachon qoldirilgan.", "이 주문에는 이미 리뷰가 있어요.", "К этому заказу уже есть отзыв."],
    ["Sharhni yuborib boʻlmadi.", "리뷰를 보내지 못했어요.", "Не удалось отправить отзыв."],
    ["Serverga ulanib boʻlmadi.", "서버에 연결할 수 없어요.", "Нет связи с сервером."],
    ["Serverga ulanib boʻlmadi. Keyinroq urinib koʻring.", "서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.", "Нет связи с сервером. Попробуйте позже."],
    ["Bu rasmni ochib boʻlmadi", "이 사진을 열 수 없어요", "Не удалось открыть фото"],
    ["Bu rasmni ochib boʻlmadi, boshqasini tanlang", "이 사진을 열 수 없어요. 다른 사진을 골라 주세요", "Не удалось открыть фото, выберите другое"],
    ["Tugagan:", "품절:", "Нет в наличии:"],
    ["Bu mahsulotlar allaqachon savatchada", "이미 장바구니에 있어요", "Эти товары уже в корзине"],
    ["Yuklanmoqda…", "불러오는 중…", "Загрузка…"],
    ["Telefon raqamini toʻgʻri yozing.", "전화번호를 정확히 입력해 주세요.", "Введите правильный номер."],
    ["Telefon raqamingizni kiriting.", "전화번호를 입력해 주세요.", "Введите номер телефона."],
    ["Bu raqam bilan buyurtma topilmadi.", "이 번호로 된 주문이 없어요.", "Заказов с этим номером нет."],
    ["Ismingizni yozing.", "이름을 입력해 주세요.", "Введите имя."],
    ["Telefon raqamini toʻgʻri yozing, masalan 010-1234-5678.", "전화번호를 정확히 입력해 주세요 (예: 010-1234-5678).", "Введите правильный номер, напр. 010-1234-5678."],
    ["Yetkazib berish manzilini yozing.", "배송 주소를 입력해 주세요.", "Введите адрес доставки."],
    ["Manzilni qidiruv orqali tanlang.", "주소 검색으로 주소를 선택해 주세요.", "Выберите адрес через поиск."],
    ["Batafsil manzilni yozing: dong / ho yoki xonadon.", "상세주소(동/호수)를 입력해 주세요.", "Введите подробный адрес: дон / хо или квартира."],
    ["Toʻlov chekining rasmini yuklang — usiz buyurtma qabul qilinmaydi.", "이체 확인 사진을 올려 주세요 — 없으면 주문이 접수되지 않아요.", "Загрузите фото чека — без него заказ не принимается."],
    ["Chekni qayta yuklang va yana yuboring.", "확인 사진을 다시 올리고 보내 주세요.", "Загрузите чек заново и отправьте."],
    ["Manzil qidiruvi yuklanmadi — qoʻlda yozing", "주소 검색을 불러오지 못했어요 — 직접 입력해 주세요", "Поиск адреса не загрузился — введите вручную"],
    ["Buyurtma matni nusxalandi", "주문 내용이 복사됐어요", "Текст заказа скопирован"],
    ["Matnni belgilab, qoʻlda nusxalang", "내용을 길게 눌러 복사해 주세요", "Выделите текст и скопируйте вручную"],
    ["Mahsulotlarimiz sizni sogʻinib qoladi! Buyurtma matnini 010-3943-2233 ga yuborishni unutmang.", "또 만나요! 주문 내용을 010-3943-2233으로 꼭 보내 주세요.", "Наша выпечка будет скучать! Не забудьте отправить текст заказа на 010-3943-2233."],
    ["Yangi", "신선", "Свежее"],
    ["har kuni", "매일", "каждый день"],
    ["Sovuq", "차갑게", "Холодным"],
    ["ichish yaxshi", "마시면 좋아요", "вкуснее"],
    ["Sovuqda", "냉장", "В холоде"],
    ["butun batoncha", "통 한 줄", "целый батон"],
    ["dona", "개", "шт"],
    ["quti", "박스", "кор."],
    ["Hammasi", "전체", "Все"],
    ["Olib tashlash", "삭제", "Удалить"],
    ["Mahsulotlar soni", "상품 수", "Товары"],
    ["Qabul qilish usuli", "수령 방법", "Способ получения"],
    ["Yetkazib berish", "배송", "Доставка"],
    ["Uyingizdan olaman", "직접 픽업", "Заберу сам"],
    ["Qachon olib ketasiz?", "언제 픽업하시나요?", "Когда заберёте?"],
    ["Olib ketish vaqti", "픽업 시간", "Время самовывоза"],
    ["📍 Manzilni buyurtmadan keyin sizga yuboramiz. Olib ketishda pochta puli olinmaydi.", "📍 주문 후 픽업 주소를 보내 드려요. 픽업은 배송비가 없어요.", "📍 Адрес пришлём после заказа. При самовывозе доставка бесплатна."],
    ["Bugun", "오늘", "Сегодня"],
    ["Ertaga", "내일", "Завтра"],
    ["Indinga", "모레", "Послезавтра"],
    ["Vaqtni tanlang", "시간 선택", "Выберите время"],
    ["Olib ketish vaqtini tanlang.", "픽업 시간을 선택해 주세요.", "Выберите время самовывоза."],
    ["Bepul", "무료", "Бесплатно"],
    ["🏠 Oʻzingiz olib ketasiz", "🏠 직접 픽업", "🏠 Самовывоз"],
    ["1 qutida", "1박스", "в 1 коробке"],
    ["mahsulot", "제품", "продукт"],
    ["tayyorlanadi", "수제", "ручная работа"],
    ["tayyor qadoq", "완제품 포장", "готовая упаковка"],
    ["Original", "정품", "Оригинал"],
    ["qadoqda", "포장", "в упаковке"],
    ["saqlang", "보관", "хранить"],
    ["narxi", "가격", "цена"],
    ["kg", "kg", "кг"],
    ["litr", "L", "л"],
    ["porsiya", "인분", "порция"],
    ["Asosiy menyu", "메인 메뉴", "Главное меню"],
    ["Bosh sahifa", "홈", "Главная"],
    ["Profil", "내 정보", "Профиль"],
    ["Mehmon", "게스트", "Гость"],
    ["Buyurtma berganingizda maʼlumotlaringiz shu yerda saqlanadi", "주문하면 내 정보가 여기에 저장돼요", "После заказа ваши данные сохранятся здесь"],
    ["Holatini kuzatish, qayta buyurtma, sharh", "배송 조회 · 재주문 · 리뷰", "Статус, повтор заказа, отзыв"],
    ["Yoqqan mahsulotlaringiz", "찜한 상품", "Понравившиеся товары"],
    ["Maʼlumotlarim", "내 정보", "Мои данные"],
    ["Ism, telefon va manzil", "이름, 전화번호, 주소", "Имя, телефон и адрес"],
    ["Maʼlumotlarimni oʻchirish", "내 정보 삭제", "Удалить мои данные"],
    ["Manzil birinchi buyurtmada saqlanadi.", "주소는 첫 주문 때 저장돼요.", "Адрес сохранится при первом заказе."],
    ["Til", "언어", "Язык"],
    ["Sayt tili", "사이트 언어", "Язык сайта"],
    ["Bogʻlanish", "문의하기", "Связаться"],
    ["Saqlash", "저장", "Сохранить"],
    ["Saqlandi", "저장됐어요", "Сохранено"],
    ["Oʻchirildi", "삭제됐어요", "Удалено"],
    ["Saqlangan maʼlumotlaringiz shu qurilmadan oʻchirilsinmi?", "이 기기에 저장된 정보를 삭제할까요?", "Удалить сохранённые данные с этого устройства?"],
    ["SALE", "SALE", "SALE"],
  ];
  const LANGS = ["uz", "ko", "ru"];
  let lang = "uz";
  try { lang = localStorage.getItem("dmlang") || ""; } catch (e) {}
  if (!LANGS.includes(lang)) { const n = (navigator.language || "").slice(0, 2); lang = n === "ko" ? "ko" : n === "ru" ? "ru" : "uz"; }
  const i = LANGS.indexOf(lang), M = new Map(), BACK = new Map();
  for (const r of D) { M.set(r[0], r[i]); if (i) BACK.set(r[i], r[0]); }
  window.LANG = lang;
  // oʻzgaruvchili qoliplar: "4 dona", "1 quti", "Faqat 3 ta qoldi"
  const PAT = [
    [/^(\d+) dona$/, (n) => [`${n}개`, `${n} шт.`]],
    [/^(\d+) quti$/, (n) => [`${n}박스`, `${n} кор.`]],
    [/^(\d+) (kg|porsiya)$/, (n, u) => u === "kg" ? [`${n}kg`, `${n} кг`] : [`${n}인분`, `${n} порц.`]],
    [/^Faqat (\d+) ta qoldi$/, (n) => [`${n}개 남음`, `Осталось ${n} шт.`]],
  ];
  const tx = (s) => {
    if (!i) return null;
    if (M.has(s)) return M.get(s);
    for (const [re, f] of PAT) { const m = s.match(re); if (m) return f(...m.slice(1))[i - 1]; }
    return null;
  };
  window.t = (s) => tx(s) ?? s;
  window.tr = window.t;
  window.tf = { // jumlalar ichida oʻzgaruvchi bor
    added: (q, u, n) => lang === "ko" ? `「${n}」 ${q}${t(u)} 담았어요` : lang === "ru" ? `«${n}» ${q} ${t(u)} — в корзине` : `Savatchaga ${q} ${u} «${n}» qoʻshildi`,
    left: (n, q) => lang === "ko" ? `죄송해요, 「${n}」은(는) ${q}개만 남았어요` : lang === "ru" ? `Извините, «${n}» осталось только ${q}` : `Kechirasiz, «${n}» faqat ${q} ta qoldi`,
    count: (n) => lang === "ko" ? `${n}개 상품` : lang === "ru" ? `${n} товаров` : `${n} ta mahsulot`,
    liked: (n) => lang === "ko" ? `찜한 상품 ${n}개` : lang === "ru" ? `В избранном: ${n}` : `${n} ta mahsulot yoqqan`,
    inCart: (q, u) => lang === "ko" ? `장바구니 · ${q}${t(u)}` : lang === "ru" ? `В корзине · ${q} ${t(u)}` : `Savatda · ${q} ${u}`,
    pickDone: (id, w) => lang === "ko" ? `주문 #${id} 접수 완료! ${w}에 준비해 둘게요. 픽업 주소를 곧 보내 드려요.` : lang === "ru" ? `Заказ #${id} принят! Приготовим к ${w}. Адрес скоро пришлём.` : `Buyurtma #${id} qabul qilindi! ${w} ga tayyorlab qoʻyamiz. Manzilni tez orada sizga yuboramiz.`,
    days: lang === "ko" ? "일" : lang === "ru" ? "д" : "k",
  };
  document.documentElement.lang = lang;
  if (!i) return;
  // matn tugunlarini tarjima qilish (dinamik qoʻshilganlari ham)
  const tr = (node) => {
    const raw = node.nodeValue, s = raw.replace(/\s+/g, " ").trim();
    const v = s && tx(s); if (v && v !== s) node.nodeValue = raw.replace(raw.trim(), v);
  };
  const ATTR = ["placeholder", "aria-label", "title", "alt"];
  const trEl = (el) => { for (const a of ATTR) { const v = el.getAttribute && el.getAttribute(a); if (v && M.has(v.trim())) el.setAttribute(a, M.get(v.trim())); } };
  const walk = (root) => {
    if (root.nodeType === 3) return tr(root);
    if (root.nodeType !== 1 || root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
    trEl(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? tr(n) : trEl(n);
  };
  const start = () => {
    walk(document.body);
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === "characterData") tr(m.target);
        else if (m.type === "attributes") trEl(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
