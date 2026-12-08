import { link, lstat, mkdir, mkdtemp, readFile, realpath, unlink, rmdir, writeFile } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { installBlocks, installFileNames } from "../src/install-data.mjs";

const fontFiles = ["fonts.css", "FONT-LICENSE.txt"];
const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);

async function readEntry(registry, id, expectedFiles) {
  let raw;
  if (/^https?:\/\//i.test(registry)) {
    const base = new URL(registry);
    if ((base.protocol !== "https:" && !localHosts.has(base.hostname)) || base.username || base.password) {
      throw new Error("Use an HTTPS registry or a local HTTP demo server.");
    }
    base.pathname = base.pathname.replace(/\/?$/, "/");
    const url = new URL(id + ".json", base);
    const result = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15_000) });
    if (!result.ok) throw new Error("Registry returned HTTP " + result.status + " for " + id + ".");
    raw = await result.text();
  } else {
    raw = await readFile(join(registry, id + ".json"), "utf8");
  }

  const entry = JSON.parse(raw);
  if (entry.schemaVersion !== 1 || entry.id !== id || !Array.isArray(entry.files) || entry.files.length !== expectedFiles.length) {
    throw new Error("Invalid registry entry for " + id + ".");
  }
  const files = new Map();
  for (const { name, content, encoding } of entry.files) {
    if (!expectedFiles.includes(name) || files.has(name) || typeof content !== "string" || !content.length) {
      throw new Error("Unexpected or missing registry file for " + id + ".");
    }
    if (name.endsWith(".webp")) {
      const asset = Buffer.from(content, "base64");
      if (encoding !== "base64" || asset.toString("base64") !== content
        || asset.toString("ascii", 0, 4) !== "RIFF" || asset.toString("ascii", 8, 12) !== "WEBP") {
        throw new Error("Invalid WebP asset for " + id + ".");
      }
      files.set(name, asset);
    } else {
      if (encoding != null) throw new Error("Unexpected encoding for " + name + ".");
      files.set(name, content);
    }
  }
  return files;
}

async function statIfPresent(path) {
  try {
    return await lstat(path);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return undefined;
  }
}

async function safeDirectory(root, target) {
  let directory = root;
  for (const segment of relative(root, target).split(sep)) {
    directory = join(directory, segment);
    try {
      await mkdir(directory);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    if (!(await lstat(directory)).isDirectory()) {
      throw new Error("Expected a regular directory at " + directory + ".");
    }
  }
}

async function existingFile(destination, content) {
  const info = await statIfPresent(destination);
  if (!info) return undefined;
  if (!info.isFile()) throw new Error("Expected a regular file at " + destination + ".");
  const matches = (await readFile(destination)).equals(Buffer.from(content));
  return matches ? "unchanged" : "preserved";
}

export async function installBlock({ id, cwd, registry, outDir, withFonts = false }) {
  if (!Object.hasOwn(installBlocks, id)) throw new Error("Unsupported VietBlock template: " + id);
  const root = await realpath(cwd);
  const source = /^https?:\/\//i.test(registry) ? registry : resolve(root, registry);
  const defaultFolder = (await statIfPresent(join(root, "src")))?.isDirectory() ? "src/vietblock" : "vietblock";
  const target = resolve(root, outDir ?? defaultFolder, id);
  const location = relative(root, target);
  if (isAbsolute(location) || location === ".." || location.startsWith(".." + sep)) {
    throw new Error("The install folder must be inside the current project.");
  }

  const files = await readEntry(source, id, installFileNames(id));
  if (withFonts) {
    for (const [name, content] of await readEntry(source, `${id}-fonts`, fontFiles)) {
      files.set(name, content);
    }
  }

  await safeDirectory(root, target);
  const results = await Promise.all(
    Array.from(files, async ([name, content]) => ({
      name, content, state: await existingFile(join(target, name), content),
    })),
  );
  const missing = results.filter((file) => !file.state);
  if (missing.length) {
    const stage = await mkdtemp(join(target, ".install-"));
    try {
      for (const { name, content } of missing) {
        await writeFile(join(stage, name), content, { flag: "wx" });
      }
      for (const file of missing) {
        const destination = join(target, file.name);
        try {
          // A same-volume hard link publishes a complete file without replacing edits.
          await link(join(stage, file.name), destination);
          file.state = "added";
        } catch (error) {
          if (error.code !== "EEXIST") throw error;
          file.state = (await existingFile(destination, file.content)) ?? "preserved";
        }
      }
    } finally {
      for (const { name } of missing) {
        await unlink(join(stage, name)).catch((error) => {
          if (error.code !== "ENOENT") throw error;
        });
      }
      await rmdir(stage);
    }
  }
  return { location, files: results.map(({ name, state }) => ({ name, state })) };
}
