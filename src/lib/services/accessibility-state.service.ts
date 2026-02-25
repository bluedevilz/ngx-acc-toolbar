import { Injectable, signal } from '@angular/core';
import { AccessibilityState } from '../models/accessibility.model';

@Injectable({
  providedIn: 'root'
})
export class AccessibilityStateService {
  private readonly storageKey = 'mic-accessibility-state';
  
  private defaultState: AccessibilityState = {
    bodyClassList: {},
    keyboardRoot: false,
    fontSize: 100
  };

  readonly state = signal<AccessibilityState>(this.defaultState);

  constructor() {
    this.loadState();
  }

  /**
   * Muat state dari localStorage
   */
  private loadState(): void {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsedState = JSON.parse(saved);
        this.state.set(parsedState);
        this.applyState(parsedState);
      }
    } catch (e) {
      console.error('Error loading accessibility state:', e);
    }
  }

  /**
   * Terapkan state ke DOM
   */
  private applyState(stateToapply: AccessibilityState): void {
    // Terapkan class ke body
    Object.values(stateToapply.bodyClassList).forEach(className => {
      document.body.classList.add(className);
    });

    // Terapkan font size
    if (stateToapply.fontSize !== 100) {
      this.applyFontSize(stateToapply.fontSize);
    }

    // Aktifkan keyboard navigation jika diperlukan
    if (stateToapply.keyboardRoot) {
      this.enableKeyboardNavigation();
    }
  }

  /**
   * Tambahkan class ke state
   */
  addBodyClass(className: string, id: string): void {
    const currentState = this.state();
    const newState: AccessibilityState = {
      ...currentState,
      bodyClassList: {
        ...currentState.bodyClassList,
        [id]: className
      }
    };
    this.state.set(newState);
    document.body.classList.add(className);
    this.saveState();
  }

  /**
   * Hapus class dari state
   */
  removeBodyClass(className: string, id: string): void {
    const currentState = this.state();
    const newState: AccessibilityState = {
      ...currentState,
      bodyClassList: { ...currentState.bodyClassList }
    };
    delete newState.bodyClassList[id];
    this.state.set(newState);
    document.body.classList.remove(className);
    this.saveState();
  }

  /**
   * Toggle class
   */
  toggleBodyClass(className: string, id: string): boolean {
    const currentState = this.state();
    if (currentState.bodyClassList[id]) {
      this.removeBodyClass(className, id);
      return false;
    } else {
      this.addBodyClass(className, id);
      return true;
    }
  }

  /**
   * Tampilkan font size
   */
  applyFontSize(percentage: number): void {
    document.documentElement.style.fontSize = `${percentage}%`;
  }

  /**
   * Update font size di state
   */
  setFontSize(percentage: number): void {
    const currentState = this.state();
    this.state.set({
      ...currentState,
      fontSize: percentage
    });
    this.applyFontSize(percentage);
    this.saveState();
  }

  /**
   * Aktifkan navigation keyboard
   */
  enableKeyboardNavigation(): void {
    const focusableElements = document.querySelectorAll(
      'h1, h2, h3, h4, h5, h6, p, a, button, input, select, textarea'
    );
    focusableElements.forEach((el, index) => {
      (el as HTMLElement).tabIndex = index + 1;
    });
  }

  /**
   * Toggle keyboard navigation
   */
  toggleKeyboardNavigation(): boolean {
    const currentState = this.state();
    const newValue = !currentState.keyboardRoot;
    
    this.state.set({
      ...currentState,
      keyboardRoot: newValue
    });

    if (newValue) {
      this.enableKeyboardNavigation();
    } else {
      // Reset tabindex
      document.querySelectorAll('[tabindex]').forEach(el => {
        (el as HTMLElement).removeAttribute('tabindex');
      });
    }
    
    this.saveState();
    return newValue;
  }

  /**
   * Reset semua setting
   */
  resetAll(): void {
    // Hapus semua class dari body
    Object.values(this.state().bodyClassList).forEach(className => {
      document.body.classList.remove(className);
    });

    // Reset font size
    document.documentElement.style.fontSize = '100%';

    // Reset keyboard navigation
    document.querySelectorAll('[tabindex]').forEach(el => {
      (el as HTMLElement).removeAttribute('tabindex');
    });

    this.state.set(this.defaultState);
    localStorage.removeItem(this.storageKey);
  }

  /**
   * Simpan state ke localStorage
   */
  private saveState(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state()));
    } catch (e) {
      console.error('Error saving accessibility state:', e);
    }
  }

  /**
   * Cek apakah class sudah aktif
   */
  hasClass(className: string): boolean {
    return document.body.classList.contains(className);
  }

  /**
   * Cek apakah id sudah ada di state
   */
  hasState(id: string): boolean {
    return !!this.state().bodyClassList[id];
  }
}
