/*CMD
  command: /rename_account_save
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Edit Account Info

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var newName = message;
var oldName = User.getProperty("rename_account_old");

var accounts = User.getProperty("accounts") || {};
if (!accounts[oldName]) {
  Bot.sendMessage("❌ 𝑶𝒍𝒅 𝒂𝒄𝒄𝒐𝒖𝒏𝒕 𝒏𝒐𝒕 𝒇𝒐𝒖𝒏𝒅.");
  return;
}

accounts[newName] = accounts[oldName];
delete accounts[oldName];

User.setProperty("accounts", accounts, "json");

// Update current if renamed
if (User.getProperty("current_account") == oldName) {
  User.setProperty("current_account", newName, "string");
}

Bot.sendMessage("✅ *𝑹𝒆𝒏𝒂𝒎𝒆𝒅 𝒂𝒄𝒄𝒐𝒖𝒏𝒕 𝒕𝒐:* `" + newName + "`");
Bot.runCommand("/start");

