// Lists every file under public/images so components can show a placeholder,
// instead of requesting a photograph that has not been added yet.
import { readdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("../public/", import.meta.url).pathname;
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const files = walk(join(root, "images")).map((f) => "/" + relative(root, f)).filter((f) => !f.endsWith(".DS_Store")).sort();
writeFileSync(new URL("../lib/image-manifest.json", import.meta.url), JSON.stringify(files, null, 2) + "\n");
console.log(`image manifest: ${files.length} files`);
