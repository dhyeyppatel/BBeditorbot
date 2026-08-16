/*CMD
  command: /save_bot_name
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Save

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("pending_bot_name", message, "string");
Bot.sendMessage("🔢 *𝑵𝒐𝒘 𝒆𝒏𝒕𝒆𝒓 𝒕𝒉𝒆 𝒏𝒖𝒎𝒆𝒓𝒊𝒄 𝑩𝒐𝒕 𝑰𝑫:*");
Bot.runCommand("/save_bot_id");

