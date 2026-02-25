import { Component, Input, ViewChild, ElementRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { AccessibilityStateService } from '../../services/accessibility-state.service';
import { AccessibilityConfig } from '../../models/accessibility.model';
import { ContrastSectionComponent } from '../contrast-section/contrast-section.component';
import { TextSectionComponent } from '../text-section/text-section.component';
import { ContentSectionComponent } from '../content-section/content-section.component';
import { ZoomSectionComponent } from '../zoom-section/zoom-section.component';

@Component({
  selector: 'ngx-acc-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    ContrastSectionComponent,
    TextSectionComponent,
    ContentSectionComponent,
    ZoomSectionComponent
  ],
  template: `
    <!-- Open Button -->
    <button
      #openButton
      id="mic-access-tool-general-button"
      type="button"
      class="mic-access-tool-button"
      [class.right]="buttonPosition === 'right'"
      (click)="openToolbox()"
      [attr.aria-label]="lang.get('btn_open')"
      [attr.aria-expanded]="isOpen()">
      <span class="icon">♿</span>
      <span class="text">{{ lang.get('btn_open') }}</span>
    </button>

    <!-- Toolbox Modal -->
    <div
      *ngIf="isOpen()"
      id="mic-access-tool-box"
      class="mic-access-tool-box"
      [class.right]="buttonPosition === 'right'"
      role="dialog"
      [attr.aria-labelledby]="'mic-toolbar-title'">
      
      <!-- Header -->
      <div class="mic-toolbox-header">
        <h2 id="mic-toolbar-title">{{ lang.get('btn_open') }}</h2>
        <button
          id="mic-access-tool-box-close-button"
          type="button"
          class="mic-close-button"
          (click)="closeToolbox()"
          [attr.aria-label]="lang.get('btn_close')">
          ✕
        </button>
      </div>

      <!-- Content -->
      <div class="mic-toolbox-content">
        <!-- Contrast Section -->
        <ngx-acc-contrast-section></ngx-acc-contrast-section>

        <!-- Text Section -->
        <ngx-acc-text-section></ngx-acc-text-section>

        <!-- Content Section -->
        <ngx-acc-content-section></ngx-acc-content-section>

        <!-- Zoom Section -->
        <ngx-acc-zoom-section></ngx-acc-zoom-section>

        <!-- Additional Options -->
        <div class="mic-toolbox-section">
          <h3>{{ lang.get('keyboard_root') }}</h3>
          <button
            id="mic-toolbox-disable-buttons-keyboard"
            type="button"
            [class.vi-enabled]="isKeyboardNavEnabled()"
            (click)="toggleKeyboardNav()"
            class="full-width">
            {{ isKeyboardNavEnabled() ? '✓ ' : '' }}{{ lang.get('keyboard_root') }}
          </button>
        </div>

        <div class="mic-toolbox-section">
          <h3>{{ lang.get('disable_animattions') }}</h3>
          <button
            id="mic-toolbox-disable-buttons-animations"
            type="button"
            [class.vi-enabled]="isAnimationsDisabled()"
            (click)="toggleAnimations()"
            class="full-width">
            {{ isAnimationsDisabled() ? '✓ ' : '' }}{{ lang.get('disable_animattions') }}
          </button>
        </div>

        <!-- Contact & Info -->
        <div class="mic-toolbox-section">
          <div class="mic-info-links">
            <a 
              *ngIf="accessibilityStatementLink"
              [href]="accessibilityStatementLink"
              target="_blank"
              [attr.aria-label]="lang.get('access_declaration')">
              {{ lang.get('access_declaration') }}
            </a>
            <a 
              *ngIf="contactEmail"
              [href]="'mailto:' + contactEmail"
              [attr.aria-label]="lang.get('debug_contacts')">
              {{ lang.get('debug_contacts') }}
            </a>
          </div>
        </div>

        <!-- Reset Button -->
        <button
          id="mic-toolbox-disable-buttons-reset-all"
          type="button"
          class="full-width reset-button"
          (click)="resetAll()">
          {{ lang.get('reset_all_settings') }}
        </button>
      </div>
    </div>

    <!-- Overlay -->
    <div
      *ngIf="isOpen()"
      class="mic-overlay"
      (click)="closeToolbox()"></div>
  `,
  styles: [`
    .mic-access-tool-button {
      position: fixed;
      bottom: 20px;
      left: 20px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: #0066cc;
      color: white;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      z-index: 9999;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      transition: all 0.3s;
    }

    .mic-access-tool-button:hover {
      box-shadow: 0 4px 16px rgba(0,0,0,0.3);
      transform: scale(1.1);
    }

    .mic-access-tool-button.right {
      left: auto;
      right: 20px;
    }

    .mic-access-tool-button .icon {
      font-size: 28px;
    }

    .mic-access-tool-button .text {
      display: none;
    }

    .mic-access-tool-box {
      position: fixed;
      bottom: 80px;
      left: 20px;
      width: 320px;
      background: white;
      border: 2px solid #0066cc;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      z-index: 10000;
      max-height: 80vh;
      overflow-y: auto;
    }

    .mic-access-tool-box.right {
      left: auto;
      right: 20px;
    }

    .mic-toolbox-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      border-bottom: 1px solid #e0e0e0;
      background: #f9f9f9;
    }

    .mic-toolbox-header h2 {
      margin: 0;
      font-size: 18px;
      font-weight: bold;
    }

    .mic-close-button {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #333;
      padding: 0;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .mic-close-button:hover {
      color: #0066cc;
    }

    .mic-toolbox-content {
      padding: 15px;
    }

    .full-width {
      width: 100%;
      padding: 10px;
      background: #f0f0f0;
      border: 1px solid #ccc;
      border-radius: 4px;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.3s;
    }

    .full-width:hover {
      background: #e0e0e0;
    }

    .full-width.vi-enabled {
      background: #0066cc;
      color: white;
      border-color: #0066cc;
    }

    .reset-button {
      margin-top: 15px;
      background: #ff4444;
      color: white;
      border-color: #cc0000;
    }

    .reset-button:hover {
      background: #cc0000;
    }

    .mic-info-links {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 10px;
    }

    .mic-info-links a {
      color: #0066cc;
      text-decoration: none;
      font-size: 13px;
      padding: 8px;
      border: 1px solid #0066cc;
      border-radius: 4px;
      text-align: center;
      transition: all 0.3s;
    }

    .mic-info-links a:hover {
      background: #0066cc;
      color: white;
    }

    .mic-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      z-index: 9998;
    }
  `]
})
export class AccessibilityToolbarComponent {
  @Input() accessibilityStatementLink?: string;
  @Input() contactEmail?: string;
  @Input() buttonPosition: 'left' | 'right' = 'left';
  @Input() forceLang?: string;

  readonly isOpen = signal(false);

  constructor(
    public lang: LanguageService,
    private stateService: AccessibilityStateService
  ) {
    if (this.forceLang) {
      this.lang.forceLanguage(this.forceLang);
    }
  }

  openToolbox(): void {
    this.isOpen.set(true);
  }

  closeToolbox(): void {
    this.isOpen.set(false);
  }

  toggleKeyboardNav(): void {
    this.stateService.toggleKeyboardNavigation();
  }

  isKeyboardNavEnabled(): boolean {
    return this.stateService.state().keyboardRoot;
  }

  toggleAnimations(): void {
    this.stateService.toggleBodyClass('mic-toolbox-disable-buttons-animations', 'mic-toolbox-disable-buttons-animations');
  }

  isAnimationsDisabled(): boolean {
    return this.stateService.hasState('mic-toolbox-disable-buttons-animations');
  }

  resetAll(): void {
    // Reset state
    this.stateService.resetAll();
    
    // Close tooltip
    this.closeToolbox();
  }
}
