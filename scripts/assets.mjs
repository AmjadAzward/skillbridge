import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public/runtime", { recursive: true });
for (const name of [
  "transformers.min.js",
  "ort-wasm-simd-threaded.jsep.mjs",
  "ort-wasm-simd-threaded.jsep.wasm",
]) {
  copyFileSync("node_modules/@huggingface/transformers/dist/" + name, "public/runtime/" + name);
}
copyFileSync("node_modules/pdfjs-dist/build/pdf.worker.min.mjs", "public/runtime/pdf.worker.min.mjs");

import sharp from "sharp";
for (const size of [192, 512]) {
  await sharp("app/icon.svg", { density: 1152 })
    .resize(size)
    .png()
    .toFile("public/runtime/app-" + size + ".png");
}
await sharp("app/icon.svg", { density: 1152 })
  .resize(384)
  .extend({ top: 64, bottom: 64, left: 64, right: 64, background: "#7c3aed" })
  .flatten({ background: "#7c3aed" })
  .png()
  .toFile("public/runtime/maskable.png");
copyFileSync("node_modules/@jitl/quickjs-wasmfile-release-sync/dist/emscripten-module.wasm","public/runtime/practice.wasm");
