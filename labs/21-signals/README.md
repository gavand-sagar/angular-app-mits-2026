# Lab 21: Angular Signals

## Concept

Signals are Angular's new reactive primitive for managing state. They provide a simple, efficient way to create reactive values that automatically notify Angular when they change, making change detection more efficient and predictable.

## What are Signals?

Signals are **wrappable values** that notify Angular when they change. Think of them as reactive containers that:
- Hold a value (like a variable)
- Automatically track dependencies
- Trigger updates when changed
- Work seamlessly in templates

## Why Use Signals?

### Traditional Properties (Old Way)
```typescript
export class MyComponent {
  count = 0;  // ❌ Not reactive
  
  increment() {
    this.count++;  // Change might not be detected immediately
  }
}
```

### Signals (New Way)
```typescript
export class MyComponent {
  count = signal(0);  // ✅ Reactive signal
  
  increment() {
    this.count.set(this.count() + 1);  // Automatically triggers updates
  }
}
```

### Benefits:
- **Automatic change detection** - Angular knows exactly when signals change
- **Computed values** - Derived state that updates automatically
- **Better performance** - More efficient than zone-based change detection
- **Type safety** - Strong typing throughout
- **Simpler mental model** - Easier to reason about reactive state

## Code Walkthrough

### Creating Signals

```typescript
import { signal } from '@angular/core';

export class SignalsDemoComponent {
  // Create a signal with initial value
  count = signal(0);
  firstName = signal('John');
  lastName = signal('Doe');
}
```

- `signal(initialValue)` creates a new signal
- Signals are read by calling them as functions: `count()`
- Signals are updated using `.set()` or `.update()`

### Reading Signals

In TypeScript:
```typescript
const currentCount = this.count();  // Read the signal value
```

In Templates:
```html
<p>Count: {{ count() }}</p>  <!-- Call the signal like a function -->
```

**Important**: Always call signals as functions `count()`, not as properties `count`.

### Updating Signals

#### Using `set()` - Direct Value Assignment

```typescript
increment() {
  this.count.set(this.count() + 1);  // Set to a new value
}

reset() {
  this.count.set(0);  // Reset to initial value
}
```

- `.set(value)` - Sets the signal to a specific value
- Use when you know the exact new value

#### Using `update()` - Transform Current Value

```typescript
incrementBy(value: number) {
  this.count.update(current => current + value);
}
```

- `.update(fn)` - Transforms the current value using a function
- Use when the new value depends on the current value
- The function receives the current value and returns the new value

### Computed Signals

Computed signals derive values from other signals and automatically update when dependencies change:

```typescript
import { computed } from '@angular/core';

export class SignalsDemoComponent {
  count = signal(0);
  firstName = signal('John');
  lastName = signal('Doe');

  // Computed signal - recalculates when count changes
  doubleCount = computed(() => this.count() * 2);

  // Computed signal - recalculates when firstName or lastName changes
  fullName = computed(() => {
    return `${this.firstName()} ${this.lastName()}`;
  });
}
```

**Key Points:**
- Computed signals are **read-only** - you can't set or update them directly
- They automatically track which signals they depend on
- They only recalculate when dependencies change (lazy evaluation)
- Use for derived state that depends on other signals

### Effects

Effects automatically run when signals change:

```typescript
import { effect } from '@angular/core';

constructor() {
  effect(() => {
    console.log('Count changed to:', this.count());
    // This runs whenever count() changes
  });
}
```

- Effects run synchronously when dependencies change
- Useful for side effects like logging, API calls, etc.
- Be careful with effects - they run during change detection

## Template Integration

Signals work seamlessly in templates. Angular automatically tracks signal reads and updates the DOM when signals change:

```html
<p>Count: {{ count() }}</p>
<p>Double: {{ doubleCount() }}</p>
<p>Name: {{ fullName() }}</p>
```

Angular's change detection knows exactly which signals to watch, making updates efficient.

## Comparison: Signals vs Traditional Properties

| Feature | Traditional Properties | Signals |
|---------|----------------------|---------|
| Reactivity | Manual change detection | Automatic |
| Derived Values | Manual calculation | Computed signals |
| Performance | Full component check | Targeted updates |
| Type Safety | Basic | Strong typing |
| Mental Model | Complex | Simple |

## Common Patterns

### Pattern 1: Counter with Computed
```typescript
count = signal(0);
doubleCount = computed(() => this.count() * 2);
```

### Pattern 2: Form Fields
```typescript
firstName = signal('');
lastName = signal('');
fullName = computed(() => `${this.firstName()} ${this.lastName()}`);
```

### Pattern 3: Boolean Flags
```typescript
isLoading = signal(false);
isAuthenticated = signal(false);
canEdit = computed(() => !this.isLoading() && this.isAuthenticated());
```

## When to Use Signals

Use signals for:
- **Component state** - Local reactive state
- **Shared state** - State shared between components
- **Derived values** - Values computed from other signals
- **Performance** - When you need fine-grained reactivity

## How to Use

1. Import the component:
```typescript
import { SignalsDemoComponent } from './labs/21-signals/signals-demo.component';

@Component({
  imports: [SignalsDemoComponent],
  // ...
})
```

2. Use it in your template:
```html
<app-signals-demo></app-signals-demo>
```

3. Try the interactive examples:
   - Click buttons to see signals update
   - Watch computed signals update automatically
   - Check the console for effect logs

## Key Takeaways

- **Signals** are reactive wrappers around values that notify Angular of changes
- **Create** signals with `signal(initialValue)`
- **Read** signals by calling them: `count()`
- **Update** signals with `.set(value)` or `.update(fn)`
- **Computed signals** automatically derive values from other signals
- **Effects** run automatically when signals change
- **Templates** automatically track and update when signals change
- Signals provide **better performance** and **simpler mental model** than traditional properties
- Always call signals as **functions** `count()`, not as properties
- Computed signals are **read-only** and update automatically
- Signals are Angular's modern way to handle reactive state

