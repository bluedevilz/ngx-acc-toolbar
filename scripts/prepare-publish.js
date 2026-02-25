#!/usr/bin/env node

/**
 * Pre-publish script untuk validasi dan setup
 */

const fs = require('fs');
const path = require('path');

const distPath = path.join(__dirname, 'dist', 'acc-toolbar');
const packagePath = path.join(distPath, 'package.json');

// Create package.json in dist for npm publishing
const packageContent = {
  "name": "ngx-acc-toolbar",
  "version": "17.0.0",
  "description": "Accessibility Toolbar Component untuk Angular 17+ - Komponen toolbar aksesibilitas yang reusable dan dapat dikonfigurasi",
  "license": "ISC",
  "author": "mickidum",
  "repository": {
    "type": "git",
    "url": "git+https://github.com/mickidum/acc_toolbar.git"
  },
  "bugs": {
    "url": "https://github.com/mickidum/acc_toolbar/issues"
  },
  "homepage": "https://github.com/mickidum/acc_toolbar#readme",
  "keywords": [
    "accessibility",
    "a11y",
    "toolbar",
    "angular",
    "angular17",
    "wcag",
    "inclusive",
    "bahasa-indonesia",
    "bahasa indonesia"
  ],
  "main": "./index.js",
  "types": "./index.d.ts",
  "module": "./index.mjs",
  "exports": {
    ".": {
      "types": "./index.d.ts",
      "import": "./index.mjs",
      "require": "./index.js"
    }
  },
  "sideEffects": false,
  "peerDependencies": {
    "@angular/animations": "^17.0.0",
    "@angular/common": "^17.0.0",
    "@angular/compiler": "^17.0.0",
    "@angular/core": "^17.0.0",
    "@angular/forms": "^17.0.0",
    "@angular/platform-browser": "^17.0.0",
    "@angular/platform-browser-dynamic": "^17.0.0",
    "rxjs": "^7.8.0",
    "tslib": "^2.3.0",
    "zone.js": "^0.14.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  }
};

if (!fs.existsSync(distPath)) {
  console.error('❌ Error: dist/acc-toolbar folder not found!');
  console.error('   Run: npm run build:lib');
  process.exit(1);
}

if (fs.existsSync(packagePath)) {
  fs.unlinkSync(packagePath);
}

fs.writeFileSync(packagePath, JSON.stringify(packageContent, null, 2));
console.log('✅ Package prepared for publishing');
