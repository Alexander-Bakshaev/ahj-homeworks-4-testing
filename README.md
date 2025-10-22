# Credit Card Validator

[![CI](https://github.com/Alexander-Bakshaev/ahj-homeworks-4-testing/actions/workflows/web.yml/badge.svg)](https://github.com/Alexander-Bakshaev/ahj-homeworks-4-testing/actions)

[🚀 **Live Demo**](https://alexander-bakshaev.github.io/ahj-homeworks-4-testing/)


Виджет проверки банковских карт с определением платёжной системы и валидацией.

## Возможности
- Определение типа карты (Visa, Mastercard, МИР, AmEx, Discover, JCB, Diners Club)
- Валидация по алгоритму Луна
- Интерактивный интерфейс с подсветкой

## Технологии
- Webpack 5
- Jest (unit) + Puppeteer (e2e)
- ESLint + Prettier

## Запуск
```bash
npm start       # dev-сервер (http://localhost:9000)
npm run build   # продакшн-сборка
npm test        # unit-тесты
npm run e2e     # e2e-тесты (требуется запущенный dev-server)
```

## Структура
```
src/
  ├── js/
  │   ├── CardValidator.js  # логика валидации
  │   ├── CardManager.js    # работа с DOM
  │   └── __tests__/        # unit-тесты
  └── index.{html,js}       # разметка и точка входа
e2e/                        # e2e-тесты
```

## Разработка
- Линтинг: `npm run lint`
- Покрытие: `npm run coverage`
- Запуск e2e с автозапуском сервера: `npx start-server-and-test "npm start" http://localhost:9000 "npm run e2e"`

## Деплой
Автоматический через GitHub Actions при пуше в `main`. Результат публикуется на GitHub Pages.

## Ссылки
- [Алгоритм Луна](https://en.wikipedia.org/wiki/Luhn_algorithm)
- [Webpack](https://webpack.js.org/)
- [Jest](https://jestjs.io/)

## Лицензии
Иконки платёжных систем используются в учебных целях.
