/*CMD
  command: /on_list_bots
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Commands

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
  Bot.sendMessage("❌ Failed to read data: " + e.message);
  return;
}

if (!Array.isArray(result) || result.length === 0) {
  Bot.sendMessage("❌ No bots found in your account.");
  return;
}

let msg = "🤖 *Your Bots:*\n\n";
let count = 0;

for (let i = 0; i < result.length; i++) {
  let bot = result[i];
  msg += "• " + bot.name + " (ID: " + bot.id + ")\n";
  count++;

  if (count >= 10 || i === result.length - 1) {
    Api.sendMessage({
      chat_id: user.telegramid,
      text: msg,
      parse_mode: "Markdown"
    });
    msg = "";
    count = 0;
  }
}

