// ============ EDIT HERE ============
// Names are always in this order: [English, Albanian, Macedonian, Turkish]
// d(price, names, artKind, artColor, optionalPhotoPath)
//
// PHOTOS: put a file in /public/images/ named after the dish id (the Turkish name, lowercase, no accents,
// dashes between words), e.g. public/images/kuru-fasulye.jpg. Or set the 5th argument:
//   d(150, [...], 'stew', '#dcb98f', '/images/my-beans.jpg')
// With no photo, a drawn plate illustration is shown.

export type Lang = 0 | 1 | 2 | 3

export interface Item {
  id: string
  price: number
  names: [string, string, string, string]
  art: string
  color: string
  image?: string
}

export interface Category {
  id: string
  title: [string, string, string, string]
  items: Item[]
}

export const LANGS = [
  { code: 'en', label: 'EN' }, { code: 'sq', label: 'SQ' }, { code: 'mk', label: 'МК' }, { code: 'tr', label: 'TR' },
]

export const slug = (s: string): string =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const d = (
  price: number,
  names: [string, string, string, string],
  art: string,
  color: string,
  image?: string
): Item => ({ id: slug(names[3]), price, names, art, color, image })

export const CATS: Category[] = [
  { id: 'soups', title: ['Soups', 'Supa', 'Супи', 'Çorbalar'], items: [
    d(150, ['Lentil Soup', 'Supë me thjerrëza', 'Супа од леќа', 'Mercimek Çorbası'], 'soup', '#d98a2b'),
    d(150, ['Chicken Soup', 'Supë pule', 'Пилешка супа', 'Tavuk Çorbası'], 'soup', '#e8c46a'),
    d(190, ['Beef Soup', 'Supë viçi', 'Телешка супа', 'Dana Çorbası'], 'soup', '#b5622f'),
    d(190, ['Kelle Paça Soup', 'Supë Kelle Paça', 'Келе паче супа', 'Kelle Paça'], 'soup', '#d3b68f'),
  ] },
  { id: 'main', title: ['Main Courses', 'Pjata kryesore', 'Главни јадења', 'Ana Yemekler'], items: [
    d(250, ['Stuffed Peppers', 'Speca të mbushur', 'Полнети пиперки', 'Biber Dolma'], 'pepper', '#3f7d3a'),
    d(250, ['Yağlama', 'Yağlama', 'Јаглама', 'Yağlama'], 'stew', '#b8532c'),
    d(250, ['Turkish Mantı (Dumplings)', 'Mantı turke', 'Турски манти', 'Türk Mantısı'], 'balls', '#ead9b2'),
    d(150, ['White Bean Stew', 'Groshë e thatë', 'Грав', 'Kuru Fasulye'], 'stew', '#dcb98f'),
    d(250, ['Moussaka', 'Musaka', 'Мусака', 'Musakka Yemeği'], 'stew', '#7a3b2a'),
    d(250, ['Meatballs with Vegetables', 'Qofte me perime', 'Ќофтиња со зеленчук', 'Sebzeli Köfte Yemeği'], 'balls', '#8a4a2a'),
    d(250, ['Meatballs with Mash', 'Qofte me pure', 'Ќофтиња со пире', 'Püreli Köfte'], 'balls', '#8a4a2a'),
    d(250, ['Veal Stew', 'Yahni viçi', 'Телешка јахнија', 'Dana Yahni'], 'stew', '#9a4a2a'),
    d(250, ['Chicken Stew', 'Yahni pule', 'Пилешка јахнија', 'Tavuk Yahni'], 'stew', '#d0742f'),
    d(530, ['Veal', 'Mish viçi', 'Телешко месо', 'Dana Eti'], 'meat', '#7a3322'),
    d(450, ['Spicy Goulash', 'Gulash djegës', 'Лут гулаш', 'Acılı Gulaş'], 'stew', '#b8261a'),
    d(400, ['Beef Goulash', 'Gulash viçi', 'Телешки гулаш', 'Dana Gulaş'], 'stew', '#a8321e'),
    d(285, ['Chicken Goulash', 'Gulash pule', 'Пилешки гулаш', 'Tavuk Gulaş'], 'stew', '#c9562a'),
    d(220, ['Grilled Chicken', 'Pulë në skarë', 'Пилешко на скара', 'Tavuk Izgara'], 'chicken', '#c9772b'),
    d(285, ['Chicken Steak in White Sauce', 'Biftek pule me salcë të bardhë', 'Пилешки бифтек во бел сос', 'Beyaz Soslu Tavuk Biftek'], 'stew', '#f0e2c4'),
    d(150, ['Chicken Drumstick', 'Kofshë pule', 'Пилешки бутче', 'Batak'], 'chicken', '#b8651f'),
    d(220, ['Crispy Chicken', 'Pulë krokante', 'Крцкаво пилешко', 'Çıtır Tavuk'], 'chicken', '#e0a030'),
    d(285, ['Chicken Fingers', 'Gishta pule', 'Пилешки прсти', 'Tavuk Parmak'], 'chicken', '#e3a93a'),
    d(220, ['Chicken Sauté', 'Pulë sote', 'Пилешко соте', 'Tavuk Sote'], 'stew', '#d0742f'),
    d(220, ['Creamy Chicken', 'Pulë me krem', 'Пилешко со крем', 'Kremalı Tavuk'], 'stew', '#f0dfb8'),
    d(250, ['Kebab', 'Qebap', 'Кебап', 'Kebap'], 'meat', '#8b3a24'),
    d(400, ['Kavurma', 'Kavurma', 'Каврма', 'Kavurma'], 'meat', '#6e3220'),
    d(250, ['Liver', 'Mëlçi', 'Џигер', 'Ciğer'], 'meat', '#5a2a24'),
    d(325, ['Turkish Rolls', 'Role turke', 'Турски ролати', 'Türk Rulo'], 'wrap', '#b5532a'),
    d(250, ['Stuffed Vine Leaves (Sarma)', 'Sarma', 'Сарма', 'Sarma'], 'wrap', '#5f6b2a'),
    d(250, ['Fish', 'Peshk', 'Риба', 'Balık'], 'meat', '#a8a08c'),
  ] },
  { id: 'chig', title: ['Chig Köfte', 'Çiğ Köfte', 'Чиг кофте', 'Çiğ Köfte'], items: [
    d(190, ['Chig Köfte Portion', 'Porcion çiğ köfte', 'Чиг кофте порција', 'Çiğ Köfte Porsiyon'], 'chig', '#a8442a'),
    d(400, ['Chig Köfte 500 g', 'Çiğ köfte 500 g', 'Чиг кофте 500 г', 'Çiğ Köfte 500 g'], 'chig', '#a8442a'),
    d(650, ['Chig Köfte 1 kg', 'Çiğ köfte 1 kg', 'Чиг кофте 1 кг', 'Çiğ Köfte 1 kg'], 'chig', '#a8442a'),
    d(170, ['Chig Köfte Dürüm', 'Çiğ köfte dürüm', 'Чиг кофте дурум', 'Çiğ Köfte Dürüm'], 'wrap', '#a8442a'),
    d(180, ['Chig Köfte Sushi', 'Çiğ köfte sushi', 'Чиг кофте суши', 'Çiğ Köfte Suşi'], 'wrap', '#a8442a'),
    d(190, ['Chig Köfte Sushi with Chips', 'Çiğ köfte sushi me çips', 'Чиг кофте суши со чипс', 'Çiğ Köfte Çipsli Suşi'], 'wrap', '#a8442a'),
    d(190, ['Chig Köfte Dürüm with Chips', 'Çiğ köfte dürüm me çips', 'Чиг кофте дурум со чипс', 'Çiğ Köfte Çipsli Dürüm'], 'wrap', '#a8442a'),
  ] },
  { id: 'salads', title: ['Salads', 'Sallata', 'Салати', 'Salatalar'], items: [
    d(100, ['Mixed Salad', 'Sallatë e përzier', 'Мешана салата', 'Karışık Salata'], 'salad', '#e8892e'),
    d(100, ['Shopska Salad', 'Sallatë shope', 'Шопска салата', 'Çoban Salatası'], 'salad', '#e04a2a'),
    d(80, ['Russian Salad', 'Sallatë ruse', 'Руска салата', 'Rus Salatası'], 'dip', '#f0d8b0'),
    d(100, ['Bulgur Salad', 'Sallatë me bulgur', 'Салата од булгур', 'Bulgur Salatası'], 'dip', '#c9843a'),
    d(100, ['Greek Salad', 'Sallatë greke', 'Грчка салата', 'Yunan Salatası'], 'salad', '#c8372d'),
    d(80, ['Cacık', 'Xaxik', 'Цацик', 'Cacık'], 'dip', '#f5f0e0'),
    d(80, ['Ezme', 'Ezme', 'Езме', 'Ezme'], 'dip', '#c8372d'),
    d(80, ['Kısır', 'Kısır', 'Кисир', 'Kısır'], 'dip', '#c0602a'),
  ] },
  { id: 'accessories', title: ['Accessories', 'Shoqërues', 'Придружни', 'Yan Ürünler'], items: [
    d(100, ['Rice Pilaf', 'Pilaf orizi', 'Пилаф', 'Pilav'], 'rice', '#fbf5e6'),
    d(100, ['Mashed Potatoes', 'Pure patatesh', 'Пире од компир', 'Püre'], 'rice', '#f3e7c0'),
    d(150, ['Boiled Vegetables', 'Perime të zjera', 'Варени зеленчуци', 'Sebze Haşlama'], 'salad', '#e8892e'),
    d(100, ['Pickles', 'Turshi', 'Туршија', 'Turşu'], 'salad', '#7a9a3a'),
    d(100, ['Onions with Sumac', 'Qepë me sumak', 'Кромид со сумак', 'Sumaklı Soğan'], 'dip', '#a8286a'),
    d(100, ['Beetroot', 'Panxhar', 'Цвекло', 'Pancar'], 'dip', '#8a1f3d'),
  ] },
  { id: 'desserts', title: ['Desserts', 'Ëmbëlsira', 'Десерти', 'Tatlılar'], items: [
    d(100, ['Rice Pudding', 'Sytlash (pudding orizi)', 'Сутлијаш', 'Sütlaç'], 'cup', '#f6ecd2'),
    d(100, ['Revani', 'Revani', 'Ревани', 'Revani'], 'cake', '#e3a94a'),
    d(100, ['Pudding', 'Pudding', 'Пудинг', 'Puding'], 'cup', '#6b3a22'),
    d(100, ['Wet Cake', 'Kek i lagësht', 'Влажна торта', 'Islak Kek'], 'cake', '#6b3a22'),
    d(100, ['Trileçe', 'Trileçe', 'Трилече', 'Trileçe'], 'cake', '#f1e2c0'),
    d(130, ['Ashura', 'Ashure', 'Ашуре', 'Aşure'], 'cup', '#b98a5a'),
    d(100, ['Baklava', 'Bakllava', 'Баклава', 'Baklava'], 'cake', '#e3a94a'),
    d(100, ['Cold Baklava', 'Bakllava e ftohtë', 'Студена баклава', 'Soğuk Baklava'], 'cake', '#e3a94a'),
    d(100, ['Pumpkin Dessert (Kabak)', 'Ëmbëlsirë me kungull', 'Десерт од тиква', 'Kabak Tatlısı'], 'cake', '#d9701e'),
  ] },
  { id: 'drinks', title: ['Drinks', 'Pije', 'Пијалоци', 'İçecekler'], items: [
    d(100, ['Coca-Cola 330 ml', 'Coca-Cola 330 ml', 'Coca-Cola 330 мл', 'Coca-Cola 330 ml'], 'can', '#c8102e'),
    d(100, ['Coca-Cola Zero 330 ml', 'Coca-Cola Zero 330 ml', 'Coca-Cola Zero 330 мл', 'Coca-Cola Zero 330 ml'], 'can', '#1b1b1b'),
    d(100, ['Strumka 250 ml', 'Strumka 250 ml', 'Струмка 250 мл', 'Strumka 250 ml'], 'bottle', '#4aa3d8'),
    d(100, ['Fanta Orange 300 ml', 'Fanta portokall 300 ml', 'Фанта портокал 300 мл', 'Fanta Portakal 300 ml'], 'can', '#f28c1b'),
    d(100, ['Lipton Ice Tea Lemon 330 ml', 'Lipton Ice Tea limon 330 ml', 'Липтон ајс ти лимон 330 мл', 'Lipton Ice Tea Limon 330 ml'], 'bottle', '#e8c33a'),
    d(100, ['Lipton Ice Tea Peach 330 ml', 'Lipton Ice Tea pjeshkë 330 ml', 'Липтон ајс ти праска 330 мл', 'Lipton Ice Tea Şeftali 330 ml'], 'bottle', '#f0a070'),
    d(100, ['Bravo Orange 250 ml', 'Bravo portokall 250 ml', 'Браво портокал 250 мл', 'Bravo Portakal 250 ml'], 'bottle', '#f08a1c'),
    d(100, ['Bravo Apple 250 ml', 'Bravo mollë 250 ml', 'Браво јаболко 250 мл', 'Bravo Elma 250 ml'], 'bottle', '#7aa83a'),
    d(100, ['Bravo Peach 250 ml', 'Bravo pjeshkë 250 ml', 'Браво праска 250 мл', 'Bravo Şeftali 250 ml'], 'bottle', '#f2a65a'),
    d(100, ['Ayran 285 ml', 'Ajran 285 ml', 'Ајран 285 мл', 'Ayran 285 ml'], 'glass', '#f3f0e8'),
    d(100, ['Sprite 330 ml', 'Sprite 330 ml', 'Спрајт 330 мл', 'Sprite 330 ml'], 'can', '#c0e0f0'),
  ] },
]

export const UI = {
  edit: ['Edit Photos', 'Ndrysho fotot', 'Уреди фотографии', 'Fotoğrafları Düzenle'],
  done: ['Done', 'U krye', 'Готово', 'Tamam'],
  cta: ['Explore Our Menu', 'Shiko menynë', 'Погледнете го менито', 'Menümüzü Keşfedin'],
  reviewH: ['Enjoyed your meal?', 'Ju pëlqeu ushqimi?', 'Ви се допадна јадењето?', 'Yemeğinizi beğendiniz mi?'],
  reviewCta: ['Leave us a Google review', 'Na lini një vlerësim në Google', 'Оставете ни рецензија на Google', 'Bize Google’da yorum bırakın'],
  tag: ['Turkish home cooking, served with warmth.', 'Kuzhinë turke, e shërbyer me ngrohtësi.', 'Турска домашна кујна, послужена со топлина.', 'Sıcacık sofrada Türk mutfağı.'],
  aboutH: ['Welcome to our table', 'Mirë se vini në tryezën tonë', 'Добредојдовте на нашата софра', 'Soframıza hoş geldiniz'],
  aboutP: ['Soups, stews, grills and sweets in the Turkish tradition. Pick a category above and enjoy.', 'Supa, gatime, skarë dhe ëmbëlsira sipas traditës turke. Zgjidhni një kategori sipër dhe shijoni.', 'Супи, јадења, скара и слатки според турската традиција. Изберете категорија погоре и пријатно.', 'Türk geleneğinden çorbalar, yemekler, ızgaralar ve tatlılar. Yukarıdan bir kategori seçin, afiyet olsun.'],
  ctH: ['Contact & Location', 'Kontakti & Vendndodhja', 'Контакт и локација', 'İletişim & Adres'],
  addr: ['Address', 'Adresa', 'Адреса', 'Adres'],
  hrsH: ['Opening hours', 'Orari', 'Работно време', 'Çalışma Saatleri'],
  hrs: ['Daily 07:00–22:00', 'Çdo ditë 07:00–22:00', 'Секој ден 07:00–22:00', 'Her gün 07:00–22:00'],
  phone: ['Phone & social', 'Telefoni & rrjetet', 'Телефон и мрежи', 'Telefon & sosyal medya'],
  foot: ['All prices in denars (DEN).', 'Çmimet në denarë (DEN).', 'Сите цени во денари (ДЕН).', 'Tüm fiyatlar denar (DEN) cinsindendir.'],
  cur: ['DEN', 'DEN', 'ДЕН', 'DEN'],
  title: ['Bistro – Turkish Restaurant Menu', 'Bistro – Menuja e restorantit turk', 'Bistro – Мени на турски ресторан', 'Bistro – Türk Restoranı Menüsü'],
}