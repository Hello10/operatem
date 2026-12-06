/** The pages of the site, in the order the sidebar lists them: the home page,
 * then each group. A page is a file in `docs/`, named here by its path there
 * without its extension, and each group's pages are in a folder of their own.
 * The commands are in the order a day's work uses them. */
export const NAV = [
	"index",
	{
		title: "Guide",
		pages: ["guide/submodules", "guide/workflow", "guide/configuration"],
	},
	{
		title: "Commands",
		pages: [
			"commands/status",
			"commands/sync",
			"commands/commit",
			"commands/push",
			"commands/add",
			"commands/run",
			"commands/install",
		],
	},
] as const;

/** Where the source lives. */
export const REPOSITORY_URL = "https://github.com/Hello10/operatem";
