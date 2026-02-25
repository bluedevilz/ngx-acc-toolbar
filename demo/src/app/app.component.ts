import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessibilityToolbarComponent } from '../../src/lib/components/accessibility-toolbar/accessibility-toolbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AccessibilityToolbarComponent],
  template: `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <h1>Demo Accessibility Toolbar</h1>
        <p class="subtitle">Toolbar Aksesibilitas untuk Angular 17+</p>
      </header>

      <!-- Main Content -->
      <main class="main-content">
        <section class="intro">
          <h2>Selamat Datang</h2>
          <p>
            Ini adalah demonstrasi komponen <strong>Accessibility Toolbar</strong> 
            yang telah dikonversi ke Angular 17+. Toolbar ini membantu pengguna dengan 
            berbagai kebutuhan aksesibilitas untuk menjelajahi website dengan lebih mudah.
          </p>
        </section>

        <section class="features">
          <h2>Fitur Utama</h2>
          
          <div class="features-grid">
            <article class="feature-card">
              <h3>🎨 Kontrol Kontras</h3>
              <p>Ubah kontras warna dengan mode monokrom, terang, atau terbalik.</p>
            </article>

            <article class="feature-card">
              <h3>📝 Pengaturan Teks</h3>
              <p>Perbesar atau perkecil ukuran teks, serta gunakan font yang mudah dibaca.</p>
            </article>

            <article class="feature-card">
              <h3>🔗 Sorotan Konten</h3>
              <p>Sorot tautan, judul, dan tampilkan deskripsi gambar dengan jelas.</p>
            </article>

            <article class="feature-card">
              <h3>🔍 Pembesaran</h3>
              <p>Gunakan kursor besar dan zoom tampilan untuk visibilitas lebih baik.</p>
            </article>

            <article class="feature-card">
              <h3>⌨️ Navigasi Keyboard</h3>
              <p>Navigasi lengkap dengan keyboard untuk aksesibilitas maksimal.</p>
            </article>

            <article class="feature-card">
              <h3>💾 Penyimpanan State</h3>
              <p>Preferensi Anda disimpan otomatis untuk pengalaman yang konsisten.</p>
            </article>
          </div>
        </section>

        <section class="usage">
          <h2>Cara Menggunakan</h2>
          <ol>
            <li>Klik tombol <strong>♿</strong> di sudut kanan layar</li>
            <li>Pilih fitur aksesibilitas yang Anda butuhkan</li>
            <li>Pengaturan Anda akan disimpan otomatis</li>
            <li>Klik "Reset Pengaturan" untuk mengembalikan ke default</li>
          </ol>
        </section>

        <section class="content-samples">
          <h2>Sample Konten untuk Testing</h2>
          
          <article>
            <h3>Artikel Contoh 1</h3>
            <p>
              Ini adalah paragraf contoh. Tulisan ini dapat Anda gunakan untuk mencoba 
              fitur perubahan ukuran teks. Ketika Anda mengaktifkan "Font Mudah Dibaca", 
              teks akan menggunakan font sans-serif dengan spacing yang lebih lebar.
            </p>
            <p>
              Paragraph kedua ini juga bisa digunakan untuk testing fitur aksesibilitas. 
              Coba aktifkan mode kontras berbeda dan lihat bagaimana tampilan teks berubah.
            </p>
          </article>

          <article>
            <h3>Links untuk Testing</h3>
            <p>
              Berikut beberapa tautan untuk testing fitur sorotan:
              <a href="https://example.com">Example Link 1</a>
              <a href="https://example.com">Example Link 2</a>
              <a href="https://example.com">Example Link 3</a>
            </p>
          </article>

          <article>
            <h3>Images untuk Testing</h3>
            <p>
              Gambar dengan alt text untuk testing fitur deskripsi gambar:
            </p>
            <img 
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23ddd' width='200' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-size='16'%3ESample Image%3C/text%3E%3C/svg%3E"
              alt="Gambar contoh untuk testing aksesibilitas">
          </article>
        </section>

        <section class="info">
          <h2>Informasi Lebih Lanjut</h2>
          <ul>
            <li>
              <strong>Framework:</strong> Angular 17+ dengan Standalone Components
            </li>
            <li>
              <strong>Bahasa:</strong> TypeScript, HTML, SCSS
            </li>
            <li>
              <strong>State Management:</strong> Angular Signals
            </li>
            <li>
              <strong>Multi-language:</strong> Bahasa Indonesia, Inggris, Rusia, Ibrani
            </li>
            <li>
              <strong>WCAG Compliant:</strong> Level AA
            </li>
          </ul>
        </section>
      </main>

      <!-- Footer -->
      <footer class="footer">
        <p>&copy; 2024 Accessibility Toolbar. Semua hak cipta dilindungi.</p>
      </footer>

      <!-- Accessibility Toolbar Component -->
      <ngx-acc-toolbar
        buttonPosition="right"
        forceLang="id"
        accessibilityStatementLink="/aksesibilitas"
        contactEmail="support@example.com">
      </ngx-acc-toolbar>
    </div>
  `,
  styles: [`
    :host {
      --primary-color: #0066cc;
      --text-color: #333;
      --bg-color: #fff;
      --border-color: #ddd;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: var(--bg-color);
      color: var(--text-color);
    }

    .header {
      text-align: center;
      padding: 40px 0;
      border-bottom: 2px solid var(--primary-color);
      margin-bottom: 40px;
    }

    .header h1 {
      margin: 0;
      font-size: 2.5em;
      color: var(--primary-color);
    }

    .subtitle {
      margin: 10px 0 0;
      font-size: 1.1em;
      color: #666;
    }

    .main-content {
      padding: 20px 0;
    }

    section {
      margin-bottom: 40px;
    }

    section h2 {
      font-size: 1.8em;
      margin-bottom: 20px;
      color: var(--primary-color);
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 10px;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin: 20px 0;
    }

    .feature-card {
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 20px;
      transition: all 0.3s;
      background: #f9f9f9;
    }

    .feature-card:hover {
      box-shadow: 0 4px 12px rgba(0, 102, 204, 0.1);
      border-color: var(--primary-color);
    }

    .feature-card h3 {
      margin-top: 0;
      color: var(--primary-color);
    }

    article {
      margin: 20px 0;
      padding: 20px;
      border-left: 4px solid var(--primary-color);
      background: #f9f9f9;
      border-radius: 4px;
    }

    article h3 {
      margin-top: 0;
      color: var(--primary-color);
    }

    img {
      max-width: 100%;
      height: auto;
      margin: 10px 0;
      border-radius: 4px;
    }

    .usage ol {
      line-height: 1.8;
      padding-left: 24px;
    }

    .usage li {
      margin-bottom: 10px;
    }

    .info ul {
      list-style-position: inside;
      line-height: 1.8;
    }

    .info li {
      margin-bottom: 10px;
    }

    .footer {
      text-align: center;
      padding: 40px 0;
      border-top: 1px solid var(--border-color);
      margin-top: 40px;
      color: #666;
    }

    /* Dark mode support */
    @media (prefers-color-scheme: dark) {
      :host {
        --text-color: #e0e0e0;
        --bg-color: #1e1e1e;
        --border-color: #444;
      }

      .feature-card {
        background: #2d2d2d;
      }

      article {
        background: #2d2d2d;
      }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .header h1 {
        font-size: 1.8em;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      section h2 {
        font-size: 1.4em;
      }
    }
  `]
})
export class AppComponent {
  title = 'Accessibility Toolbar Demo';
}
