/*CMD
  command: /alldetails
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Start

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var accounts = User.getProperty("accounts") || {};
var message = "*📒 𝑨𝑳𝑳 𝑨𝑪𝑪𝑶𝑼𝑵𝑻𝑺 & 𝑩𝑶𝑻𝑺:*\n\n";

if (Object.keys(accounts).length === 0) {
  Bot.sendMessage("❌ *𝑵𝒐 𝒂𝒄𝒄𝒐𝒖𝒏𝒕𝒔 𝒔𝒂𝒗𝒆𝒅 𝒚𝒆𝒕.*");
  return;
}

for (var acc in accounts) {
  message += "👤 *𝑨𝒄𝒄𝒐𝒖𝒏𝒕:* `" + acc + "`\n";
  message += "🔑 *𝑨𝑷𝑰 𝑲𝒆𝒚:* `" + accounts[acc].token + "`\n";
  
  var bots = accounts[acc].bots || {};
  if (Object.keys(bots).length === 0) {
    message += "🤖 𝑩𝒐𝒕𝒔: _𝑵𝒐𝒏𝒆 𝑨𝒅𝒅𝒆𝒅 𝒀𝒆𝒕_\n";
  } else {
    message += "🤖 *𝑩𝒐𝒕𝒔:*\n";
    for (var botName in bots) {
      message += "   - `" + botName + "` : `" + bots[botName] + "`\n";
    }
  }
  message += "\n";
}

Bot.sendMessage(message);

