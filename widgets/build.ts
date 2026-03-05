import { readdir, readFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const WIDGETS_SRC = join(import.meta.dir, "src");
const APPS_DIR = join(import.meta.dir, "..", "apps");

async function getWidgetDirs(): Promise<string[]> {
	const dirs = await readdir(WIDGETS_SRC, { withFileTypes: true });
	return dirs.filter(d => d.isDirectory() && d.name !== "shared").map(d => d.name);
}

async function getAppWidgetDirs(): Promise<string[]> {
	const dirs = await readdir(APPS_DIR, { withFileTypes: true });
	return dirs.filter(d => d.isDirectory()).map(d => join(APPS_DIR, d.name, "res", "widgets"));
}

async function bundleScript(widgetDir: string): Promise<string> {
	const scriptPath = join(WIDGETS_SRC, widgetDir, "script.ts");
	const result = await Bun.build({
		entrypoints: [scriptPath],
		target: "browser",
		minify: true,
		bundle: true,
	});

	if (!result.success) {
		throw new Error(`Build failed for ${widgetDir}: ${result.logs.join("\n")}`);
	}

	return await result.outputs[0].text();
}

async function buildWidget(widgetName: string): Promise<string> {
	const widgetDir = join(WIDGETS_SRC, widgetName);

	// 1. HTML 템플릿 읽기
	let html = await readFile(join(widgetDir, "index.html"), "utf-8");

	// 2. CSS 읽고 인라인
	try {
		const css = await readFile(join(widgetDir, "style.css"), "utf-8");
		html = html.replace(
			/<link\s+rel="stylesheet"\s+href="\.\/style\.css"\s*\/?>/,
			`<style>\n${css}\n</style>`
		);
	} catch {
		// style.css가 없으면 무시
	}

	// 3. TS를 Bun으로 번들링하고 인라인
	try {
		const js = await bundleScript(widgetName);
		html = html.replace(
			/<script\s+src="\.\/script\.ts"\s*><\/script>/,
			`<script>\n${js}\n</script>`
		);
	} catch {
		// script.ts가 없으면 무시
	}

	return html;
}

async function build(): Promise<void> {
	const widgetNames = await getWidgetDirs();
	const appWidgetDirs = await getAppWidgetDirs();
	const targetApp = Bun.argv[2];

	for (const widgetName of widgetNames) {
		const html = await buildWidget(widgetName);

		for (const widgetDir of appWidgetDirs) {
			if (targetApp && !widgetDir.includes(targetApp)) continue;
			await mkdir(widgetDir, { recursive: true });
			await Bun.write(join(widgetDir, `${widgetName}.html`), html);
		}
	}
}

build();
