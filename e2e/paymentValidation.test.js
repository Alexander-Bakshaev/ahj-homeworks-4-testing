import puppeteer from 'puppeteer';

// Конфигурация тестов
const TEST_TIMEOUT = 30000;
const APP_URL = 'http://localhost:9000';

// Селекторы
const SELECTORS = {
  cardInput: '#card_number',
  submitButton: '#submitform',
};

// Сообщения
const MESSAGES = {
  paymentSuccess: 'Оплата произведена',
  invalidCard: 'Некорректный номер карты',
};

// Тестовые данные
const TEST_CARDS = {
  valid: '4556706216985053',
  invalid: '1234567890123456',
};

describe('Card Validation E2E Tests', () => {
  let browser;
  let page;

  beforeAll(async () => {
    jest.setTimeout(TEST_TIMEOUT);
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  const setupTest = async (cardNumber, expectedMessage) => {
    await page.goto(APP_URL);
    await page.waitForSelector(SELECTORS.cardInput);
    await page.type(SELECTORS.cardInput, cardNumber);

    const dialogPromise = new Promise((resolve) => {
      page.once('dialog', async (dialog) => {
        expect(dialog.message()).toBe(expectedMessage);
        await dialog.dismiss();
        resolve();
      });
    });

    await Promise.all([
      page.click(SELECTORS.submitButton),
      dialogPromise,
    ]);
  };

  test('should accept valid card number', async () => {
    await setupTest(TEST_CARDS.valid, MESSAGES.paymentSuccess);
  }, TEST_TIMEOUT);

  test('should reject invalid card number', async () => {
    await setupTest(TEST_CARDS.invalid, MESSAGES.invalidCard);
  }, TEST_TIMEOUT);
});
