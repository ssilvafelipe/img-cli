import sharp from "sharp";
import path from "path";
import fs from "fs/promises";
import { getFiles } from "../utils/fs.js";

export const keyRemoveCommand = async (input, options) => {
  const recursive = options.recursive || false;

  // color a eliminar (default blanco)
  const targetColor = options.color || "#ffffff";

  const processFile = async (filePath) => {
    const ext = path.extname(filePath);

    const base = path.basename(filePath, ext);
    const dir = path.dirname(filePath);

    const output = path.join(dir, `${base}_cut.png`);

    try {
      const image = sharp(filePath);

      // obtenemos metadata
      const { width, height } = await image.metadata();

      const buffer = await image
        .ensureAlpha()
        .raw()
        .toBuffer();

      const pixels = Buffer.from(buffer);

      // parse simple hex
      const hex = targetColor.replace("#", "");
      const rKey = parseInt(hex.substring(0, 2), 16);
      const gKey = parseInt(hex.substring(2, 4), 16);
      const bKey = parseInt(hex.substring(4, 6), 16);

      // tolerancia
      const threshold = 30;

      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];

        const diff =
          Math.abs(r - rKey) +
          Math.abs(g - gKey) +
          Math.abs(b - bKey);

        if (diff < threshold) {
          pixels[i + 3] = 0; // alpha = transparente
        }
      }

      await sharp(pixels, {
        raw: { width, height, channels: 4 },
      })
        .png()
        .toFile(output);

      console.log(`✅ Key remove: ${output}`);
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

    console.log("🎉 Key removal completado");
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
};