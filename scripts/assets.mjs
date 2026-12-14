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
