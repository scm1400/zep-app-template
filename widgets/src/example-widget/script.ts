import {
	loadZepFont,
	showWidgetFullscreen,
	hideWidget,
	sendToParent,
} from "../shared/widget-utils";

loadZepFont();

window.addEventListener("message", (e: MessageEvent) => {
	const { type } = e.data;

	if (type === "init") {
		const title = document.getElementById("title") as HTMLHeadingElement;
		const message = document.getElementById("message") as HTMLParagraphElement;

		title.textContent = e.data.title ?? "Hello!";
		message.textContent = e.data.message ?? "This is an example widget.";

		showWidgetFullscreen();
	} else if (type === "hide") {
		hideWidget();
	}
});

function handleConfirm(): void {
	sendToParent("confirm");
	hideWidget();
}

// Expose to HTML onclick
(window as unknown as Record<string, unknown>).handleConfirm = handleConfirm;
