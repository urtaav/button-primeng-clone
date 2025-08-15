import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  TemplateRef,
  ContentChild,
  signal,
  computed,
  ElementRef,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ButtonIconPosition,
  ButtonProps,
  ButtonSeverity,
  ButtonSize,
} from './ButtonDirective';

export type BadgeSeverity =
  | 'info'
  | 'success'
  | 'warn'
  | 'danger'
  | 'secondary'
  | 'contrast'
  | 'help'
  | 'primary';
export type ButtonVariant = 'text' | 'outlined' | null;

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      #buttonRef
      [type]="type"
      [disabled]="disabled || loading"
      [tabindex]="tabindex"
      [style]="style"
      [class]="buttonClasses()"
      [attr.aria-label]="ariaLabel"
      [autofocus]="autofocus"
      (click)="handleClick($event)"
      (focus)="handleFocus($event)"
      (blur)="handleBlur($event)">
      
      <!-- Loading Content -->
      <ng-container *ngIf="loading">
        <ng-container *ngIf="loadingIconTemplate; else defaultLoadingIcon">
          <ng-container *ngTemplateOutlet="loadingIconTemplate"></ng-container>
        </ng-container>
        <ng-template #defaultLoadingIcon>
          <i [class]="'pi pi-spin ' + (loadingIcon || 'pi-spinner')" 
             [style.margin-right]="label && iconPos === 'left' ? '0.5rem' : '0'"
             [style.margin-left]="label && iconPos === 'right' ? '0.5rem' : '0'"></i>
        </ng-template>
      </ng-container>

      <!-- Regular Content -->
      <ng-container *ngIf="!loading">
        <!-- Custom Content Template -->
        <ng-container *ngIf="contentTemplate">
          <ng-container *ngTemplateOutlet="contentTemplate"></ng-container>
        </ng-container>

        <!-- Default Content -->
        <ng-container *ngIf="!contentTemplate">
          <!-- Left Icon -->
          <ng-container *ngIf="icon && iconPos === 'left'">
            <ng-container *ngIf="iconTemplate; else defaultLeftIcon">
              <ng-container *ngTemplateOutlet="iconTemplate"></ng-container>
            </ng-container>
            <ng-template #defaultLeftIcon>
              <i [class]="'pi ' + icon" 
                 [style.margin-right]="label ? '0.5rem' : '0'"></i>
            </ng-template>
          </ng-container>

          <!-- Label -->
          <span *ngIf="label" class="p-button-label">{{ label }}</span>

          <!-- Right Icon -->
          <ng-container *ngIf="icon && iconPos === 'right'">
            <ng-container *ngIf="iconTemplate; else defaultRightIcon">
              <ng-container *ngTemplateOutlet="iconTemplate"></ng-container>
            </ng-container>
            <ng-template #defaultRightIcon>
              <i [class]="'pi ' + icon" 
                 [style.margin-left]="label ? '0.5rem' : '0'"></i>
            </ng-template>
          </ng-container>

          <!-- Badge -->
          <span *ngIf="badge" 
                [class]="badgeClasses()"
                [style]="badgeStyle">
            {{ badge }}
          </span>
        </ng-container>
      </ng-container>
    </button>
  `,
  styles: [
    `
    .p-button {
      margin: 0;
      display: inline-flex;
      cursor: pointer;
      user-select: none;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      position: relative;
      color: #ffffff;
      background: #007bff;
      border: 1px solid #007bff;
      padding: 0.5rem 1rem;
      font-size: 1rem;
      transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
      border-radius: 4px;
    }

    .p-button:not(:disabled):hover {
      background: #0056b3;
      border-color: #0056b3;
    }

    .p-button:not(:disabled):active {
      background: #004085;
      border-color: #004085;
    }

    .p-button:focus {
      outline: 0 none;
      outline-offset: 0;
      box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #007bff, 0 1px 2px rgba(0, 0, 0, 0.2);
    }

    .p-button.p-button-icon-only {
      width: 2.5rem;
      padding: 0.5rem 0;
    }

    .p-button.p-button-icon-only .p-button-label {
      visibility: hidden;
      width: 0;
      flex-shrink: 0;
    }

    .p-button.p-button-loading {
      pointer-events: none;
    }

    .p-button.p-button-raised {
      box-shadow: 0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12);
    }

    .p-button.p-button-rounded {
      border-radius: 2rem;
    }

    .p-button.p-button-outlined {
      background-color: transparent;
      color: #007bff;
      border: 1px solid;
    }

    .p-button.p-button-outlined:not(:disabled):hover {
      background: rgba(0, 123, 255, 0.04);
      color: #007bff;
      border: 1px solid;
    }

    .p-button.p-button-text {
      background-color: transparent;
      color: #007bff;
      border-color: transparent;
    }

    .p-button.p-button-text:not(:disabled):hover {
      background: rgba(0, 123, 255, 0.04);
      border-color: transparent;
      color: #007bff;
    }

    .p-button.p-button-plain {
      background-color: transparent;
      border-color: transparent;
      color: #212529;
    }

    .p-button.p-button-link {
      color: #007bff;
      background: transparent;
      border: transparent;
      padding: 0;
      text-decoration: none;
    }

    .p-button.p-button-link:not(:disabled):hover {
      text-decoration: underline;
    }

    /* Severity Styles */
    .p-button.p-button-secondary { background: #6c757d; border-color: #6c757d; }
    .p-button.p-button-success { background: #28a745; border-color: #28a745; }
    .p-button.p-button-info { background: #17a2b8; border-color: #17a2b8; }
    .p-button.p-button-warn { background: #ffc107; border-color: #ffc107; color: #212529; }
    .p-button.p-button-danger { background: #dc3545; border-color: #dc3545; }
    .p-button.p-button-help { background: #6f42c1; border-color: #6f42c1; }
    .p-button.p-button-contrast { background: #212529; border-color: #212529; }

    /* Size Styles */
    .p-button.p-button-sm { font-size: 0.875rem; padding: 0.25rem 0.5rem; }
    .p-button.p-button-lg { font-size: 1.125rem; padding: 0.5rem 1rem; }

    /* Fluid */
    .p-button.p-button-fluid { width: 100%; }

    /* Badge */
    .p-badge {
      background: #007bff; color: #ffffff; font-size: 0.75rem; font-weight: 700;
      min-width: 1.5rem; height: 1.5rem; line-height: 1.5rem; text-align: center;
      border-radius: 0.75rem; position: absolute; top: -0.75rem; right: -0.75rem;
    }

    .p-badge.p-badge-secondary { background: #6c757d; }
    .p-badge.p-badge-success { background: #28a745; }
    .p-badge.p-badge-info { background: #17a2b8; }
    .p-badge.p-badge-warn { background: #ffc107; color: #212529; }
    .p-badge.p-badge-danger { background: #dc3545; }
    .p-badge.p-badge-help { background: #6f42c1; }
    .p-badge.p-badge-contrast { background: #212529; }
    .p-badge.p-badge-primary { background: #007bff; }

    :host { position: relative; display: inline-block; }
  `,
  ],
})
export class ButtonComponent implements OnInit, AfterViewInit {
  @ViewChild('buttonRef') buttonRef!: ElementRef<HTMLButtonElement>;

  // Properties
  @Input() type: string = 'button';
  @Input() iconPos: ButtonIconPosition = 'left';
  @Input() icon: string | null = null;
  @Input() badge: string | null = null;
  @Input() label: string | null = null;
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Input() loadingIcon: string | null = null;
  @Input() raised: boolean = false;
  @Input() rounded: boolean = false;
  @Input() text: boolean = false;
  @Input() plain: boolean = false;
  @Input() severity: ButtonSeverity = null;
  @Input() outlined: boolean = false;
  @Input() link: boolean = false;
  @Input() tabindex: number | null = null;
  @Input() size: ButtonSize = null;
  @Input() variant: ButtonVariant = null;
  @Input() style: { [key: string]: any } | null = null;
  @Input() styleClass: string | null = null;
  @Input() badgeClass: string | null = null;
  @Input() badgeSeverity: BadgeSeverity = 'secondary';
  @Input() ariaLabel: string | null = null;
  @Input() buttonProps: ButtonProps | null = null;
  @Input() autofocus: boolean = false;

  // Fluid as signal
  private _fluid = signal<boolean>(false);
  @Input()
  set fluid(value: boolean) {
    this._fluid.set(value); // Usa el signal privado _fluid
  }
  get fluid() {
    return this._fluid();
  }

  // Events
  @Output() onClick = new EventEmitter<MouseEvent>();
  @Output() onFocus = new EventEmitter<FocusEvent>();
  @Output() onBlur = new EventEmitter<FocusEvent>();

  // Templates
  @ContentChild('content') contentTemplate?: TemplateRef<any>;
  @ContentChild('loadingicon') loadingIconTemplate?: TemplateRef<any>;
  @ContentChild('icon') iconTemplate?: TemplateRef<any>;

  // Computed properties
  buttonClasses = computed(() => {
    let classes = ['p-element', 'p-button'];

    if (this.styleClass) classes.push(this.styleClass);
    if (this.severity) classes.push(`p-button-${this.severity}`);
    if (this.raised) classes.push('p-button-raised');
    if (this.rounded) classes.push('p-button-rounded');
    if (this.text || this.variant === 'text') classes.push('p-button-text');
    if (this.outlined || this.variant === 'outlined')
      classes.push('p-button-outlined');
    if (this.plain) classes.push('p-button-plain');
    if (this.link) classes.push('p-button-link');
    if (this.size === 'small') classes.push('p-button-sm');
    else if (this.size === 'large') classes.push('p-button-lg');
    if (this._fluid()) classes.push('p-button-fluid');
    if (this.loading) classes.push('p-button-loading');
    if (this.icon && !this.label) classes.push('p-button-icon-only');

    return classes.join(' ');
  });

  badgeClasses = computed(() => {
    let classes = ['p-badge'];
    if (this.badgeClass) classes.push(this.badgeClass);
    classes.push(`p-badge-${this.badgeSeverity}`);
    return classes.join(' ');
  });

  badgeStyle: { [key: string]: any } = {};

  ngOnInit() {
    if (this.buttonProps) {
      Object.keys(this.buttonProps).forEach((key) => {
        if (key in this) {
          (this as any)[key] = this.buttonProps![key];
        }
      });
    }
  }

  ngAfterViewInit() {
    if (this.autofocus && this.buttonRef) {
      this.buttonRef.nativeElement.focus();
    }
  }

  handleClick(event: MouseEvent) {
    if (!this.disabled && !this.loading) {
      this.onClick.emit(event);
    }
  }

  handleFocus(event: FocusEvent) {
    this.onFocus.emit(event);
  }
  handleBlur(event: FocusEvent) {
    this.onBlur.emit(event);
  }
}
