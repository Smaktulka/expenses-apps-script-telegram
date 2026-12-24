const AppSecurity = {
  isAuthorized(chatId) {
    const ids = PropertiesService.getScriptProperties().getProperty('chat-ids')
    if (JSON.parse(ids).includes(chatId)) {
      return true
    }

    return false
  } 
}
