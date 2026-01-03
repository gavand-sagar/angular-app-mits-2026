# Lab 05: Built-in Structural Directives (*ngIf, *ngFor)

## Concept

Structural directives change the DOM structure by adding, removing, or manipulating elements. They are prefixed with an asterisk `*` which is syntactic sugar for Angular's template syntax.

## *ngIf Directive

The `*ngIf` directive conditionally includes or excludes elements from the DOM based on a boolean expression.

### Syntax
```html
<div *ngIf="condition">Content</div>
```

### Key Points
- Completely removes/adds elements from DOM (not just hiding)
- More efficient than CSS `display: none` for conditional rendering
- Can use with `else` and `then` templates

### Examples

#### Basic *ngIf
```html
<p *ngIf="isLoggedIn">Welcome back!</p>
<p *ngIf="!isLoggedIn">Please log in.</p>
```

#### *ngIf with else
```html
<div *ngIf="hasPermission; else noPermission">
  <p>You have access.</p>
</div>
<ng-template #noPermission>
  <p>Access denied.</p>
</ng-template>
```

#### *ngIf with then/else
```html
<div *ngIf="showDetails; then showTemplate; else hideTemplate"></div>
<ng-template #showTemplate>
  <p>Details are shown.</p>
</ng-template>
<ng-template #hideTemplate>
  <p>Details are hidden.</p>
</ng-template>
```

### When to Use
- Conditionally showing/hiding entire sections
- Loading states
- Permission-based content
- Error messages

## *ngFor Directive

The `*ngFor` directive repeats a template for each item in a collection.

### Syntax
```html
<div *ngFor="let item of items">{{ item }}</div>
```

### Key Points
- Iterates over arrays, objects, and other iterables
- Creates a new template instance for each item
- Provides context variables: `index`, `first`, `last`, `even`, `odd`
- Use `trackBy` for better performance with dynamic lists

### Examples

#### Basic *ngFor
```html
<ul>
  <li *ngFor="let item of items">{{ item.name }}</li>
</ul>
```

#### *ngFor with index
```html
<ul>
  <li *ngFor="let item of items; let i = index">
    {{ i + 1 }}. {{ item.name }}
  </li>
</ul>
```

#### *ngFor with trackBy
```html
<div *ngFor="let item of items; trackBy: trackByItemId">
  {{ item.name }}
</div>
```

```typescript
trackByItemId(index: number, item: any): number {
  return item.id;
}
```

#### *ngFor with context variables
```html
<div *ngFor="let user of users; 
            let i = index; 
            let first = first; 
            let last = last; 
            let even = even; 
            let odd = odd"
    [class.first]="first"
    [class.last]="last"
    [class.even]="even"
    [class.odd]="odd">
  {{ i + 1 }}. {{ user.name }}
</div>
```

### Context Variables
- `index`: Current iteration index (0-based)
- `first`: `true` if first item
- `last`: `true` if last item
- `even`: `true` if even index
- `odd`: `true` if odd index

### trackBy Function
Improves performance by tracking items by a unique identifier instead of object reference.

```typescript
trackByItemId(index: number, item: any): number {
  return item.id; // or any unique identifier
}
```

### When to Use
- Displaying lists of data
- Rendering tables
- Creating dynamic content
- Iterating over API responses

## Combined Usage

You can combine `*ngIf` and `*ngFor`:

```html
<div *ngIf="items.length > 0">
  <ul>
    <li *ngFor="let item of items">{{ item.name }}</li>
  </ul>
</div>
<div *ngIf="items.length === 0">
  <p>No items available.</p>
</div>
```

**Note:** You cannot use `*ngIf` and `*ngFor` on the same element. Use a wrapper element or `ng-container`.

## ng-container

Use `ng-container` when you need to apply structural directives without adding extra DOM elements:

```html
<ng-container *ngIf="isLoggedIn">
  <div *ngFor="let item of items">{{ item }}</div>
</ng-container>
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
<app-structural-demo></app-structural-demo>
```

## Key Takeaways

- **Structural directives** change DOM structure (not just appearance)
- **`*ngIf`** conditionally adds/removes elements from DOM
- **`*ngFor`** repeats templates for each item in a collection
- **Asterisk `*`** is syntactic sugar for template syntax
- **trackBy** improves performance for dynamic lists
- **Context variables** provide useful information in loops
- **Cannot combine** `*ngIf` and `*ngFor` on same element (use wrapper)
- **ng-container** allows structural directives without extra DOM elements
- **CommonModule** provides these directives (or use standalone components)

