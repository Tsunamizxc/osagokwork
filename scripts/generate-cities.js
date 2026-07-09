/**
 * Генератор городских страниц из cities.json
 * Запуск: node scripts/generate-cities.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const templatePath = path.join(ROOT, 'pages', 'gorod', '_template.html');
const citiesPath = path.join(ROOT, 'data', 'cities.json');
const outputDir = path.join(ROOT, 'pages', 'gorod');

const template = fs.readFileSync(templatePath, 'utf8');
const { cities } = JSON.parse(fs.readFileSync(citiesPath, 'utf8'));

function formatPhone(phone) {
  const d = phone.replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('7')) {
    return `+7 (${d.slice(1, 4)}) ${d.slice(4, 7)}-${d.slice(7, 9)}-${d.slice(9)}`;
  }
  return phone;
}

cities.forEach((city) => {
  const html = template
    .replace(/\{\{CITY_SLUG\}\}/g, city.slug)
    .replace(/\{\{CITY_NAME\}\}/g, city.name)
    .replace(/\{\{CITY_NAME_PREP\}\}/g, city.namePrepositional)
    .replace(/\{\{POINTS_COUNT\}\}/g, String(city.pointsCount))
    .replace(/\{\{PRICE_FROM\}\}/g, city.priceFrom.toLocaleString('ru-RU'))
    .replace(/\{\{PRICE_FROM_PLUS\}\}/g, (city.priceFrom + 300).toLocaleString('ru-RU'))
    .replace(/\{\{PRICE_FROM_COMM\}\}/g, (city.priceFrom + 500).toLocaleString('ru-RU'))
    .replace(/\{\{PHONE\}\}/g, city.phone)
    .replace(/\{\{PHONE_DISPLAY\}\}/g, formatPhone(city.phone))
    .replace(/\{\{REGION\}\}/g, city.region);

  const outPath = path.join(outputDir, `${city.slug}.html`);
  fs.writeFileSync(outPath, html, 'utf8');
});

console.log(`Done. ${cities.length} city pages generated.`);
