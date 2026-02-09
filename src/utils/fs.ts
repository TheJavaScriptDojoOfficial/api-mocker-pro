// Safe file reading/writing
import { readFile, writeFile, mkdir } from "fs/promises";
import { dirname } from "path";

export async function readFileSafe(path: string): Promise<string | null> {
  try {
    return await readFile(path, "utf-8");
  } catch {
    return null;
  }
}

export async function writeFileSafe(
  path: string,
  content: string
): Promise<boolean> {
  try {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content, "utf-8");
    return true;
  } catch {
    return false;
  }
}
