class CallBackHandler {
  constructor(chatId) {
    if (AppSecurity.isAuthorized(chatId)) {
      this.callBackHandlers = {
        "ADD_EXPENSE": this.addExpense
      }
    } else {
      this.defaultHandler = {
        "/reset": this.reset,
      }
    }
    

    this.expenseSheet = new ExpenseSheet()
    this.chatId = chatId
    this.userName = JSON.parse(PropertiesService.getScriptProperties().getProperty('users'))[chatId]
  }

  handle(text) {
    const handler = this.callBackHandlers[State.value(this.chatId)] || this.defaultHandler
    return handler.call(this, text)
  }

  reset() {
    State.idle(this.chatId)

    return "State is reset"
  }


  addExpense(rawExpense) {
    const parts = rawExpense.split('|').map(m => m.trim())

    let [amount, category, description] = parts

    amount = Number(amount)

    if (!this.isNumber(amount)) {
      return `Amount -- ${amount} is invalid. Please write amount in numeric format.`
    }

    
    if (this.isNumber(Number(category))) {
      const categoryCells = this.expenseSheet.getCategories()
      category = categoryCells[Number(category) - 1];
    }

    this.expenseSheet.addExpense(new Expense(TimeUtil.today(), category, this.userName, description, amount))

    State.idle(this.chatId)

    return "Expense is succesfully added"
  }

  isNumber(num) {
    return num !== NaN && Number.isFinite(num)
  }
}