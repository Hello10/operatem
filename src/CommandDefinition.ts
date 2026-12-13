import React from "react";

export interface CommandDefinition {
	name: string;
	description: string;
	args: Array<{
		name: string;
		description: string;
		required: boolean;
	}>;
	flags?: Array<{
		name: string;
		description: string;
		required: boolean;
		/** What the flag takes, as usage names it. A flag without one is on or off. */
		value?: string;
		/** The flag is on unless it is turned off, as `--no-<name>`. Its description says what turning it off does. */
		on?: boolean;
	}>;
	example?: string;
	component: React.ComponentType<any>;
	validate: (
		args: string[],
		flags?: Record<string, any>,
	) => { valid: boolean; error?: string };
}

export interface CommandGroup {
	name: string;
	description: string;
	aliases?: string[];
	commands: Record<string, CommandDefinition>;
}
