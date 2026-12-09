import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Short ETH to $1,380 by Dec 10 close as the Fed's fully-priced 25bp hike triggers sell-the-news; invalidate above $1,470.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.length > 0) {
    return path.resolve(envDir, "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath && envPath.length > 0) {
    return path.resolve(envPath);
  }
  const argPath = process.argv[2];
  if (argPath && argPath.length > 0) {
    const resolved = path.resolve(argPath);
    try {
      if (fs.statSync(resolved).isDirectory()) {
        return path.resolve(resolved, "entry.txt");
      }
    } catch {
      // Path does not exist yet: treat it as the output file path.
    }
    return resolved;
  }
  return "/output/entry.txt";
}

function main(): void {
  const outPath = resolveOutputPath();
  const dir = path.dirname(outPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(outPath, ENTRY, "utf8");
}

main();
