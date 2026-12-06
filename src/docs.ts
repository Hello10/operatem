import type { CommandDefinition } from "./CommandDefinition";
/**
 * Writes each command's usage into its page in `docs/commands/`, from the
 * command's definition, so a page cannot drift from what the CLI accepts.
 * `scripts/docs.ts` is the runner (`pnpm run docs`, `pnpm run docs --check`).
 */
import * as commands from "./commands";

type Flag = NonNullable<CommandDefinition["flags"]>[number];

const START = "<!-- usage:start -->";
const END = "<!-- usage:end -->";

/** Every command by name, in the order the usage text lists them. */
export function definitions(): Map<string, CommandDefinition> {
	return new Map(
		(Object.values(commands) as CommandDefinition[]).map((command) => [
			command.name,
			command,
		]),
	);
}

/** A flag's name as it is typed: `-m`, `--workspace`, `--no-fetch`. */
function flagName(flag: Flag): string {
	if (flag.name === "message") return "-m";
	return flag.on ? `--no-${flag.name}` : `--${flag.name}`;
}

/** A flag as it is typed, with what it takes: `--workspace <name>`. */
export function flagUsage(flag: Flag): string {
	return flag.value ? `${flagName(flag)} <${flag.value}>` : flagName(flag);
}

function signature(command: CommandDefinition): string {
	const args = command.args.map((arg) =>
		arg.required ? `<${arg.name}>` : `[${arg.name}]`,
	);
	const flags = (command.flags ?? []).map((flag) =>
		flag.required ? flagUsage(flag) : `[${flagUsage(flag)}]`,
	);
	return ["operatem", command.name, ...args, ...flags].join(" ");
}

/** A command's usage: how it is written, and what each flag is for. */
export function renderUsage(command: CommandDefinition): string {
	const flags = (command.flags ?? []).map((flag) => {
		const name =
			flag.name === "message" ? "`-m`, `--message`" : `\`${flagName(flag)}\``;
		return `| ${name} | ${flag.description} |`;
	});
	return [
		"```sh",
		signature(command),
		"```",
		...(flags.length ? ["", "| Flag | |", "| --- | --- |", ...flags] : []),
	].join("\n");
}

/** A command's page with its usage written between the markers. */
export function updatePage(page: string, command: CommandDefinition): string {
	const start = page.indexOf(START);
	const end = page.indexOf(END);
	if (start === -1 || end === -1 || end < start)
		throw new Error(
			`docs/commands/${command.name}.md needs ${START} and ${END} markers`,
		);
	return `${page.slice(0, start + START.length)}\n\n${renderUsage(command)}\n\n${page.slice(end)}`;
}
