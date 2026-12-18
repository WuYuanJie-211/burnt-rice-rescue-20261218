import { chmod, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const entry =
  "1. Kill the heat and lift only the clean upper rice onto a wide baking sheet, leaving the bottom untouched. " +
  "2. Spread grains thin for 3 minutes so trapped smoke evaporates without steaming them soft. " +
  "3. Toss with a knob of butter and serve.";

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
