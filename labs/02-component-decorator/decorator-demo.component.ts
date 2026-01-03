import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Example 1: Basic Component Decorator
@Component({
  selector: 'app-basic-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h3>Basic Component</h3>
      <p>This component uses inline template</p>
    </div>
  `,
  styles: [`
    div {
      padding: 15px;
      background-color: #f0f0f0;
      border-radius: 5px;
    }
  `]
})
export class BasicDemoComponent {
  title = 'Basic Component Example';
}

// Example 2: Component with External Template and Styles
@Component({
  selector: 'app-external-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './decorator-demo.component.html',
  styleUrl: './decorator-demo.component.css'
})
export class ExternalDemoComponent {
  title = 'External Template Component';
}

// Example 3: Component with Multiple Style Files
@Component({
  selector: 'app-multi-style-demo',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="container">Multiple Styles Component</div>',
  styleUrls: ['./decorator-demo.component.css', './additional-styles.css']
})
export class MultiStyleDemoComponent {
  title = 'Multiple Styles Component';
}

// Example 4: Component with Custom Selector Types
@Component({
  selector: '[app-attribute-demo]', // Attribute selector
  standalone: true,
  imports: [CommonModule],
  template: '<div>This is an attribute selector component</div>'
})
export class AttributeSelectorComponent {
  title = 'Attribute Selector';
}

@Component({
  selector: '.app-class-demo', // Class selector
  standalone: true,
  imports: [CommonModule],
  template: '<div>This is a class selector component</div>'
})
export class ClassSelectorComponent {
  title = 'Class Selector';
}

