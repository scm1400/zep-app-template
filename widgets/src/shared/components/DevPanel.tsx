import { render } from "preact";
import { useState, useEffect, useRef } from "preact/hooks";

interface LogEntry {
	direction: "in" | "out";
	data: unknown;
	time: string;
}

const DEFAULT_MESSAGE = JSON.stringify(
	{
		type: "init",
		payload: {
			title: "Hello!",
			message: "This is an example widget.",
			confirmText: "Confirm",
			isMobile: false,
			isTablet: false,
		},
	},
	null,
	2
);

function DevPanelUI({ targetIframe }: { targetIframe: HTMLIFrameElement | null }) {
	const [logs, setLogs] = useState<LogEntry[]>([]);
	const [messageJson, setMessageJson] = useState(DEFAULT_MESSAGE);
	const [jsonError, setJsonError] = useState<string | null>(null);
	const listenerAdded = useRef(false);

	const addLog = (direction: "in" | "out", data: unknown) => {
		const time = new Date().toLocaleTimeString();
		setLogs(prev => [{ direction, data, time }, ...prev].slice(0, 50));
	};

	const sendToWidget = (msg: unknown) => {
		if (!targetIframe?.contentWindow) return;
		addLog("out", msg);
		targetIframe.contentWindow.postMessage(msg, "*");
	};

	useEffect(() => {
		if (!targetIframe || listenerAdded.current) return;
		listenerAdded.current = true;
		window.addEventListener("message", e => {
			if (e.source === targetIframe.contentWindow && e.data?.type) {
				addLog("in", e.data);
			}
		});
	}, [targetIframe]);

	const handleJsonChange = (value: string) => {
		setMessageJson(value);
		try {
			JSON.parse(value);
			setJsonError(null);
		} catch (e) {
			setJsonError((e as Error).message);
		}
	};

	const handleSend = () => {
		try {
			sendToWidget(JSON.parse(messageJson));
			setJsonError(null);
		} catch (e) {
			setJsonError((e as Error).message);
		}
	};

	return (
		<div
			style={{
				fontFamily: "monospace",
				fontSize: "13px",
				padding: "12px",
				height: "100%",
				overflow: "auto",
			}}
		>
			<h3 style={{ margin: "0 0 12px", fontSize: "14px" }}>ZEP Mock Panel</h3>

			<fieldset style={{ marginBottom: "12px", padding: "8px" }}>
				<legend>Message (JSON)</legend>
				<textarea
					value={messageJson}
					onInput={e => handleJsonChange((e.target as HTMLTextAreaElement).value)}
					style={{
						width: "100%",
						height: "160px",
						fontFamily: "monospace",
						fontSize: "12px",
						resize: "vertical",
						border: jsonError ? "1px solid #e74c3c" : "1px solid #ccc",
						borderRadius: "4px",
						padding: "6px",
						boxSizing: "border-box",
					}}
					spellcheck={false}
				/>
				{jsonError && (
					<div style={{ color: "#e74c3c", fontSize: "11px", marginTop: "4px" }}>{jsonError}</div>
				)}
			</fieldset>

			<div style={{ display: "flex", gap: "4px", marginBottom: "12px", flexWrap: "wrap" }}>
				<button
					onClick={handleSend}
					disabled={!!jsonError}
					style={{
						padding: "4px 12px",
						background: jsonError ? "#ccc" : "#6758ff",
						color: "#fff",
						border: "none",
						borderRadius: "4px",
						cursor: jsonError ? "not-allowed" : "pointer",
					}}
				>
					Send
				</button>
				<button onClick={() => setLogs([])} style={{ padding: "4px 12px", cursor: "pointer" }}>
					Clear Log
				</button>
			</div>

			<div style={{ borderTop: "1px solid #ddd", paddingTop: "8px" }}>
				<strong>Message Log:</strong>
				{logs.map((log, i) => (
					<div
						key={i}
						style={{
							padding: "4px 0",
							borderBottom: "1px solid #eee",
							fontSize: "12px",
						}}
					>
						<span
							style={{
								color: log.direction === "out" ? "#6758ff" : "#e74c3c",
							}}
						>
							{log.direction === "out" ? "-> Widget" : "<- Widget"}
						</span>{" "}
						<span style={{ color: "#999" }}>{log.time}</span>
						<pre
							style={{
								margin: "2px 0 0",
								whiteSpace: "pre-wrap",
								fontSize: "11px",
							}}
						>
							{JSON.stringify(log.data, null, 2)}
						</pre>
					</div>
				))}
			</div>
		</div>
	);
}

/**
 * Dev 모드에서 호출. 현재 위젯을 iframe으로 감싸고 옆에 mock 패널을 배치한다.
 */
export function mountDevPanel(): void {
	if (new URLSearchParams(window.location.search).has("__widget_iframe")) return;

	const currentUrl = window.location.href;

	document.body.innerHTML = "";
	document.body.style.cssText = "margin:0;display:flex;height:100vh;overflow:hidden;";

	const iframe = document.createElement("iframe");
	iframe.src = currentUrl + (currentUrl.includes("?") ? "&" : "?") + "__widget_iframe=1";
	iframe.style.cssText = "flex:1;border:none;height:100%;";
	document.body.appendChild(iframe);

	const panel = document.createElement("div");
	panel.style.cssText =
		"width:320px;border-left:1px solid #ddd;background:#fafafa;overflow-y:auto;";
	document.body.appendChild(panel);

	iframe.onload = () => {
		render(<DevPanelUI targetIframe={iframe} />, panel);
	};
}
