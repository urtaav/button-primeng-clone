import { 
  Directive, 
  Input, 
  Output, 
  EventEmitter, 
  ElementRef, 
  Renderer2, 
  OnInit, 
  OnDestroy,
  signal,
  computed,
  effect
} from '@angular/core';

export type ButtonIconPosition = 'left' | 'right' | 'top' | 'bottom';
export type ButtonSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'help' | 'contrast' | null;
export type ButtonSize = 'small' | 'large' | null;

export interface ButtonProps {
  [key: string]: any;
}

@Directive({
  selector: '[appButton]',
  standalone: true,
  exportAs: 'appButton'
})
export class ButtonDirective implements OnInit, OnDestroy {
  private originalContent: string = '';
  private loadingElement: HTMLElement | null = null;

  // Properties
  @Input() iconPos: ButtonIconPosition = 'left';
  @Input() loadingIcon: string | null = null;
  @Input() label: string | null = null;
  @Input() icon: string | null = null;
  @Input() loading: boolean = false;
  @Input() buttonProps: ButtonProps | null = null;
  @Input() severity: ButtonSeverity = null;
  @Input() raised: boolean = false;
  @Input() rounded: boolean = false;
  @Input() text: boolean = false;
  @Input() outlined: boolean = false;
  @Input() size: ButtonSize = null;
  @Input() plain: boolean = false;

  // Fluid as signal
  private _fluid = signal<boolean>(false);
  @Input() 
  set fluid(value: boolean) {
    this._fluid.set(value);
  }
  get fluid() {
    return this._fluid();
  }

  // Computed classes
  private buttonClasses = computed(() => {
    let classes = ['p-element', 'p-button'];
    
    if (this.severity) {
      classes.push(`p-button-${this.severity}`);
    }

    if (this.raised) {
      classes.push('p-button-raised');
    }

    if (this.rounded) {
      classes.push('p-button-rounded');
    }

    if (this.text) {
      classes.push('p-button-text');
    }

    if (this.outlined) {
      classes.push('p-button-outlined');
    }

    if (this.plain) {
      classes.push('p-button-plain');
    }

    if (this.size === 'small') {
      classes.push('p-button-sm');
    } else if (this.size === 'large') {
      classes.push('p-button-lg');
    }

    if (this._fluid()) {
      classes.push('p-button-fluid');
    }

    if (this.loading) {
      classes.push('p-button-loading');
    }

    if (this.icon && !this.label) {
      classes.push('p-button-icon-only');
    }

    return classes;
  });

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {
    // Effect para actualizar clases cuando cambien
    effect(() => {
      this.updateClasses();
    });

    // Effect para manejar el estado de loading
    effect(() => {
      this.updateLoadingState();
    });
  }

  ngOnInit() {
    this.originalContent = this.el.nativeElement.innerHTML;
    this.initializeButton();
    this.updateContent();
  }

  ngOnDestroy() {
    if (this.loadingElement) {
      this.renderer.removeChild(this.el.nativeElement, this.loadingElement);
    }
  }

  private initializeButton() {
    // Apply button props if provided
    if (this.buttonProps) {
      Object.keys(this.buttonProps).forEach(key => {
        this.renderer.setAttribute(this.el.nativeElement, key, this.buttonProps![key]);
      });
    }

    // Asegurar que es un botón
    if (this.el.nativeElement.tagName !== 'BUTTON') {
      this.renderer.setAttribute(this.el.nativeElement, 'role', 'button');
      this.renderer.setAttribute(this.el.nativeElement, 'tabindex', '0');
    }

    this.updateClasses();
  }

  private updateClasses() {
    const element = this.el.nativeElement;
    
    // Remover clases existentes del botón
    const existingClasses = element.className.split(' ').filter(cls => 
      !cls.startsWith('p-button') && !cls.startsWith('p-element')
    );
    
    // Agregar nuevas clases
    const newClasses = [...existingClasses, ...this.buttonClasses()];
    this.renderer.setAttribute(element, 'class', newClasses.join(' '));
  }

  private updateLoadingState() {
    if (this.loading) {
      this.renderer.setAttribute(this.el.nativeElement, 'disabled', 'true');
      this.showLoadingContent();
    } else {
      this.renderer.removeAttribute(this.el.nativeElement, 'disabled');
      this.hideLoadingContent();
    }
  }

  private updateContent() {
    if (!this.loading) {
      let content = '';
      
      // Left icon
      if (this.icon && this.iconPos === 'left') {
        content += `<i class="pi ${this.icon}" style="margin-right: ${this.label ? '0.5rem' : '0'}"></i>`;
      }
      
      // Label
      if (this.label) {
        content += `<span class="p-button-label">${this.label}</span>`;
      }
      
      // Right icon  
      if (this.icon && this.iconPos === 'right') {
        content += `<i class="pi ${this.icon}" style="margin-left: ${this.label ? '0.5rem' : '0'}"></i>`;
      }

      // Si no hay contenido específico, mantener el original
      this.el.nativeElement.innerHTML = content || this.originalContent;
    }
  }

  private showLoadingContent() {
    if (!this.loadingElement) {
      this.loadingElement = this.renderer.createElement('i');
      this.renderer.addClass(this.loadingElement, 'pi');
      this.renderer.addClass(this.loadingElement, 'pi-spin');
      this.renderer.addClass(this.loadingElement, this.loadingIcon || 'pi-spinner');
    }
    
    this.el.nativeElement.innerHTML = '';
    this.renderer.appendChild(this.el.nativeElement, this.loadingElement);
  }

  private hideLoadingContent() {
    if (this.loadingElement) {
      this.renderer.removeChild(this.el.nativeElement, this.loadingElement);
    }
    this.updateContent();
  }
}