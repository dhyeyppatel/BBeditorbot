/*CMD
  command: /commands_list
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Commands
  answer: hy


  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var accounts = User.getProperty("accounts") || {};
var currentAccount = User.getProperty("current_account");
var currentBot = User.getProperty("current_bot");

if (!currentAccount || !accounts[currentAccount] || !accounts[currentAccount].bots[currentBot]) {
  Bot.sendMessage("❌ Please switch to a valid account and bot first.");
  return;
}

let bot_id = accounts[currentAccount].bots[currentBot];
let api_key = accounts[currentAccount].token;

HTTP.get({
  url: "https://api.bots.business/v1/bots/" + bot_id + "/commands?api_key=" + api_key,
  success: "/on_list_commands",
  error: "/on_list_error"
});

Bot.sendMessage("📦 Getting commands for `" + currentBot + "`...");

