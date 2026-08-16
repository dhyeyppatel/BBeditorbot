/*CMD
  command: /admin_add_key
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

Bot.sendMessage("🔑 Send me the *BB API Key* to add:");
Bot.runCommand("/admin_save_key");

