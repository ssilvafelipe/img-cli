#!/usr/bin/env node

import { Command } from "commander";
import { convertCommand } from "../src/commands/convert.js";
import { renameCommand } from "../src/commands/rename.js";
import { sizesCommand } from "../src/commands/sizes.js";

const program = new Command();

program
  .name("img")
  .description("🖼️ Image CLI utility")
  .version("1.0.0");

// comando convert
program
  .command("convert")
  .argument("<input>", "archivo o carpeta")
  .option("-q, --quality <number>", "calidad webp", 80)
  .option("--recursive", "procesar subcarpetas")
  .action(convertCommand);

// comando rename
program
  .command("rename")
  .argument("<path>", "carpeta")
  .argument("<base>", "nombre base")
  .option("-s, --start <number>", "inicio", 1)
  .action(renameCommand);

// comando sizes
program
  .command("sizes")
  .argument("<input>", "archivo o carpeta")
  .option("-q, --quality <number>", "calidad webp", 80)
  .option("-o, --out <folder>", "carpeta de salida", "variants")
  .option("--recursive", "procesar subcarpetas")
  .action(sizesCommand);

program.parse();