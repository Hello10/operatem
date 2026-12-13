import assert from "node:assert/strict";
import { test } from "node:test";

import { definitions, renderUsage, updatePage } from "../src/docs";

test("renders a command's usage from its definition", () => {
	const commands = definitions();
	assert.match(
		renderUsage(commands.get("sync")!),
		/^```sh\noperatem sync \[--no-bump\]\n```/,
	);
	assert.match(
		renderUsage(commands.get("commit")!),
		/operatem commit -m <message>/,
	);
	assert.match(renderUsage(commands.get("commit")!), /\| `-m`, `--message` \|/);
	assert.match(
		renderUsage(commands.get("add")!),
		/operatem add --url <url> \[--name <name>\]/,
	);
	assert.doesNotMatch(renderUsage(commands.get("push")!), /\| Flag \|/);
});

test("updatePage replaces only the marked section and is idempotent", () => {
	const push = definitions().get("push")!;
	const page =
		"# push\n\nintro\n\n<!-- usage:start -->\nold\n<!-- usage:end -->\n\nouttro\n";
	const once = updatePage(page, push);
	assert.match(once, /^# push\n\nintro\n\n<!-- usage:start -->\n\n```sh\n/);
	assert.match(once, /<!-- usage:end -->\n\nouttro\n$/);
	assert.doesNotMatch(once, /\nold\n/);
	assert.equal(updatePage(once, push), once);
	assert.throws(() => updatePage("no markers", push), /markers/);
});
