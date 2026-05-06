export function onPlayerJoined(player: ScriptPlayer) {
	ScriptApp.sayToAll(`${player.name} joined!`);
}

export function onPlayerLeft(player: ScriptPlayer) {
	ScriptApp.sayToAll(`${player.name} left!`);
}
