const STATE = {
  ADD_EXPENSE: "ADD_EXPENSE",
  IDLE: "IDLE"
}

class State {
  static idle(chatId) {
    PropertiesService.getScriptProperties().setProperty(`${chatId}-state`, STATE.IDLE)
  }

  static addExpense(chatId) {
    PropertiesService.getScriptProperties().setProperty(`${chatId}-state`, STATE.ADD_EXPENSE)
  }

  static value(chatId) {
    return PropertiesService.getScriptProperties().getProperty(`${chatId}-state`)
  }
}