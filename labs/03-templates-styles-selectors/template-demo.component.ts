import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Example 1: Inline Template
@Component({
  selector: 'app-inline-template',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="inline-demo">
      <h3>Inline Template Example</h3>
      <p>This template is defined directly in the component decorator.</p>
      <p>Current value: {{ value }}</p>
    </div>
  `,
  styles: [`
    .inline-demo {
      padding: 15px;
      background-color: #e8f5e9;
      border: 2px solid #4caf50;
    }
  `]
})
export class InlineTemplateComponent {
  value = 'Inline Template';
}

// Example 2: External Template
@Component({
  selector: 'app-external-template',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './template-demo.component.html',
  styleUrls: ['./template-demo.component.css']
})
export class ExternalTemplateComponent {
  title = 'External Template';
  description = 'This template is in a separate HTML file.';
}

// Example 3: Element Selector (default)
@Component({
  selector: 'app-element-selector',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="element-demo">Element Selector Component</div>',
  styles: ['.element-demo { padding: 10px; background: #fff3e0; }']
})
export class ElementSelectorComponent {
  // Usage: <app-element-selector></app-element-selector>
}

// Example 4: Attribute Selector
@Component({
  selector: '[app-attribute-selector]',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="attr-demo">Attribute Selector Component</div>',
  styles: ['.attr-demo { padding: 10px; background: #e3f2fd; }']
})
export class AttributeSelectorComponent {
  // Usage: <div app-attribute-selector></div>
}

// Example 5: Class Selector
@Component({
  selector: '.app-class-selector',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="class-demo">Class Selector Component</div>',
  styles: ['.class-demo { padding: 10px; background: #fce4ec; }']
})
export class ClassSelectorComponent {
  // Usage: <div class="app-class-selector"></div>
}

// Example 6: Inline Styles
@Component({
  selector: 'app-inline-styles',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="inline-styles">Component with Inline Styles</div>',
  styles: [`
    .inline-styles {
      padding: 20px;
      background-color: #f3e5f5;
      border: 2px solid #9c27b0;
      border-radius: 8px;
      color: #6a1b9a;
      font-weight: bold;
    }
  `]
})
export class InlineStylesComponent {
}

// Example 7: External Styles
@Component({
  selector: 'app-external-styles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './external-styles.component.html',
  styleUrl: './external-styles.component.css'
})
export class ExternalStylesComponent {
  message = 'Component with External Styles';
}

