# Accessibility Toolbar - Panduan Migrasi

## Dari Vanilla JavaScript ke Angular 17+

Proyek ini adalah **konversi modern** dari [Accessibility Toolbar Plugin](https://mickidum.github.io/acc_toolbar/) original yang ditulis dalam vanilla JavaScript murni. Konversi ini membawanya ke Angular 17+ dengan memanfaatkan fitur-fitur terbaru seperti **Standalone Components** dan **Signals**.

**Credits:** Terima kasih kepada [mickidum](https://github.com/mickidum) atas kreasi original yang luar biasa.

Jika Anda menggunakan versi lama toolbar aksesibilitas (vanilla JavaScript), panduan ini akan membantu Anda melakukan migrasi.

## Perbedaan Utama

### Before (Vanilla JS)

```html
<script src="https://cdn.jsdelivr.net/gh/mickidum/acc_toolbar/acctoolbar/acctoolbar.min.js"></script>
<script>
  window.onload = function() {
    window.micAccessTool = new MicAccessTool({
      link: 'http://your-domain.com/accessibility.pdf',
      contact: 'mailto:your-mail@your-domain.com',
      buttonPosition: 'right',
      forceLang: 'id'
    });
  }
</script>
```

### After (Angular 17+)

```typescript
import { AccessibilityToolbarComponent } from 'ngx-acc-toolbar';

@Component({
  // ...
  imports: [AccessibilityToolbarComponent],
  template: `
    <ngx-acc-toolbar
      buttonPosition="right"
      forceLang="id"
      accessibilityStatementLink="/accessibility.pdf"
      contactEmail="your-mail@your-domain.com">
    </acc-toolbar>
  `
})
export class AppComponent {}
```

## Migration Steps

### 1. Update Dependencies

```bash
# Remove old build tools
npm uninstall gulp gulp-* browser-sync

# Install Angular 17+ jika belum ada
npm install @angular/core@17 @angular/common@17

# Install toolbar library
npm install ngx-acc-toolbar
```

### 2. Update Template

Ganti reference ke script lama dengan Angular component.

**Before:**
```html
<!DOCTYPE html>
<html>
  <head>
    <script src="acctoolbar.min.js"></script>
  </head>
  <body>
    <div id="app">Your content</div>
    <script>
      window.micAccessTool = new MicAccessTool({...});
    </script>
  </body>
</html>
```

**After:**
```typescript
// app.component.ts
import { AccessibilityToolbarComponent } from 'ngx-acc-toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AccessibilityToolbarComponent],
  template: `
    <div id="app">Your content</div>
    <ngx-acc-toolbar
      accessibilityStatementLink="/accessibility.pdf"
      contactEmail="mail@example.com">
    </acc-toolbar>
  `
})
export class AppComponent {}
```

### 3. Options Mapping

| Vanilla JS | Angular | Notes |
|-----------|---------|-------|
| `link` | `accessibilityStatementLink` | Path atau URL |
| `contact` | `contactEmail` | Email tanpa `mailto:` |
| `buttonPosition` | `buttonPosition` | Same |
| `forceLang` | `forceLang` | Same |

### 4. State Management

**Before (Global variable):**
```javascript
window.MICTOOLBOXAPPSTATE.bodyClassList
window.MICTOOLBOXAPPSTATE.fontSize
```

**After (Service):**
```typescript
import { AccessibilityStateService } from 'ngx-acc-toolbar';

constructor(private state: AccessibilityStateService) {}

// Access state dengan signals
this.state.state().fontSize
this.state.state().bodyClassList
```

### 5. Customize Language

**Before:**
```javascript
// Edit app/js/language.json
{
  "id": { /* ... */ }
}
```

**After:**
```typescript
import { LanguageService } from 'ngx-acc-toolbar';

constructor(private lang: LanguageService) {}

// Change language
this.lang.setLanguage('id');
```

## JavaScript API Changes

### Methods

| Old | New | How to Use |
|-----|-----|-----------|
| `new MicAccessTool()` | Component import | Use in template |
| `.openBox()` | `.openToolbox()` | Component method |
| `.closeBox()` | `.closeToolbox()` | Component method |
| `.resetApp()` | `.resetAll()` | Component method |

### Examples

**Before:**
```javascript
window.micAccessTool.openBox();
window.micAccessTool.resetApp();
```

**After:**
```typescript
@ViewChild(AccessibilityToolbarComponent) toolbar!: AccessibilityToolbarComponent;

openToolbar() {
  this.toolbar.openToolbox();
}

resetToolbar() {
  this.toolbar.resetAll();
}
```

## CSS Classes

Daftar class yang sama, tetapi sekarang diterapkan otomatis oleh component:

- `mic-toolbox-contrast-monochrome` - Kontras monokrom
- `mic-toolbox-contrast-soft` - Kontras terang
- `mic-toolbox-contrast-hard` - Kontras terbalik
- `mic-toolbox-fonts-simple` - Font mudah dibaca
- `mic-toolbox-content-links` - Sorot tautan
- `mic-toolbox-content-headers` - Sorot judul
- `mic-toolbox-content-images` - Deskripsi gambar
- `mic-toolbox-cursor-big-white` - Kursor putih besar
- `mic-toolbox-cursor-big-black` - Kursor hitam besar
- `mic-toolbox-zoom-up` - Zoom 125%
- `mic-toolbox-disable-buttons-animations` - Nonaktifkan animasi
- `mic-toolbox-disable-buttons-keyboard` - Aktifkan keyboard nav

## Common Issues

### 1. Component tidak muncul

**Problem:** Toolbar tidak terlihat di halaman

**Solution:**
```typescript
// Pastikan component di-import dengan benar
import { AccessibilityToolbarComponent } from 'ngx-acc-toolbar';

@Component({
  imports: [AccessibilityToolbarComponent], // ✓ Add this
  template: `
    <ngx-acc-toolbar></ngx-acc-toolbar> <!-- ✓ Use component -->
  `
})
```

### 2. Language tidak berubah

**Problem:** Bahasa tidak sesuai setting

**Solution:**
```typescript
// Gunakan forceLang input
<acc-toolbar forceLang="id"></acc-toolbar>

// Atau pastikan HTML element punya lang attribute
<html lang="id">
```

### 3. State tidak tersimpan

**Problem:** Preferences tidak di-remember setelah reload

**Solution:**
StateService otomatis menggunakan localStorage. Pastikan browser tidak blocking storage.

```typescript
// Check localStorage
console.log(localStorage.getItem('mic-accessibility-state'));
```

## Benefits Migrasi

✅ **Type Safety** - TypeScript dengan strict mode
✅ **Better Performance** - Angular Change Detection
✅ **Maintainability** - Component-based architecture
✅ **Testability** - Unit tests included
✅ **Scalability** - Easier to extend
✅ **Modern Standards** - WCAG 2.1 compliance
✅ **Angular Ecosystem** - Integration dengan Angular easily

## Need Help?

- 📖 [Documentation](README_ANGULAR.md)
- 👨‍💻 [Development Guide](DEVELOPMENT_ID.md)
- 🐛 [GitHub Issues](https://github.com/mickidum/acc_toolbar/issues)
- 💬 [GitHub Discussions](https://github.com/mickidum/acc_toolbar/discussions)

---

Selamat bermigrasi! 🚀
