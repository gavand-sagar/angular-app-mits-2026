# Lab 16: RouterOutlet & RouterLink

## Concept

RouterOutlet and RouterLink are essential directives for Angular routing:
- **RouterOutlet**: Placeholder where routed components are displayed
- **RouterLink**: Directive for navigation links in templates

## RouterOutlet

### What It Does

`<router-outlet>` is a directive that marks where Angular should insert the component for the current route.

### Usage

```html
<router-outlet></router-outlet>
```

### Multiple Outlets

You can have multiple outlets with named outlets:

```html
<router-outlet></router-outlet>
<router-outlet name="sidebar"></router-outlet>
```

## RouterLink

### Basic Usage

```html
<a routerLink="/home">Home</a>
<a routerLink="/about">About</a>
```

### With Property Binding

```html
<a [routerLink]="['/user', userId]">User Profile</a>
<a [routerLink]="['/products', category, productId]">Product</a>
```

### RouterLinkActive

Highlights the active route:

```html
<a routerLink="/home" routerLinkActive="active">Home</a>
```

**CSS:**
```css
.active {
  background-color: blue;
  color: white;
}
```

### RouterLinkActiveOptions

```html
<a routerLink="/home" 
   routerLinkActive="active"
   [routerLinkActiveOptions]="{exact: true}">
  Home
</a>
```

## Programmatic Navigation

### Using Router Service

```typescript
import { Router } from '@angular/router';

export class MyComponent {
  constructor(private router: Router) {}

  navigate() {
    this.router.navigate(['/home']);
    // or
    this.router.navigateByUrl('/home');
  }
}
```

### Navigate with Parameters

```typescript
this.router.navigate(['/user', userId]);
this.router.navigate(['/products', category, productId]);
```

### Navigate with Query Params

```typescript
this.router.navigate(['/search'], {
  queryParams: { q: 'angular', page: 1 }
});
```

## RouterLink vs Router.navigate()

| Aspect | RouterLink | Router.navigate() |
|--------|-----------|-------------------|
| **Location** | Template | Component |
| **Use Case** | User clicks | Programmatic |
| **Type Safety** | Less | More |
| **Flexibility** | Template only | Full control |

## Complete Example

### Template

```html
<nav>
  <a routerLink="/home" routerLinkActive="active">Home</a>
  <a routerLink="/about" routerLinkActive="active">About</a>
  <a [routerLink]="['/user', userId]" routerLinkActive="active">Profile</a>
</nav>

<button (click)="goToAbout()">Go to About</button>

<router-outlet></router-outlet>
```

### Component

```typescript
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  // ...
})
export class NavComponent {
  userId = 123;

  constructor(private router: Router) {}

  goToAbout() {
    this.router.navigate(['/about']);
  }
}
```

## RouterLinkActive

### Basic

```html
<a routerLink="/home" routerLinkActive="active">Home</a>
```

### With Options

```html
<a routerLink="/home" 
   routerLinkActive="active"
   [routerLinkActiveOptions]="{exact: true}">
  Home
</a>
```

**Options:**
- `exact: true` - Match exact path
- `exact: false` - Match if path starts with (default)

## Multiple Router Outlets

### Named Outlets

```html
<router-outlet></router-outlet>
<router-outlet name="sidebar"></router-outlet>
```

### Navigate to Named Outlet

```typescript
this.router.navigate([
  { outlets: { sidebar: ['sidebar-content'] } }
]);
```

## How to Use

1. Import RouterModule:
```typescript
import { RouterModule } from '@angular/router';

@Component({
  imports: [RouterModule],
  // ...
})
```

2. Use RouterLink in template:
```html
<a routerLink="/page1">Page 1</a>
```

3. Add RouterOutlet:
```html
<router-outlet></router-outlet>
```

## Key Takeaways

- **RouterOutlet** displays routed components
- **RouterLink** creates navigation links in templates
- **RouterLinkActive** highlights active routes
- **Router service** enables programmatic navigation
- **Multiple outlets** supported with named outlets
- **router.navigate()** for programmatic navigation
- **router.navigateByUrl()** alternative method
- **Property binding** for dynamic routes
- **Query params** can be added to navigation
- **Active state** managed by RouterLinkActive

