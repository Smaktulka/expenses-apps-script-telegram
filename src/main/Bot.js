class HandlerResult {
  constructor(text, replyMarkup) {
    this.text = text
    this.replyMarkup = replyMarkup
  }
}

class Bot {
  constructor(token, chatId) {
    this.token = token
    this.chatId = chatId
    this.commandsHadler = new CommandsHandler(chatId)
    this.callBackHandler = new CallBackHandler(chatId)
  }

  execute(request) { 
    try {
      let result;
      const state = State.value(this.chatId) // TODO state exist only for authorized user
      if (state === null || state === STATE.IDLE) {
        result = this.commandsHadler.handle(request)
      } else {
        result = this.callBackHandler.handle(request)
      }
      
      return this.sendMessage(result)
    } catch (e) {
      State.idle(this.chatId)
      throw Error(e.stack)
    }
  }

  sendMessage(message) {
    return this.sendRequest({
      method: 'sendMessage',
      chat_id: String(this.chatId),
      text: message.text,
      reply_markup: message.replyMarkup
    })
  }

  sendRequest(payload) {
    const options = {
      'method' : 'post',
      'contentType' : 'application/json',
      'payload' : JSON.stringify(payload) 
    }

    const url = 'https://api.telegram.org/bot' + this.token + '/'
    const response = UrlFetchApp.fetch(url, options)

    if (response.getResponseCode() !== 200) {
      throw Error(`I'm NOT fine ${JSON.stringify(response.getContentText())}`)
    } 
    
    return response
  }
}