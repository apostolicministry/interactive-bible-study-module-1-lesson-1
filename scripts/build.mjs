import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = resolve(projectRoot, "dist");

const assetsToCopy = ["index.html", "src", "vendor"];

await rm(distDir, { recursive: true, force: true });
await mkdir(distDir, { recursive: true });

for (const asset of assetsToCopy) {
  await cp(resolve(projectRoot, asset), resolve(distDir, asset), {
    recursive: true,
  });
}

console.log("Production build created in dist/");
