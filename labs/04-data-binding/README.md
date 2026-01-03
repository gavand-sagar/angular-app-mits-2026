# Lab 04: Data Binding

## Concept

Data binding is the mechanism that connects the component's data with the template. Angular supports four types of data binding:

1. **Interpolation** - Display component data in the template
2. **Property Binding** - Set element properties from component data
3. **Event Binding** - Listen to DOM events and call component methods
4. **Two-Way Binding** - Combines property and event binding for form inputs

## 1. Interpolation ({{ }})

Interpolation displays component data in the template using double curly braces.

### Syntax
```html
{{ expression }}
```

### Examples
```html
<!-- Simple property -->
<p>{{ title }}</p>

<!-- Computed property -->
<p>{{ fullName }}</p>

<!-- Method call -->
<p>{{ getGreeting() }}</p>

<!-- Expression -->
<p>2 + 2 = {{ 2 + 2 }}</p>
```

### Key Points
- Evaluates expressions and converts to strings
- Can use component properties, methods, and expressions
- Automatically updates when component data changes

## 2. Property Binding ([property])

Property binding sets element properties, attributes, and component/directive properties from component data.

### Syntax
```html
[property]="expression"
[attr.attribute]="expression"
[style.property]="expression"
[class.class-name]="expression"
```

### Examples
```html
<!-- Image source -->
<img [src]="imageUrl" [alt]="title">

<!-- Button disabled state -->
<button [disabled]="isDisabled">Click Me</button>

<!-- Style binding -->
<div [style.color]="textColor">Colored text</div>

<!-- Attribute binding -->
<input [attr.aria-label]="labelText">
```

### Key Points
- One-way binding: Component → Template
- Use brackets `[]` for property binding
- Can bind to any DOM property, attribute, or directive property

## 3. Event Binding ((event))

Event binding listens to DOM events (clicks, inputs, etc.) and calls component methods.

### Syntax
```html
(event)="method()"
(event)="method($event)"
```

### Examples
```html
<!-- Click event -->
<button (click)="onButtonClick()">Click Me</button>

<!-- Input event -->
<input (input)="onInputChange($event)">

<!-- Mouse events -->
<div (mouseenter)="onMouseEnter()" (mouseleave)="onMouseLeave()">
  Hover me
</div>
```

### Key Points
- One-way binding: Template → Component
- Use parentheses `()` for event binding
- `$event` contains the event object
- Can call methods or execute expressions

## 4. Two-Way Binding ([(ngModel)])

Two-way binding combines property and event binding. Changes in the template update the component, and changes in the component update the template.

### Syntax
```html
[(ngModel)]="property"
```

### Prerequisites
- Import `FormsModule` from `@angular/forms`
- Add `FormsModule` to component imports

### Examples
```html
<!-- Text input -->
<input [(ngModel)]="userName" placeholder="Enter name">
<p>Hello, {{ userName }}!</p>

<!-- Email input -->
<input type="email" [(ngModel)]="email">
```

### How It Works
Two-way binding is syntactic sugar for:
```html
<input [ngModel]="userName" (ngModelChange)="userName = $event">
```

### Key Points
- Requires `FormsModule`
- Automatically syncs component and template
- Perfect for form inputs
- Can use with signals: `[(ngModel)]="signalName()"`

## Combined Example

```html
<input [(ngModel)]="userName" placeholder="Enter name">
<p>Hello, {{ userName }}!</p>
<button (click)="userName = 'Guest'" [disabled]="userName === 'Guest'">
  Reset
</button>
```

This example combines:
- Two-way binding: `[(ngModel)]`
- Interpolation: `{{ userName }}`
- Event binding: `(click)`
- Property binding: `[disabled]`

## How to Use

1. Import the component and FormsModule:
```typescript
import { BindingDemoComponent } from './labs/04-data-binding/binding-demo.component';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [BindingDemoComponent, FormsModule],
  // ...
})
```

2. Use in template:
```html
<app-binding-demo></app-binding-demo>
```

## Key Takeaways

- **Interpolation**: Use `{{ }}` to display data
- **Property Binding**: Use `[property]` to set properties
- **Event Binding**: Use `(event)` to handle events
- **Two-Way Binding**: Use `[(ngModel)]` for form inputs
- **Direction**: Interpolation and property binding are Component → Template; Event binding is Template → Component; Two-way is both directions
- **FormsModule**: Required for `[(ngModel)]` two-way binding
- **Signals**: Can use signals with all binding types in Angular 16+

