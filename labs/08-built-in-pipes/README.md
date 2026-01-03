# Lab 08: Built-in Pipes

## Concept

Pipes are simple functions that transform data for display in templates. They take input data and return formatted data. Pipes are pure functions - they don't modify the original value.

## Common Built-in Pipes

### Date Pipe
Formats dates according to locale rules.

### Currency Pipe
Formats numbers as currency.

### JSON Pipe
Converts a value into its JSON representation.

### String Pipes
- `uppercase`: Converts to uppercase
- `lowercase`: Converts to lowercase
- `titlecase`: Converts to title case

### Number Pipes
- `decimal`: Formats numbers with decimal points
- `percent`: Formats numbers as percentages

## Date Pipe

### Syntax
```html
{{ date | date }}
{{ date | date:'format' }}
{{ date | date:'format':'timezone' }}
```

### Predefined Formats
- `'short'`: 1/15/20, 2:30 PM
- `'medium'`: Jan 15, 2020, 2:30:00 PM
- `'long'`: January 15, 2020 at 2:30:00 PM GMT+0
- `'full'`: Tuesday, January 15, 2020 at 2:30:00 PM GMT+00:00
- `'shortDate'`: 1/15/20
- `'mediumDate'`: Jan 15, 2020
- `'longDate'`: January 15, 2020
- `'fullDate'`: Tuesday, January 15, 2020
- `'shortTime'`: 2:30 PM
- `'mediumTime'`: 2:30:00 PM
- `'longTime'`: 2:30:00 PM GMT+0
- `'fullTime'`: 2:30:00 PM GMT+00:00

### Custom Formats
```html
{{ date | date:'yyyy-MM-dd' }}
{{ date | date:'dd/MM/yyyy HH:mm' }}
{{ date | date:'EEEE, MMMM d, y' }}
```

### Format Options
- `y` - Year
- `M` - Month
- `d` - Day
- `E` - Day of week
- `H` - Hour (24-hour)
- `h` - Hour (12-hour)
- `m` - Minute
- `s` - Second

### Examples
```html
{{ currentDate | date }}
{{ currentDate | date:'short' }}
{{ currentDate | date:'yyyy-MM-dd' }}
{{ currentDate | date:'full' }}
```

## Currency Pipe

### Syntax
```html
{{ value | currency }}
{{ value | currency:'code' }}
{{ value | currency:'code':'display' }}
{{ value | currency:'code':'display':'digitsInfo' }}
```

### Parameters
1. **Currency Code** (optional): 'USD', 'EUR', 'GBP', 'JPY', etc.
2. **Display** (optional): 'code', 'symbol', 'symbol-narrow'
3. **Digits Info** (optional): Format like '1.2-2'

### Examples
```html
{{ price | currency }}
{{ price | currency:'USD' }}
{{ price | currency:'EUR':'symbol' }}
{{ price | currency:'USD':'symbol':'1.2-2' }}
```

## JSON Pipe

### Syntax
```html
{{ value | json }}
```

### Use Cases
- Debugging: Display object/array structure
- Development: Inspect data
- Documentation: Show data format

### Examples
```html
{{ user | json }}
{{ array | json }}
```

**Note:** JSON pipe is for debugging. Don't use in production for large objects.

## String Pipes

### Uppercase Pipe
```html
{{ text | uppercase }}
```

### Lowercase Pipe
```html
{{ text | lowercase }}
```

### Examples
```html
{{ 'Hello World' | uppercase }}  <!-- HELLO WORLD -->
{{ 'Hello World' | lowercase }}  <!-- hello world -->
```

## Number Pipes

### Decimal Pipe
```html
{{ value | number }}
{{ value | number:'minIntegerDigits.minFractionDigits-maxFractionDigits' }}
```

### Examples
```html
{{ 123.456 | number }}           <!-- 123.456 -->
{{ 123.456 | number:'1.2-2' }}   <!-- 123.46 -->
{{ 123.456 | number:'1.4-4' }}   <!-- 123.4560 -->
```

### Percent Pipe
```html
{{ value | percent }}
{{ value | percent:'minIntegerDigits.minFractionDigits-maxFractionDigits' }}
```

### Examples
```html
{{ 0.75 | percent }}              <!-- 75% -->
{{ 0.75 | percent:'1.2-2' }}     <!-- 75.00% -->
```

## Chaining Pipes

You can chain multiple pipes. They execute from left to right.

### Syntax
```html
{{ value | pipe1 | pipe2 | pipe3 }}
```

### Examples
```html
{{ date | date:'full' | uppercase }}
{{ price | currency:'USD' | lowercase }}
{{ text | uppercase | slice:0:10 }}
```

## Importing Pipes

For standalone components, import pipes from `@angular/common`:

```typescript
import { DatePipe, CurrencyPipe, JsonPipe } from '@angular/common';

@Component({
  imports: [DatePipe, CurrencyPipe, JsonPipe],
  // ...
})
```

Or use `CommonModule` which includes all common pipes:

```typescript
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  // ...
})
```

## How to Use

1. Import pipes in your component:
```typescript
import { PipesDemoComponent } from './labs/08-built-in-pipes/pipes-demo.component';
```

2. Use in template:
```html
<app-pipes-demo></app-pipes-demo>
```

## Key Takeaways

- **Pipes transform data** for display without changing original value
- **Pure functions** - same input always produces same output
- **Date pipe** formats dates with many options
- **Currency pipe** formats numbers as currency
- **JSON pipe** converts to JSON (useful for debugging)
- **String pipes** transform text (uppercase, lowercase)
- **Number pipes** format numbers (decimal, percent)
- **Chain pipes** by using multiple `|` operators
- **Import pipes** from `@angular/common` or use `CommonModule`
- **Pipes are pure** - Angular optimizes them for performance

