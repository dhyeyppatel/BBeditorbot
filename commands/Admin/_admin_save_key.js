/*CMD
  command: /admin_save_key
  help: 
  need_reply: true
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

if (keys.includes(message)) {
  Bot.sendMessage("⚠️ This key already exists.");
  return;
}

keys.push(message);
Bot.setProperty("admin_api_keys", keys, "json");
Bot.sendMessage(
  "✅ *Key added successfully!*\n\n" +
  "Use `/admin_panel` to manage more.",
  { parse_mode: "Markdown" }
);

