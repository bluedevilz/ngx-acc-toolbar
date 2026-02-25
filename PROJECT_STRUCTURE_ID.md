# Struktur Proyek ngx-acc-toolbar

## Overview

```
acc_toolbar/
├── src/                           # Source code
│   ├── lib/                       # Library components
│   │   ├── components/            # Standalone components
│   │   │   ├── accessibility-toolbar/
│   │   │   │   ├── accessibility-toolbar.component.ts
│   │   │   │   └── accessibility-toolbar.component.spec.ts
│   │   │   ├── contrast-section/
│   │   │   ├── text-section/
│   │   │   ├── content-section/
│   │   │   └── zoom-section/
│   │   ├── services/              # Angular services
│   │   │   ├── accessibility-state.service.ts
│   │   │   └── language.service.ts
│   │   ├── models/                # TypeScript interfaces
│   │   │   └── accessibility.model.ts
│   │   ├── i18n/                  # Internationalization
│   │   │   └── languages.ts
│   │   ├── styles/                # Global styles
│   │   │   └── accessibility.scss
│   │   ├── public-api.ts          # Public exports
│   │   └── ng-package.json        # Package configuration
│   └── index.ts                   # Entry point
├── demo/                          # Demo application
│   ├── src/
│   │   ├── app/
│   │   │   └── app.component.ts
│   │   ├── main.ts
│   │   ├── index.html
│   │   └── styles.scss
│   └── tsconfig.app.json
├── dist/                          # Build output (generated)
├── node_modules/                  # Dependencies
├── .gitignore
├── .editorconfig
├── angular.json                   # Angular CLI config
├── tsconfig.json                  # TypeScript config
├── tsconfig.lib.json
├── tsconfig.spec.json
├── package.json
├── package-lock.json
├── README_ANGULAR.md              # Main documentation (ID)
├── QUICKSTART_ID.md               # Quick start guide (ID)
├── DEVELOPMENT_ID.md              # Development guide (ID)
├── MIGRATION.md                   # Migration from v1 to v17
├── CONTRIBUTING.md                # Contributing guidelines
├── CODE_OF_CONDUCT.md             # Community standards
├── CHANGELOG.md                   # Version history
├── LICENSE
└── readme.md                      # Legacy README
```

## Deskripsi Folder

### `src/lib/components/`
Standalone Angular components yang reusable:
- **accessibility-toolbar** - Main component yang menampilkan toolbar
- **contrast-section** - Fitur kontrol kontras
- **text-section** - Fitur pengaturan teks
- **content-section** - Fitur sorotan konten
- **zoom-section** - Fitur pembesaran dan kursor

### `src/lib/services/`
Services untuk business logic:
- **accessibility-state.service** - Mengelola state aplikasi dengan Signals
- **language.service** - Multi-language support dan detection

### `src/lib/models/`
TypeScript interfaces dan types:
- **accessibility.model** - Model untuk config, state, dan language content

### `src/lib/i18n/`
Internationalization:
- **languages.ts** - Library bahasa dengan native speakers

### `src/lib/styles/`
Global styling:
- **accessibility.scss** - Styling untuk semua fitur accessibility

### `demo/`
Demo aplikasi Angular 17 standalone untuk showcase dan testing

## Build Output

```
dist/
├── acc-toolbar/
│   ├── index.d.ts               # Type definitions
│   ├── index.mjs                # ES Module export
│   ├── index.js                 # CommonJS export
│   ├── package.json             # Package metadata
│   ├── README.md                # NPM package README
│   └── **/*.js                  # Compiled components
└── demo/                        # Demo app output
```

## File Penting

### Core Configuration
- **angular.json** - Angular CLI projects configuration
- **tsconfig.json** - TypeScript compiler options
- **package.json** - NPM package metadata dan dependencies

### Documentation
- **README_ANGULAR.md** - Dokumentasi lengkap dalam bahasa Indonesia
- **QUICKSTART_ID.md** - Panduan cepat 5 menit
- **DEVELOPMENT_ID.md** - Panduan development untuk kontributor
- **MIGRATION.md** - Panduan migrasi dari vanilla JS ke Angular 17+
- **CHANGELOG.md** - Riwayat perubahan versi
- **CONTRIBUTING.md** - Guidelines untuk berkontribusi

## Teknologi Stack

- **Angular** 17.0.0+ (Standalone Components & Signals)
- **TypeScript** 5.2.2+
- **SCSS** - Styling dan CSS extensions
- **ng-packagr** - Library build dan packaging untuk npm
- **Jasmine/Karma** - Unit testing framework

## Scripts NPM

```bash
npm start              # Run demo app (ng serve demo)
npm run build          # Build everything
npm run build:lib      # Build library only
npm run build:demo     # Build demo app only
npm test               # Run unit tests
npm run lint           # Lint code
npm run watch:lib      # Watch library changes
npm run package        # Build and package for npm
npm run publish        # Publish to npm registry
```

## Development Workflow

1. **Code** dalam `src/lib/`
2. **Test** dengan `npm test`
3. **Documentation** dalam markdown files
4. **Build** dengan `npm run build:lib`
5. **Demo** dengan `npm start`
6. **Publish** dengan `npm run publish`

## Link Referensi

- [Angular Documentation](https://angular.io)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [WCAG 2.1 Standards](https://www.w3.org/WAI/WCAG21/quickref/)
- [npm Package Publishing](https://docs.npmjs.com/packages-and-modules/)
- [Semantic Versioning](https://semver.org/)

---

**Original Source:** This project is a modern Angular 17+ conversion of [Accessibility Toolbar Plugin](https://mickidum.github.io/acc_toolbar/) by [mickidum](https://github.com/mickidum).

Last Updated: February 25, 2024
