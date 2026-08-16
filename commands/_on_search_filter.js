/*CMD
  command: /on_search_filter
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

let result;

try {
  result = typeof content === "object" ? content : JSON.parse(content);
} catch (e) {
  Bot.sendMessage("❌ Failed to parse response.");
  return;
}

if (!Array.isArray(result)) {
  Bot.sendMessage("❌ Unexpected response format.");
  return;
}

let query = User.getProperty("search_query").toLowerCase();
let filtered = result.filter(bot => bot.name.toLowerCase().includes(query));

if (filtered.length === 0) {
  Bot.sendMessage("❌ No bots found matching: " + query);
  return;
}

let buttons = [];

for (let i = 0; i < filtered.length; i++) {
  let bot = filtered[i];
  buttons.push([{ title: bot.name, command: "/select_bot " + bot.id + "|" + bot.name }]);
}

Bot.sendInlineKeyboard(buttons, "🔎 Select a bot matching `" + query + "`", { parse_mode: "Markdown" });

