/*CMD
  command: /get_new_account_name
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Edit Account Info

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("rename_account_old", params, "string");
Bot.sendMessage("📧 *𝑺𝒆𝒏𝒅 𝒏𝒆𝒘 𝒏𝒂𝒎𝒆 𝒇𝒐𝒓 𝒂𝒄𝒄𝒐𝒖𝒏𝒕:*");
Bot.runCommand("/rename_account_save");

