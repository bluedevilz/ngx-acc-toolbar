import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { AccessibilityStateService } from '../../services/accessibility-state.service';

@Component({
  selector: 'ngx-acc-text-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mic-toolbox-section">
      <h3>{{ lang.get('text_block', 'header') }}</h3>
      <div class="mic-text-block">
        <button
          id="mic-toolbox-fonts-up"
          type="button"
          (click)="increaseFontSize()"
          [attr.aria-label]="lang.get('text_block', 'btn_font_up')">
          <span [innerHTML]="lang.get('text_block', 'btn_font_up')"></span>
        </button>
        <button
          id="mic-toolbox-fonts-down"
          type="button"
          (click)="decreaseFontSize()"
          [attr.aria-label]="lang.get('text_block', 'btn_font_down')">
          <span [innerHTML]="lang.get('text_block', 'btn_font_down')"></span>
        </button>
        <button
          id="mic-toolbox-fonts-simple"
          type="button"
          [class.vi-enabled]="isReadableFontActive()"
          (click)="toggleReadableFont()"
          [attr.aria-label]="lang.get('text_block', 'btn_font_readable')">
          <span [innerHTML]="lang.get('text_block', 'btn_font_readable')"></span>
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
    
    .mic-text-block {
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
export class TextSectionComponent {
  private minFontSize = 80;
  private maxFontSize = 200;
  private fontStepSize = 10;

  constructor(
    public lang: LanguageService,
    private stateService: AccessibilityStateService
  ) {}

  increaseFontSize(): void {
    const currentState = this.stateService.state();
    const newSize = Math.min(
      currentState.fontSize + this.fontStepSize,
      this.maxFontSize
    );
    this.stateService.setFontSize(newSize);
  }

  decreaseFontSize(): void {
    const currentState = this.stateService.state();
    const newSize = Math.max(
      currentState.fontSize - this.fontStepSize,
      this.minFontSize
    );
    this.stateService.setFontSize(newSize);
  }

  toggleReadableFont(): void {
    this.stateService.toggleBodyClass('mic-toolbox-fonts-simple', 'mic-toolbox-fonts-simple');
  }

  isReadableFontActive(): boolean {
    return this.stateService.hasState('mic-toolbox-fonts-simple');
  }
}
