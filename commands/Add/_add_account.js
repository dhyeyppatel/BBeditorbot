/*CMD
  command: /add_account
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Add

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessage("📧 *𝑺𝒆𝒏𝒅 𝒎𝒆 𝒂𝒄𝒄𝒐𝒖𝒏𝒕 𝒏𝒂𝒎𝒆 (𝒍𝒊𝒌𝒆 𝒚𝒐𝒖𝒓 𝒆𝒎𝒂𝒊𝒍)*:");
Bot.runCommand("/save_account_name");

