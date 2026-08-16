/*CMD
  command: /rename_bot
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Edit Bot Info

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var currentAccount = User.getProperty("current_account");
var accounts = User.getProperty("accounts") || {};

if (!accounts[currentAccount]) {
  Bot.sendMessage("❌ 𝑰𝒏𝒗𝒂𝒍𝒊𝒅 𝒂𝒄𝒄𝒐𝒖𝒏𝒕.");
  return;
}

var bots = accounts[currentAccount].bots || {};
var keys = Object.keys(bots);
if (keys.length === 0) {
  Bot.sendMessage("❌ 𝑵𝒐 𝒃𝒐𝒕𝒔 𝒕𝒐 𝒓𝒆𝒏𝒂𝒎𝒆.");
  return;
}

var buttons = [];
for (var i in keys) {
  buttons.push([{ title: "✏️ " + keys[i], command: "/get_new_bot_name " + keys[i] }]);
}
Bot.sendInlineKeyboard(buttons, "✏️ *𝑺𝒆𝒍𝒆𝒄𝒕 𝒃𝒐𝒕 𝒕𝒐 𝒓𝒆𝒏𝒂𝒎𝒆:*");

