import { readFile, writeFile } from "node:fs/promises";
import { render } from "../dist-server/entry-server.js";

const files = ["index.html", "en/index.html", "404.html"];
const emptyRoot =
  /(<div id="root" data-language="([\w-]+)" data-page="([\w-]+)">)(<\/div>)/;

for (const file of files) {
  const path = new URL(`../dist/${file}`, import.meta.url);
  const html = await readFile(path, "utf8");

  // Without this check, a page could be published empty.
  if (!emptyRoot.test(html)) {
    throw new Error(`No empty #root element in dist/${file}`);
  }

  await writeFile(
    path,
    html.replace(
      emptyRoot,
      (_match, open, language, page, close) =>
        open + render(language, page) + close,
    ),
  );
}
