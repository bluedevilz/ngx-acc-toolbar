import { Injectable, signal } from '@angular/core';
import { LANGUAGES } from '../i18n/languages';
import { LanguageContent } from '../models/accessibility.model';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly storageKey = 'mic-language-preference';
  
  readonly currentLanguage = signal<LanguageContent>(LANGUAGES['id']);
  readonly languageCode = signal<string>('id');

  constructor() {
    this.detectLanguage();
  }

  /**
   * Deteksi bahasa dari HTML lang attribute atau localStorage
   */
  private detectLanguage(forceLang?: string): void {
    // Cek force lang terlebih dahulu
    if (forceLang && LANGUAGES[forceLang]) {
      this.setLanguage(forceLang);
      return;
    }

    // Cek localStorage
    const savedLang = localStorage.getItem(this.storageKey);
    if (savedLang && LANGUAGES[savedLang]) {
      this.setLanguage(savedLang);
      return;
    }

    // Deteksi dari HTML lang attribute
    const htmlLang = document.documentElement.lang;
    if (htmlLang && LANGUAGES[htmlLang]) {
      this.setLanguage(htmlLang);
      return;
    }

    // Default ke Bahasa Indonesia
    this.setLanguage('id');
  }

  /**
   * Set bahasa aktif
   */
  setLanguage(lang: string): void {
    if (LANGUAGES[lang]) {
      this.currentLanguage.set(LANGUAGES[lang]);
      this.languageCode.set(lang);
      localStorage.setItem(this.storageKey, lang);
    }
  }

  /**
   * Get bahasa dengan kode yang diberikan
   */
  getLanguage(lang: string): LanguageContent | null {
    return LANGUAGES[lang] || null;
  }

  /**
   * Daftar semua bahasa yang tersedia
   */
  getAvailableLanguages(): string[] {
    return Object.keys(LANGUAGES);
  }

  /**
   * Set bahasa dengan force
   */
  forceLanguage(lang: string): void {
    this.detectLanguage(lang);
  }

  /**
   * Get content dengan key
   */
  get(key: string, nested?: string): string {
    let content: any = this.currentLanguage();
    
    // Navigasi ke key utama
    if (content[key] === undefined) {
      return key; // Return key jika tidak ditemukan
    }

    content = content[key];

    // Navigasi ke nested key jika ada
    if (nested) {
      content = content[nested];
      if (content === undefined) {
        return nested;
      }
    }

    return content;
  }
}
