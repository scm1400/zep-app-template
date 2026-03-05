import { readdir, mkdir } from "node:fs/promises";
import { join } from "node:path";

const WIDGETS_SRC = join(import.meta.dir, "src");
const APPS_DIR = join(import.meta.dir, "..", "apps");

async function getWidgetEntries(): Promise<string[]> {
	const entries: string[] = [];
	const dirs = await readdir(WIDGETS_SRC, { withFileTypes: true });

	for (const dir of dirs) {
		if (dir.isDirectory() && dir.name !== "shared") {
			const htmlPath = join(WIDGETS_SRC, dir.name, "index.html");
			entries.push(htmlPath);
		}
	}

	return entries;
}

async function getAppDirs(): Promise<string[]> {
	const dirs = await readdir(APPS_DIR, { withFileTypes: true });
	return dirs.filter(d => d.isDirectory()).map(d => join(APPS_DIR, d.name, "res", "widgets"));
}

async function build(): Promise<void> {
	const entries = await getWidgetEntries();
	const appWidgetDirs = await getAppDirs();

	const targetApp = Bun.argv[2];

	for (const entry of entries) {
		const result = await Bun.build({
			entrypoints: [entry],
			target: "browser",
			minify: true,
		});

		for (const output of result.outputs) {
			const widgetName = entry.split("/").at(-2) ?? entry.split("\\").at(-2);
			const html = await output.text();

			for (const widgetDir of appWidgetDirs) {
				if (targetApp && !widgetDir.includes(targetApp)) continue;
				await mkdir(widgetDir, { recursive: true });
				await Bun.write(join(widgetDir, `${widgetName}.html`), html);
			}
		}
	}
}

build();
