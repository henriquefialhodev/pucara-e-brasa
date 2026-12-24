import { readFile, writeFile } from "node:fs/promises";
import { render } from "../dist-server/entry-server.js";

const files = ["index.html"];
const emptyRoot = /(<div id="root"[^>]*>)(<\/div>)/;

for (const file of files) {
  const path = new URL(`../dist/${file}`, import.meta.url);
  const html = await readFile(path, "utf8");

  // Without this check, a page could be published empty.
  if (!emptyRoot.test(html)) {
    throw new Error(`No empty #root element in dist/${file}`);
  }

  await writeFile(
    path,
    html.replace(emptyRoot, (_match, open, close) => open + render() + close),
  );
}
