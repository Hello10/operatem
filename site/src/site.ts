import { pages, type Site } from "@diso.io/doc";

import hello10 from "./images/hello10.png";
import { NAV, REPOSITORY_URL } from "./nav";

/**
 * The site: a page for each page of `docs/`.
 *
 * A page is written once, as Markdown, and reads the same on the site and in
 * the repository.
 */
const site: Site = {
	title: "operatem",
	description:
		"A command line tool for a metarepo: a git repo whose submodules are projects of their own. See every repo's state at once, bring them all current, commit across them, and push them in the right order.",
	// Who makes it, linked back to.
	logo: {
		src: hello10,
		alt: "Hello10",
		href: "https://hello10.com/code",
		invert: true,
	},
	links: [
		{ label: "npm", href: "https://www.npmjs.com/package/operatem" },
		{ label: "GitHub", href: REPOSITORY_URL },
	],
	pages: pages(
		import.meta.glob("../../docs/**/*.md", { eager: true, import: "default" }),
		NAV,
	),
};

export default site;
