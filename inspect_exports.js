import * as benchmarkData from './src/data/benchmarkData.js';
import fs from 'fs';
import path from 'path';

console.log('--- benchmarkData exports ---');
console.log(Object.keys(benchmarkData));

const componentsDir = './src/components';
const files = fs.readdirSync(componentsDir);

console.log('\n--- Checking imports in components ---');
for (const file of files) {
  if (!file.endsWith('.js')) continue;
  const content = fs.readFileSync(path.join(componentsDir, file), 'utf-8');
  const importMatch = content.match(/import\s+\{([^}]+)\}\s+from\s+['"][^'"]*benchmarkData\.js['"]/);
  if (importMatch) {
    const importedNames = importMatch[1].split(',').map(s => s.trim()).filter(Boolean);
    for (const name of importedNames) {
      if (!(name in benchmarkData)) {
        console.error(`[MISSING EXPORT] ${file} imports '${name}' which is NOT in benchmarkData.js`);
      } else {
        console.log(`[OK] ${file} imports '${name}'`);
      }
    }
  }
}
