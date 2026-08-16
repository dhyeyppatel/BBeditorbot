/*CMD
  command: /admin_panel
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

var admins = [1123135015]; // your Telegram ID or multiple IDs

if (!admins.includes(user.telegramid)) {
  Bot.sendMessage("❌ You are not authorized.");
  return;
}

var keys = Bot.getProperty("admin_api_keys") || [];

var btns = [
  [{ title: "➕ Add API Key", command: "/admin_add_key" }],
  [{ title: "🧾 View All Keys", command: "/admin_list_keys" }],
  [{ title: "🗑 Delete API Key", command: "/admin_delete_key" }],
  [{ title: "📊 Show All Bots", command: "/admin_get_all_bots" }],
  [{ title: "📦 Backup All", command: "/backup" }],
  [{ title: "♻️ Restore", command: "/restore" }]
];

Bot.sendInlineKeyboard(btns, "*🛠 Admin Panel*\n\n✅ You have " + keys.length + " API keys saved.");

