import fs from "fs/promises";
import path from "path";

export const getFiles = async (dir, recursive = false) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });

  let files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory() && recursive) {
      files.push(...(await getFiles(fullPath, true)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
};