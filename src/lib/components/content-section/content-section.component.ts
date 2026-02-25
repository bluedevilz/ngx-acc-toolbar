import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { AccessibilityStateService } from '../../services/accessibility-state.service';

@Component({
  selector: 'ngx-acc-content-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mic-toolbox-section">
      <h3>{{ lang.get('content_block', 'header') }}</h3>
      <div class="mic-content-block">
        <button
          id="mic-toolbox-content-links"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-content-links')"
          (click)="toggleLinks()"
          [attr.aria-label]="lang.get('content_block', 'btn_underline_links')">
          <span [innerHTML]="lang.get('content_block', 'btn_underline_links')"></span>
        </button>
        <button
          id="mic-toolbox-content-headers"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-content-headers')"
          (click)="toggleHeaders()"
          [attr.aria-label]="lang.get('content_block', 'btn_underline_headers')">
          <span [innerHTML]="lang.get('content_block', 'btn_underline_headers')"></span>
        </button>
        <button
          id="mic-toolbox-content-images"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-content-images')"
          (click)="toggleImages()"
          [attr.aria-label]="lang.get('content_block', 'btn_images_titles')">
          <span [innerHTML]="lang.get('content_block', 'btn_images_titles')"></span>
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
    
    .mic-content-block {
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
export class ContentSectionComponent {
  constructor(
    public lang: LanguageService,
    private stateService: AccessibilityStateService
  ) {}

  toggleLinks(): void {
    this.stateService.toggleBodyClass('mic-toolbox-content-links', 'mic-toolbox-content-links');
  }

  toggleHeaders(): void {
    this.stateService.toggleBodyClass('mic-toolbox-content-headers', 'mic-toolbox-content-headers');
  }

  toggleImages(): void {
    this.stateService.toggleBodyClass('mic-toolbox-content-images', 'mic-toolbox-content-images');
  }

  isActive(buttonId: string): boolean {
    return this.stateService.hasState(buttonId);
  }
}
