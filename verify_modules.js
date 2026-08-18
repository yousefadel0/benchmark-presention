import fs from 'fs';
import path from 'path';

async function testAllModules() {
  console.log('Testing module imports...');
  
  // 1. Test benchmarkData.js
  const data = await import('./src/data/benchmarkData.js');
  console.log('✓ benchmarkData.js loaded successfully. Exports:', Object.keys(data).length);

  // 2. Test all components
  const componentsDir = './src/components';
  const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.js'));
  
  for (const file of files) {
    try {
      const mod = await import(`./src/components/${file}`);
      console.log(`✓ ${file} loaded successfully. Exports:`, Object.keys(mod));
    } catch (err) {
      console.error(`✗ Error loading ${file}:`, err);
      process.exit(1);
    }
  }

  console.log('\nAll component modules verified successfully without any import or syntax errors!');
}

testAllModules();
