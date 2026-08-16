/*CMD
  command: /admin_get_all_bots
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
  Bot.sendMessage("❌ No API keys added.");
  return;
}

Bot.setProperty("all_bot_results", [], "json");
Bot.setProperty("fetch_key_index", 0, "integer");

Bot.runCommand("/fetch_bots_by_key");

