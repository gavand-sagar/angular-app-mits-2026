# Lab 17: Route Parameters & Query Params

## Concept

Route parameters and query parameters allow you to pass data through URLs:
- **Route Parameters**: Part of the route path (e.g., `/user/:id`)
- **Query Parameters**: Optional parameters after `?` (e.g., `?tab=profile`)

## Route Parameters

### Defining Route with Parameters

```typescript
{
  path: 'user/:id',
  loadComponent: () => import('./user-detail.component')
    .then(m => m.UserDetailComponent)
}
```

### Accessing Route Parameters

#### Using Snapshot (One-time)

```typescript
import { ActivatedRoute } from '@angular/router';

export class UserDetailComponent {
  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
  }
}
```

#### Using Observable (Reactive)

```typescript
import { ActivatedRoute } from '@angular/router';

export class UserDetailComponent {
  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
    });
  }
}
```

### Navigating with Route Parameters

```typescript
// Using RouterLink
<a [routerLink]="['/user', userId]">User Profile</a>

// Using Router service
this.router.navigate(['/user', userId]);
```

## Query Parameters

### Accessing Query Parameters

#### Using Snapshot

```typescript
this.route.snapshot.queryParams['tab'];
// or
this.route.snapshot.queryParamMap.get('tab');
```

#### Using Observable

```typescript
this.route.queryParams.subscribe(params => {
  const tab = params['tab'];
});

// or
this.route.queryParamMap.subscribe(params => {
  const tab = params.get('tab');
});
```

### Navigating with Query Parameters

```typescript
// Using RouterLink
<a [routerLink]="['/user', userId]" 
   [queryParams]="{tab: 'profile', view: 'details'}">
  User Profile
</a>

// Using Router service
this.router.navigate(['/user', userId], {
  queryParams: { tab: 'profile', view: 'details' }
});
```

### Updating Query Parameters

```typescript
this.router.navigate([], {
  relativeTo: this.route,
  queryParams: { tab: 'settings' },
  queryParamsHandling: 'merge' // or 'preserve'
});
```

**queryParamsHandling options:**
- `'merge'`: Merge with existing params
- `'preserve'`: Preserve existing params
- Default: Replace all params

## Combined Example

### Route Configuration

```typescript
{
  path: 'user/:id',
  loadComponent: () => import('./user-detail.component')
    .then(m => m.UserDetailComponent)
}
```

### Component

```typescript
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({...})
export class UserDetailComponent implements OnInit {
  userId: string | null = null;
  tab: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Route parameter
    this.userId = this.route.snapshot.paramMap.get('id');
    
    // Query parameter
    this.tab = this.route.snapshot.queryParamMap.get('tab');
    
    // Subscribe to changes
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
    });
    
    this.route.queryParamMap.subscribe(params => {
      this.tab = params.get('tab');
    });
  }

  navigate() {
    this.router.navigate(['/user', '123'], {
      queryParams: { tab: 'profile' }
    });
  }
}
```

### Template

```html
<div>
  <p>User ID: {{ userId }}</p>
  <p>Tab: {{ tab }}</p>
  <button (click)="navigate()">Navigate</button>
</div>
```

## Snapshot vs Observable

### Snapshot
- **One-time read**: Gets current value
- **No updates**: Doesn't react to changes
- **Use when**: Parameter won't change while component is active

### Observable
- **Reactive**: Updates when parameters change
- **Use when**: Parameters can change (e.g., navigating from `/user/1` to `/user/2`)

## Multiple Parameters

### Route with Multiple Parameters

```typescript
{
  path: 'products/:category/:id',
  loadComponent: () => import('./product-detail.component')
    .then(m => m.ProductDetailComponent)
}
```

### Accessing Multiple Parameters

```typescript
const category = this.route.snapshot.paramMap.get('category');
const id = this.route.snapshot.paramMap.get('id');
```

### Navigating

```typescript
this.router.navigate(['/products', 'electronics', '123']);
```

## How to Use

1. Define route with parameter:
```typescript
{ path: 'user/:id', ... }
```

2. Access in component:
```typescript
this.route.snapshot.paramMap.get('id');
```

3. Navigate with parameter:
```typescript
this.router.navigate(['/user', userId]);
```

## Key Takeaways

- **Route parameters** are part of the URL path (`/user/:id`)
- **Query parameters** are optional (`?tab=profile`)
- **ActivatedRoute** provides access to parameters
- **Snapshot** for one-time reads
- **Observable** for reactive updates
- **paramMap** for route parameters
- **queryParamMap** for query parameters
- **router.navigate()** for programmatic navigation
- **queryParamsHandling** controls how params are merged
- **Multiple parameters** supported in routes

