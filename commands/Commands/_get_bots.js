/*CMD
  command: /get_bots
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

var accounts = User.getProperty("accounts") || {};
var currentAccount = User.getProperty("current_account");

if (!currentAccount || !accounts[currentAccount]) {
  Bot.sendMessage("❌ No account selected. Use /switch_account first.");
  return;
}

var token = accounts[currentAccount].token;

HTTP.get({
  url: "https://api.bots.business/v1/bots?api_key=" + token,
  success: "/on_list_bots",
  error: "/on_list_error",
  headers: {
    "content-type": null,
    "accept": "application/json"
  }
});

Bot.sendMessage("🔄 Getting bots from your BB account...");

