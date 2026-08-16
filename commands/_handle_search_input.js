/*CMD
  command: /handle_search_input
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("search_query", message, "string");

var token = "06bhtSZLTqYcUYqnOLeOX409l2lJKoinAf3WSMRR";

HTTP.get({
  url: "https://api.bots.business/v1/bots?api_key=" + token,
  success: "/on_search_filter",
  error: "/on_list_error",
  headers: {
    "content-type": null,
    "accept": "application/json",
    "user-agent": "Mozilla/5.0"
  }
});

Bot.sendMessage("🔄 Searching...");

