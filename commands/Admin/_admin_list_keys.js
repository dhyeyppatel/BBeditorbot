/*CMD
  command: /admin_list_keys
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
  Bot.sendMessage("❌ No keys added.");
  return;
}
var msg = "*🔐 Admin Keys:*\n" + keys.map(k => "🔑 `" + k + "`").join("\n");
Bot.sendMessage(msg);

