/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Start

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var accounts = User.getProperty("accounts");
var currentAccount = User.getProperty("current_account") || "❌ Not Set";
var currentBot = User.getProperty("current_bot") || "❌ Not Set";

var api = "❌ Not Set";
var botid = "❌ Not Set";
if (accounts && accounts[currentAccount]) {
  api = accounts[currentAccount].token;
  var bots = accounts[currentAccount].bots || {};
  if (bots[currentBot]) {
    botid = bots[currentBot];
  }
}

var buttons = [
  [{ title: "➕ Add Account", command: "/add_account" }, { title: "👥 Switch Account", command: "/switch_account" }],
  [{ title: "➕ Add Bot", command: "/add_bot" }, { title: "🤖 Switch Bot", command: "/switch_bot" }],
  [{ title: "📋 List Commands", command: "/commands_list" }, { title: "🔍 Search Bot", command: "/search_bot" }],
  [{ title: "➕ Add Command", command: "/add" }, { title: "🛠 Admin Panel", command: "/admin_panel" }],
  [{ title: "📋 Get Bots", command: "/get_bots" }],
];

Bot.sendInlineKeyboard(buttons,
  "*👋 Welcome to BB Bot Manager*\n\n" +
  "👤 *Account:* `" + currentAccount + "`\n" +
  "🤖 *Bot:* `" + currentBot + "`\n" +
  "🔑 *API Key:* `" + api + "`\n" +
  "🆔 *Bot ID:* `" + botid + "`"
);

