/* Rewrites each command page's usage; --check only reports staleness. A
   command with no page, and a page with no command, are both errors. */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { definitions, updatePage } from "../src/docs";

const folder = join(
	dirname(fileURLToPath(import.meta.url)),
	"..",
	"docs",
	"commands",
);
const commands = definitions();
const pages = readdirSync(folder)
	.filter((file) => file.endsWith(".md"))
	.map((file) => file.slice(0, -3));

const problems = [
	...[...commands.keys()]
		.filter((name) => !pages.includes(name))
		.map((name) => `the command "${name}" has no page in docs/commands`),
	...pages
		.filter((name) => !commands.has(name))
		.map((name) => `docs/commands/${name}.md is for no command`),
];

const check = process.argv.includes("--check");
for (const [name, command] of commands) {
	if (!pages.includes(name)) continue;
	const file = join(folder, `${name}.md`);
	const current = readFileSync(file, "utf-8");
	const next = updatePage(current, command);
	if (current === next) continue;
	if (check)
		problems.push(
			`docs/commands/${name}.md is out of date; run \`pnpm run docs\``,
		);
	else {
		writeFileSync(file, next);
		console.log(`docs/commands/${name}.md updated`);
	}
}

if (problems.length) {
	for (const problem of problems) console.error(problem);
	process.exit(1);
}
console.log("the command pages are up to date");
