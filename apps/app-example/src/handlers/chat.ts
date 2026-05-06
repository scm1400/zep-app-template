export function onChat(player: ScriptPlayer, text: string) {
	if (text === "!hello") {
		player.sendMessage("Hello, ZEP Script!");
	}
}
