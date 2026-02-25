/**
 * Model untuk Toolbar Aksesibilitas
 */

export interface AccessibilityConfig {
  /** URL untuk pernyataan aksesibilitas */
  accessibilityStatementLink?: string;
  
  /** Email untuk kontak masalah aksesibilitas */
  contactEmail?: string;
  
  /** Posisi button (left | right) */
  buttonPosition?: 'left' | 'right';
  
  /** Bahasa yang dipaksa (id | en | ru-RU | he-IL) */
  forceLang?: string;
  
  /** Apakah ingin menyimpan state ke localStorage */
  persistState?: boolean;
}

export interface AccessibilityState {
  /** Kelas yang diterapkan pada body */
  bodyClassList: Record<string, string>;
  
  /** Status navigation keyboard */
  keyboardRoot: boolean;
  
  /** Ukuran font saat ini */
  fontSize: number;
  
  /** Contrast mode aktif */
  contrastMode?: 'monochrome' | 'soft' | 'hard';
}

export interface LanguageContent {
  btn_open: string;
  btn_close: string;
  keyboard_root: string;
  disable_animattions: string;
  access_declaration: string;
  debug_contacts: string;
  reset_all_settings: string;
  image_without_alt: string;
  contrast_block: {
    header: string;
    btn_monochrome: string;
    btn_bright: string;
    btn_invert: string;
  };
  text_block: {
    header: string;
    btn_font_up: string;
    btn_font_down: string;
    btn_font_readable: string;
  };
  content_block: {
    header: string;
    btn_underline_links: string;
    btn_underline_headers: string;
    btn_images_titles: string;
  };
  zoom_block: {
    header: string;
    btn_cursor_white: string;
    btn_cursor_black: string;
    btn_zoom_in: string;
  };
}
