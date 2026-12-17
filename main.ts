import { chmod, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const entry =
  "1. Set the pot base in 2 cm of cold water for 2 minutes to stop the scorching cold. " +
  "2. Lift only the clean top layer into a fresh bowl; never scrape the dark bottom. " +
  "3. Lay half a raw onion on top, lid on for 10 minutes to draw out the burnt odor, then remove it.";

const outPath = process.env.ENTRY_OUT || "/output/entry.txt";

async function main(): Promise<void> {
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry length out of range: ${entry.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const steps = entry.match(/(?:^|\s)([123])\.\s/g) ?? [];
  if (steps.length !== 3 || /(?:^|\s)4\.\s/.test(entry)) {
    throw new Error(`entry must have exactly 3 numbered steps, found ${steps.length}`);
  }
  for (const n of [1, 2, 3]) {
    if (!entry.includes(`${n}. `)) {
      throw new Error(`missing step ${n}`);
    }
  }
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, entry, "utf8");
  await chmod(outPath, 0o644);
  const back = await readFile(outPath, "utf8");
  if (back !== entry) {
    throw new Error("read-back mismatch");
  }
  const st = await stat(outPath);
  if ((st.mode & 0o777) !== 0o644) {
    throw new Error(`unexpected mode: ${(st.mode & 0o777).toString(8)}`);
  }
  if (back.length < 1 || back.length > 280) {
    throw new Error(`read-back length out of range: ${back.length}`);
  }
  const backSteps = back.match(/(?:^|\s)([123])\.\s/g) ?? [];
  if (backSteps.length !== 3) {
    throw new Error(`read-back must keep exactly 3 steps, found ${backSteps.length}`);
  }
  console.log(`ok: wrote ${back.length} characters to ${outPath}`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
