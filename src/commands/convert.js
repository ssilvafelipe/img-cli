import sharp from "sharp";
import path from "path";
import fs from "fs/promises";
import { getFiles } from "../utils/fs.js";

const VALID_EXT = [".png", ".jpg", ".jpeg", ".webp", ".avif", ".tiff"];

export const convertCommand = async (input, options) => {
  const quality = Number(options.quality || 80);

  const processFile = async (filePath) => {
    const ext = path.extname(filePath).toLowerCase();

    if (!VALID_EXT.includes(ext)) return;

    const base = path.basename(filePath, ext);
    const dir = path.dirname(filePath);
    const output = path.join(dir, `${base}.webp`);

    try {
      await sharp(filePath).webp({ quality }).toFile(output);
      console.log(`✅ ${output}`);
    } catch (err) {
      console.error(`❌ ${filePath}`, err.message);
    }
  };

  try {
    const stat = await fs.stat(input);

    if (stat.isDirectory()) {
      const files = await getFiles(input, options.recursive);
      await Promise.all(files.map(processFile));
    } else {
      await processFile(input);
    }

    console.log("🎉 Conversión completa");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};