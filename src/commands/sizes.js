import sharp from "sharp";
import path from "path";
import fs from "fs/promises";
import { getFiles } from "../utils/fs.js";

// presets por defecto
const PRESETS = {
  thumb: 150,
  small: 480,
  medium: 768,
  large: 1200,
};

export const sizesCommand = async (input, options) => {
  const quality = Number(options.quality || 80);
  const outputDir = options.out || "variants";
  const recursive = options.recursive || false;

  const processFile = async (filePath) => {
    const ext = path.extname(filePath);
    const base = path.basename(filePath, ext);

    const dir = path.dirname(filePath);
    const outDir = path.join(dir, outputDir);

    await fs.mkdir(outDir, { recursive: true });

    const image = sharp(filePath);

    for (const [name, width] of Object.entries(PRESETS)) {
      const output = path.join(outDir, `${base}_${name}.webp`);

      try {
        await image
          .clone()
          .resize({ width })
          .webp({ quality })
          .toFile(output);

        console.log(`✅ ${output}`);
      } catch (err) {
        console.error(`❌ ${filePath}`, err.message);
      }
    }
  };

  try {
    const stat = await fs.stat(input);

    if (stat.isDirectory()) {
      const files = await getFiles(input, recursive);
      await Promise.all(files.map(processFile));
    } else {
      await processFile(input);
    }

    console.log("🎉 Variants generadas");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};