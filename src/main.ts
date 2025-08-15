import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ButtonDirective } from './ButtonDirective';
import { ButtonComponent } from './ButtonComponent';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ButtonComponent, ButtonDirective],
  template: `
    <div class="container">
      <h2>Ejemplos de Botones</h2>
      
      <!-- Botones con Directiva (en elementos nativos) -->
      <div class="section">
        <h3>Botones con Directiva (elementos HTML nativos)</h3>
        <button appButton 
                label="Native Button"
                severity="primary"
                icon="pi-check"
                (click)="handleClick('Native button clicked!')">
        </button>
        
        <button appButton 
                severity="success"
                icon="pi-save"
                [loading]="isDirectiveLoading"
                (click)="toggleDirectiveLoading()">
          Save Data
        </button>
        
        <input type="button" 
               appButton 
               label="Input Button"
               severity="info"
               value="Input as Button">
        
        <div appButton 
             label="Div as Button"
             severity="warn"
             icon="pi-exclamation-triangle"
             style="display: inline-block; cursor: pointer;"
             (click)="handleClick('Div button clicked!')">
        </div>
        
        <a href="#" 
           appButton 
           label="Link Button"
           severity="secondary"
           icon="pi-external-link"
           (click)="$event.preventDefault(); handleClick('Link button clicked!')">
        </a>
      </div>

      <!-- Comparación: Componente vs Directiva -->
      <div class="section">
        <h3>Comparación: Componente vs Directiva</h3>
        <div class="comparison">
          <div>
            <h4>Componente (app-button)</h4>
            <app-button 
              label="Component Button"
              severity="primary"
              icon="pi-star">
            </app-button>
          </div>
          <div>
            <h4>Directiva (appButton)</h4>
            <button appButton 
                    label="Directive Button"
                    severity="primary"
                    icon="pi-star">
            </button>
          </div>
        </div>
      </div>
        <app-button 
          label="Primary Button"
          severity="primary"
          (onClick)="handleClick('Primary clicked!')">
        </app-button>
        
        <app-button 
          label="Secondary" 
          severity="secondary">
        </app-button>
        
        <app-button 
          label="Success" 
          severity="success">
        </app-button>
        
        <app-button 
          label="Danger" 
          severity="danger">
        </app-button>
      </div>

      <!-- Botones con iconos -->
      <div class="section">
        <h3>Botones con Iconos</h3>
        <app-button 
          label="Save"
          icon="pi-save"
          severity="success">
        </app-button>
        
        <app-button 
          label="Delete"
          icon="pi-trash"
          iconPos="right"
          severity="danger">
        </app-button>
        
        <app-button 
          icon="pi-search"
          [rounded]="true"
          severity="info">
        </app-button>
      </div>

      <!-- Botones outlined y text -->
      <div class="section">
        <h3>Variantes</h3>
        <app-button 
          label="Outlined"
          [outlined]="true"
          severity="primary">
        </app-button>
        
        <app-button 
          label="Text Button"
          [text]="true"
          severity="primary">
        </app-button>
        
        <app-button 
          label="Link Style"
          [link]="true">
        </app-button>
      </div>

      <!-- Botones con estados -->
      <div class="section">
        <h3>Estados</h3>
        <app-button 
          label="Loading"
          [loading]="isLoading"
          loadingIcon="pi-spinner"
          (onClick)="toggleLoading()">
        </app-button>
        
        <app-button 
          label="Disabled"
          [disabled]="true">
        </app-button>
        
        <app-button 
          label="With Badge"
          badge="2"
          badgeSeverity="danger">
        </app-button>
      </div>

      <!-- Tamaños -->
      <div class="section">
        <h3>Tamaños</h3>
        <app-button 
          label="Small"
          size="small"
          severity="primary">
        </app-button>
        
        <app-button 
          label="Normal"
          severity="primary">
        </app-button>
        
        <app-button 
          label="Large"
          size="large"
          severity="primary">
        </app-button>
      </div>

      <!-- Botón fluido -->
      <div class="section">
        <h3>Botón Fluido</h3>
        <app-button 
          label="Full Width Button"
          [fluid]="true"
          severity="primary">
        </app-button>
      </div>

      <!-- Botón con template personalizado -->
      <div class="section">
        <h3>Template Personalizado</h3>
        <app-button severity="success" (onClick)="handleCustomClick()">
          <ng-template #content>
            <i class="pi pi-star"></i>
            <span style="margin-left: 0.5rem;">Custom Content</span>
          </ng-template>
        </app-button>
      </div>

      <!-- Botón con icono personalizado -->
      <div class="section">
        <h3>Icono Personalizado</h3>
        <app-button label="Custom Icon" severity="info">
          <ng-template #icon>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </ng-template>
        </app-button>
      </div>

      <div *ngIf="message" class="message">
        {{ message }}
      </div>
    
  `,
  styles: [
    `
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    .section {
      margin-bottom: 2rem;
      padding: 1rem;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
    }

    .section h3 {
      margin-top: 0;
      margin-bottom: 1rem;
      color: #333;
    }

    .section app-button {
      margin-right: 0.5rem;
      margin-bottom: 0.5rem;
    }

    .comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 1rem;
    }

    .comparison > div {
      padding: 1rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      text-align: center;
    }

    .comparison h4 {
      margin-top: 0;
      margin-bottom: 1rem;
      color: #666;
    }

    .message {
      margin-top: 1rem;
      padding: 1rem;
      background-color: #f8f9fa;
      border: 1px solid #dee2e6;
      border-radius: 4px;
      color: #495057;
    }
  `,
  ],
})
export class App {
  isLoading = false;
  isDirectiveLoading = false;
  message = '';

  handleClick(msg: string) {
    this.message = msg;
    setTimeout(() => (this.message = ''), 3000);
  }

  toggleLoading() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      this.message = 'Component loading completed!';
      setTimeout(() => (this.message = ''), 3000);
    }, 2000);
  }

  toggleDirectiveLoading() {
    this.isDirectiveLoading = true;
    setTimeout(() => {
      this.isDirectiveLoading = false;
      this.message = 'Directive loading completed!';
      setTimeout(() => (this.message = ''), 3000);
    }, 2000);
  }

  handleCustomClick() {
    this.message = 'Custom template button clicked!';
    setTimeout(() => (this.message = ''), 3000);
  }
}

bootstrapApplication(App);
