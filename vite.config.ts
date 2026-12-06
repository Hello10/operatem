import { fmt, lint, staged } from "@hello10/config-vite-plus/base";
import { defineConfig } from "vite-plus";

// The package is the CLI built to one file, dist/cli.js, which is its `bin`.
// The tests run the source under node --test.
export default defineConfig({
	staged,
	lint,
	fmt: { ...fmt, ignorePatterns: [...fmt.ignorePatterns, "site/dist/**"] },
	pack: {
		entry: ["src/cli.ts"],
		format: ["esm"],
		platform: "node",
		target: "node20",
		// Keep dist/cli.js, which package.json names as the bin.
		fixedExtension: false,
	},
});
