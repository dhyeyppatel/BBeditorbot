/*CMD
  command: /fetch_bots_by_key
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
var index = Bot.getProperty("fetch_key_index") || 0;

if (index >= keys.length) {
  Bot.sendMessage("✅ All bots loaded from saved API keys.");
  return;
}

var token = keys[index];

HTTP.get({
  url: "https://api.bots.business/v1/bots?api_key=" + token,
  success: "/on_admin_bot_list",
  error: "/fetch_next_key",
  headers: {
    "content-type": null
  },
  bb_options: {
    current_index: index
  }
});

