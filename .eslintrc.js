module.exports = {
	parser: "@typescript-eslint/parser",
	parserOptions: {
		ecmaVersion: "latest",
		sourceType: "module",
		ecmaFeatures: {
			jsx: true,
		},
	},
	env: {
		browser: true,
		es2021: true,
		node: true,
	},
	extends: [
		"react-app",
		"react-app/jest",
		"plugin:react/recommended",
		"plugin:react-hooks/recommended",
		"plugin:@typescript-eslint/recommended",
		"plugin:prettier/recommended", // 必须放最后，覆盖前面格式规则
	],
	plugins: ["react", "react-hooks", "@typescript-eslint", "prettier"],
	settings: {
		react: {
			version: "detect", // 自动识别react19
		},
	},
	rules: {
		"prettier/prettier": "warn",
		"react/react-in-jsx-scope": "off", // react17+不用import React
		"react/prop-types": "off",
		"@typescript-eslint/no-explicit-any": "warn",
	},
};
