class CardValidator {
  static #CARD_TYPES = [
    { type: 'mir', regex: /^220[0-4]/ },
    { type: 'visa', regex: /^4/ },
    { type: 'master', regex: /^5[1-5]|^222[1-9]\d{0,3}|^2[3-6]\d{0,3}|^27[0-2]\d{0,3}/ },
    { type: 'amex', regex: /^3[47]/ },
    { type: 'discover', regex: /^6011|^65|^64[4-9]|^6221[2-9][2-9][0-9]{3}|^622[2-9]\d{3,4}/ },
    { type: 'jcb', regex: /^35[2-8]\d{12,16}$/ },
    { type: 'diners_club', regex: /^3(0[0-5]|6|9|4[0-9]|5[4-9])/ }
  ];

  static #cleanNumber(num) {
    return num.replace(/\D/g, '');
  }

  static getCardType(cardNumber) {
    const cleaned = this.#cleanNumber(cardNumber);
    const cardType = this.#CARD_TYPES.find(({ regex }) => regex.test(cleaned));
    return cardType?.type || null;
  }

  static isValidLuhn(cardNumber) {
    const digits = this.#cleanNumber(cardNumber).split('').map(Number);
    const { length } = digits;
    const parity = length % 2;

    const sum = digits.slice(0, -1).reduce((sum, num, i) => {
      let digit = num;
      if (i % 2 === parity) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      return sum + digit;
    }, 0);

    const checkDigit = digits[length - 1];
    return checkDigit === (10 - (sum % 10)) % 10;
  }

  static validate(cardNumber) {
    const cleaned = this.#cleanNumber(cardNumber);
    return {
      type: this.getCardType(cleaned),
      isValid: this.isValidLuhn(cleaned)
    };
  }
}

export default CardValidator;
