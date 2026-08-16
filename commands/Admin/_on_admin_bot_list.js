/*CMD
  command: /on_admin_bot_list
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

let result = JSON.parse(content);
let list = Bot.getProperty("all_bot_results") || [];

for (var i = 0; i < result.length; i++) {
  let bot = result[i];
  list.push(bot.name + " (ID: " + bot.id + ")");
}

Bot.setProperty("all_bot_results", list, "json");
Bot.runCommand("/fetch_next_key");

