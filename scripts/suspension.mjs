import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CONFIG_PATH = path.resolve(__dirname, '../src/config/suspension.ts');

function readConfig() {
  return fs.readFileSync(CONFIG_PATH, 'utf8');
}

function parseField(source, name) {
  const match = source.match(new RegExp(`export const ${name}[^=]*=\\s*([^;]+);`));
  return match ? match[1].trim() : 'unknown';
}

const command = process.argv[2]?.toLowerCase() ?? 'status';
const content = readConfig();

if (command === 'on' || command === 'off') {
  const nextValue = command === 'on' ? 'true' : 'false';
  const pattern = /(export const SUSPENDED:\s*boolean\s*=\s*)(true|false)(\s*;)/;

  if (!pattern.test(content)) {
    console.error('Could not find `export const SUSPENDED: boolean = ...;` in src/config/suspension.ts');
    process.exit(1);
  }

  const updated = content.replace(pattern, `$1${nextValue}$3`);
  fs.writeFileSync(CONFIG_PATH, updated, 'utf8');
  console.log(`Operix Suspension Mode -> ${nextValue.toUpperCase()}`);
  console.log(`Config updated: ${CONFIG_PATH}`);
} else if (command === 'status') {
  console.log('--- Operix Suspension Configuration ---');
  console.log(`SUSPENDED:         ${parseField(content, 'SUSPENDED')}`);
  console.log(`SUSPENSION_REASON: ${parseField(content, 'SUSPENSION_REASON')}`);
  console.log(`SHOW_PORTFOLIO:    ${parseField(content, 'SHOW_PORTFOLIO')}`);
} else {
  console.error(`Unknown command "${command}". Use: on | off | status`);
  process.exit(1);
}
