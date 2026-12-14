import {
  newVariant,
  newQuickJSWASMModuleFromVariant,
  shouldInterruptAfterDeadline,
} from "quickjs-emscripten-core";
import variant from "@jitl/quickjs-wasmfile-release-sync";
self.onmessage = async ({ data }) => {
  try {
    const vm = await newQuickJSWASMModuleFromVariant(
      newVariant(variant, { wasmLocation: new URL("/runtime/practice.wasm", self.location.origin).href }),
    );
    const results = data.inputs.map((x: unknown) => {
      const output = vm.evalCode(
        '"use strict";\n' + data.code + "\n;JSON.stringify(solve(" + JSON.stringify(x) + "))",
        {
          shouldInterrupt: shouldInterruptAfterDeadline(Date.now() + 250),
          memoryLimitBytes: 8 * 1024 * 1024,
          maxStackSizeBytes: 256 * 1024,
        },
      );
      return typeof output === "string" ? output.slice(0, 250) : "undefined";
    });
    self.postMessage({ results });
  } catch (e) {
    self.postMessage({ error: String(e).slice(0, 200) || "Check your syntax and return value." });
  }
};
