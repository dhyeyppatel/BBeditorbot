/*CMD
  command: /save_bot_id
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Save

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var botName = User.getProperty("pending_bot_name");
var botId = message;
var account = User.getProperty("current_account");

if (!account) {
  Bot.sendMessage("❌ 𝑷𝒍𝒆𝒂𝒔𝒆 𝒔𝒆𝒕 𝒂𝒏 𝒂𝒄𝒄𝒐𝒖𝒏𝒕 𝒇𝒊𝒓𝒔𝒕!");
  return;
}

var accounts = User.getProperty("accounts") || {};
accounts[account].bots = accounts[account].bots || {};
accounts[account].bots[botName] = botId;

User.setProperty("accounts", accounts, "json");
User.setProperty("current_bot", botName, "string");

Bot.sendMessage("✅ *𝑩𝒐𝒕 𝒂𝒅𝒅𝒆𝒅 𝒂𝒏𝒅 𝒔𝒆𝒕 𝒕𝒐 𝒄𝒖𝒓𝒓𝒆𝒏𝒕: " + botName + "*");
Bot.runCommand("/start");

