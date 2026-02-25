import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { AccessibilityStateService } from '../../services/accessibility-state.service';

@Component({
  selector: 'ngx-acc-contrast-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mic-toolbox-section">
      <h3>{{ lang.get('contrast_block', 'header') }}</h3>
      <div class="mic-contrast-block">
        <button
          id="mic-toolbox-contrast-monochrome"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-contrast-monochrome')"
          (click)="toggleContrast('mic-toolbox-contrast-monochrome')"
          [attr.aria-label]="lang.get('contrast_block', 'btn_monochrome')">
          <span [innerHTML]="lang.get('contrast_block', 'btn_monochrome')"></span>
        </button>
        <button
          id="mic-toolbox-contrast-soft"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-contrast-soft')"
          (click)="toggleContrast('mic-toolbox-contrast-soft')"
          [attr.aria-label]="lang.get('contrast_block', 'btn_bright')">
          <span [innerHTML]="lang.get('contrast_block', 'btn_bright')"></span>
        </button>
        <button
          id="mic-toolbox-contrast-hard"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-contrast-hard')"
          (click)="toggleContrast('mic-toolbox-contrast-hard')"
          [attr.aria-label]="lang.get('contrast_block', 'btn_invert')">
          <span [innerHTML]="lang.get('contrast_block', 'btn_invert')"></span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .mic-toolbox-section {
      margin-bottom: 20px;
    }
    
    .mic-toolbox-section h3 {
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 10px;
      text-transform: uppercase;
    }
    
    .mic-contrast-block {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
    }
    
    button {
      flex: 1;
      min-width: 60px;
      padding: 8px;
      background: #f0f0f0;
      border: 1px solid #ccc;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      transition: all 0.3s;
    }
    
    button:hover {
      background: #e0e0e0;
    }
    
    button.vi-enabled {
      background: #333;
      color: white;
      border-color: #333;
    }
  `]
})
export class ContrastSectionComponent {
  constructor(
    public lang: LanguageService,
    private stateService: AccessibilityStateService
  ) {}

  toggleContrast(buttonId: string): void {
    // Hapus semua contrast mode aktif
    ['mic-toolbox-contrast-monochrome', 'mic-toolbox-contrast-soft', 'mic-toolbox-contrast-hard']
      .forEach(id => {
        if (id !== buttonId) {
          this.stateService.removeBodyClass(id, id);
        }
      });

    // Toggle buttonId
    this.stateService.toggleBodyClass(buttonId, buttonId);
  }

  isActive(buttonId: string): boolean {
    return this.stateService.hasState(buttonId);
  }
}
