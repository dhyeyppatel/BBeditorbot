/*CMD
  command: /on_list_error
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

Bot.sendMessage("❌ Could not get bots. Please check your API key or network.");

Bot.inspect(http_status);
Bot.inspect(content);

