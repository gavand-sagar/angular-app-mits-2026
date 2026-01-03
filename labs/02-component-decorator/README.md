# Lab 02: Component Decorator (@Component)

## Concept

The `@Component` decorator is a function that marks a class as an Angular component and provides metadata that tells Angular how to create and use the component instance.

## Key Properties of @Component

### selector
Defines how the component is used in templates:
- **Element selector** (default): `'app-component'` → `<app-component></app-component>`
- **Attribute selector**: `'[app-component]'` → `<div app-component></div>`
- **Class selector**: `'.app-component'` → `<div class="app-component"></div>`

### standalone
- `true`: Component is standalone (Angular 14+)
- `false`: Component requires NgModule (legacy)

### template vs templateUrl
- `template`: Inline HTML string
- `templateUrl`: Path to external HTML file

### styles vs styleUrl vs styleUrls
- `styles`: Array of inline CSS strings
- `styleUrl`: Single external CSS file
- `styleUrls`: Array of external CSS file paths

### imports
Array of standalone components, directives, and pipes that this component uses.

## Code Examples

### Example 1: Inline Template and Styles
```typescript
@Component({
  selector: 'app-basic-demo',
  standalone: true,
  template: `<div>Inline template</div>`,
  styles: [`div { color: blue; }`]
})
```

### Example 2: External Template and Styles
```typescript
@Component({
  selector: 'app-external-demo',
  standalone: true,
  templateUrl: './component.html',
  styleUrl: './component.css'
})
```

### Example 3: Multiple Style Files
```typescript
@Component({
  selector: 'app-multi-style',
  standalone: true,
  styleUrls: ['./styles1.css', './styles2.css']
})
```

### Example 4: Different Selector Types
```typescript
// Element selector (default)
selector: 'app-component'

// Attribute selector
selector: '[app-component]'

// Class selector
selector: '.app-component'
```

## How to Use

1. Import the components:
```typescript
import { BasicDemoComponent, ExternalDemoComponent } from './labs/02-component-decorator/decorator-demo.component';
```

2. Use in template:
```html
<!-- Element selector -->
<app-basic-demo></app-basic-demo>
<app-external-demo></app-external-demo>

<!-- Attribute selector -->
<div app-attribute-demo></div>

<!-- Class selector -->
<div class="app-class-demo"></div>
```

## Key Takeaways

- `@Component` decorator provides metadata for Angular
- Use inline templates/styles for simple components
- Use external files for complex templates/styles
- Selector type determines how component is used
- `standalone: true` makes components self-contained
- `imports` array lists dependencies for standalone components

