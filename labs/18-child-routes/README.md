# Lab 18: Child Routes (Basic Introduction)

## Concept

Child routes (nested routes) allow you to create a hierarchy of routes where child components are displayed within a parent component's router-outlet.

## Basic Child Routes

### Route Configuration

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'parent',
    loadComponent: () => import('./parent.component')
      .then(m => m.ParentComponent),
    children: [
      {
        path: 'child1',
        loadComponent: () => import('./child1.component')
          .then(m => m.Child1Component)
      },
      {
        path: 'child2',
        loadComponent: () => import('./child2.component')
          .then(m => m.Child2Component)
      }
    ]
  }
];
```

### Parent Component

The parent component must have a `<router-outlet>` for child routes:

```typescript
@Component({
  selector: 'app-parent',
  // ...
})
export class ParentComponent {}
```

```html
<h2>Parent Component</h2>
<nav>
  <a routerLink="child1">Child 1</a>
  <a routerLink="child2">Child 2</a>
</nav>
<router-outlet></router-outlet>
```

## URL Structure

With the configuration above:
- `/parent` → Parent component (no child)
- `/parent/child1` → Parent + Child1
- `/parent/child2` → Parent + Child2

## Relative vs Absolute Paths

### Relative Paths (Recommended for Children)

```html
<!-- Relative to current route -->
<a routerLink="child1">Child 1</a>
<a routerLink="child2">Child 2</a>
```

### Absolute Paths

```html
<!-- Absolute from root -->
<a routerLink="/parent/child1">Child 1</a>
<a routerLink="/parent/child2">Child 2</a>
```

## Empty Child Route

Redirect to a default child:

```typescript
{
  path: 'parent',
  loadComponent: () => import('./parent.component')
    .then(m => m.ParentComponent),
  children: [
    {
      path: '',
      redirectTo: 'child1',
      pathMatch: 'full'
    },
    {
      path: 'child1',
      loadComponent: () => import('./child1.component')
        .then(m => m.Child1Component)
    }
  ]
}
```

## Child Route with Parameters

```typescript
{
  path: 'parent',
  loadComponent: () => import('./parent.component')
    .then(m => m.ParentComponent),
  children: [
    {
      path: 'child/:id',
      loadComponent: () => import('./child-detail.component')
        .then(m => m.ChildDetailComponent)
    }
  ]
}
```

Access in child component:
```typescript
this.route.snapshot.paramMap.get('id');
```

## Multiple Levels of Nesting

You can nest routes multiple levels deep:

```typescript
{
  path: 'parent',
  children: [
    {
      path: 'child',
      children: [
        {
          path: 'grandchild',
          // ...
        }
      ]
    }
  ]
}
```

URL: `/parent/child/grandchild`

## Complete Example

### Routes

```typescript
export const routes: Routes = [
  {
    path: 'parent',
    loadComponent: () => import('./parent.component')
      .then(m => m.ParentComponent),
    children: [
      {
        path: '',
        redirectTo: 'child1',
        pathMatch: 'full'
      },
      {
        path: 'child1',
        loadComponent: () => import('./child1.component')
          .then(m => m.Child1Component)
      },
      {
        path: 'child2',
        loadComponent: () => import('./child2.component')
          .then(m => m.Child2Component)
      }
    ]
  }
];
```

### Parent Component

```html
<div class="parent">
  <h2>Parent Component</h2>
  <nav>
    <a routerLink="child1" routerLinkActive="active">Child 1</a>
    <a routerLink="child2" routerLinkActive="active">Child 2</a>
  </nav>
  <router-outlet></router-outlet>
</div>
```

## Benefits of Child Routes

1. **Organization**: Related routes grouped together
2. **Shared Layout**: Parent component provides common layout
3. **Navigation**: Child navigation within parent context
4. **Modularity**: Features can be self-contained

## Common Patterns

### Dashboard with Tabs

```typescript
{
  path: 'dashboard',
  children: [
    { path: 'overview', ... },
    { path: 'analytics', ... },
    { path: 'settings', ... }
  ]
}
```

### User Profile with Sections

```typescript
{
  path: 'profile',
  children: [
    { path: 'personal', ... },
    { path: 'security', ... },
    { path: 'preferences', ... }
  ]
}
```

## How to Use

1. Define parent route with children:
```typescript
{
  path: 'parent',
  children: [...]
}
```

2. Add router-outlet in parent template:
```html
<router-outlet></router-outlet>
```

3. Use relative routerLink:
```html
<a routerLink="child1">Child 1</a>
```

## Key Takeaways

- **Child routes** create nested routing structure
- **children property** defines child routes
- **router-outlet** in parent displays children
- **Relative paths** for child navigation
- **Empty child route** for default redirect
- **Multiple levels** of nesting supported
- **Shared layout** via parent component
- **URL structure** reflects hierarchy
- **Organization** of related routes
- **Modular** feature structure

