import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const ROOT = 'c:\\Users\\APEX INFINITY\\Downloads\\SWIFTPAYMODERN\\blank-canvas';
const serverPath = join(ROOT, 'server.js');

let src = readFileSync(serverPath, 'utf8').replace(/\r\n/g, '\n');

const OLD = `const CALLBACK_URL = process.env.RENDER_EXTERNAL_URL || process.env.CALLBACK_URL || 'http://localhost:5000';`;
const NEW = `const rawCallbackUrl = (
  process.env.CALLBACK_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  (process.env.FLY_APP_NAME ? \`https://\${process.env.FLY_APP_NAME}.fly.dev\` : '') ||
  'http://localhost:5000'
)
  .trim()
  .replace(/\\/api\\/.*$/i, '')
  .replace(/\\/+$/, '');
const CALLBACK_URL = /^https?:\\/\\//i.test(rawCallbackUrl)
  ? rawCallbackUrl
  : \`https://\${rawCallbackUrl}\`;
console.log('🔗 Effective CALLBACK_URL:', CALLBACK_URL);`;

if (!src.includes(OLD)) {
  console.error('❌ CALLBACK_URL anchor not found');
  process.exit(1);
}

src = src.replace(OLD, NEW);
writeFileSync(serverPath, src, 'utf8');
console.log('✅ Updated CALLBACK_URL normalization in server.js');
