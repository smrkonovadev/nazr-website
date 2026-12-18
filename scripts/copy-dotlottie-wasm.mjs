import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

// Resolve through the React wrapper so the binary always matches its runtime version.
const require = createRequire(import.meta.url);
const runtimeRequire = createRequire(require.resolve("@lottiefiles/dotlottie-react"));
const source = join(dirname(runtimeRequire.resolve("@lottiefiles/dotlottie-web")), "dotlottie-player.wasm");
const destination = new URL("../public/wasm/dotlottie-player.wasm", import.meta.url);
await mkdir(new URL("../public/wasm/", import.meta.url), { recursive: true });
await copyFile(source, destination);
console.log("Copied matching DotLottie WASM to public/wasm/dotlottie-player.wasm");
