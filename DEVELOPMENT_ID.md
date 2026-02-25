# Panduan Pengembang - ngx-acc-toolbar

## Struktur Proyek

```
src/
├── lib/
│   ├── components/
│   │   ├── accessibility-toolbar/
│   │   ├── contrast-section/
│   │   ├── text-section/
│   │   ├── content-section/
│   │   └── zoom-section/
│   ├── services/
│   │   ├── accessibility-state.service.ts
│   │   └── language.service.ts
│   ├── i18n/
│   │   └── languages.ts
│   ├── models/
│   │   └── accessibility.model.ts
│   ├── styles/
│   │   └── accessibility.scss
│   ├── public-api.ts
│   └── ng-package.json
└── index.ts
```

## Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Development Server

```bash
ng serve
```

Buka `http://localhost:4200/` di browser.

### 3. Build Library

```bash
ng build acc-toolbar
```

Output akan berada di `dist/acc-toolbar`.

## Menambah Bahasa Baru

Untuk menambah bahasa baru, edit file `src/lib/i18n/languages.ts`:

```typescript
export const LANGUAGES: Record<string, LanguageContent> = {
  'id': { /* ... */ },
  'en': { /* ... */ },
  'de': {  // Bahasa Jerman
    btn_open: 'Barrierefreiheit',
    btn_close: 'Schließen',
    // ... field lainnya
    contrast_block: {
      header: 'Farbkontrast',
      btn_monochrome: 'Monochromes<br>Display',
      btn_bright: 'Heller<br>Kontrast',
      btn_invert: 'Invertierte<br>Farben'
    },
    // ... section lainnya
  }
};
```

## Menambah Fitur Baru

### 1. Buat Component Baru

```bash
ng generate component lib/components/my-feature --standalone
```

### 2. Implementasi Component

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'acc-my-feature',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mic-toolbox-section">
      <!-- Your template -->
    </div>
  `,
  styles: [`
    /* Your styles */
  `]
})
export class MyFeatureComponent {
  constructor(public lang: LanguageService) {}
  
  // Implementation
}
```

### 3. Add ke Toolbar Component

Edit `src/lib/components/accessibility-toolbar/accessibility-toolbar.component.ts`:

```typescript
import { MyFeatureComponent } from '../my-feature/my-feature.component';

@Component({
  // ...
  imports: [
    // ... existing
    MyFeatureComponent
  ],
  template: `
    <!-- ... existing -->
    <acc-my-feature></acc-my-feature>
  `
})
export class AccessibilityToolbarComponent { }
```

### 4. Update Language Model

Edit `src/lib/models/accessibility.model.ts`:

```typescript
export interface LanguageContent {
  // ... existing
  my_feature_block: {
    header: string;
    // ... properties
  };
}
```

### 5. Add Translations

Edit `src/lib/i18n/languages.ts` dan tambahkan key-value untuk setiap bahasa.

## Testing

### Unit Tests

```bash
npm test
```

### E2E Tests

```bash
npm run e2e
```

## Publishing ke npm

### 1. Update Version di package.json

```json
{
  "version": "1.1.0"
}
```

### 2. Build Library

```bash
npm run build:lib
```

### 3. Login ke npm

```bash
npm login
```

### 4. Publish

```bash
npm publish --access=public
```

## TypeScript Configuration

File `tsconfig.json` sudah dikonfigurasi untuk:
- Angular 17+
- Strict mode
- Strict templates
- ES2020 target

## Performance Tips

1. **Use OnPush Change Detection**
   ```typescript
   import { ChangeDetectionStrategy } from '@angular/core';
   
   @Component({
     // ...
     changeDetection: ChangeDetectionStrategy.OnPush
   })
   ```

2. **Use Signals**
   ```typescript
   import { signal, computed } from '@angular/core';
   
   readonly state = signal(initialValue);
   readonly computed = computed(() => this.state() * 2);
   ```

3. **Lazy Load Components**
   ```typescript
   import { lazy } from '@angular/core';
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility Standards

Library mengikuti:
- ✅ WCAG 2.1 Level AA
- ✅ Section 508
- ✅ EN 301 549

## Troubleshooting

### Build Error

```bash
# Clean build
npm run clean
npm run build:lib
```

### Test Error

```bash
# Update dependencies
npm install
npm test -- --watch=false
```

## References

- [Angular Documentation](https://angular.io)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

## License

ISC
