# ngx-acc-toolbar - Aksesibilitas Toolbar Angular 17+

## Deskripsi

**ngx-acc-toolbar** adalah komponen toolbar aksesibilitas yang dapat dikonfigurasi dan reusable untuk Angular 17+. Komponen ini membantu pengguna dengan disabilitas untuk mengakses dan menggunakan website dengan lebih mudah.

## Fitur Utama

✨ **Fitur-fitur yang Disediakan:**

- 🎨 **Kontrol Kontras Warna** - Mode monokrom, terang, dan warna terbalik
- 📝 **Pengaturan Ukuran Teks** - Perbesar/perkecil teks, font mudah dibaca
- 🔗 **Sorotan Konten** - Sorot tautan, judul, dan deskripsi gambar
- 🔍 **Pembesaran** - Kursor besar dan zoom tampilan
- ⌨️ **Navigasi Keyboard** - Tab navigation yang ditingkatkan
- ⚡ **Nonaktifkan Animasi** - Matikan animasi untuk mengurangi gangguan
- 💾 **Penyimpanan State** - Menyimpan preferensi ke localStorage
- 🌍 **Multi-bahasa** - Dukungan Bahasa Indonesia, Inggris, Rusia, dan Ibrani
- 📱 **Responsive** - Berfungsi sempurna di semua ukuran layar

## Instalasi

### Melalui npm

```bash
npm install ngx-acc-toolbar
```

### Melalui yarn

```bash
yarn add ngx-acc-toolbar
```

## Penggunaan Dasar

### 1. Import Komponen di Module/Component

```typescript
import { Component } from '@angular/core';
import { AccessibilityToolbarComponent } from 'ngx-acc-toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AccessibilityToolbarComponent],
  template: `
    <div>
      <h1>Konten Website Anda</h1>
      <!-- Konten lainnya -->
      
      <!-- Tambahkan Accessibility Toolbar di sini -->
      <ngx-acc-toolbar
        buttonPosition="right"
        forceLang="id"
        accessibilityStatementLink="/aksesibilitas"
        contactEmail="akses@website.com">
      </ngx-acc-toolbar>
    </div>
  `
})
export class AppComponent {}
```

### 2. Pengaturan

Component menerima input berikut:

| Input | Tipe | Default | Deskripsi |
|-------|------|---------|-----------|
| `buttonPosition` | `'left' \| 'right'` | `'left'` | Posisi tombol toolbar |
| `forceLang` | `string` | `'id'` | Bahasa yang dipaksa (id, en, ru-RU, he-IL) |
| `accessibilityStatementLink` | `string` | undefined | URL untuk pernyataan aksesibilitas |
| `contactEmail` | `string` | undefined | Email kontak untuk laporan masalah |

### 3. Contoh Penggunaan Lengkap

```typescript
import { Component } from '@angular/core';
import { AccessibilityToolbarComponent } from 'ngx-acc-toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AccessibilityToolbarComponent],
  template: `
    <div class="container">
      <header>
        <h1>Website Anda</h1>
        <p>Selamat datang di website kami!</p>
      </header>

      <main>
        <h2>Konten Utama</h2>
        <p>Ini adalah konten website Anda...</p>
      </main>

      <footer>
        <p>&copy; 2024. Semua hak cipta dilindungi.</p>
      </footer>

      <!-- Accessibility Toolbar -->
      <ngx-acc-toolbar
        buttonPosition="right"
        forceLang="id"
        accessibilityStatementLink="/aksesibilitas"
        contactEmail="support@website.com">
      </ngx-acc-toolbar>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
  `]
})
export class AppComponent {}
```

## Services

### AccessibilityStateService

Service untuk mengelola state aksesibilitas aplikasi.

```typescript
import { Component } from '@angular/core';
import { AccessibilityStateService } from 'ngx-acc-toolbar';

@Component({
  selector: 'app-example',
  template: `...`
})
export class ExampleComponent {
  constructor(private stateService: AccessibilityStateService) {}

  // Tambahkan class
  addContrast(): void {
    this.stateService.addBodyClass('mic-toolbox-contrast-monochrome', 'contrast-id');
  }

  // Hapus class
  removeContrast(): void {
    this.stateService.removeBodyClass('mic-toolbox-contrast-monochrome', 'contrast-id');
  }

  // Toggle class
  toggleContrast(): void {
    this.stateService.toggleBodyClass('mic-toolbox-contrast-monochrome', 'contrast-id');
  }

  // Set ukuran font
  setFontSize(percentage: number): void {
    this.stateService.setFontSize(percentage);
  }

  // Reset semua
  reset(): void {
    this.stateService.resetAll();
  }
}
```

### LanguageService

Service untuk mengelola bahasa.

```typescript
import { Component, effect } from '@angular/core';
import { LanguageService } from 'ngx-acc-toolbar';

@Component({
  selector: 'app-example',
  template: `
    <p>Bahasa aktif: {{ languageService.languageCode() }}</p>
    <button (click)="changeLanguage('en')">English</button>
    <button (click)="changeLanguage('id')">Bahasa Indonesia</button>
  `
})
export class ExampleComponent {
  constructor(public languageService: LanguageService) {
    // Reaksi terhadap perubahan bahasa
    effect(() => {
      console.log('Bahasa berubah ke:', this.languageService.languageCode());
    });
  }

  changeLanguage(lang: string): void {
    this.languageService.setLanguage(lang);
  }
}
```

## Bahasa yang Didukung

| Kode | Bahasa |
|------|--------|
| `id` | Bahasa Indonesia |
| `en` | English |
| `ru-RU` | Русский |
| `he-IL` | עברית |

## Customization CSS

Anda dapat memodifikasi styling dengan override CSS:

```css
/* Ubah warna primary */
.mic-access-tool-button {
  background: #your-color;
}

/* Ubah ukuran tombol */
.mic-access-tool-button {
  width: 60px;
  height: 60px;
}

/* Ubah posisi */
.mic-access-tool-box {
  width: 400px;
}
```

## Mode Aksesibilitas

### 1. Mode Kontras
- **Monokrom**: Menghilangkan semua warna
- **Terang**: Meningkatkan kontras dengan background putih
- **Terbalik**: Membalik warna untuk contrast yang ekstrem

### 2. Mode Teks
- **Perbesar Teks**: Menambah ukuran font hingga 200%
- **Perkecil Teks**: Mengurangi ukuran font hingga 80%
- **Font Mudah Dibaca**: Menggunakan font sans-serif yang mudah dibaca

### 3. Sorotan Konten
- **Sorot Tautan**: Memberi garis bawah pada semua link
- **Sorot Judul**: Memberi highlight pada heading
- **Deskripsi Gambar**: Menampilkan alt text di bawah gambar

### 4. Pembesaran
- **Kursor Besar Putih**: Membesar kursor dan membuat latar belakang transparan
- **Kursor Besar Hitam**: Membesar kursor dengan latar belakang gelap
- **Zoom Tampilan**: Memperbesar seluruh halaman hingga 125%

## State Persistence

Toolbar secara otomatis menyimpan preferensi pengguna ke localStorage dengan key:
```
mic-accessibility-state
mic-language-preference
```

## Accessibility (WCAG 2.1)

Komponen ini mengikuti standar WCAG 2.1 Level AA:
- ✅ Keyboard accessible
- ✅ Screen reader friendly
- ✅ Color contrast compliant
- ✅ ARIA attributes

## Build & Testing

### Build Library

```bash
npm run build:lib
```

Output akan berada di folder `dist/acc-toolbar`.

### Running Tests

```bash
npm test
```

## Kontribusi

Kami menerima kontribusi! Silakan buat issue atau pull request di [GitHub repository](https://github.com/mickidum/acc_toolbar).

## License

ISC - Lihat file [LICENSE](LICENSE) untuk detail.

## Credits & Attribution

Proyek ini adalah konversi modern ke **Angular 17+** dari [Accessibility Toolbar Plugin](https://mickidum.github.io/acc_toolbar/) yang original. Terima kasih kepada **mickidum** atas konsep dan implementasi awal yang luar biasa.

- 🔗 Original Repository: [github.com/mickidum/acc_toolbar](https://github.com/mickidum/acc_toolbar)
- 🌐 Original Demo: [mickidum.github.io/acc_toolbar](https://mickidum.github.io/acc_toolbar/)

## Penulis

**mickidum** - [GitHub](https://github.com/mickidum)

## Support

Jika Anda mengalami masalah atau memiliki pertanyaan, silakan:
- 📝 Buka [issue di GitHub](https://github.com/mickidum/acc_toolbar/issues)
- 📧 Hubungi melalui email support
- 💬 Diskusi di forum

---

**Dibuat dengan ❤️ untuk aksesibilitas web yang lebih baik**
