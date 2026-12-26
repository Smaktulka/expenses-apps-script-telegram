class CommandsHandler {
  constructor(chatId) {
    this.expenseSheet = new ExpenseSheet()
    this.chatId = chatId

    if(AppSecurity.isAuthorized(chatId)) {
      this.commandsHandlers = {
        "/start": this.start,
        "/reset": this.reset
      }      

      const inlineKeyboard = new InlineKeyboard()
            .addRow(new KeywordButton("➕ Add expense", "add_expense"))
            .addRow(new KeywordButton("📊 Total expenses", "total_expenses"))
            .build()

      this.replyMarkup = new ReplyMarkup(inlineKeyboard)
    } else {
      this.commandsHandlers = {
        "/start": this.unauthorizedStart
      }
    }
  }

  
  handle(command) {
    const handler = this.commandsHandlers[command];

    if (handler === undefined || handler === null) {
      return command
    } 

    return handler.call(this)
  }

  unauthorizedStart() {
    return new HandlerResult(
      `Welcome! Your chat id is ${this.chatId}.\n Contact admin to use this chat.\n`, 
      ReplyMarkup.empty()
    )
  }

  start() {
    return new HandlerResult(
      `Hi! What would you like to do? To cancel action type /reset`,
      this.replyMarkup
    )
  }

  reset() {
    State.idle(this.chatId)

    return new HandlerResult("State is reset", ReplyMarkup.empty())
  }
}