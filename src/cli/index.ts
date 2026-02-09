// Main CLI entry
import { parseArgs } from "node:util";
import { runInit } from "./commands/init";
import { runRecord } from "./commands/record";

const commands: Record<string, () => Promise<void>> = {
  init: runInit,
  record: runRecord,
};

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {},
  });
  const cmd = positionals[0] ?? "help";
  void values;
  if (cmd === "help" || !commands[cmd]) {
    console.log("Usage: api-mocker <init|record>");
    process.exit(0);
    return;
  }
  await commands[cmd]();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
