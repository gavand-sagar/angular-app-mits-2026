# Lab 07: Custom Directives (Introduction)

## Concept

Custom directives allow you to create reusable behavior that can be applied to any element in your templates. They extend HTML with custom functionality.

## Types of Directives

1. **Component Directives** - Components with templates
2. **Structural Directives** - Change DOM structure (*ngIf, *ngFor)
3. **Attribute Directives** - Change appearance/behavior (ngStyle, ngClass, custom)

This lab focuses on creating **custom attribute directives**.

## Creating a Custom Directive

### Step 1: Use @Directive Decorator

```typescript
import { Directive } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  // Directive logic here
}
```

### Step 2: Inject Dependencies

```typescript
constructor(
  private el: ElementRef,
  private renderer: Renderer2
) {}
```

- **ElementRef**: Provides access to the host element
- **Renderer2**: Safe way to manipulate the DOM (recommended over direct DOM access)

### Step 3: Add @Input for Configuration

```typescript
@Input() appHighlight: string = 'yellow';
@Input() defaultColor: string = 'transparent';
```

### Step 4: Use @HostListener for Events

```typescript
@HostListener('mouseenter') onMouseEnter() {
  this.highlight(this.appHighlight);
}

@HostListener('mouseleave') onMouseLeave() {
  this.highlight(this.originalColor);
}
```

## Complete Example: Highlight Directive

```typescript
import { Directive, ElementRef, Renderer2, Input, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @Input() appHighlight: string = 'yellow';
  
  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}
  
  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.appHighlight);
  }
  
  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('transparent');
  }
  
  private highlight(color: string) {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', color);
  }
}
```

## Using the Directive

### 1. Import in Component

```typescript
import { HighlightDirective } from './highlight.directive';

@Component({
  imports: [HighlightDirective],
  // ...
})
```

### 2. Use in Template

```html
<!-- Basic usage -->
<p appHighlight>Hover over me</p>

<!-- With input binding -->
<p [appHighlight]="'lightblue'">Custom color</p>

<p [appHighlight]="highlightColor">Dynamic color</p>
```

## Key Concepts

### @Directive Decorator
- Marks a class as an Angular directive
- `selector` defines how it's used (attribute, element, or class)
- `standalone: true` makes it a standalone directive

### ElementRef
- Provides direct access to the host DOM element
- `this.el.nativeElement` gives the actual DOM element
- Use with caution - prefer Renderer2 for DOM manipulation

### Renderer2
- Safe, platform-agnostic way to manipulate DOM
- Methods: `setStyle()`, `addClass()`, `removeClass()`, `setAttribute()`, etc.
- Recommended over direct DOM manipulation

### @Input
- Allows passing data to the directive
- Input name can match selector or be different
- Can have default values

### @HostListener
- Listens to events on the host element
- Common events: `click`, `mouseenter`, `mouseleave`, `focus`, `blur`, etc.
- Method receives the event object as parameter

### Lifecycle Hooks
- `ngOnInit()`: Initialize directive
- `ngOnDestroy()`: Cleanup when directive is destroyed

## Directive Selector Types

```typescript
// Attribute selector (most common)
selector: '[appHighlight]'
// Use: <p appHighlight></p>

// Element selector
selector: 'appHighlight'
// Use: <appHighlight></appHighlight>

// Class selector
selector: '.appHighlight'
// Use: <div class="appHighlight"></div>
```

## Best Practices

1. **Use Renderer2** instead of direct DOM manipulation
2. **Make directives standalone** for easier reuse
3. **Use @Input** for configuration
4. **Clean up** in ngOnDestroy if needed
5. **Prefix directive names** (e.g., `app`) to avoid conflicts
6. **Document** what the directive does

## Common Use Cases

- Highlighting elements on hover
- Auto-focusing inputs
- Tooltip display
- Click outside detection
- Scroll animations
- Form validation indicators
- Custom styling based on state

## How to Use

1. Import the directive in your component:
```typescript
import { HighlightDirective } from './labs/07-custom-directives/highlight.directive';

@Component({
  imports: [HighlightDirective],
  // ...
})
```

2. Use in template:
```html
<app-directive-demo></app-directive-demo>
```

## Key Takeaways

- **Custom directives** extend HTML with reusable behavior
- **@Directive** decorator marks a class as a directive
- **ElementRef** provides access to the host element
- **Renderer2** is the safe way to manipulate DOM
- **@Input** allows configuration of the directive
- **@HostListener** listens to host element events
- **Standalone directives** can be imported directly
- **Prefix directive names** to avoid naming conflicts
- **Use lifecycle hooks** for initialization and cleanup

