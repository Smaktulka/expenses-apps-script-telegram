
class ReplyMarkup {
  constructor(inlineKeyboard) {
    this.inline_keyboard = inlineKeyboard
  }

  static empty() {
    return new ReplyMarkup()
  }
}

class InlineKeyboard {
  constructor() {
    this.keyboard = [];
  }

  addRow(...buttons) {
    this.keyboard.push(buttons);
    return this;
  }

  addButton(button) {
    if (this.keyboard.length === 0) {
      this.addRow();
    }

    this.keyboard[this.keyboard.length - 1].push(button);

    return this;
  }

  build() {
    return this.keyboard
  }
}

class KeywordButton {
  constructor(text, callbackData) {
    this.text = text
    this.callback_data = callbackData
  }
}

