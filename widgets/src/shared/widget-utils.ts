/** ZEP 폰트 스타일시트 URL 반환 */
export function getZepFontUrl(): string {
	return "https://cdn-static-stage.zep.us/static/zep-script/css/typography.css";
}

/** ZEP 폰트 스타일시트를 동적으로 로드 */
export function loadZepFont(): void {
	const existing = document.querySelector('link[href*="typography.css"]');
	if (existing) return;

	document.head.appendChild(
		Object.assign(document.createElement("link"), {
			rel: "stylesheet",
			type: "text/css",
			href: getZepFontUrl(),
		})
	);
}
