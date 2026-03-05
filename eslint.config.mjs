import pluginJs from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
	{
		files: ["./libs/**/*.ts", "./apps/**/*.ts"],
		...pluginJs.configs.recommended,
	},
	...tseslint.configs.recommended.map(config => ({
		...config,
		files: ["./libs/**/*.ts", "./apps/**/*.ts"],
	})),
	{
		files: ["./libs/**/*.ts", "./apps/**/*.ts"],

		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				ecmaVersion: "latest",
				sourceType: "module",
			},
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		plugins: {
			"@typescript-eslint": tseslint.plugin,
		},
		rules: {
			"no-unused-vars": "off",
			"@typescript-eslint/no-unused-vars": "off",
			"@typescript-eslint/ban-ts-comment": "off",
			"@typescript-eslint/no-explicit-any": "off",
			"@typescript-eslint/no-unused-expressions": "off",
			"no-empty": ["error", { allowEmptyCatch: true }],

			"no-restricted-globals": [
				"error",
				{
					name: "console",
					message:
						"console is not available in ZEP-SCRIPT. Use ZEP logging mechanisms instead.",
				},
				{
					name: "window",
					message: "window object is not available in ZEP-SCRIPT.",
				},
				{
					name: "document",
					message: "document object is not available in ZEP-SCRIPT.",
				},
				{
					name: "localStorage",
					message:
						"localStorage is not available in ZEP-SCRIPT. Use player.storage or ScriptApp.storage.",
				},
				{
					name: "sessionStorage",
					message:
						"sessionStorage is not available in ZEP-SCRIPT. Use player.tag for session data.",
				},
				{
					name: "fetch",
					message:
						"fetch is not available in ZEP-SCRIPT. Use ScriptApp.httpGet() or ScriptApp.httpPost().",
				},
				{
					name: "XMLHttpRequest",
					message:
						"XMLHttpRequest is not available in ZEP-SCRIPT. Use ScriptApp.httpGet() or ScriptApp.httpPost().",
				},
				{
					name: "Map",
					message:
						"ES6 Map is not available in ZEP-SCRIPT (Jint engine). Use Record<string, T> instead.",
				},
				{
					name: "process",
					message: "Node.js process object is not available in ZEP-SCRIPT.",
				},
				{
					name: "global",
					message: "Node.js global object is not available in ZEP-SCRIPT.",
				},
			],

			"no-restricted-properties": [
				"error",
				{
					object: "ScriptApp",
					property: "onJoinPlayer",
					message: "Only use in LifecycleManager.ts.",
				},
				{
					object: "ScriptApp",
					property: "onLeavePlayer",
					message: "Only use in LifecycleManager.ts.",
				},
				{
					object: "ScriptApp",
					property: "onUpdate",
					message: "Only use in LifecycleManager.ts.",
				},
				{
					object: "ScriptApp",
					property: "onDestroy",
					message: "Only use in LifecycleManager.ts.",
				},
				{
					object: "ScriptApp",
					property: "onStart",
					message: "Only use in LifecycleManager.ts.",
				},
			],
		},
	},
	{
		files: ["**/LifecycleManager.ts"],
		rules: {
			"no-restricted-properties": "off",
		},
	},
];
