/*CMD
  command: /fetch_next_key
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

var index = Bot.getProperty("fetch_key_index") || 0;
Bot.setProperty("fetch_key_index", index + 1, "integer");
Bot.runCommand("/fetch_bots_by_key");

