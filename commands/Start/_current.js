/*CMD
  command: /current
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
var currentAccount = User.getProperty("current_account");
var currentBot = User.getProperty("current_bot");

if (!currentAccount || !accounts[currentAccount]) {
  Bot.sendMessage("❌ *𝑵𝒐 𝒄𝒖𝒓𝒓𝒆𝒏𝒕 𝒂𝒄𝒄𝒐𝒖𝒏𝒕 𝒔𝒆𝒍𝒆𝒄𝒕𝒆𝒅.*");
  return;
}

var token = accounts[currentAccount].token || "❌ 𝑵𝒐𝒕 𝑭𝒐𝒖𝒏𝒅";
var bots = accounts[currentAccount].bots || {};
var botid = bots[currentBot] || "❌ Not Selected";

Bot.sendMessage(
  "*📍 𝑪𝑼𝑹𝑹𝑬𝑵𝑻 𝑫𝑬𝑻𝑨𝑰𝑳𝑺:*\n\n" +
  "👤 *𝑨𝒄𝒄𝒐𝒖𝒏𝒕:* `" + currentAccount + "`\n" +
  "🔑 *𝑨𝑷𝑰 𝑲𝒆𝒚:* `" + token + "`\n\n" +
  "🤖 *𝑩𝒐𝒕 𝑵𝒂𝒎𝒆:* `" + currentBot + "`\n" +
  "🆔 *𝑩𝒐𝒕 𝑰𝑫:* `" + botid + "`"
);

