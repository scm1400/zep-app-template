import { onPlayerJoined, onPlayerLeft } from "./src/handlers/player";
import { onChat } from "./src/handlers/chat";

ScriptApp.onInit.Add(() => {
	ScriptApp.sayToAll("Hello, ZEP Script!");

	ScriptApp.onJoinPlayer.Add(onPlayerJoined);
	ScriptApp.onLeavePlayer.Add(onPlayerLeft);
	ScriptApp.onSay.Add(onChat);
});
