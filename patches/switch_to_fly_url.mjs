import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const ROOT = 'c:\\Users\\APEX INFINITY\\Downloads\\SWIFTPAYMODERN\\blank-canvas';
const OLD_URL = 'https://swiftpay-backend-uvv9.onrender.com';
const NEW_URL = 'https://swiftpayfinancial.fly.dev';

const files = [
  'vercel.json',
  'vite.config.ts',
  'public/openapi.yaml',
  'src/pages/DashboardWallet.tsx',
  'src/pages/DeveloperPortal.tsx',
];

for (const rel of files) {
  const full = join(ROOT, rel);
  const src = readFileSync(full, 'utf8');
  const count = src.split(OLD_URL).length - 1;
  if (count === 0) {
    console.log(`⚠️  No occurrences in ${rel}`);
    continue;
  }
  const updated = src.split(OLD_URL).join(NEW_URL);
  writeFileSync(full, updated, 'utf8');
  console.log(`✅ Updated ${count} occurrence(s) in ${rel}`);
}
