// Loads every src/content/<name>.md file and exposes its front matter as
// `sections.<name>` in templates (the Markdown body is available as `body`).
import { readdirSync, readFileSync } from "node:fs";
import { join, basename } from "node:path";
import { load as parseYaml } from "js-yaml";

const dir = join(import.meta.dirname, "..", "content");
const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

export default function () {
  const sections = {};
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
    const path = join(dir, file);
    const match = readFileSync(path, "utf8").match(FRONT_MATTER);
    if (!match) throw new Error(`${path}: missing front matter`);
    let data;
    try {
      data = parseYaml(match[1]) ?? {};
    } catch (err) {
      throw new Error(`${path}: invalid YAML front matter\n${err.message}`);
    }
    sections[basename(file, ".md")] = { ...data, body: match[2].trim() };
  }
  return sections;
}
