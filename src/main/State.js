const STATE = {
  ADD_EXPENSE: "ADD_EXPENSE",
  IDLE: "IDLE"
}

class State {
  static idle(chatId) {
    if (this.value(chatId) != null) {
      PropertiesService.getScriptProperties().setProperty(`${chatId}-state`, STATE.IDLE)
    }
  }

  static addExpense(chatId) {
    if (this.value(chatId) != null) { 
      PropertiesService.getScriptProperties().setProperty(`${chatId}-state`, STATE.ADD_EXPENSE)
    }
  }

  static value(chatId) {
    return PropertiesService.getScriptProperties().getProperty(`${chatId}-state`)
  }
}