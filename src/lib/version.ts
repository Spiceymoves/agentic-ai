import fs from "node:fs";
import path from "node:path";

type PackageJson = {
  name?: string;
  version?: string;
};

export function getVersionInfo(): { name: string; version: string } {
  const pkgPath = path.join(process.cwd(), "package.json");

  try {
    const raw = fs.readFileSync(pkgPath, "utf8");
    const parsed = JSON.parse(raw) as PackageJson;

    return {
      name: parsed.name ?? "unknown",
      version: parsed.version ?? "unknown",
    };
  } catch {
    return { name: "unknown", version: "unknown" };
  }
}
