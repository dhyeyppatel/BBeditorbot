/*CMD
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
  answer: @dhyeye

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var token = "06bhtSZLTqYcUYqnOLeOX409l2lJKoinAf3WSMRR"; // Your account API key

HTTP.get({
  url: "https://api.bots.business/v1/bots?api_key=" + token,
  success: "/on_list_bots",  // Where to go after success
  error: "/on_list_error",   // If something goes wrong
  headers: {
    "content-type": null,  // Fixes bugs with some APIs
    "accept": "application/json",
    "user-agent": "Mozilla/5.0"  // Optional, helps look like browser
  }
});

Bot.sendMessage("🔄 Success! Bots from your BB account...");

