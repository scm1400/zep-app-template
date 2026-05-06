import { render } from "preact";
import { App } from "./App";
import { loadZepFont } from "../shared/widget-utils";
import "../shared/styles/variables.css";
import "../shared/styles/reset.css";

loadZepFont();

const root = document.getElementById("app");
if (root) {
	render(<App />, root);
}

// Dev 모드에서 DevPanel 로드 (production에서 tree-shake됨)
if (import.meta.env.DEV) {
	import("../shared/components/DevPanel").then(({ mountDevPanel }) => {
		mountDevPanel();
	});
}
