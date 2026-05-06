import { createStore } from "zustand/vanilla";
import {
	type WidgetInitPayload,
	type WidgetOutboundMessage,
	sendToParent,
	onParentMessage,
} from "./types";

export interface WidgetState {
	/** 초기화 여부 */
	initialized: boolean;
	/** init 메시지의 payload */
	data: WidgetInitPayload | null;
	/** 모바일 여부 */
	isMobile: boolean;
	/** 태블릿 여부 */
	isTablet: boolean;

	/** 타입 안전한 메시지 전송 */
	send: (msg: WidgetOutboundMessage) => void;
	/** 위젯 숨기기 */
	hide: () => void;
	/** 위젯을 전체 화면으로 표시 */
	showFullscreen: () => void;
}

export const widgetStore = createStore<WidgetState>()((set, get) => ({
	initialized: false,
	data: null,
	isMobile: false,
	isTablet: false,

	send: msg => sendToParent(msg),

	hide: () => {
		window.parent.focus();
		sendToParent({
			type: "WidgetRearrange",
			anchor: "middle",
			width: "0px",
			height: "0px",
		});
	},

	showFullscreen: () => {
		const { isMobile } = get();
		if (isMobile) {
			sendToParent({
				type: "WidgetRearrange",
				anchor: "middle",
				width: "100%",
				height: "100%",
				top: "0px",
			});
		} else {
			sendToParent({
				type: "WidgetRearrange",
				anchor: "middle",
				width: `100%`,
				height: `100%`,
			});
		}
	},
}));

/** postMessage 수신을 store에 연결. 앱 시작 시 한 번 호출. */
export function initWidgetStore(): () => void {
	const cleanup = onParentMessage(msg => {
		switch (msg.type) {
			case "init":
				widgetStore.setState({
					initialized: true,
					data: msg.payload,
					isMobile: msg.payload.isMobile ?? false,
					isTablet: msg.payload.isTablet ?? false,
				});
				break;
			case "show":
				widgetStore.getState().showFullscreen();
				break;
			case "hide":
				widgetStore.getState().hide();
				break;
			case "update":
				widgetStore.setState(prev => ({
					data: prev.data ? { ...prev.data, ...msg.payload } : null,
				}));
				break;
		}
	});

	// Standalone mode: auto-init with sample data when not in an iframe
	if (window.parent === window) {
		widgetStore.setState({
			initialized: true,
			data: {
				title: "Hello!",
				message: "This is an example widget.",
				confirmText: "Confirm",
				isMobile: false,
				isTablet: false,
			},
		});
	}

	return cleanup;
}
