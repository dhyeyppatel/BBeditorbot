/*CMD
  command: /admin_delete_key
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var keys = Bot.getProperty("admin_api_keys") || [];

if (keys.length === 0) {
  Bot.sendMessage("❌ No keys to delete.");
  return;
}

let btns = [];
for (let i = 0; i < keys.length; i++) {
  btns.push([{ title: "🗑 " + (i+1), command: "/confirm_delete_api_key " + i }]);
}

Bot.sendInlineKeyboard(btns, "🗑 *Choose which key to delete*");

