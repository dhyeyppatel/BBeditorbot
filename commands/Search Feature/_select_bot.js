/*CMD
  command: /select_bot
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

let data = params.split("|");
let id = data[0];
let name = data[1];

var currentAccount = User.getProperty("current_account");
var accounts = User.getProperty("accounts") || {};

if (!accounts[currentAccount]) return;

accounts[currentAccount].bots[name] = id;
User.setProperty("accounts", accounts, "json");
User.setProperty("current_bot", name, "string");

Bot.sendMessage("✅ Selected bot: `" + name + "`");
Bot.runCommand("/start");

