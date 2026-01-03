# Lab 06: Attribute Directives (ngStyle, ngClass)

## Concept

Attribute directives change the appearance or behavior of DOM elements without changing the DOM structure. Unlike structural directives, they don't add or remove elements.

## [ngStyle] Directive

The `[ngStyle]` directive allows you to set inline styles dynamically based on component data.

### Syntax
```html
[ngStyle]="styleObject"
[ngStyle]="{'property': value}"
```

### Key Points
- Sets inline styles dynamically
- Can use object syntax with property-value pairs
- Supports CSS units (px, em, %, etc.)
- Updates automatically when component data changes

### Examples

#### Basic Object Syntax
```html
<div [ngStyle]="{
  'color': textColor,
  'font-size.px': fontSize,
  'background-color': backgroundColor
}">
  Styled content
</div>
```

#### With Method/Getter
```html
<div [ngStyle]="dynamicStyles">Content</div>
```

```typescript
get dynamicStyles() {
  return {
    'color': this.textColor,
    'font-size.px': this.fontSize
  };
}
```

#### Conditional Styles
```html
<div [ngStyle]="{
  'font-weight': isBold ? 'bold' : 'normal',
  'color': isActive ? 'green' : 'red'
}">
  Conditional styles
</div>
```

#### With Units
```html
<div [ngStyle]="{
  'width.px': 300,
  'height.px': 100,
  'margin.em': 1.5
}">
  Sized box
</div>
```

### CSS Property Naming
- Use **quotes** for properties with dashes: `'background-color'`
- Use **dot notation** for units: `'font-size.px'`, `'margin.em'`
- Use **camelCase** for some properties: `fontSize` (but quotes are safer)

## [ngClass] Directive

The `[ngClass]` directive allows you to add/remove CSS classes dynamically.

### Syntax
```html
[ngClass]="classString"
[ngClass]="['class1', 'class2']"
[ngClass]="{class1: condition, class2: condition}"
```

### Key Points
- Adds/removes CSS classes dynamically
- Can use string, array, or object syntax
- Object syntax is most common for conditional classes
- Can combine with regular `class` attribute

### Examples

#### String Syntax
```html
<div [ngClass]="'highlight-box'">Content</div>
```

#### Array Syntax
```html
<div [ngClass]="['box', 'rounded', 'shadow']">Content</div>
```

#### Object Syntax (Conditional)
```html
<div [ngClass]="{
  'active': isActive,
  'disabled': isDisabled,
  'highlighted': isHighlighted
}">
  Conditional classes
</div>
```

#### With Method/Getter
```html
<div [ngClass]="dynamicClasses">Content</div>
```

```typescript
get dynamicClasses() {
  return {
    'admin': this.userRole === 'admin',
    'user': this.userRole === 'user',
    'active': this.isActive
  };
}
```

#### Combined with Regular Class
```html
<div class="base-box" [ngClass]="{'extra-style': condition}">
  Combined classes
</div>
```

## ngStyle vs ngClass

### Use ngStyle when:
- You need dynamic inline styles
- Styles are computed or come from component data
- You want to avoid creating many CSS classes
- Styles change frequently

### Use ngClass when:
- You have predefined CSS classes
- You want better performance (CSS is faster than inline styles)
- You want to maintain separation of concerns
- Styles are more static

## Combined Usage

You can use both directives together:

```html
<div [ngStyle]="{
  'background-color': isActive ? '#d4edda' : '#f8d7da'
}" 
[ngClass]="{
  'active-state': isActive,
  'inactive-state': !isActive
}">
  Combined styling
</div>
```

## How to Use

1. Import CommonModule (or use standalone component):
```typescript
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  // ...
})
```

2. Use in template:
```html
<app-attribute-demo></app-attribute-demo>
```

## Key Takeaways

- **Attribute directives** change appearance/behavior without changing DOM structure
- **`[ngStyle]`** sets inline styles dynamically
- **`[ngClass]`** adds/removes CSS classes dynamically
- **Object syntax** is most flexible for both directives
- **Use quotes** for CSS properties with dashes
- **Use dot notation** for units: `'font-size.px'`
- **ngClass is generally preferred** over ngStyle for performance
- **Can combine** both directives on the same element
- **CommonModule** provides these directives (or use standalone components)
- **Reactive updates** - both directives update when component data changes

