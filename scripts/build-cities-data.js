/**
 * Генерация data/cities.json — города РФ
 * Запуск: node scripts/build-cities-data.js
 */
const fs = require('fs');
const path = require('path');

const cities = [
  { slug: 'moskva', name: 'Москва', namePrepositional: 'Москве', region: 'Москва', population: 13010000, pointsCount: 48, priceFrom: 1500, phone: '+74951234567' },
  { slug: 'sankt-peterburg', name: 'Санкт-Петербург', namePrepositional: 'Санкт-Петербурге', region: 'Ленинградская область', population: 5600000, pointsCount: 32, priceFrom: 1400, phone: '+78121234567' },
  { slug: 'novosibirsk', name: 'Новосибирск', namePrepositional: 'Новосибирске', region: 'Новосибирская область', population: 1630000, pointsCount: 15, priceFrom: 1100, phone: '+73831234567' },
  { slug: 'ekaterinburg', name: 'Екатеринбург', namePrepositional: 'Екатеринбурге', region: 'Свердловская область', population: 1500000, pointsCount: 18, priceFrom: 1200, phone: '+73431234567' },
  { slug: 'kazan', name: 'Казань', namePrepositional: 'Казани', region: 'Республика Татарстан', population: 1300000, pointsCount: 14, priceFrom: 1100, phone: '+78431234567' },
  { slug: 'krasnoyarsk', name: 'Красноярск', namePrepositional: 'Красноярске', region: 'Красноярский край', population: 1190000, pointsCount: 10, priceFrom: 1000, phone: '+73911234567' },
  { slug: 'nizhniy-novgorod', name: 'Нижний Новгород', namePrepositional: 'Нижнем Новгороде', region: 'Нижегородская область', population: 1240000, pointsCount: 12, priceFrom: 1100, phone: '+78311234567' },
  { slug: 'chelyabinsk', name: 'Челябинск', namePrepositional: 'Челябинске', region: 'Челябинская область', population: 1180000, pointsCount: 11, priceFrom: 1000, phone: '+73511234567' },
  { slug: 'ufa', name: 'Уфа', namePrepositional: 'Уфе', region: 'Республика Башкортостан', population: 1140000, pointsCount: 10, priceFrom: 1000, phone: '+73471234567' },
  { slug: 'samara', name: 'Самара', namePrepositional: 'Самаре', region: 'Самарская область', population: 1150000, pointsCount: 11, priceFrom: 1100, phone: '+78461234567' },
  { slug: 'rostov-na-donu', name: 'Ростов-на-Дону', namePrepositional: 'Ростове-на-Дону', region: 'Ростовская область', population: 1140000, pointsCount: 13, priceFrom: 1100, phone: '+78631234567' },
  { slug: 'krasnodar', name: 'Краснодар', namePrepositional: 'Краснодаре', region: 'Краснодарский край', population: 1100000, pointsCount: 14, priceFrom: 1100, phone: '+78611234567' },
  { slug: 'omsk', name: 'Омск', namePrepositional: 'Омске', region: 'Омская область', population: 1120000, pointsCount: 9, priceFrom: 1000, phone: '+73811234567' },
  { slug: 'voronezh', name: 'Воронеж', namePrepositional: 'Воронеже', region: 'Воронежская область', population: 1050000, pointsCount: 8, priceFrom: 1000, phone: '+74731234567' },
  { slug: 'perm', name: 'Пермь', namePrepositional: 'Перми', region: 'Пермский край', population: 1040000, pointsCount: 8, priceFrom: 1000, phone: '+73421234567' },
  { slug: 'volgograd', name: 'Волгоград', namePrepositional: 'Волгограде', region: 'Волгоградская область', population: 1000000, pointsCount: 9, priceFrom: 1000, phone: '+78441234567' },
  { slug: 'saratov', name: 'Саратов', namePrepositional: 'Саратове', region: 'Саратовская область', population: 830000, pointsCount: 7, priceFrom: 950, phone: '+78451234567' },
  { slug: 'tyumen', name: 'Тюмень', namePrepositional: 'Тюмени', region: 'Тюменская область', population: 820000, pointsCount: 8, priceFrom: 1000, phone: '+73452234567' },
  { slug: 'tolyatti', name: 'Тольятти', namePrepositional: 'Тольятти', region: 'Самарская область', population: 680000, pointsCount: 5, priceFrom: 900, phone: '+78482234567' },
  { slug: 'barnaul', name: 'Барнаул', namePrepositional: 'Барнауле', region: 'Алтайский край', population: 630000, pointsCount: 6, priceFrom: 950, phone: '+73852234567' },
  { slug: 'izhevsk', name: 'Ижевск', namePrepositional: 'Ижевске', region: 'Удмуртская Республика', population: 620000, pointsCount: 6, priceFrom: 950, phone: '+73412234567' },
  { slug: 'mahachkala', name: 'Махачкала', namePrepositional: 'Махачкале', region: 'Республика Дагестан', population: 610000, pointsCount: 5, priceFrom: 900, phone: '+78722234567' },
  { slug: 'habarovsk', name: 'Хабаровск', namePrepositional: 'Хабаровске', region: 'Хабаровский край', population: 610000, pointsCount: 6, priceFrom: 1000, phone: '+74212234567' },
  { slug: 'ulyanovsk', name: 'Ульяновск', namePrepositional: 'Ульяновске', region: 'Ульяновская область', population: 610000, pointsCount: 5, priceFrom: 900, phone: '+78422234567' },
  { slug: 'irkutsk', name: 'Иркутск', namePrepositional: 'Иркутске', region: 'Иркутская область', population: 620000, pointsCount: 6, priceFrom: 950, phone: '+73952234567' },
  { slug: 'vladivostok', name: 'Владивосток', namePrepositional: 'Владивостоке', region: 'Приморский край', population: 600000, pointsCount: 6, priceFrom: 1100, phone: '+74232234567' },
  { slug: 'yaroslavl', name: 'Ярославль', namePrepositional: 'Ярославле', region: 'Ярославская область', population: 580000, pointsCount: 5, priceFrom: 950, phone: '+74852234567' },
  { slug: 'kemerovo', name: 'Кемерово', namePrepositional: 'Кемерово', region: 'Кемеровская область', population: 550000, pointsCount: 5, priceFrom: 900, phone: '+73842234567' },
  { slug: 'tomsk', name: 'Томск', namePrepositional: 'Томске', region: 'Томская область', population: 570000, pointsCount: 5, priceFrom: 950, phone: '+73822234567' },
  { slug: 'naberezhnye-chelny', name: 'Набережные Челны', namePrepositional: 'Набережных Челнах', region: 'Республика Татарстан', population: 540000, pointsCount: 4, priceFrom: 900, phone: '+78552234567' },
  { slug: 'sevastopol', name: 'Севастополь', namePrepositional: 'Севастополе', region: 'Севастополь', population: 520000, pointsCount: 5, priceFrom: 1000, phone: '+78692234567' },
  { slug: 'stavropol', name: 'Ставрополь', namePrepositional: 'Ставрополе', region: 'Ставропольский край', population: 450000, pointsCount: 5, priceFrom: 900, phone: '+78652234567' },
  { slug: 'orenburg', name: 'Оренбург', namePrepositional: 'Оренбурге', region: 'Оренбургская область', population: 540000, pointsCount: 5, priceFrom: 900, phone: '+73532234567' },
  { slug: 'novokuznetsk', name: 'Новокузнецк', namePrepositional: 'Новокузнецке', region: 'Кемеровская область', population: 540000, pointsCount: 4, priceFrom: 900, phone: '+73843234567' },
  { slug: 'ryazan', name: 'Рязань', namePrepositional: 'Рязани', region: 'Рязанская область', population: 520000, pointsCount: 4, priceFrom: 900, phone: '+74912234567' },
  { slug: 'balashiha', name: 'Балашиха', namePrepositional: 'Балашихе', region: 'Московская область', population: 520000, pointsCount: 6, priceFrom: 1300, phone: '+74952234567' },
  { slug: 'penza', name: 'Пенза', namePrepositional: 'Пензе', region: 'Пензенская область', population: 510000, pointsCount: 4, priceFrom: 900, phone: '+78412234567' },
  { slug: 'cheboksary', name: 'Чебоксары', namePrepositional: 'Чебоксарах', region: 'Чувашская Республика', population: 490000, pointsCount: 4, priceFrom: 900, phone: '+78352234567' },
  { slug: 'kaliningrad', name: 'Калининград', namePrepositional: 'Калининграде', region: 'Калининградская область', population: 490000, pointsCount: 5, priceFrom: 1100, phone: '+74012234567' },
  { slug: 'tula', name: 'Тула', namePrepositional: 'Туле', region: 'Тульская область', population: 460000, pointsCount: 4, priceFrom: 950, phone: '+74872234567' },
  { slug: 'kirov', name: 'Киров', namePrepositional: 'Кирове', region: 'Кировская область', population: 500000, pointsCount: 4, priceFrom: 900, phone: '+78332234567' },
  { slug: 'sochi', name: 'Сочи', namePrepositional: 'Сочи', region: 'Краснодарский край', population: 440000, pointsCount: 5, priceFrom: 1200, phone: '+78622234567' },
  { slug: 'kursk', name: 'Курск', namePrepositional: 'Курске', region: 'Курская область', population: 450000, pointsCount: 4, priceFrom: 900, phone: '+74712234567' },
  { slug: 'ulan-ude', name: 'Улан-Удэ', namePrepositional: 'Улан-Удэ', region: 'Республика Бурятия', population: 440000, pointsCount: 4, priceFrom: 950, phone: '+73012234567' },
  { slug: 'tver', name: 'Тверь', namePrepositional: 'Твери', region: 'Тверская область', population: 420000, pointsCount: 4, priceFrom: 950, phone: '+74822234567' },
  { slug: 'magnitogorsk', name: 'Магнитогорск', namePrepositional: 'Магнитогорске', region: 'Челябинская область', population: 410000, pointsCount: 4, priceFrom: 900, phone: '+73519234567' },
  { slug: 'surgut', name: 'Сургут', namePrepositional: 'Сургуте', region: 'Ханты-Мансийский АО', population: 390000, pointsCount: 4, priceFrom: 1100, phone: '+73462234567' },
  { slug: 'bryansk', name: 'Брянск', namePrepositional: 'Брянске', region: 'Брянская область', population: 390000, pointsCount: 3, priceFrom: 850, phone: '+74832234567' },
  { slug: 'ivanovo', name: 'Иваново', namePrepositional: 'Иванове', region: 'Ивановская область', population: 390000, pointsCount: 3, priceFrom: 850, phone: '+74932234567' },
  { slug: 'yakutsk', name: 'Якутск', namePrepositional: 'Якутске', region: 'Республика Саха (Якутия)', population: 360000, pointsCount: 3, priceFrom: 1200, phone: '+74112234567' },
  { slug: 'vladimir', name: 'Владимир', namePrepositional: 'Владимире', region: 'Владимирская область', population: 350000, pointsCount: 3, priceFrom: 900, phone: '+74922234567' },
  { slug: 'simferopol', name: 'Симферополь', namePrepositional: 'Симферополе', region: 'Республика Крым', population: 340000, pointsCount: 4, priceFrom: 950, phone: '+73652234567' },
  { slug: 'belgorod', name: 'Белгород', namePrepositional: 'Белгороде', region: 'Белгородская область', population: 390000, pointsCount: 4, priceFrom: 900, phone: '+74722234567' },
  { slug: 'nizhniy-tagil', name: 'Нижний Тагил', namePrepositional: 'Нижнем Тагиле', region: 'Свердловская область', population: 340000, pointsCount: 3, priceFrom: 900, phone: '+73435234567' },
  { slug: 'kaluga', name: 'Калуга', namePrepositional: 'Калуге', region: 'Калужская область', population: 340000, pointsCount: 3, priceFrom: 900, phone: '+74842234567' },
  { slug: 'chita', name: 'Чита', namePrepositional: 'Чите', region: 'Забайкальский край', population: 340000, pointsCount: 3, priceFrom: 950, phone: '+73022234567' },
  { slug: 'grozniy', name: 'Грозный', namePrepositional: 'Грозном', region: 'Чеченская Республика', population: 330000, pointsCount: 3, priceFrom: 900, phone: '+78712234567' },
  { slug: 'volzhskiy', name: 'Волжский', namePrepositional: 'Волжском', region: 'Волгоградская область', population: 320000, pointsCount: 3, priceFrom: 850, phone: '+78444234567' },
  { slug: 'smolensk', name: 'Смоленск', namePrepositional: 'Смоленске', region: 'Смоленская область', population: 320000, pointsCount: 3, priceFrom: 850, phone: '+74812234567' },
  { slug: 'podolsk', name: 'Подольск', namePrepositional: 'Подольске', region: 'Московская область', population: 320000, pointsCount: 4, priceFrom: 1200, phone: '+74962234567' },
  { slug: 'saransk', name: 'Саранск', namePrepositional: 'Саранске', region: 'Республика Мордовия', population: 310000, pointsCount: 3, priceFrom: 850, phone: '+78342234567' },
  { slug: 'vologda', name: 'Вологда', namePrepositional: 'Вологде', region: 'Вологодская область', population: 310000, pointsCount: 3, priceFrom: 850, phone: '+78172234567' },
  { slug: 'kurgan', name: 'Курган', namePrepositional: 'Кургане', region: 'Курганская область', population: 310000, pointsCount: 3, priceFrom: 850, phone: '+73522234567' },
  { slug: 'cherepovets', name: 'Череповец', namePrepositional: 'Череповце', region: 'Вологодская область', population: 310000, pointsCount: 3, priceFrom: 850, phone: '+78202234567' },
  { slug: 'orol', name: 'Орёл', namePrepositional: 'Орле', region: 'Орловская область', population: 300000, pointsCount: 3, priceFrom: 850, phone: '+74862234567' },
  { slug: 'vladikavkaz', name: 'Владикавказ', namePrepositional: 'Владикавказе', region: 'Республика Северная Осетия', population: 300000, pointsCount: 3, priceFrom: 900, phone: '+78672234567' },
  { slug: 'murmansk', name: 'Мурманск', namePrepositional: 'Мурманске', region: 'Мурманская область', population: 270000, pointsCount: 3, priceFrom: 1000, phone: '+78152234567' },
  { slug: 'tambov', name: 'Тамбов', namePrepositional: 'Тамбове', region: 'Тамбовская область', population: 270000, pointsCount: 3, priceFrom: 800, phone: '+74752234567' },
  { slug: 'petrozavodsk', name: 'Петрозаводск', namePrepositional: 'Петрозаводске', region: 'Республика Карелия', population: 270000, pointsCount: 3, priceFrom: 950, phone: '+78142234567' },
  { slug: 'kostroma', name: 'Кострома', namePrepositional: 'Костроме', region: 'Костромская область', population: 270000, pointsCount: 3, priceFrom: 850, phone: '+74942234567' },
  { slug: 'nizhnevartovsk', name: 'Нижневартовск', namePrepositional: 'Нижневартовске', region: 'Ханты-Мансийский АО', population: 280000, pointsCount: 3, priceFrom: 1100, phone: '+73466234567' },
  { slug: 'yoshkar-ola', name: 'Йошкар-Ола', namePrepositional: 'Йошкар-Оле', region: 'Республика Марий Эл', population: 280000, pointsCount: 3, priceFrom: 850, phone: '+78362234567' },
  { slug: 'taganrog', name: 'Таганрог', namePrepositional: 'Таганроге', region: 'Ростовская область', population: 250000, pointsCount: 3, priceFrom: 850, phone: '+78632234567' },
  { slug: 'komsomolsk-na-amure', name: 'Комсомольск-на-Амуре', namePrepositional: 'Комсомольске-на-Амуре', region: 'Хабаровский край', population: 240000, pointsCount: 2, priceFrom: 1000, phone: '+74216234567' },
  { slug: 'syktyvkar', name: 'Сыктывкар', namePrepositional: 'Сыктывкаре', region: 'Республика Коми', population: 250000, pointsCount: 3, priceFrom: 900, phone: '+78212234567' },
  { slug: 'nalchik', name: 'Нальчик', namePrepositional: 'Нальчике', region: 'Кабардино-Балкарская Республика', population: 240000, pointsCount: 3, priceFrom: 900, phone: '+78662234567' },
  { slug: 'shahty', name: 'Шахты', namePrepositional: 'Шахтах', region: 'Ростовская область', population: 230000, pointsCount: 2, priceFrom: 800, phone: '+78636234567' },
  { slug: 'dzerzhinsk', name: 'Дзержинск', namePrepositional: 'Дзержинске', region: 'Нижегородская область', population: 230000, pointsCount: 2, priceFrom: 850, phone: '+78313234567' },
  { slug: 'bratsk', name: 'Братск', namePrepositional: 'Братске', region: 'Иркутская область', population: 220000, pointsCount: 2, priceFrom: 900, phone: '+73953234567' },
  { slug: 'orsk', name: 'Орск', namePrepositional: 'Орске', region: 'Оренбургская область', population: 220000, pointsCount: 2, priceFrom: 850, phone: '+73536234567' },
  { slug: 'angarsk', name: 'Ангарск', namePrepositional: 'Ангарске', region: 'Иркутская область', population: 220000, pointsCount: 2, priceFrom: 900, phone: '+73956234567' },
  { slug: 'blagoveshchensk', name: 'Благовещенск', namePrepositional: 'Благовещенске', region: 'Амурская область', population: 230000, pointsCount: 3, priceFrom: 1000, phone: '+74162234567' },
  { slug: 'staryy-oskol', name: 'Старый Оскол', namePrepositional: 'Старом Осколе', region: 'Белгородская область', population: 220000, pointsCount: 3, priceFrom: 850, phone: '+74725234567' },
  { slug: 'velikiy-novgorod', name: 'Великий Новгород', namePrepositional: 'Великом Новгороде', region: 'Новгородская область', population: 220000, pointsCount: 3, priceFrom: 900, phone: '+78162234567' },
  { slug: 'prokopyevsk', name: 'Прокопьевск', namePrepositional: 'Прокопьевске', region: 'Кемеровская область', population: 190000, pointsCount: 2, priceFrom: 850, phone: '+73846234567' },
  { slug: 'pskov', name: 'Псков', namePrepositional: 'Пскове', region: 'Псковская область', population: 200000, pointsCount: 3, priceFrom: 850, phone: '+78112234567' },
  { slug: 'biysk', name: 'Бийск', namePrepositional: 'Бийске', region: 'Алтайский край', population: 200000, pointsCount: 2, priceFrom: 850, phone: '+73852234568' },
  { slug: 'yuzhno-sahalinsk', name: 'Южно-Сахалинск', namePrepositional: 'Южно-Сахалинске', region: 'Сахалинская область', population: 200000, pointsCount: 3, priceFrom: 1100, phone: '+74242234567' },
  { slug: 'armavir', name: 'Армавир', namePrepositional: 'Армавире', region: 'Краснодарский край', population: 190000, pointsCount: 2, priceFrom: 850, phone: '+78612234568' },
  { slug: 'abakan', name: 'Абакан', namePrepositional: 'Абакане', region: 'Республика Хакасия', population: 180000, pointsCount: 2, priceFrom: 900, phone: '+73902234567' },
  { slug: 'norilsk', name: 'Норильск', namePrepositional: 'Норильске', region: 'Красноярский край', population: 180000, pointsCount: 2, priceFrom: 1300, phone: '+73912234567' },
  { slug: 'syzran', name: 'Сызрань', namePrepositional: 'Сызрани', region: 'Самарская область', population: 170000, pointsCount: 2, priceFrom: 800, phone: '+78464234567' },
  { slug: 'nizhnekamsk', name: 'Нижнекамск', namePrepositional: 'Нижнекамске', region: 'Республика Татарстан', population: 240000, pointsCount: 3, priceFrom: 900, phone: '+78555234567' },
  { slug: 'kamensk-uralskiy', name: 'Каменск-Уральский', namePrepositional: 'Каменске-Уральском', region: 'Свердловская область', population: 160000, pointsCount: 2, priceFrom: 900, phone: '+73436234567' },
  { slug: 'petropavlovsk-kamchatskiy', name: 'Петропавловск-Камчатский', namePrepositional: 'Петропавловске-Камчатском', region: 'Камчатский край', population: 160000, pointsCount: 2, priceFrom: 1300, phone: '+74152234567' },
  { slug: 'himki', name: 'Химки', namePrepositional: 'Химках', region: 'Московская область', population: 260000, pointsCount: 4, priceFrom: 1200, phone: '+74952234568' },
  { slug: 'mytishchi', name: 'Мытищи', namePrepositional: 'Мытищах', region: 'Московская область', population: 250000, pointsCount: 4, priceFrom: 1200, phone: '+74962234568' },
  { slug: 'korolev', name: 'Королёв', namePrepositional: 'Королёве', region: 'Московская область', population: 220000, pointsCount: 3, priceFrom: 1200, phone: '+74952234569' },
  { slug: 'lyubertsy', name: 'Люберцы', namePrepositional: 'Люберцах', region: 'Московская область', population: 210000, pointsCount: 3, priceFrom: 1200, phone: '+74952234570' },
  { slug: 'krasnogorsk', name: 'Красногорск', namePrepositional: 'Красногорске', region: 'Московская область', population: 180000, pointsCount: 3, priceFrom: 1200, phone: '+74952234571' },
  { slug: 'odintsovo', name: 'Одинцово', namePrepositional: 'Одинцово', region: 'Московская область', population: 180000, pointsCount: 3, priceFrom: 1200, phone: '+74952234572' },
  { slug: 'astrahan', name: 'Астрахань', namePrepositional: 'Астрахани', region: 'Астраханская область', population: 520000, pointsCount: 5, priceFrom: 900, phone: '+78512234567' },
  { slug: 'lipetsk', name: 'Липецк', namePrepositional: 'Липецке', region: 'Липецкая область', population: 500000, pointsCount: 4, priceFrom: 900, phone: '+74742234567' },
  { slug: 'sterlitamak', name: 'Стерлитамак', namePrepositional: 'Стерлитамаке', region: 'Республика Башкортостан', population: 280000, pointsCount: 3, priceFrom: 850, phone: '+73473234567' },
  { slug: 'rybinsk', name: 'Рыбинск', namePrepositional: 'Рыбинске', region: 'Ярославская область', population: 180000, pointsCount: 2, priceFrom: 850, phone: '+74855234567' },
];

// Убираем дубликаты по slug
const unique = [];
const seen = new Set();
for (const city of cities) {
  if (!seen.has(city.slug)) {
    seen.add(city.slug);
    unique.push(city);
  }
}

unique.sort((a, b) => b.population - a.population);

const jsonPath = path.join(__dirname, '..', 'data', 'cities.json');
fs.writeFileSync(jsonPath, JSON.stringify({ cities: unique }, null, 2), 'utf8');
console.log(`Written ${unique.length} cities to ${jsonPath}`);

// JS-бандл для работы без HTTP-сервера (file://)
const jsPath = path.join(__dirname, '..', 'assets', 'js', 'cities-data.js');
const jsContent = `/* Автогенерация: node scripts/build-cities-data.js */\nwindow.CITIES_DATA = ${JSON.stringify({ cities: unique })};\n`;
fs.writeFileSync(jsPath, jsContent, 'utf8');
console.log(`Written ${jsPath}`);
