# Lab 01: Creating & Using Components

## Concept

Components are the fundamental building blocks of Angular applications. A component consists of:
- **Component Class**: TypeScript class with properties and methods
- **Template**: HTML that defines the component's view
- **Styles**: CSS for component-specific styling
- **Metadata**: Decorator that provides configuration

## Code Walkthrough

### Component Class (`example.component.ts`)

```typescript
export class ExampleComponent {
  message = 'Hello from Example Component!';
  count = 0;

  increment() {
    this.count++;
  }
}
```

- `message` and `count` are component properties
- `increment()` is a component method

### Component Decorator

```typescript
@Component({
  selector: 'app-example',
  standalone: true,
  imports: [],
  templateUrl: './example.component.html',
  styleUrl: './example.component.css'
})
```

- `selector`: How the component is used in templates (e.g., `<app-example></app-example>`)
- `standalone: true`: Makes this a standalone component (Angular 14+)
- `templateUrl`: Path to the HTML template
- `styleUrl`: Path to the CSS file

### Template (`example.component.html`)

- Uses interpolation `{{ }}` to display component properties
- Uses event binding `(click)` to call component methods

## How to Use

1. Import the component in your app:
```typescript
import { ExampleComponent } from './labs/01-creating-components/example.component';

@Component({
  imports: [ExampleComponent],
  // ...
})
```

2. Use it in your template:
```html
<app-example></app-example>
```

## Key Takeaways

- Components encapsulate data, logic, and presentation
- Each component is self-contained with its own template and styles
- Components are reusable building blocks
- Standalone components don't require NgModule declarations

