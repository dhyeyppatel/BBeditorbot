/*CMD
  command: /save_account_token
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

var name = User.getProperty("pending_account_name");
var token = message;

var accounts = User.getProperty("accounts") || {};
accounts[name] = {
  token: token,
  bots: {}
};

User.setProperty("accounts", accounts, "json");
User.setProperty("current_account", name, "string");

Bot.sendMessage("✅ *𝑨𝒄𝒄𝒐𝒖𝒏𝒕 𝒔𝒂𝒗𝒆𝒅 𝒔𝒖𝒄𝒄𝒆𝒔𝒔𝒇𝒖𝒍𝒍𝒚! 𝑵𝒐𝒘 𝒔𝒆𝒕 𝒂 𝒃𝒐𝒕 𝒖𝒏𝒅𝒆𝒓 𝒕𝒉𝒊𝒔 𝒂𝒄𝒄𝒐𝒖𝒏𝒕.*");
Bot.runCommand("/start");

