// Copy unmodified template images into public/ for reliable local rendering.
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";

const sourceRoot = new URL("../src/", import.meta.url);
const destination = new URL("../public/template-assets/", import.meta.url);
await mkdir(destination, { recursive: true });
const files = [];
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const url = new URL(
      entry.name + (entry.isDirectory() ? "/" : ""),
      directory,
    );
    if (entry.isDirectory()) await collect(url);
    else if (/\.(?:js|jsx)$/.test(entry.name))
      files.push({ url, source: await readFile(url, "utf8") });
  }
}
await collect(sourceRoot);
const manifestUrl = new URL("manifest.json", destination);
const manifest = JSON.parse(
  await readFile(manifestUrl, "utf8").catch(() => "{}"),
);
const urls = [
  ...new Set(
    files.flatMap((file) =>
      [
        ...file.source.matchAll(
          /https:\/\/lh3\.googleusercontent\.com\/[^\s"'<>`]+/g,
        ),
      ].map(([url]) => url),
    ),
  ),
];
for (let start = 0; start < urls.length; start += 4) {
  await Promise.all(
    urls.slice(start, start + 4).map(async (url) => {
      const response = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36" },
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) {
        if ([403, 404].includes(response.status) && url.includes("/aida/")) {
          manifest[url] = "/favicon.svg";
          return;
        }
        throw new Error(`Template image returned ${response.status}`);
      }
      const type = response.headers.get("content-type") || "";
      const extension = type.includes("webp")
        ? ".webp"
        : type.includes("png")
          ? ".png"
          : ".jpg";
      const filename =
        createHash("sha256").update(url).digest("hex").slice(0, 16) + extension;
      await writeFile(
        new URL(filename, destination),
        Buffer.from(await response.arrayBuffer()),
      );
      manifest[url] = "/template-assets/" + filename;
    }),
  );
}
for (const file of files) {
  let next = file.source;
  for (const [url, local] of Object.entries(manifest))
    next = next.replaceAll(url, local);
  if (next !== file.source) await writeFile(file.url, next);
}
await writeFile(manifestUrl, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `Stored ${urls.length} template image references locally; original bytes are unchanged.`,
);
