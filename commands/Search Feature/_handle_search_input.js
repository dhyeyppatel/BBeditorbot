/*CMD
  command: /handle_search_input
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Search Feature

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("search_query", message, "string");

var accounts = User.getProperty("accounts");
var currentAccount = User.getProperty("current_account");

if (!accounts || !accounts[currentAccount]) {
  Bot.sendMessage("❌ No account selected.");
  return;
}

var token = accounts[currentAccount].token;

HTTP.get({
  url: "https://api.bots.business/v1/bots?api_key=" + token,
  success: "/on_search_filter",
  error: "/on_list_error"
});

