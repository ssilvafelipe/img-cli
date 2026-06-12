import sharp from "sharp";
import path from "path";
import fs from "fs/promises";
import { getFiles } from "../utils/fs.js";

// extensiones soportadas
const VALID_EXT = [".png", ".webp", ".tiff", ".avif"];

export const flattenCommand = async (input, options) => {
  const recursive = options.recursive || false;
  const bg = options.bg || "white"; // white | black | custom hex

  const processFile = async (filePath) => {
    const ext = path.extname(filePath).toLowerCase();

    if (!VALID_EXT.includes(ext)) {
      console.log(`⏭️ Ignorado: ${filePath}`);
      return;
    }

    const base = path.basename(filePath, ext);
    const dir = path.dirname(filePath);

    const output = path.join(dir, `${base}_flat.png`);

    try {
      await sharp(filePath)
        .flatten({
          background: bg,
        })
        .png()
        .toFile(output);

      console.log(`✅ Flatten: ${output}`);
    } catch (err) {
      console.error(`❌ Error en ${filePath}`, err.message);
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

    console.log("🎉 Flatten completado");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};