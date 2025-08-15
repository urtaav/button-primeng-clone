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
   
  `,
  ],
})
export class ButtonComponent2 implements OnInit, AfterViewInit {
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
    this.fluid = value;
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
