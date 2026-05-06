(()=>{"use strict"
function onPlayerJoined(player){App.sayToAll(`${player.name} joined!`)}function onPlayerLeft(player){App.sayToAll(`${player.name} left!`)}function onChat(player,text){"!hello"===text&&player.sendMessage("Hello, ZEP Script!")}App.onInit.Add(()=>{App.sayToAll("Hello, ZEP Script!"),App.onJoinPlayer.Add(onPlayerJoined),App.onLeavePlayer.Add(onPlayerLeft),App.onSay.Add(onChat)})})()
