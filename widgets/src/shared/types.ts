/**
 * ZEP 백엔드 <-> 위젯 간 postMessage 통신 타입 정의.
 *
 * 백엔드 스크립트(libs/)와 위젯(widgets/) 모두 이 타입을 import하여
 * 컴파일 타임에 통신 계약을 검증한다.
 */

/** 백엔드 -> 위젯으로 보내는 메시지 */
export type WidgetInboundMessage =
	| { type: "init"; payload: WidgetInitPayload }
	| { type: "show" }
	| { type: "hide" }
	| { type: "update"; payload: Record<string, unknown> };

export interface WidgetInitPayload {
	title?: string;
	message?: string;
	confirmText?: string;
	isMobile: boolean;
	isTablet: boolean;
	[key: string]: unknown;
}

/** 위젯 -> 백엔드로 보내는 메시지 */
export type WidgetOutboundMessage =
	| { type: "confirm" }
	| { type: "cancel" }
	| { type: "close" }
	| WidgetRearrangeMessage;

export interface WidgetRearrangeMessage {
	type: "WidgetRearrange";
	anchor?: string;
	width?: string;
	height?: string;
	top?: string;
}

/** 타입 안전한 postMessage 전송 */
export function sendToParent(msg: WidgetOutboundMessage): void {
	window.parent.postMessage(msg, "*");
}

/** 타입 안전한 postMessage 수신 리스너 등록 */
export function onParentMessage(handler: (msg: WidgetInboundMessage) => void): () => void {
	const listener = (e: MessageEvent) => {
		if (e.data?.type) {
			handler(e.data as WidgetInboundMessage);
		}
	};
	window.addEventListener("message", listener);
	return () => window.removeEventListener("message", listener);
}
