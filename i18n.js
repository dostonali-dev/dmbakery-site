// DM Bakery — 3 til: oʻzbek (asosiy), 한국어, русский
(function () {
  const D = [
    ["DM Bakery — xush kelibsiz", "DM Bakery에 오신 것을 환영해요", "Добро пожаловать в DM Bakery", "Welcome to DM Bakery"],
    ["Yangi, mazali", "갓 구운, 맛있는", "Свежая, вкусная", "Fresh, tasty"],
    ["va halol", "할랄 베이커리", "и халяльная", "and halal"],
    ["Oilaviy retsept bilan, har biri qoʻlda tayyorlanadi", "가족 레시피로 하나하나 손으로 만들어요", "По семейному рецепту, каждая — ручной работы", "Family recipe, each one handmade"],
    ["Oreshkadan", "오레시카부터", "От орешков", "From oreshki"],
    ["tortgacha", "케이크까지", "до тортов", "to cakes"],
    ["Pishiriqlar, tortlar, salatlar va ichimliklar — bir joyda", "빵·케이크·샐러드·음료를 한곳에서", "Выпечка, торты, салаты и напитки — в одном месте", "Pastries, cakes, salads and drinks — all in one place"],
    ["Buyurtma bering —", "주문하세요 —", "Закажите —", "Place an order —"],
    ["biz yetkazamiz", "배송해 드려요", "мы доставим", "we deliver"],
    ["Bir necha bosish — va buyurtmangiz bizda", "몇 번의 터치로 주문 완료", "Пара касаний — и заказ у нас", "A few taps — and your order is with us"],
    ["Oʻtkazish", "건너뛰기", "Пропустить", "Skip"],
    ["Keyingi", "다음", "Далее", "Next"],
    ["Boshlash", "시작하기", "Начать", "Start"],
    ["Halal · Oilaviy bakery", "할랄 · 가족 베이커리", "Халяль · Семейная пекарня", "Halal · Family bakery"],
    ["Halal · Oilaviy retsept", "할랄 · 가족 레시피", "Халяль · Семейный рецепт", "Halal · Family recipe"],
    ["Sevimlilar", "찜 목록", "Избранное", "Favourites"],
    ["Mening buyurtmalarim", "내 주문", "Мои заказы", "My orders"],
    ["Savatcha", "장바구니", "Корзина", "Cart"],
    ["Bugun nima tatib koʻramiz?", "오늘은 무엇을 맛볼까요?", "Что попробуем сегодня?", "What shall we taste today?"],
    ["Oreshka, rogalik, bulochka, ekler va vafli trubochka — oilaviy retsept bilan, qoʻlda tayyorlangan.", "오레시카, 로갈릭, 번, 에클레어, 웨이퍼 롤 — 가족 레시피로 손수 만들었어요.", "Орешки, рогалики, булочки, эклеры и вафельные трубочки — по семейному рецепту, ручная работа.", "Oreshki, rogaliki, buns, éclairs and wafer rolls — family recipe, made by hand."],
    ["Menyuni koʻrish", "메뉴 보기", "Смотреть меню", "See the menu"],
    ["Mahsulotni koʻrish", "상품 보기", "Смотреть товар", "View product"],
    ["Kunning taklifi", "오늘의 특가", "Предложение дня", "Deal of the day"],
    ["Tugashiga", "종료까지", "До конца", "Ends in"],
    ["Chegirma tugashiga:", "할인 종료까지:", "До конца скидки:", "Sale ends in:"],
    ["Mahsulot qidiring…", "상품 검색…", "Поиск товара…", "Search products…"],
    ["Qidirish", "검색", "Поиск", "Search"],
    ["Kategoriyalar", "카테고리", "Категории", "Categories"],
    ["Mahsulotlar", "상품", "Товары", "Products"],
    ["Barchasi", "전체", "Все", "All"],
    ["Pishiriqlar", "빵·과자", "Выпечка", "Pastries"],
    ["Tortlar", "케이크", "Торты", "Cakes"],
    ["Salatlar", "샐러드", "Салаты", "Salads"],
    ["Kolbasalar", "소시지", "Колбасы", "Sausages"],
    ["Ichimliklar", "음료", "Напитки", "Drinks"],
    ["Nega DM Bakery?", "왜 DM Bakery일까요?", "Почему DM Bakery?", "Why DM Bakery?"],
    ["Halal", "할랄", "Халяль", "Halal"],
    ["ishonch va halollik", "믿을 수 있는 할랄", "доверие и честность", "trust and honesty"],
    ["Oilaviy", "가족", "Семейная", "Family"],
    ["oʻz retseptimiz", "우리만의 레시피", "свой рецепт", "our own recipe"],
    ["Qoʻlda", "수제", "Вручную", "Handmade"],
    ["har biri qoʻlda tayyorlanadi", "하나하나 손으로", "каждая вручную", "each one made by hand"],
    ["Har kuni", "매일", "Каждый день", "Every day"],
    ["yangi pishiriqlar", "갓 구운 빵", "свежая выпечка", "fresh pastries"],
    ["Savollar boʻlsa, qoʻngʻiroq qiling", "문의는 전화 주세요", "Вопросы? Звоните", "Questions? Give us a call"],
    ["Orqaga", "뒤로", "Назад", "Back"],
    ["Taʼrif:", "설명:", "Описание:", "Description:"],
    ["Savatchaga", "장바구니 담기", "В корзину", "Add to cart"],
    ["Hozircha tugagan", "품절", "Нет в наличии", "Sold out"],
    ["Tez orada", "곧 출시", "Скоро", "Coming soon"],
    ["Narxi tez orada eʼlon qilinadi", "가격은 곧 공개돼요", "Цена скоро появится", "Price coming soon"],
    ["Ulashish", "공유", "Поделиться", "Share"],
    ["Havola", "링크", "Ссылка", "Link"],
    ["Havola nusxalandi", "링크가 복사됐어요", "Ссылка скопирована", "Link copied"],
    ["Sharhlar", "리뷰", "Отзывы", "Reviews"],
    ["Mijoz", "고객", "Клиент", "Customer"],
    ["Hali sharh yoʻq. Birinchi boʻlib baho qoldiring — buyurtma yetkazilgach, «Mening buyurtmalarim» sahifasida.", "아직 리뷰가 없어요. 배송 완료 후 「내 주문」에서 첫 리뷰를 남겨 주세요.", "Отзывов пока нет. Оставьте первый — после доставки, на странице «Мои заказы».", "No reviews yet. Be the first — after delivery, on the “My orders” page."],
    ["Sizga yoqishi mumkin", "이런 상품은 어때요?", "Вам может понравиться", "You may also like"],
    ["Sevimlilarim", "내 찜 목록", "Моё избранное", "My favourites"],
    ["Yoqqan mahsulotlaringiz shu yerda saqlanadi.", "♡ 누른 상품이 여기에 저장돼요.", "Здесь хранятся понравившиеся товары.", "Products you like are saved here."],
    ["Buyurtma bergan telefon raqamingizni kiriting — holatini shu yerda kuzatasiz.", "주문할 때 쓴 전화번호를 입력하면 주문 상태를 볼 수 있어요.", "Введите номер телефона, указанный в заказе, — здесь видно его статус.", "Enter the phone number you ordered with — track your order here."],
    ["Telefon raqami", "전화번호", "Номер телефона", "Phone number"],
    ["Koʻrish", "조회", "Показать", "Show"],
    ["Yopish", "닫기", "Закрыть", "Close"],
    ["Bularni ham olishadi", "함께 많이 사요", "С этим также берут", "Often bought together"],
    ["Qoʻshish", "추가", "Добавить", "Add"],
    ["🚚 Pochta (yetkazib berish)", "🚚 배송비", "🚚 Доставка", "🚚 Delivery"],
    ["Jami", "합계", "Итого", "Total"],
    ["Jami:", "합계:", "Итого:", "Total:"],
    ["Ismingiz", "이름", "Ваше имя", "Your name"],
    ["Telefon raqamingiz", "전화번호", "Ваш телефон", "Your phone number"],
    ["Yetkazib berish manzili", "배송 주소", "Адрес доставки", "Delivery address"],
    ["Koʻcha yoki bino nomini qidiring", "도로명 또는 건물명 검색", "Найдите улицу или здание", "Search street or building"],
    ["Batafsil: dong / ho, qavat (masalan 101동 1203호)", "상세주소: 동/호수 (예: 101동 1203호)", "Подробно: дон / хо, этаж (напр. 101동 1203호)", "Details: dong / ho, floor (e.g. 101동 1203호)"],
    ["Batafsil manzil", "상세주소", "Подробный адрес", "Detailed address"],
    ["Manzilni qoʻlda yozing", "주소를 직접 입력하세요", "Введите адрес вручную", "Type the address manually"],
    ["Manzil", "주소", "Адрес", "Address"],
    ["Qidiruv ishlamayaptimi? Qoʻlda yozing", "검색이 안 되나요? 직접 입력", "Поиск не работает? Введите вручную", "Search not working? Type it manually"],
    ["Manzilni qidiruv orqali tanlash", "주소 검색으로 선택", "Выбрать адрес через поиск", "Choose address via search"],
    ["Maʼlumotlarimni shu qurilmada eslab qol", "이 기기에 내 정보 저장", "Запомнить мои данные на этом устройстве", "Remember my details on this device"],
    ["Sovgʻa sifatida yuborish", "선물로 보내기", "Отправить как подарок", "Send as a gift"],
    ["Chiroyli qadoqlaymiz va kartochka qoʻshamiz", "예쁘게 포장하고 카드를 넣어 드려요", "Красиво упакуем и добавим открытку", "We'll wrap it nicely and add a card"],
    ["Kartochkaga tabrik soʻzi", "카드에 쓸 메시지", "Текст поздравления на открытке", "Message for the card"],
    ["Tugʻilgan kuningiz bilan, aziz onajon!", "생일 축하해요, 사랑하는 엄마!", "С днём рождения, дорогая мама!", "Happy birthday, dear mom!"],
    ["Izoh", "요청사항", "Комментарий", "Note"],
    ["(ixtiyoriy)", "(선택)", "(необязательно)", "(optional)"],
    ["Qulay vaqt, eshik kodi…", "편한 시간, 공동현관 비밀번호…", "Удобное время, код домофона…", "Convenient time, door code…"],
    ["Toʻlov", "결제", "Оплата", "Payment"],
    ["Buyurtma berishdan oldin summani shu hisobga oʻtkazing va toʻlov chekining rasmini yuklang.", "주문 전에 아래 계좌로 입금하고 이체 확인 화면을 올려 주세요.", "Перед заказом переведите сумму на этот счёт и загрузите фото чека.", "Before ordering, transfer the amount to this account and upload a photo of the receipt."],
    ["Bank", "은행", "Банк", "Bank"],
    ["Hisob raqami", "계좌번호", "Номер счёта", "Account number"],
    ["Nusxalash", "복사", "Копировать", "Copy"],
    ["Qabul qiluvchi", "예금주", "Получатель", "Recipient"],
    ["Toʻlov chekini yuklash", "이체 확인 화면 올리기", "Загрузить чек оплаты", "Upload payment receipt"],
    ["Skrinshot yoki rasm", "스크린샷 또는 사진", "Скриншот или фото", "Screenshot or photo"],
    ["✓ Chek yuklandi — almashtirish uchun bosing", "✓ 업로드 완료 — 누르면 변경", "✓ Чек загружен — нажмите, чтобы заменить", "✓ Receipt uploaded — tap to replace"],
    ["Chekni yuborish va buyurtma berish", "주문하기", "Отправить чек и заказать", "Send receipt and place order"],
    ["Yuborilmoqda…", "보내는 중…", "Отправка…", "Sending…"],
    ["Onlayn yuborib boʻlmadi.", "온라인 주문을 보내지 못했어요.", "Не удалось отправить онлайн.", "Couldn't send online."],
    ["Matnni nusxalab, 010-3943-2233 raqamiga yuboring.", "내용을 복사해 010-3943-2233으로 보내 주세요.", "Скопируйте текст и отправьте на 010-3943-2233.", "Copy the text and send it to 010-3943-2233."],
    ["Matnni nusxalash", "내용 복사", "Скопировать текст", "Copy text"],
    ["Tayyor", "완료", "Готово", "Done"],
    ["Buyurtma berish", "주문하기", "Оформить заказ", "Place order"],
    ["Rahmat! Yana kelib turing", "감사합니다! 또 오세요", "Спасибо! Приходите ещё", "Thank you! Come again"],
    ["Xayr!", "안녕히 가세요!", "До встречи!", "Bye!"],
    ["Buyurtmamni kuzatish", "내 주문 보기", "Отследить заказ", "Track my order"],
    ["Savatcha boʻsh", "장바구니가 비어 있어요", "Корзина пуста", "Your cart is empty"],
    ["Hech narsa topilmadi.", "검색 결과가 없어요.", "Ничего не найдено.", "Nothing found."],
    ["Qabul qilindi", "접수됨", "Принят", "Received"],
    ["Tayyorlanmoqda", "준비 중", "Готовится", "Preparing"],
    ["Yetkazildi", "배송 완료", "Доставлен", "Delivered"],
    ["Bekor qilindi", "취소됨", "Отменён", "Cancelled"],
    ["Qayta buyurtma", "다시 주문", "Повторить заказ", "Order again"],
    ["Baho qoldirish", "리뷰 쓰기", "Оставить отзыв", "Leave a review"],
    ["Baho", "별점", "Оценка", "Rating"],
    ["Sharhingiz uchun rahmat!", "리뷰 감사합니다!", "Спасибо за отзыв!", "Thanks for your review!"],
    ["Taʼmi, yetkazib berish qanday boʻldi?", "맛과 배송은 어땠나요?", "Как вкус и доставка?", "How were the taste and delivery?"],
    ["Rasm qoʻshish (ixtiyoriy)", "사진 추가 (선택)", "Добавить фото (необязательно)", "Add a photo (optional)"],
    ["Yuborish", "보내기", "Отправить", "Send"],
    ["Yulduzchani tanlang.", "별점을 선택해 주세요.", "Выберите оценку.", "Choose a star rating."],
    ["Rahmat! Sharhingiz qoʻshildi", "감사합니다! 리뷰가 등록됐어요", "Спасибо! Отзыв добавлен", "Thank you! Your review was added"],
    ["Bu buyurtmaga sharh allaqachon qoldirilgan.", "이 주문에는 이미 리뷰가 있어요.", "К этому заказу уже есть отзыв.", "This order already has a review."],
    ["Sharhni yuborib boʻlmadi.", "리뷰를 보내지 못했어요.", "Не удалось отправить отзыв.", "Couldn't send the review."],
    ["Serverga ulanib boʻlmadi.", "서버에 연결할 수 없어요.", "Нет связи с сервером.", "Can't reach the server."],
    ["Serverga ulanib boʻlmadi. Keyinroq urinib koʻring.", "서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.", "Нет связи с сервером. Попробуйте позже.", "Can't reach the server. Please try later."],
    ["Bu rasmni ochib boʻlmadi", "이 사진을 열 수 없어요", "Не удалось открыть фото", "Couldn't open this photo"],
    ["Bu rasmni ochib boʻlmadi, boshqasini tanlang", "이 사진을 열 수 없어요. 다른 사진을 골라 주세요", "Не удалось открыть фото, выберите другое", "Couldn't open this photo, choose another"],
    ["Tugagan:", "품절:", "Нет в наличии:", "Sold out:"],
    ["Bu mahsulotlar allaqachon savatchada", "이미 장바구니에 있어요", "Эти товары уже в корзине", "These items are already in the cart"],
    ["Yuklanmoqda…", "불러오는 중…", "Загрузка…", "Loading…"],
    ["Telefon raqamini toʻgʻri yozing.", "전화번호를 정확히 입력해 주세요.", "Введите правильный номер.", "Enter a valid phone number."],
    ["Telefon raqamingizni kiriting.", "전화번호를 입력해 주세요.", "Введите номер телефона.", "Enter your phone number."],
    ["Bu raqam bilan buyurtma topilmadi.", "이 번호로 된 주문이 없어요.", "Заказов с этим номером нет.", "No orders found for this number."],
    ["Ismingizni yozing.", "이름을 입력해 주세요.", "Введите имя.", "Enter your name."],
    ["Telefon raqamini toʻgʻri yozing, masalan 010-1234-5678.", "전화번호를 정확히 입력해 주세요 (예: 010-1234-5678).", "Введите правильный номер, напр. 010-1234-5678.", "Enter a valid phone number, e.g. 010-1234-5678."],
    ["Yetkazib berish manzilini yozing.", "배송 주소를 입력해 주세요.", "Введите адрес доставки.", "Enter the delivery address."],
    ["Manzilni qidiruv orqali tanlang.", "주소 검색으로 주소를 선택해 주세요.", "Выберите адрес через поиск.", "Choose the address via search."],
    ["Batafsil manzilni yozing: dong / ho yoki xonadon.", "상세주소(동/호수)를 입력해 주세요.", "Введите подробный адрес: дон / хо или квартира.", "Enter the detailed address: dong / ho or apartment."],
    ["Toʻlov chekining rasmini yuklang — usiz buyurtma qabul qilinmaydi.", "이체 확인 사진을 올려 주세요 — 없으면 주문이 접수되지 않아요.", "Загрузите фото чека — без него заказ не принимается.", "Upload a photo of the payment receipt — orders without it aren't accepted."],
    ["Chekni qayta yuklang va yana yuboring.", "확인 사진을 다시 올리고 보내 주세요.", "Загрузите чек заново и отправьте.", "Upload the receipt again and resend."],
    ["Manzil qidiruvi yuklanmadi — qoʻlda yozing", "주소 검색을 불러오지 못했어요 — 직접 입력해 주세요", "Поиск адреса не загрузился — введите вручную", "Address search didn't load — type it manually"],
    ["Buyurtma matni nusxalandi", "주문 내용이 복사됐어요", "Текст заказа скопирован", "Order text copied"],
    ["Matnni belgilab, qoʻlda nusxalang", "내용을 길게 눌러 복사해 주세요", "Выделите текст и скопируйте вручную", "Select the text and copy it manually"],
    ["Mahsulotlarimiz sizni sogʻinib qoladi! Buyurtma matnini 010-3943-2233 ga yuborishni unutmang.", "또 만나요! 주문 내용을 010-3943-2233으로 꼭 보내 주세요.", "Наша выпечка будет скучать! Не забудьте отправить текст заказа на 010-3943-2233.", "Our pastries will miss you! Don't forget to send the order text to 010-3943-2233."],
    ["Yangi", "신선", "Свежее", "Fresh"],
    ["har kuni", "매일", "каждый день", "every day"],
    ["Sovuq", "차갑게", "Холодным", "Best served"],
    ["ichish yaxshi", "마시면 좋아요", "вкуснее", "cold"],
    ["Sovuqda", "냉장", "В холоде", "Keep"],
    ["butun batoncha", "통 한 줄", "целый батон", "whole stick"],
    ["dona", "개", "шт", "pcs"],
    ["quti", "박스", "кор.", "box"],
    ["Hammasi", "전체", "Все", "All"],
    ["Olib tashlash", "삭제", "Удалить", "Remove"],
    ["Mahsulotlar soni", "상품 수", "Товары", "Products"],
    ["Qabul qilish usuli", "수령 방법", "Способ получения", "Receiving method"],
    ["Yetkazib berish", "배송", "Доставка", "Delivery"],
    ["Uyingizdan olaman", "직접 픽업", "Заберу сам", "I'll pick it up"],
    ["Qachon olib ketasiz?", "언제 픽업하시나요?", "Когда заберёте?", "When will you pick up?"],
    ["Olib ketish vaqti", "픽업 시간", "Время самовывоза", "Pickup time"],
    ["📍 Manzilni buyurtmadan keyin sizga yuboramiz. Olib ketishda pochta puli olinmaydi.", "📍 주문 후 픽업 주소를 보내 드려요. 픽업은 배송비가 없어요.", "📍 Адрес пришлём после заказа. При самовывозе доставка бесплатна.", "📍 We'll send you the address after you order. No delivery fee for pickup."],
    ["Bugun", "오늘", "Сегодня", "Today"],
    ["Ertaga", "내일", "Завтра", "Tomorrow"],
    ["Indinga", "모레", "Послезавтра", "Day after"],
    ["Vaqtni tanlang", "시간 선택", "Выберите время", "Choose a time"],
    ["Olib ketish vaqtini tanlang.", "픽업 시간을 선택해 주세요.", "Выберите время самовывоза.", "Choose a pickup time."],
    ["Bepul", "무료", "Бесплатно", "Free"],
    ["🏠 Oʻzingiz olib ketasiz", "🏠 직접 픽업", "🏠 Самовывоз", "🏠 You pick it up"],
    ["1 qutida", "1박스", "в 1 коробке", "in 1 box"],
    ["mahsulot", "제품", "продукт", "product"],
    ["tayyorlanadi", "수제", "ручная работа", "made"],
    ["tayyor qadoq", "완제품 포장", "готовая упаковка", "ready packaging"],
    ["Original", "정품", "Оригинал", "Original"],
    ["qadoqda", "포장", "в упаковке", "packaging"],
    ["saqlang", "보관", "хранить", "refrigerated"],
    ["narxi", "가격", "цена", "price"],
    ["kg", "kg", "кг", "kg"],
    ["litr", "L", "л", "L"],
    ["porsiya", "인분", "порция", "serving"],
    ["Asosiy menyu", "메인 메뉴", "Главное меню", "Main menu"],
    ["Bosh sahifa", "홈", "Главная", "Home"],
    ["Profil", "내 정보", "Профиль", "Profile"],
    ["Mehmon", "게스트", "Гость", "Guest"],
    ["Buyurtma berganingizda maʼlumotlaringiz shu yerda saqlanadi", "주문하면 내 정보가 여기에 저장돼요", "После заказа ваши данные сохранятся здесь", "Your details will be saved here once you order"],
    ["Holatini kuzatish, qayta buyurtma, sharh", "배송 조회 · 재주문 · 리뷰", "Статус, повтор заказа, отзыв", "Track status, reorder, review"],
    ["Yoqqan mahsulotlaringiz", "찜한 상품", "Понравившиеся товары", "Products you like"],
    ["Maʼlumotlarim", "내 정보", "Мои данные", "My details"],
    ["Ism, telefon va manzil", "이름, 전화번호, 주소", "Имя, телефон и адрес", "Name, phone and address"],
    ["Maʼlumotlarimni oʻchirish", "내 정보 삭제", "Удалить мои данные", "Delete my details"],
    ["Manzil birinchi buyurtmada saqlanadi.", "주소는 첫 주문 때 저장돼요.", "Адрес сохранится при первом заказе.", "The address is saved with your first order."],
    ["Til", "언어", "Язык", "Language"],
    ["Sayt tili", "사이트 언어", "Язык сайта", "Site language"],
    ["Bogʻlanish", "문의하기", "Связаться", "Contact us"],
    ["Saqlash", "저장", "Сохранить", "Save"],
    ["Saqlandi", "저장됐어요", "Сохранено", "Saved"],
    ["Oʻchirildi", "삭제됐어요", "Удалено", "Deleted"],
    ["Saqlangan maʼlumotlaringiz shu qurilmadan oʻchirilsinmi?", "이 기기에 저장된 정보를 삭제할까요?", "Удалить сохранённые данные с этого устройства?", "Delete the details saved on this device?"],
    ["SALE", "SALE", "SALE", "SALE"],
  ];
  const LANGS = ["uz", "ko", "ru", "en"];
  let lang = "uz";
  try { lang = localStorage.getItem("dmlang") || ""; } catch (e) {}
  if (!LANGS.includes(lang)) { const n = (navigator.language || "").slice(0, 2); lang = n === "ko" ? "ko" : n === "ru" ? "ru" : n === "en" ? "en" : "uz"; }
  const i = LANGS.indexOf(lang), M = new Map(), BACK = new Map();
  for (const r of D) { M.set(r[0], r[i]); if (i) BACK.set(r[i], r[0]); }
  window.LANG = lang;
  // oʻzgaruvchili qoliplar: "4 dona", "1 quti", "Faqat 3 ta qoldi"
  const PAT = [
    [/^(\d+) dona$/, (n) => [`${n}개`, `${n} шт.`, `${n} pcs`]],
    [/^(\d+) quti$/, (n) => [`${n}박스`, `${n} кор.`, `${n} box`]],
    [/^(\d+) (kg|porsiya)$/, (n, u) => u === "kg" ? [`${n}kg`, `${n} кг`, `${n} kg`] : [`${n}인분`, `${n} порц.`, `${n} serving`]],
    [/^Faqat (\d+) ta qoldi$/, (n) => [`${n}개 남음`, `Осталось ${n} шт.`, `Only ${n} left`]],
  ];
  const tx = (s) => {
    if (!i) return null;
    if (M.has(s)) return M.get(s);
    for (const [re, f] of PAT) { const m = s.match(re); if (m) return f(...m.slice(1))[i - 1]; }
    return null;
  };
  window.t = (s) => tx(s) ?? s;
  window.tr = window.t;
  const L = (ko, ru, en, uz) => [uz, ko, ru, en][i];
  window.tf = { // jumlalar ichida oʻzgaruvchi bor
    added: (q, u, n) => lang === "ko" ? `「${n}」 ${q}${t(u)} 담았어요` : lang === "ru" ? `«${n}» ${q} ${t(u)} — в корзине` : lang === "en" ? `Added ${q} ${t(u)} of “${n}” to cart` : `Savatchaga ${q} ${u} «${n}» qoʻshildi`,
    left: (n, q) => lang === "ko" ? `죄송해요, 「${n}」은(는) ${q}개만 남았어요` : lang === "ru" ? `Извините, «${n}» осталось только ${q}` : lang === "en" ? `Sorry, only ${q} of “${n}” left` : `Kechirasiz, «${n}» faqat ${q} ta qoldi`,
    count: (n) => lang === "ko" ? `${n}개 상품` : lang === "ru" ? `${n} товаров` : lang === "en" ? `${n} products` : `${n} ta mahsulot`,
    liked: (n) => lang === "ko" ? `찜한 상품 ${n}개` : lang === "ru" ? `В избранном: ${n}` : lang === "en" ? `${n} favourite products` : `${n} ta mahsulot yoqqan`,
    inCart: (q, u) => lang === "ko" ? `장바구니 · ${q}${t(u)}` : lang === "ru" ? `В корзине · ${q} ${t(u)}` : lang === "en" ? `In cart · ${q} ${t(u)}` : `Savatda · ${q} ${u}`,
    pickDone: (id, w) => lang === "ko" ? `주문 #${id} 접수 완료! ${w}에 준비해 둘게요. 픽업 주소를 곧 보내 드려요.` : lang === "ru" ? `Заказ #${id} принят! Приготовим к ${w}. Адрес скоро пришлём.` : lang === "en" ? `Order #${id} received! We'll have it ready for ${w}. We'll send you the address soon.` : `Buyurtma #${id} qabul qilindi! ${w} ga tayyorlab qoʻyamiz. Manzilni tez orada sizga yuboramiz.`,
    days: lang === "ko" ? "일" : lang === "ru" ? "д" : lang === "en" ? "d" : "k",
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
