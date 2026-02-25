# Changelog

Semua perubahan signifikan pada proyek ini akan didokumentasikan dalam file ini.

## Credits

**ngx-acc-toolbar** adalah konversi modern ke Angular 17+ dari [Accessibility Toolbar Plugin](https://mickidum.github.io/acc_toolbar/) original oleh **mickidum**. Terima kasih atas kontribusi luar biasa terhadap aksesibilitas web.

## [17.0.0] - 2024-02-25

### Added
- ✨ Konversi lengkap ke Angular 17+ dengan Standalone Components
- ✨ Implementasi State Management dengan Angular Signals
- ✨ Support untuk Bahasa Indonesia sebagai bahasa default
- 📝 Dokumentasi lengkap dalam bahasa Indonesia
- 🧪 Unit tests untuk semua components
- 📦 NPM package yang siap publish
- 🎨 Styling modern dengan SCSS
- ⌨️ Full keyboard navigation support
- 📱 Responsive design untuk semua ukuran layar
- 💾 LocalStorage persistence untuk user preferences

### Components
- `AccessibilityToolbarComponent` - Main toolbar component
- `ContrastSectionComponent` - Kontrol kontras warna
- `TextSectionComponent` - Pengaturan ukuran teks
- `ContentSectionComponent` - Sorotan konten
- `ZoomSectionComponent` - Pembesaran dan kursor

### Services
- `AccessibilityStateService` - Mengelola state aksesibilitas
- `LanguageService` - Mengelola multi-language support

### Languages
- 🇮🇩 Bahasa Indonesia (id) - NEW
- 🇬🇧 English (en)
- 🇷🇺 Русский (ru-RU)
- 🇮🇱 עברית (he-IL)

### Breaking Changes
- Bukan vanilla JavaScript lagi, sekarang Angular 17+ component
- Requires Angular 17.0.0 atau lebih tinggi
- Requires TypeScript 5.2.2 atau lebih tinggi

### Migration Guide
Untuk migrasi dari versi lama, lihat [MIGRATION.md](MIGRATION.md)

## [1.0.0] - Legacy

Versi vanilla JavaScript original. Untuk detail lebih lanjut, lihat repository di commit sebelumnya.

---

## Format Versi

Kami mengikuti [Semantic Versioning](https://semver.org/):
- `MAJOR` - Breaking changes atau fitur major baru
- `MINOR` - Fitur baru yang backward compatible
- `PATCH` - Bug fixes

## Kontak & Support

- 📧 Email: support@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/mickidum/acc_toolbar/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/mickidum/acc_toolbar/discussions)
