const path = require("path");
const TerserPlugin = require("terser-webpack-plugin");
const TsconfigPathsPlugin = require("tsconfig-paths-webpack-plugin");

module.exports = {
	mode: "production",
	entry: "./main.ts",
	module: {
		rules: [
			{ test: /\.ts$/, use: "babel-loader", exclude: /node_modules/ },
			{
				test: /\.ts$/,
				loader: "ts-loader",
				options: {
					transpileOnly: false,
				},
				exclude: /node_modules/,
			},
		],
	},
	resolve: {
		extensions: [".ts", ".js"],
		plugins: [
			new TsconfigPathsPlugin({
				configFile: path.resolve(__dirname, "../../tsconfig.json"),
			}),
		],
		alias: {
			"zep-script": path.resolve(__dirname, "node_modules/zep-script"),
		},
	},
	output: {
		filename: "[name].js",
		globalObject: "this",
		path: path.resolve(__dirname, "res"),
	},
	optimization: {
		minimize: true,
		minimizer: [
			new TerserPlugin({
				extractComments: false,
				parallel: true,
				terserOptions: {
					compress: {
						unused: true,
						dead_code: true,
						arrows: true,
						collapse_vars: true,
						reduce_vars: true,
						if_return: true,
						join_vars: true,
						loops: true,
						evaluate: true,
						passes: 2,
					},
					mangle: false,
					format: {
						comments: false,
						indent_level: 2,
						quote_style: 0,
						semicolons: false,
						ecma: 5,
					},
				},
			}),
		],
	},
};
