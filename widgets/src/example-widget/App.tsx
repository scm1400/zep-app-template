import { useEffect, useState } from "preact/hooks";
import { widgetStore, initWidgetStore } from "../shared/use-widget";
import styles from "../shared/styles/components.module.css";

export function App() {
	const [state, setState] = useState(widgetStore.getState());

	useEffect(() => {
		const unsub = widgetStore.subscribe(setState);
		const cleanup = initWidgetStore();
		// Sync in case store was updated before subscription
		setState(widgetStore.getState());
		return () => {
			cleanup();
			unsub();
		};
	}, []);

	useEffect(() => {
		if (state.initialized) {
			widgetStore.getState().showFullscreen();
		}
	}, [state.initialized]);

	if (!state.initialized || !state.data) return null;

	const { data, send, hide } = state;

	const handleConfirm = () => {
		send({ type: "confirm" });
		hide();
	};

	return (
		<div class={styles.overlay}>
			<div class={styles.card}>
				<h2 class={styles.title}>{data.title ?? "Hello!"}</h2>
				{data.message && <p class={styles.message}>{data.message}</p>}
				<button class={styles.buttonPrimary} onClick={handleConfirm}>
					{data.confirmText ?? "Confirm"}
				</button>
			</div>
		</div>
	);
}
