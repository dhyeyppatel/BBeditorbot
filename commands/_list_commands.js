/*CMD
  command: /list_commands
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

//let bot_id = User.getProperty("selected_bot_id");
let bot_id = "1963358";
let api_key = "XlgQ2-IT4Qw5NwQwmzMAyLyk9r8KgNRbxpEvs3rN";

if (!bot_id) {
  Bot.sendMessage("❌ No bot selected. Please use /get_bots or /search_bot to select a bot.");
  return;
}

HTTP.get({
  url: "https://api.bots.business/v1/bots/" + bot_id + "/commands?api_key=" + api_key,
  success: "/on_list_commands",
  error: "/on_list_error",
  headers: {
    "content-type": null,
    "accept": "application/json",
    "user-agent": "Mozilla/5.0"
  }
});

Bot.sendMessage("📦 Getting commands for your bot...");

