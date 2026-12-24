class CallBackHandler {
  constructor(chatId) {
    if (AppSecurity.isAuthorized(chatId)) {
      throw Error("Unauthorized User")
    } 

    this.callBackHandlers = {
      "ADD_EXPENSE": this.addExpense 
    }

    this.expenseSheet = new ExpenseSheet()
    this.userName = JSON.parse(PropertiesService.getScriptProperties().getProperty('users'))[chatId]
  }

  handle(text) {
    const handler = this.callBackHandlers[State.value()]
    return handler.call(this, text)
  }

  addExpense(rawExpense) {
    const parts = rawExpense.split('|').map(m => m.trim())

    let [amount, category, description] = parts

    amount = Number(amount)

    if (amount !== NaN && Number.isFinite(amount)) {
      return "Amount is invalid. Please write amount in numeric format."
    }

    category = Number(category)
    
    if (category !== NaN && Number.isFinite(category)) {
      const categoryCells = this.getCategories()
      category = categoryCells[categoryId - 1];
    }


    this.expenseSheet.addExpense(new Expense(TimeUtil.today(), category, this.userName, description, amount))

    return "Expense is succesfully added"
  }
}