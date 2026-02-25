# KONTRIBUSI

Terima kasih telah tertarik untuk berkontribusi pada ngx-acc-toolbar! Berikut adalah panduan untuk berkontribusi.

## Credits & Attribution

Proyek ini adalah konversi modern dari [Accessibility Toolbar Plugin](https://mickidum.github.io/acc_toolbar/) original. Ketika berkontribusi, harap pertahankan semangat aksesibilitas dan inklusivitas dari proyek original.

**Original Creator:** [mickidum](https://github.com/mickidum)

## Code of Conduct

Proyek ini dan semua peserta dipandu oleh [Code of Conduct](CODE_OF_CONDUCT.md). Dengan berpartisipasi, Anda diharapkan mematuhi kode ini.

## Cara Berkontribusi

### Reporting Bugs

Sebelum membuat bug report, silakan periksa issue list karena Anda mungkin menemukan masalah yang sama atau yang sama sudah dikerjakan.

Ketika membuat bug report, sertakan sebanyak mungkin detail:
- **Judul deskriptif**
- **Deskripsi masalah yang jelas**
- **Step-by-step untuk reproduce**
- **Contoh spesifik untuk demonstrasi**
- **Behavior yang diamati vs behavior yang diharapkan**
- **Screenshots atau video jika relevan**
- **Environment info** (Angular version, browser, OS, dll)

### Suggesting Enhancements

Untuk menyarankan enhancement atau fitur baru:
- Gunakan judul yang deskriptif dan jelas
- Berikan deskripsi detail tentang enhancement yang disarankan
- List contoh-contoh bagaimana fitur ini akan berguna
- List aplikasi atau library lain yang memiliki fitur serupa

### Pull Requests

- Ikuti Angular style guide
- Dokumentasi update yang dibutuhkan
- Update changelog dengan perubahan yang signifikan
- End all files with a newline

#### Development Setup

1. Fork repository
2. Clone repo yang sudah di-fork
   ```bash
   git clone https://github.com/your-user/acc_toolbar.git
   cd acc_toolbar
   ```

3. Tambahkan upstream remote
   ```bash
   git remote add upstream https://github.com/mickidum/acc_toolbar.git
   ```

4. Install dependencies
   ```bash
   npm install
   ```

5. Create branch untuk feature/fix Anda
   ```bash
   git checkout -b feature/your-feature-name
   ```

6. Buat perubahan dan test
   ```bash
   npm test
   npm run lint
   ```

7. Commit dengan pesan yang jelas
   ```bash
   git commit -m "feat: Deskripsi singkat dari perubahan"
   ```

8. Push ke branch Anda
   ```bash
   git push origin feature/your-feature-name
   ```

9. Open pull request

## Commit Messages

Kami mengikuti [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` untuk fitur baru
- `fix:` untuk bug fixes
- `docs:` untuk dokumentasi
- `style:` untuk formatting/style changes
- `refactor:` untuk refactoring code
- `test:` untuk test updates
- `chore:` untuk build/dependency updates

Contoh:
```
feat: tambah support bahasa Jerman
fix: perbaiki bug pada contrast toggle
docs: update README dengan contoh penggunaan
```

## Style Guide

### TypeScript
- Ikuti [Angular Style Guide](https://angular.io/guide/styleguide)
- Gunakan strict mode
- Add type annotations untuk semua fungsi

### HTML/Template
- Gunakan semantic HTML
- Add ARIA attributes untuk aksesibilitas
- Proper indentation (2 spaces)

### CSS/SCSS
- Follow BEM naming convention untuk classes
- Gunakan variables untuk colors, sizing, dll
- Mobile-first approach

## Testing

- Write unit tests untuk semua components dan services
- Target coverage minimal 80%
- Run tests sebelum submit PR
  ```bash
  npm test
  ```

## Documentation

- Update README jika ada perubahan API
- Add JSDoc comments untuk public methods
- Update CHANGELOG untuk perubahan signifikan
- Gunakan Bahasa Indonesia untuk dokumentasi lokal

## Questions?

- Buka GitHub Discussion
- Email: support@example.com
- Baca dokumentasi di [DEVELOPMENT_ID.md](DEVELOPMENT_ID.md)

---

Terima kasih atas kontribusi Anda! 🎉
