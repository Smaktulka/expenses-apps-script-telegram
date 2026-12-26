const commandsInfo = {
  "/start": "Startup command with bot info",
  "/addExpense": "Used for updating expenses sheet",
  "/total": "Used to output total value of expenses"
}

class CommandsHandler {
  constructor(chatId) {
    this.expenseSheet = new ExpenseSheet()
    this.chatId = chatId

    if (AppSecurity.isAuthorized(chatId)) {
      this.commandsHandlers = {
        "/start": this.start,
        "/addExpense": this.addExpenseStart,
        "/total": this.total
      }
    } else {
      this.commandsHandlers = {
        "/start": this.start
      }
    }

    this.commandsInfoStr = ''
    for (const key in this.commandsHandlers) {
      this.commandsInfoStr += `${key}   ---   ${commandsInfo[key]}\n`
    }
  }

  handle(command) {
    const handler = this.commandsHandlers[command];

    if (handler === undefined || handler === null) {
      return command
    } 

    return handler.call(this)
  }

  start() {
    return `Hi! Your chat id is ${this.chatId}. In order to use this chat send your chat id to the admin.\n` +  
            `List of commands:\n${this.commandsInfoStr}`
  }

  addExpenseStart() {
    const categories = this.expenseSheet.getCategories().map((c, i) => `${c} ${i + 1}`).join("\n")

    State.addExpense(this.chatId)

    return "Please write your expense in this format:\n<Amount in BYN> | <Category (id/or your option)> | <Description>\n" +
            "To stop this command send /reset\n" + 
            `Category list:\n ${categories}`
  }

  total() {
    return `Total: ${this.expenseSheet.getTotal()}`
  }
}