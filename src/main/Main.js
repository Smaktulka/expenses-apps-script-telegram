function doPost(e) {
  try {
    if(e.postData.type == "application/json") {
      const contents = JSON.parse(e.postData.contents);
      const chatId = contents.message.from.id; 
      
      const bot = new Bot(PropertiesService.getScriptProperties().getProperty('tg-bot-token'), chatId)
      bot.execute(contents.message.text)
    } else {
      throw Error("Unavailable format")
    }
  } catch (error) {
    logError(error);
  }
}

function logError(error) {
  const properties = PropertiesService.getScriptProperties();

  properties.setProperty(
    "LAST_ERROR",
    JSON.stringify({
      message: error.message,
      stack: error.stack,
      time: new Date().toISOString()
    })
  );
}
