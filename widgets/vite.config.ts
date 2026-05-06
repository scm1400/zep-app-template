import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import {
	readdirSync,
	existsSync,
	cpSync,
	mkdirSync,
	renameSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { resolve, join } from "node:path";

const widgetsSrc = resolve(__dirname, "src");
const appsDir = resolve(__dirname, "..", "apps");

/** Auto-discover widget directories under src/ and return as multi-page input */
function getWidgetEntries(): Record<string, string> {
	const entries: Record<string, string> = {};
	const dirs = readdirSync(widgetsSrc, { withFileTypes: true });

	for (const dir of dirs) {
		if (dir.isDirectory() && dir.name !== "shared") {
			const htmlPath = join(widgetsSrc, dir.name, "index.html");
			if (existsSync(htmlPath)) {
				entries[dir.name] = htmlPath;
			}
		}
	}

	return entries;
}

// Post-build plugin: flatten dist output and copy to each app's res/widgets/
function flattenAndCopyPlugin() {
	return {
		name: "flatten-and-copy-to-apps",
		closeBundle() {
			const distDir = resolve(__dirname, "dist");
			if (!existsSync(distDir)) return;

			// Flatten: rename dist/<widget>/index.html to dist/<widget>.html, remove empty dirs
			const distEntries = readdirSync(distDir, { withFileTypes: true });
			for (const entry of distEntries) {
				if (!entry.isDirectory()) continue;
				const indexPath = join(distDir, entry.name, "index.html");
				if (existsSync(indexPath)) {
					renameSync(indexPath, join(distDir, `${entry.name}.html`));
					rmSync(join(distDir, entry.name), { recursive: true });
				}
			}

			// Copy flattened HTML files to each app's res/widgets/
			const appDirs = readdirSync(appsDir, { withFileTypes: true })
				.filter(d => d.isDirectory())
				.map(d => join(appsDir, d.name, "res", "widgets"));

			for (const appWidgetDir of appDirs) {
				mkdirSync(appWidgetDir, { recursive: true });
				for (const entry of readdirSync(distDir)) {
					if (entry.endsWith(".html")) {
						cpSync(join(distDir, entry), join(appWidgetDir, entry));
					}
				}
			}
		},
	};
}

/** Post-build plugin: generate a preview index.html listing all built widgets */
function generatePreviewIndex() {
	return {
		name: "generate-preview-index",
		closeBundle() {
			const distDir = resolve(__dirname, "dist");
			if (!existsSync(distDir)) return;

			const widgets = readdirSync(distDir)
				.filter(f => f.endsWith(".html") && f !== "index.html")
				.map(f => f.replace(".html", ""));

			const links = widgets.map(w => `\t\t<a href="/${w}.html">${w}</a>`).join("\n");

			const html = `<!doctype html>
<html lang="en">
	<head>
		<meta charset="UTF-8" />
		<title>ZEP Widgets Preview</title>
		<style>
			body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; max-width: 600px; margin: 40px auto; padding: 0 20px; color: #333; }
			h1 { font-size: 24px; margin-bottom: 8px; }
			p { color: #666; margin-bottom: 24px; }
			a { display: block; padding: 12px 16px; margin-bottom: 8px; border: 1px solid #ddd; border-radius: 8px; text-decoration: none; color: #6758ff; font-weight: 500; }
			a:hover { background: #f8f7ff; border-color: #6758ff; }
		</style>
	</head>
	<body>
		<h1>ZEP Widgets Preview</h1>
		<p>Select a widget to preview:</p>
${links}
	</body>
</html>`;

			writeFileSync(join(distDir, "index.html"), html);
		},
	};
}

export default defineConfig(({ mode }) => ({
	root: mode === "development" ? __dirname : resolve(__dirname, "src"),
	plugins: [
		preact(),
		...(mode === "production"
			? [viteSingleFile(), flattenAndCopyPlugin(), generatePreviewIndex()]
			: []),
	],
	build: {
		rollupOptions: {
			input: getWidgetEntries(),
		},
		outDir: resolve(__dirname, "dist"),
		emptyOutDir: true,
	},
	server: {
		port: 5174,
		open: "/dev/index.html",
	},
	resolve: {
		alias: {
			"@widget-shared": resolve(__dirname, "src/shared"),
		},
	},
}));
