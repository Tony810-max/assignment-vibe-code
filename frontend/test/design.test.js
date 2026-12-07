import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import config from "../tailwind.config.js";

const frontend = new URL("../", import.meta.url);
const design = readFileSync(
  new URL("../../templates/DESIGN.md", import.meta.url),
  "utf8",
);
const allowed = new Set(
  [...design.matchAll(/#[a-f\d]{6}\b/gi)].map(([value]) => value.toLowerCase()),
);

test("shared palette matches DESIGN.md and all authored UI colors use it", () => {
  const frontmatter = design.split("---")[1];
  for (const [, token, color] of frontmatter.matchAll(
    /^  ([\w-]+): '(#[a-f\d]{6})'/gim,
  )) {
    assert.equal(
      config.theme.colors[token]?.toLowerCase(),
      color.toLowerCase(),
      token,
    );
  }
  function inspect(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const url = new URL(
        entry.name + (entry.isDirectory() ? "/" : ""),
        directory,
      );
      if (entry.isDirectory()) {
        inspect(url);
        continue;
      }
      if (!/\.(?:css|jsx?|svg)$/.test(entry.name)) continue;
      const source = readFileSync(url, "utf8");
      for (const [color] of source.matchAll(/#[a-f\d]{6}\b/gi))
        assert.ok(
          allowed.has(color.toLowerCase()),
          `${url.pathname}: ${color}`,
        );
      for (const [, r, g, b] of source.matchAll(
        /rgba?\((\d+),\s*(\d+),\s*(\d+)/g,
      )) {
        const color =
          "#" +
          [r, g, b]
            .map((value) => Number(value).toString(16).padStart(2, "0"))
            .join("");
        assert.ok(allowed.has(color), `${url.pathname}: ${color}`);
      }
    }
  }
  inspect(new URL("src/", frontend));
  inspect(new URL("public/", frontend));
});

test("styles resolve independently of the launch directory and fonts are local", () => {
  assert.equal(config.content.relative, true);
  const index = readFileSync(new URL("index.html", frontend), "utf8");
  assert.equal((index.match(/href="\/fonts\/fonts.css"/g) || []).length, 1);
  assert.doesNotMatch(index, /fonts\.googleapis|cdn\.tailwindcss/);
  const css = readFileSync(new URL("public/fonts/fonts.css", frontend), "utf8");
  for (const [, path] of css.matchAll(/url\((\/fonts\/[^)]+)\)/g)) {
    assert.ok(
      existsSync(fileURLToPath(new URL("public" + path, frontend))),
      path,
    );
  }
});
