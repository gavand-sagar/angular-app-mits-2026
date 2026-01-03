# Lab 03: Templates, Styles, and Selectors

## Concept

This lab demonstrates the different ways to define templates and styles in Angular components, as well as the various selector types available.

## Templates

### Inline Templates
Templates defined directly in the `@Component` decorator using the `template` property.

**Pros:**
- Quick for simple components
- Everything in one file
- Good for small templates

**Cons:**
- Can make component file large
- No syntax highlighting in some editors
- Harder to maintain for complex templates

### External Templates
Templates defined in separate HTML files using `templateUrl`.

**Pros:**
- Better organization
- Full HTML syntax highlighting
- Easier to maintain
- Can be edited by designers

**Cons:**
- Additional file to manage
- Slightly more setup

## Styles

### Inline Styles
Styles defined directly in the `@Component` decorator using the `styles` property (array of strings).

**Pros:**
- Everything in one file
- Good for component-specific styles
- No additional files

**Cons:**
- Can make component file large
- Limited CSS features in some cases

### External Styles
Styles defined in separate CSS files using `styleUrl` or `styleUrls`.

**Pros:**
- Better organization
- Full CSS syntax highlighting
- Can use CSS preprocessors (SCSS, LESS)
- Easier to maintain

**Cons:**
- Additional file(s) to manage

## Selectors

### Element Selector (Default)
```typescript
selector: 'app-component'
```
**Usage:** `<app-component></app-component>`

Most common selector type. Component is used as a custom HTML element.

### Attribute Selector
```typescript
selector: '[app-component]'
```
**Usage:** `<div app-component></div>`

Component is applied as an attribute to any element.

### Class Selector
```typescript
selector: '.app-component'
```
**Usage:** `<div class="app-component"></div>`

Component is applied via CSS class. Less common.

## Code Examples

### Inline Template Example
```typescript
@Component({
  selector: 'app-inline',
  template: `<div>{{ value }}</div>`,
  styles: [`div { color: blue; }`]
})
```

### External Template Example
```typescript
@Component({
  selector: 'app-external',
  templateUrl: './component.html',
  styleUrl: './component.css'
})
```

### Selector Examples
```typescript
// Element selector
selector: 'app-element-selector'
// Use: <app-element-selector></app-element-selector>

// Attribute selector
selector: '[app-attribute-selector]'
// Use: <div app-attribute-selector></div>

// Class selector
selector: '.app-class-selector'
// Use: <div class="app-class-selector"></div>
```

## How to Use

1. Import the components:
```typescript
import { 
  InlineTemplateComponent,
  ExternalTemplateComponent,
  ElementSelectorComponent,
  AttributeSelectorComponent,
  ClassSelectorComponent
} from './labs/03-templates-styles-selectors/template-demo.component';
```

2. Use in template:
```html
<!-- Element selector -->
<app-element-selector></app-element-selector>

<!-- Attribute selector -->
<div app-attribute-selector></div>

<!-- Class selector -->
<div class="app-class-selector"></div>
```

## Key Takeaways

- **Templates**: Use inline for simple components, external for complex ones
- **Styles**: Use inline for small styles, external for larger stylesheets
- **Selectors**: Element selector is most common, but attribute and class selectors offer flexibility
- **Best Practice**: External templates and styles are generally preferred for maintainability
- **Style Encapsulation**: Angular automatically scopes component styles to prevent conflicts

