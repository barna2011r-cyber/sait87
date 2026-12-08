/* =====================================================================
   LAVÉRA — ПАНЕЛЬ НАЛАШТУВАННЯ МАГАЗИНУ
   УСІ ПОЗНАЧКИ "✏️ ЗМІНИ ТУТ" МОЖНА РЕДАГУВАТИ.

   ВАЖЛИВО:
   - Не видаляй лапки " " навколо тексту.
   - Не видаляй коми між полями.
   - Для додавання товару скопіюй увесь блок одного товару та зміни дані.
   - Фото клади в папку images.
   ===================================================================== */

/* ======================== 1. НАЗВА ТА КОНТАКТИ ====================== */
const STORE = {
  name: "LAVÉRA", // ✏️ ЗМІНИ ТУТ НАЗВУ МАГАЗИНУ (вона показується у шапці сайту)

  email: "hello@example.com", // ✏️ ЗМІНИ ТУТ EMAIL МАГАЗИНУ
  phone: "+44 7000 000000", // ✏️ ЗМІНИ ТУТ НОМЕР ТЕЛЕФОНУ

  telegram: "https://t.me/your_username", // ✏️ ВСТАВ СВОЄ ПОСИЛАННЯ НА TELEGRAM
  instagram: "https://instagram.com/your_account", // ✏️ ВСТАВ СВОЄ ПОСИЛАННЯ НА INSTAGRAM
  facebook: "https://facebook.com/your_page", // ✏️ ВСТАВ СВОЄ ПОСИЛАННЯ НА FACEBOOK

  gbpToUah: 54, // ✏️ ЗМІНИ КУРС: скільки гривень показувати за 1 фунт
  defaultCurrency: "GBP" // Початкова валюта: GBP = фунти; UAH = гривні
};

/* ======================== 2. ТОВАРИ МАГАЗИНУ =========================
   ЯК ДОДАТИ ФОТО:
   1) Для кожного товару поклади окремі фото в папку images.
   2) У масиві images вкажи 3 або більше шляхів до фото ЦЬОГО товару.
   3) Не використовуй однакові файли для різних товарів, якщо це різні товари.
   4) Назви файлів мають точно збігатися з назвами у масиві images.

   ДОЗВОЛЕНІ КАТЕГОРІЇ:
   bags        = сумочки
   backpacks   = рюкзаки
   wallets     = гаманці
   accessories = аксесуари

   Ціну вказуй у фунтах у priceGBP. Сайт перерахує її у гривні
   за курсом gbpToUah вище.
   ===================================================================== */
const DEFAULT_PRODUCTS = [
  {
    id: "bag-01", // ✏️ УНІКАЛЬНИЙ ID ТОВАРУ — не повторюй в інших товарах
    name: {
      uk: "Сумочка Amélie", // ✏️ НАЗВА ТОВАРУ УКРАЇНСЬКОЮ
      en: "Amélie handbag" // ✏️ НАЗВА ТОВАРУ АНГЛІЙСЬКОЮ
    },
    category: "bags", // ✏️ КАТЕГОРІЯ: bags / backpacks / wallets / accessories
    priceGBP: 32.00, // ✏️ ЦІНА У ФУНТАХ
    description: {
      uk: "Елегантна сумочка для щоденних образів. Лаконічний силует легко поєднується з повсякденним одягом, а компактний формат допомагає тримати найважливіші речі під рукою.", // ✏️ ОПИС УКРАЇНСЬКОЮ
      en: "An elegant everyday handbag with a clean design and practical size." // ✏️ ОПИС АНГЛІЙСЬКОЮ
    },
    image: "images/bag-01-1.jpg",
    images: ["images/bag-01-1.jpg", "images/bag-01-2.jpg", "images/bag-01-3.jpg"], // 📸 3 ОКРЕМІ ФОТО ЦЬОГО ТОВАРУ
    features: ["Для щоденного використання", "Компактний формат", "Лаконічний дизайн"],
    badge: { uk: "Бестселер", en: "Bestseller" } // ✏️ МІТКА НА ТОВАРІ; цей рядок можна видалити
  },
  {
    id: "bag-02",
    name: { uk: "Сумочка Rosé", en: "Rosé handbag" },
    category: "bags",
    priceGBP: 38.00,
    description: {
      uk: "Стильна сумочка, яка стане ніжним акцентом у повсякденному образі. Підійде для прогулянок, зустрічей і моментів, коли хочеться взяти із собою лише необхідне.",
      en: "A soft statement piece for everyday outings and special moments."
    },
    image: "images/bag-02-1.jpg",
    images: ["images/bag-02-1.jpg", "images/bag-02-2.jpg", "images/bag-02-3.jpg"], // 📸 3 ОКРЕМІ ФОТО ЦЬОГО ТОВАРУ
    features: ["Для прогулянок і зустрічей", "Легко поєднувати з одягом", "Компактний формат"]
  },
  {
    id: "bag-03",
    name: { uk: "Кросбоді Luna", en: "Luna crossbody" },
    category: "bags",
    priceGBP: 29.50,
    description: {
      uk: "Компактна сумочка через плече з регульованим ремінцем. Зручний формат залишає руки вільними та пасує до прогулянок і щоденних справ.",
      en: "A compact style with an adjustable strap."
    },
    image: "images/bag-03-1.jpg",
    images: ["images/bag-03-1.jpg", "images/bag-03-2.jpg", "images/bag-03-3.jpg"], // 📸 3 ОКРЕМІ ФОТО ЦЬОГО ТОВАРУ
    features: ["Регульований ремінець", "Формат через плече", "Для щоденних справ"]
  },
  {
    id: "back-01",
    name: { uk: "Рюкзак Daily", en: "Daily backpack" },
    category: "backpacks",
    priceGBP: 42.00,
    description: {
      uk: "Практичний рюкзак для насиченого дня. Його можна брати на навчання, роботу або в короткі поїздки, поєднуючи комфорт із лаконічним стилем.",
      en: "A practical backpack for study, work and travel."
    },
    image: "images/backpack-01-1.jpg",
    images: ["images/backpack-01-1.jpg", "images/backpack-01-2.jpg", "images/backpack-01-3.jpg"], // 📸 3 ОКРЕМІ ФОТО ЦЬОГО ТОВАРУ
    features: ["Для навчання та поїздок", "Практичний формат", "На кожен день"]
  },
  {
    id: "wallet-01",
    name: { uk: "Гаманець Mini", en: "Mini wallet" },
    category: "wallets",
    priceGBP: 16.00,
    description: {
      uk: "Компактний гаманець для зберігання найнеобхіднішого. Зручний варіант, коли хочеться мати важливі дрібниці в одному місці.",
      en: "A small wallet for your essentials."
    },
    image: "images/wallet-01-1.jpg",
    images: ["images/wallet-01-1.jpg", "images/wallet-01-2.jpg", "images/wallet-01-3.jpg"], // 📸 3 ОКРЕМІ ФОТО ЦЬОГО ТОВАРУ
    features: ["Компактний розмір", "Для найнеобхіднішого", "Зручний щоденний аксесуар"]
  },
  {
    id: "acc-01",
    name: { uk: "Брелок Pearl", en: "Pearl bag charm" },
    category: "accessories",
    priceGBP: 9.00,
    description: {
      uk: "Невеликий декоративний аксесуар, який допоможе додати сумочці індивідуальності. Гарно доповнить повсякденний образ або стане маленьким подарунком.",
      en: "A sweet accessory to personalise your handbag."
    },
    image: "images/accessory-01-1.jpg",
    images: ["images/accessory-01-1.jpg", "images/accessory-01-2.jpg", "images/accessory-01-3.jpg"], // 📸 3 ОКРЕМІ ФОТО ЦЬОГО ТОВАРУ
    features: ["Декоративний аксесуар", "Для сумочок", "Ідея для невеликого подарунка"]
  }

  // ➕ ЩОБ ДОДАТИ ЩЕ ТОВАР:
  // Постав кому після попереднього товару, скопіюй блок вище,
  // встав сюди перед закривальним ]; і зміни id, назву, категорію,
  // ціну, опис та image.
];

// Товари з адмінпанелі зберігаються локально в цьому браузері.
// Міграція старих товарів: якщо раніше було лише одне фото, додаємо
// три окремі фото-шляхи з DEFAULT_PRODUCTS для цього самого товару.
const SAVED_PRODUCTS = JSON.parse(localStorage.getItem('lavera_products') || 'null');
let PRODUCTS = Array.isArray(SAVED_PRODUCTS)
  ? SAVED_PRODUCTS.map(p => {
      const original = DEFAULT_PRODUCTS.find(d => d.id === p.id);
      return { ...p, images: Array.isArray(p.images) && p.images.length ? p.images : (original ? original.images : (p.image ? [p.image] : [])) };
    })
  : DEFAULT_PRODUCTS;

/* ======================== 3. ВІДГУКИ НА ГОЛОВНІЙ ==================== */
const REVIEWS = [
  {
    name: "Анна", // ✏️ ІМ'Я ПОКУПЦЯ
    text: {
      uk: "Дуже гарна сумочка, виглядає ніжно й акуратно. Дякую!", // ✏️ ВІДГУК УКРАЇНСЬКОЮ
      en: "Such a lovely bag, delicate and beautifully finished. Thank you!" // ✏️ ВІДГУК АНГЛІЙСЬКОЮ
    },
    rating: 5 // ✏️ ОЦІНКА ВІД 1 ДО 5
  },
  {
    name: "Софія",
    text: {
      uk: "Швидко знайшла саме те, що шукала. Зручний сайт!",
      en: "Found exactly what I wanted. The website is easy to use!"
    },
    rating: 5
  },
  {
    name: "Марія",
    text: {
      uk: "Класний дизайн і гарний вибір аксесуарів.",
      en: "Lovely design and a great choice of accessories."
    },
    rating: 5
  }
];

/* ПІДКАЗКА: щоб змінити кольори та шрифти — відкрий style.css.
   Щоб змінити тексти сторінок або меню — відкрий app.js та HTML-файли.
   Не вводь справжні паролі у демо-форму: це не захищена реєстрація. */
