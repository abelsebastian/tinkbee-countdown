#!/usr/bin/env node

/**
 * Setup Verification Script
 * Run with: node check-setup.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🔍 Checking Tinkbee Project Setup...\n');

const checks = [];

// Check if required files exist
const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'tailwind.config.js',
  'src/App.tsx',
  'src/main.tsx',
  'src/lib/utils.ts',
  'src/components/Hero.tsx',
  'src/components/Tension.tsx',
  'src/components/Identity.tsx',
  'src/components/Mystery.tsx',
  'src/components/Final.tsx',
  'src/components/SignupModal.tsx',
];

console.log('📁 Checking Required Files:');
requiredFiles.forEach(file => {
  const exists = fs.existsSync(file);
  checks.push(exists);
  console.log(`  ${exists ? '✅' : '❌'} ${file}`);
});

console.log('\n📦 Checking Dependencies:');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  const requiredDeps = [
    'react',
    'react-dom',
    'clsx',
    'tailwind-merge',
    '@leenguyen/react-flip-clock-countdown',
  ];
  
  const requiredDevDeps = [
    'typescript',
    'tailwindcss',
    '@types/react',
    '@types/react-dom',
    'vite',
  ];
  
  requiredDeps.forEach(dep => {
    const exists = packageJson.dependencies && packageJson.dependencies[dep];
    checks.push(exists);
    console.log(`  ${exists ? '✅' : '❌'} ${dep}`);
  });
  
  requiredDevDeps.forEach(dep => {
    const exists = packageJson.devDependencies && packageJson.devDependencies[dep];
    checks.push(exists);
    console.log(`  ${exists ? '✅' : '❌'} ${dep} (dev)`);
  });
} catch (error) {
  console.log('  ❌ Error reading package.json');
  checks.push(false);
}

console.log('\n⚙️  Checking Configuration:');

// Check tsconfig.json
try {
  const tsconfig = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8'));
  const hasPathAlias = tsconfig.compilerOptions?.paths?.['@/*'];
  checks.push(hasPathAlias);
  console.log(`  ${hasPathAlias ? '✅' : '❌'} Path alias (@/*) configured`);
} catch (error) {
  console.log('  ❌ Error reading tsconfig.json');
  checks.push(false);
}

// Check vite.config.ts
try {
  const viteConfig = fs.readFileSync('vite.config.ts', 'utf8');
  const hasAlias = viteConfig.includes("alias") && viteConfig.includes("'@'");
  checks.push(hasAlias);
  console.log(`  ${hasAlias ? '✅' : '❌'} Vite path alias configured`);
} catch (error) {
  console.log('  ❌ Error reading vite.config.ts');
  checks.push(false);
}

// Check if node_modules exists
const nodeModulesExists = fs.existsSync('node_modules');
checks.push(nodeModulesExists);
console.log(`  ${nodeModulesExists ? '✅' : '❌'} node_modules directory exists`);

// Summary
console.log('\n' + '='.repeat(50));
const passed = checks.filter(Boolean).length;
const total = checks.length;
const allPassed = passed === total;

console.log(`\n${allPassed ? '✅' : '⚠️'}  ${passed}/${total} checks passed\n`);

if (!allPassed) {
  console.log('❌ Some checks failed. Please run:');
  console.log('   npm install\n');
  console.log('📚 See SETUP.md for detailed instructions\n');
  process.exit(1);
} else {
  console.log('✅ All checks passed! Your setup looks good.\n');
  console.log('🚀 Run the following to start:');
  console.log('   npm run dev\n');
  console.log('📍 Then visit:');
  console.log('   http://localhost:5173/\n');
  process.exit(0);
}
