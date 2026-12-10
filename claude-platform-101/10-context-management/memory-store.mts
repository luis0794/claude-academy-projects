// A minimal file system backend for the memory tool.
// Claude sends commands with paths under /memories; we map them to a local
// folder (.memory/, ignored by git) and refuse any path that escapes it.
import { mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import type { MemoryToolHandlers } from "@anthropic-ai/sdk/helpers/beta/memory";

const ROOT = path.join(import.meta.dirname, ".memory");
const PREFIX = "/memories";

function resolvePath(memoryPath: string): string {
  if (memoryPath !== PREFIX && !memoryPath.startsWith(`${PREFIX}/`)) {
    throw new Error(`Path must start with ${PREFIX}: ${memoryPath}`);
  }
  const resolved = path.resolve(ROOT, "." + memoryPath.slice(PREFIX.length));
  if (resolved !== ROOT && !resolved.startsWith(ROOT + path.sep)) {
    throw new Error(`Path escapes the memory directory: ${memoryPath}`);
  }
  return resolved;
}

async function exists(filePath: string): Promise<boolean> {
  return stat(filePath).then(
    () => true,
    () => false,
  );
}

export const memoryHandlers: MemoryToolHandlers = {
  async view({ path: memoryPath, view_range }) {
    const target = resolvePath(memoryPath);
    await mkdir(ROOT, { recursive: true });
    if (!(await exists(target))) return `Path not found: ${memoryPath}`;
    if ((await stat(target)).isDirectory()) {
      const entries = await readdir(target);
      return entries.length
        ? `Contents of ${memoryPath}:\n${entries.map((e) => `- ${e}`).join("\n")}`
        : `${memoryPath} is empty.`;
    }
    const lines = (await readFile(target, "utf8")).split("\n");
    const [start, end] = view_range ?? [1, lines.length];
    return lines
      .slice(start - 1, end === -1 ? undefined : end)
      .map((line, i) => `${String(start + i).padStart(4)}\t${line}`)
      .join("\n");
  },
  async create({ path: memoryPath, file_text }) {
    const target = resolvePath(memoryPath);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, file_text, "utf8");
    return `File created: ${memoryPath}`;
  },
  async str_replace({ path: memoryPath, old_str, new_str }) {
    const target = resolvePath(memoryPath);
    const content = await readFile(target, "utf8");
    const count = content.split(old_str).length - 1;
    if (count !== 1) return `Expected exactly one match in ${memoryPath}, found ${count}.`;
    await writeFile(target, content.replace(old_str, new_str), "utf8");
    return `File edited: ${memoryPath}`;
  },
  async insert({ path: memoryPath, insert_line, insert_text }) {
    const target = resolvePath(memoryPath);
    const lines = (await readFile(target, "utf8")).split("\n");
    lines.splice(insert_line, 0, insert_text);
    await writeFile(target, lines.join("\n"), "utf8");
    return `Text inserted at line ${insert_line} in ${memoryPath}`;
  },
  async delete({ path: memoryPath }) {
    const target = resolvePath(memoryPath);
    if (target === ROOT) return "Refusing to delete the memory root.";
    await rm(target, { recursive: true, force: true });
    return `Deleted: ${memoryPath}`;
  },
  async rename({ old_path, new_path }) {
    const from = resolvePath(old_path);
    const to = resolvePath(new_path);
    await mkdir(path.dirname(to), { recursive: true });
    await rename(from, to);
    return `Renamed ${old_path} to ${new_path}`;
  },
};
