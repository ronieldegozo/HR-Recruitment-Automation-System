import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? files(file) : /\.tsx?$/.test(file) ? [file] : [];
  }));
  return nested.flat();
}

const errors = [];
for (const file of await files("src")) {
  const source = await readFile(file, "utf8");
  const normalized = file.split(path.sep).join("/");
  if (normalized.startsWith("src/shared/") && /from\s+["'][^"']*features\//.test(source)) {
    errors.push(file + ": shared modules must not import features");
  }
  if (normalized.endsWith("/domain.ts") && /from\s+["'](?:react|next|lucide-react|[^"']*shared)/.test(source)) {
    errors.push(file + ": domain types must remain framework independent");
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Architecture boundaries passed.");
}