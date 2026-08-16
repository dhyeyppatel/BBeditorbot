/*CMD
  command: /search_bot
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessage("🔍 Enter part of the bot name to search:");
Bot.runCommand("/handle_search_input");

