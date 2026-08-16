/*CMD
  command: /confirm_delete_acc
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Edit Account Info

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let account = params;
var accounts = User.getProperty("accounts") || {};

if (!accounts[account]) {
  Bot.sendMessage("❌ 𝑨𝒄𝒄𝒐𝒖𝒏𝒕 𝒏𝒐𝒕 𝒇𝒐𝒖𝒏𝒅.");
  return;
}

delete accounts[account];
User.setProperty("accounts", accounts, "json");

// If deleted account was current
if (User.getProperty("current_account") == account) {
  User.setProperty("current_account", "", "string");
  User.setProperty("current_bot", "", "string");
}

Bot.sendMessage("✅ *𝑫𝒆𝒍𝒆𝒕𝒆𝒅 𝒂𝒄𝒄𝒐𝒖𝒏𝒕:* `" + account + "`");
Bot.runCommand("/start");

