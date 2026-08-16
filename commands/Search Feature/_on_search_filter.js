/*CMD
  command: /on_search_filter
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Search Feature

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let result = JSON.parse(content);
let query = User.getProperty("search_query").toLowerCase();
let filtered = result.filter(bot => bot.name.toLowerCase().includes(query));

if (filtered.length === 0) {
  Bot.sendMessage("❌ No matching bots.");
  return;
}

let buttons = filtered.map(b => [{ title: b.name, command: "/select_bot " + b.id + "|" + b.name }]);
Bot.sendInlineKeyboard(buttons, "🔎 Select a bot:");

