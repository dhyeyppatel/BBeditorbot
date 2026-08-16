/*CMD
  command: /delete_acc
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

var accounts = User.getProperty("accounts") || {};
var keys = Object.keys(accounts);
if (keys.length === 0) {
  Bot.sendMessage("❌ 𝑵𝒐 𝒂𝒄𝒄𝒐𝒖𝒏𝒕𝒔 𝒕𝒐 𝒅𝒆𝒍𝒆𝒕𝒆.");
  return;
}
var buttons = [];
for (var i in keys) {
  buttons.push([{ title: "🗑️ " + keys[i], command: "/confirm_delete_acc " + keys[i] }]);
}
Bot.sendInlineKeyboard(buttons, "⚠️ *𝑺𝒆𝒍𝒆𝒄𝒕 𝒕𝒉𝒆 𝒂𝒄𝒄𝒐𝒖𝒏𝒕 𝒕𝒐 𝒅𝒆𝒍𝒆𝒕𝒆:*");

