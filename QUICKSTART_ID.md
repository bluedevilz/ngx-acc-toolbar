# Quick Start Guide - ngx-acc-toolbar

## 5 Menit Setup

### 1. Install Package

```bash
npm install ngx-acc-toolbar
```

### 2. Import Component

```typescript
import { Component } from '@angular/core';
import { AccessibilityToolbarComponent } from 'ngx-acc-toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AccessibilityToolbarComponent],
  template: `
    <h1>Aplikasi Anda</h1>
    
    <!-- Tambahkan toolbar -->
    <acc-toolbar
      buttonPosition="right"
      forceLang="id">
    </acc-toolbar>
  `
})
export class AppComponent {}
```

### 3. Run!

```bash
ng serve
```

Selesai! ✨

---

## Configuration Options

```typescript
// Minimum config
<acc-toolbar></acc-toolbar>

// Full config
<acc-toolbar
  buttonPosition="right"
  forceLang="id"
  accessibilityStatementLink="/accessibility.pdf"
  contactEmail="support@example.com">
</acc-toolbar>
```

| Opsi | Type | Default | Deskripsi |
|------|------|---------|-----------|
| `buttonPosition` | left \| right | left | Posisi tombol |
| `forceLang` | id \| en \| ru-RU \| he-IL | id | Bahasa |
| `accessibilityStatementLink` | string | - | Link pernyataan |
| `contactEmail` | string | - | Email kontak |

---

## Features Showcase

### Semua Fitur Aktivatable:

1. **Kontras Warna** - 3 mode berbeda
2. **Ukuran Teks** - Perbesar/Perkecil
3. **Font Readable** - Font mudah dibaca
4. **Sorot Tautan** - Underline semua link
5. **Sorot Judul** - Highlight headers
6. **Deskripsi Gambar** - Show alt text
7. **Kursor Besar** - 2 pilihan warna
8. **Zoom** - Perbesar 125%
9. **Keyboard Nav** - Enhanced navigation
10. **Nonaktifkan Animasi** - Reduce motion

---

## Services (Advanced)

### State Service

```typescript
import { AccessibilityStateService } from 'ngx-acc-toolbar';

constructor(private state: AccessibilityStateService) {}

// Methods
this.state.setFontSize(120);
this.state.toggleBodyClass('class-name', 'id');
this.state.resetAll();
```

### Language Service

```typescript
import { LanguageService } from 'ngx-acc-toolbar';

constructor(public lang: LanguageService) {}

// Methods
this.lang.setLanguage('en');
this.lang.get('btn_open');
```

---

## Styling

Semua styling sudah built-in. Untuk customize:

```css
/* Override button color */
.mic-access-tool-button {
  background: #your-color;
}

/* Override toolbar width */
.mic-access-tool-box {
  width: 350px;
}
```

---

## Browser Support

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)

---

## Next Steps

- 📖 [Full Documentation](README_ANGULAR.md)
- 👨‍💻 [Development Guide](DEVELOPMENT_ID.md)
- 🤝 [Contributing Guide](CONTRIBUTING.md)
- 📝 [Changelog](CHANGELOG.md)

---

## Credits

Proyek ini adalah konversi modern dari [Accessibility Toolbar Plugin](https://mickidum.github.io/acc_toolbar/) original oleh mickidum.

Butuh bantuan? [Buka issue](https://github.com/mickidum/acc_toolbar/issues) atau email support@example.com
