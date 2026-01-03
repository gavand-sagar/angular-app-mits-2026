# Lab 09: Custom Pipes

## Concept

Custom pipes allow you to create reusable data transformations that can be used throughout your application. They follow the same pattern as built-in pipes but implement your own transformation logic.

## Creating a Custom Pipe

### Step 1: Use @Pipe Decorator

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  standalone: true
})
export class ReversePipe implements PipeTransform {
  // Implementation
}
```

### Step 2: Implement PipeTransform Interface

```typescript
export class ReversePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return '';
    }
    return value.split('').reverse().join('');
  }
}
```

### Step 3: Import in Component

```typescript
import { ReversePipe } from './reverse.pipe';

@Component({
  imports: [ReversePipe],
  // ...
})
```

### Step 4: Use in Template

```html
{{ text | reverse }}
```

## Complete Example: Reverse Pipe

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  standalone: true
})
export class ReversePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return '';
    }
    return value.split('').reverse().join('');
  }
}
```

## PipeTransform Interface

Every pipe must implement the `PipeTransform` interface, which requires a `transform` method:

```typescript
transform(value: any, ...args: any[]): any
```

### Parameters
- **value**: The input value to transform
- **...args**: Optional additional parameters

### Return
- The transformed value

## Pipe with Parameters

You can create pipes that accept additional parameters:

```typescript
@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 10): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + '...';
  }
}
```

Usage:
```html
{{ longText | truncate:20 }}
```

## Pure vs Impure Pipes

### Pure Pipes (Default)
- Angular executes pure pipes only when it detects a pure change to the input value
- More efficient - Angular caches results
- Same input = same output (no side effects)

```typescript
@Pipe({
  name: 'reverse',
  pure: true  // default
})
```

### Impure Pipes
- Angular executes impure pipes on every change detection cycle
- Less efficient but necessary for dynamic data
- Use when pipe needs to react to changes in arrays/objects

```typescript
@Pipe({
  name: 'filter',
  pure: false
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], filter: string): any[] {
    // This runs on every change detection
    return items.filter(item => item.includes(filter));
  }
}
```

## Chaining Pipes

Custom pipes can be chained with built-in pipes:

```html
{{ text | reverse | uppercase }}
{{ text | uppercase | reverse }}
```

Pipes execute from left to right.

## Common Use Cases

- **Text transformations**: reverse, capitalize, truncate
- **Data formatting**: phone numbers, credit cards
- **Filtering**: filter arrays based on criteria
- **Sorting**: sort arrays
- **Calculations**: averages, totals
- **Validation**: format validation messages

## Best Practices

1. **Keep pipes pure** when possible for better performance
2. **Handle null/undefined** values gracefully
3. **Make pipes standalone** for easier reuse
4. **Use descriptive names** that indicate what the pipe does
5. **Document parameters** if your pipe accepts them
6. **Test pipes** independently

## Example: More Complex Pipe

```typescript
@Pipe({
  name: 'phone',
  standalone: true
})
export class PhonePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return value;
  }
}
```

Usage:
```html
{{ phoneNumber | phone }}
```

## How to Use

1. Import the pipe in your component:
```typescript
import { ReversePipe } from './labs/09-custom-pipes/reverse.pipe';

@Component({
  imports: [ReversePipe],
  // ...
})
```

2. Use in template:
```html
<app-pipe-demo></app-pipe-demo>
```

## Key Takeaways

- **Custom pipes** create reusable data transformations
- **@Pipe decorator** marks a class as a pipe
- **PipeTransform interface** requires a `transform` method
- **Pure pipes** (default) are more efficient
- **Impure pipes** run on every change detection
- **Parameters** can be passed to pipes: `{{ value | pipe:param1:param2 }}`
- **Chain pipes** for multiple transformations
- **Standalone pipes** can be imported directly
- **Handle edge cases** like null/undefined values
- **Keep pipes simple** and focused on transformation logic

