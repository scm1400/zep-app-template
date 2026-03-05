/**
 * ZEP 위젯 공통 유틸리티.
 * 모든 위젯에서 import하여 사용할 수 있는 헬퍼 함수들.
 */

/** ZEP 위젯 메시지를 부모 윈도우에 전송 */
export function sendToParent(type: string, data?: Record<string, unknown>): void {
	window.parent.postMessage({ type, ...data }, "*");
}

/** 위젯 크기 조절 (WidgetRearrange) */
export function rearrangeWidget(options: {
	anchor?: string;
	width?: string;
	height?: string;
	top?: string;
}): void {
	sendToParent("WidgetRearrange", options);
}

/** 위젯 숨기기 (크기를 0으로) */
export function hideWidget(): void {
	window.parent.focus();
	rearrangeWidget({ anchor: "middle", width: "0px", height: "0px" });
}

/** 위젯을 전체 화면으로 표시 */
export function showWidgetFullscreen(): void {
	rearrangeWidget({
		anchor: "middle",
		width: `${window.screen.availWidth * 2}px`,
		height: `${window.screen.availHeight * 2}px`,
	});
}

/** ZEP 폰트 스타일시트 URL 반환 */
export function getZepFontUrl(): string {
	return document.URL.includes("https://zep.us")
		? "https://cdn-static.zep.us/static/zep-script/css/typography.css"
		: "https://cdn-static-stage.zep.us/static/zep-script/css/typography.css";
}

/** ZEP 폰트 스타일시트를 동적으로 로드 */
export function loadZepFont(): void {
	document.head.appendChild(
		Object.assign(document.createElement("link"), {
			rel: "stylesheet",
			type: "text/css",
			href: getZepFontUrl(),
		})
	);
}
