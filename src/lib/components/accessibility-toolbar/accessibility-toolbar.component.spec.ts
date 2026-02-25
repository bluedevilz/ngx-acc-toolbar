import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccessibilityToolbarComponent } from './accessibility-toolbar.component';

describe('AccessibilityToolbarComponent', () => {
  let component: AccessibilityToolbarComponent;
  let fixture: ComponentFixture<AccessibilityToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessibilityToolbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccessibilityToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open and close toolbox', () => {
    expect(component.isOpen()).toBe(false);
    component.openToolbox();
    expect(component.isOpen()).toBe(true);
    component.closeToolbox();
    expect(component.isOpen()).toBe(false);
  });

  it('should toggle keyboard navigation', () => {
    component.toggleKeyboardNav();
    expect(component.isKeyboardNavEnabled()).toBe(true);
    component.toggleKeyboardNav();
    expect(component.isKeyboardNavEnabled()).toBe(false);
  });
});
