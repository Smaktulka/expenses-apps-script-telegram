function setWebhook() {
  const properties = PropertiesService.getScriptProperties()

  var tgApiToken =  properties.getProperty('tg-bot-token')
  var tgBotUrl = "https://api.telegram.org/bot" + tgApiToken
  var webAppUrl = properties.getProperty('web-app-url')

  const apiUrl =`${tgBotUrl}/setWebhook`;

  const response = UrlFetchApp.fetch(apiUrl, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      url: webAppUrl
    })
  });


    const result = JSON.parse(
      response.getContentText()
    );

    if (!result.ok) {
      throw new Error(result.description);
    }

    console.log("Webhook registered successfully");
}