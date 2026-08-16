/*CMD
  command: /save_account_name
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

User.setProperty("pending_account_name", message, "string");
Bot.sendMessage("🔑 *𝑵𝒐𝒘 𝒔𝒆𝒏𝒅 𝒕𝒉𝒆 𝑨𝑷𝑰 𝒌𝒆𝒚 𝒇𝒐𝒓 𝒕𝒉𝒊𝒔 𝒂𝒄𝒄𝒐𝒖𝒏𝒕:*");
Bot.runCommand("/save_account_token");

