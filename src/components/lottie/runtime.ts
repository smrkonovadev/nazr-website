import { DotLottie } from "@lottiefiles/dotlottie-web";

// Configure before any player exists. An explicit URL disables the library's CDN fallback.
DotLottie.setWasmUrl("/wasm/dotlottie-player.wasm");

let initialization: Promise<void> | undefined;
let warned = false;

export function warnOnce(error: unknown) {
  if (process.env.NODE_ENV === "development" && !warned) {
    warned = true;
    console.warn("Animation unavailable; keeping the static preview.", error);
  }
}

export function initializeLottie(): Promise<void> {
  // Retain rejected promises too: scrolling, Strict Mode and remounts must not retry.
  return (initialization ??= (async () => {
    const response = await fetch("/wasm/dotlottie-player.wasm", {
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`WASM request failed: ${response.status}`);
    const bytes = await response.arrayBuffer();
    // Validate before entering the library's noisy retry loader. A missing/corrupt binary
    // falls back without constructing players or triggering internal fetch retries.
    await WebAssembly.compile(bytes);
    const url = URL.createObjectURL(new Blob([bytes], { type: "application/wasm" }));
    try {
      DotLottie.setWasmUrl(url);
      await DotLottie.preload();
    } finally {
      URL.revokeObjectURL(url);
    }
  })());
}
