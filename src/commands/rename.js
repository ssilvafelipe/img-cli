import fs from "fs/promises";
import path from "path";
import { padNumber } from "../utils/format.js";

export const renameCommand = async (dir, base, options) => {
  const start = Number(options.start || 1);

  try {
    let files = await fs.readdir(dir);

    files.sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true })
    );

    const total = files.length;

    await Promise.all(
      files.map(async (file, i) => {
        const oldPath = path.join(dir, file);

        const stat = await fs.stat(oldPath);
        if (!stat.isFile()) return;

        const ext = path.extname(file);
        const num = padNumber(start + i, total + start);

        const newName = `${base}_${num}${ext}`;
        const newPath = path.join(dir, newName);

        await fs.rename(oldPath, newPath);

        console.log(`✅ ${file} → ${newName}`);
      })
    );

    console.log("🎉 Rename completo");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};