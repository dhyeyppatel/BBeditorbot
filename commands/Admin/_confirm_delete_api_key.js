/*CMD
  command: /confirm_delete_api_key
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

let index = parseInt(params);
let keys = Bot.getProperty("admin_api_keys") || [];

if (index >= 0 && index < keys.length) {
  let removed = keys.splice(index, 1);
  Bot.setProperty("admin_api_keys", keys, "json");
  Bot.sendMessage("✅ Deleted key: `" + removed[0] + "`");
} else {
  Bot.sendMessage("❌ Invalid selection.");
}

