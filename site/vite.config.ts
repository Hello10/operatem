import docs from "@diso.io/doc/vite";
import { diagram } from "@hello10/diagrams";
import { defineConfig } from "vite-plus";

/** The site is the pages `site.ts` lists, built by @diso.io/doc: each as HTML
 * with its content in it, and as the Markdown it was made from. A `dgrm` block
 * of a page is drawn as the site is built. */
export default defineConfig({
	root: import.meta.dirname,
	plugins: [docs({ site: "src/site.ts", blocks: { dgrm: diagram } })],
	build: { outDir: "dist", emptyOutDir: true },
});
