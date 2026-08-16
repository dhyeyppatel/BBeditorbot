/*CMD
  command: /on_list_commands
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
  Bot.sendMessage("❌ Failed to read commands: " + e.message);
  return;
}

if (!Array.isArray(result) || result.length === 0) {
  Bot.sendMessage("❌ No commands found in this bot.");
  return;
}

let msg = "📋 Commands in selected bot:\n\n";
let count = 0;

for (let i = 0; i < result.length; i++) {
  let cmd = result[i];
  msg += "• " + cmd.command + "\n";
  count++;

  if (count >= 30 || i === result.length - 1) {
    Api.sendMessage({
      chat_id: user.telegramid,
      text: msg
    });
    msg = "";
    count = 0;
  }
}

