import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { AccessibilityStateService } from '../../services/accessibility-state.service';

@Component({
  selector: 'ngx-acc-zoom-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mic-toolbox-section">
      <h3>{{ lang.get('zoom_block', 'header') }}</h3>
      <div class="mic-zoom-block">
        <button
          id="mic-toolbox-cursor-big-white"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-cursor-big-white')"
          (click)="toggleCursor('mic-toolbox-cursor-big-white')"
          [attr.aria-label]="lang.get('zoom_block', 'btn_cursor_white')">
          <span [innerHTML]="lang.get('zoom_block', 'btn_cursor_white')"></span>
        </button>
        <button
          id="mic-toolbox-cursor-big-black"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-cursor-big-black')"
          (click)="toggleCursor('mic-toolbox-cursor-big-black')"
          [attr.aria-label]="lang.get('zoom_block', 'btn_cursor_black')">
          <span [innerHTML]="lang.get('zoom_block', 'btn_cursor_black')"></span>
        </button>
        <button
          id="mic-toolbox-zoom-up"
          type="button"
          [class.vi-enabled]="isActive('mic-toolbox-zoom-up')"
          (click)="toggleZoom()"
          [attr.aria-label]="lang.get('zoom_block', 'btn_zoom_in')">
          <span [innerHTML]="lang.get('zoom_block', 'btn_zoom_in')"></span>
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
    
    .mic-zoom-block {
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
export class ZoomSectionComponent {
  constructor(
    public lang: LanguageService,
    private stateService: AccessibilityStateService
  ) {}

  toggleCursor(cursorId: string): void {
    // Hapus semua cursor mode aktif
    ['mic-toolbox-cursor-big-white', 'mic-toolbox-cursor-big-black']
      .forEach(id => {
        if (id !== cursorId) {
          this.stateService.removeBodyClass(id, id);
        }
      });

    // Toggle cursorId
    this.stateService.toggleBodyClass(cursorId, cursorId);
  }

  toggleZoom(): void {
    this.stateService.toggleBodyClass('mic-toolbox-zoom-up', 'mic-toolbox-zoom-up');
  }

  isActive(buttonId: string): boolean {
    return this.stateService.hasState(buttonId);
  }
}
