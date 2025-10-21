# Credit Card Validator (Webpack 5 + Jest + Puppeteer)

![CI](https://github.com/Alexander-Bakshaev/ahj-homeworks-4-testing/actions/workflows/web.yml/badge.svg)

Демо (Github Pages): https://alexander-bakshaev.github.io/ahj-homeworks-4-testing/

Учебный проект по теме «Организация тестирования». Виджет проверки номера банковской карты с определением платёжной системы и валидацией по алгоритму Луна.

## Возможности
- **Определение типа карты**: MIR, Visa, Mastercard, American Express, Discover, JCB, Diners Club.
- **Валидация по Луну**: проверка корректности номера.
- **UI-реакция**: подсветка подходящей системы по вводу.

## Технологии
- Webpack 5 (dev/prod конфигурации)
- Jest (unit) + JSDOM
- Puppeteer (e2e, headless)
- ESLint (flat config) + Prettier

## Скрипты

```bash
# дев-сервер (http://localhost:9000)
npm start

# прод-сборка
npm run build

# линт
npm run lint

# unit-тесты
npm test

# покрытие
npm run coverage

# e2e (потребуется запущенный dev-server)
npm run e2e

# связка: поднять dev-server и прогнать e2e
npx start-server-and-test "npm start" http://localhost:9000 "npm run e2e"
```

## Структура
- `src/index.html` — разметка виджета
- `src/index.js` — точка входа
- `src/js/CardValidator.js` — логика определения типа и Луна
- `src/js/CardManager.js` — работа с DOM
- `src/js/__tests__/*.test.js` — unit/DOM тесты
- `e2e/paymentValidation.test.js` — e2e тесты (Puppeteer)
- `webpack.*.js` — конфиги сборки

## CI/CD и деплой
- GitHub Actions: сборка и тесты — см. бейдж выше.
- AppVeyor: конфиг `.appveyor.yml` для сборки и деплоя на GitHub Pages.

## Полезные ссылки
- [Руководство по настройке Webpack](https://webpack.js.org/guides/)
- [Руководство по настройке GitHub Actions](https://docs.github.com/en/actions/quickstart)
- [Алгоритм Луна](https://en.wikipedia.org/wiki/Luhn_algorithm)

## Лицензии
Иконки платёжных систем используются в учебных целях. Источники и условия см. в `licenses.txt`.
