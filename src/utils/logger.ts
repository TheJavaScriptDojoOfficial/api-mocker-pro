// Colorful console logs
const colors = {
  reset: "\x1b[0m",
  dim: "\x1b[2m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
};

export function log(msg: string, color: keyof typeof colors = "reset"): void {
  console.log(`${colors[color]}${msg}${colors.reset}`);
}

export function logSuccess(msg: string): void {
  log(`✓ ${msg}`, "green");
}

export function logWarn(msg: string): void {
  log(`⚠ ${msg}`, "yellow");
}

export function logError(msg: string): void {
  log(`✗ ${msg}`, "red");
}
