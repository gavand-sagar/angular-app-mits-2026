# Lab 15: RouterModule & Routes Array

## Concept

The Routes array is a configuration object that defines how URLs map to components. RouterModule (or provideRouter) uses this array to set up routing in your application.

## Routes Array

### Basic Structure

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  // Route definitions here
];
```

## Route Configuration

### Basic Route

```typescript
{
  path: 'home',
  loadComponent: () => import('./home.component')
    .then(m => m.HomeComponent)
}
```

### Redirect Route

```typescript
{
  path: '',
  redirectTo: 'home',
  pathMatch: 'full'
}
```

**pathMatch options:**
- `'full'`: Matches entire path
- `'prefix'`: Matches if path starts with

### Route with Parameters

```typescript
{
  path: 'user/:id',
  loadComponent: () => import('./user-detail.component')
    .then(m => m.UserDetailComponent)
}
```

### Wildcard Route (404)

```typescript
{
  path: '**',
  loadComponent: () => import('./not-found.component')
    .then(m => m.NotFoundComponent)
}
```

**Note:** Wildcard route must be last in the array.

## Route Properties

### Common Properties

| Property | Type | Description |
|----------|------|-------------|
| `path` | string | URL path pattern |
| `loadComponent` | function | Lazy-loaded component |
| `component` | Type | Eager-loaded component |
| `redirectTo` | string | Redirect target path |
| `pathMatch` | string | 'full' or 'prefix' |
| `children` | Routes | Child routes |
| `data` | object | Static data |
| `canActivate` | array | Route guards |

### Example with All Properties

```typescript
{
  path: 'products',
  loadComponent: () => import('./products.component')
    .then(m => m.ProductsComponent),
  data: { title: 'Products' },
  canActivate: [AuthGuard],
  children: [
    {
      path: ':id',
      loadComponent: () => import('./product-detail.component')
        .then(m => m.ProductDetailComponent)
    }
  ]
}
```

## RouterModule vs provideRouter

### Old Way: RouterModule

```typescript
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  // ...
})
export class AppModule {}
```

### New Way: provideRouter (Standalone)

```typescript
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes)
  ]
};
```

## Route Order

Routes are matched in order. More specific routes should come before general ones:

```typescript
export const routes: Routes = [
  { path: 'user/:id', ... },      // Specific
  { path: 'user', ... },         // General
  { path: '**', ... }            // Wildcard (last)
];
```

## Lazy Loading

### Using loadComponent (Standalone)

```typescript
{
  path: 'feature',
  loadComponent: () => import('./feature.component')
    .then(m => m.FeatureComponent)
}
```

### Using loadChildren (Modules)

```typescript
{
  path: 'feature',
  loadChildren: () => import('./feature/feature.module')
    .then(m => m.FeatureModule)
}
```

## Route Data

You can pass static data to routes:

```typescript
{
  path: 'about',
  loadComponent: () => import('./about.component')
    .then(m => m.AboutComponent),
  data: {
    title: 'About Us',
    description: 'Learn more about our company'
  }
}
```

Access in component:
```typescript
constructor(private route: ActivatedRoute) {
  const data = this.route.snapshot.data;
}
```

## Complete Example

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./home.component')
      .then(m => m.HomeComponent)
  },
  {
    path: 'user/:id',
    loadComponent: () => import('./user-detail.component')
      .then(m => m.UserDetailComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./not-found.component')
      .then(m => m.NotFoundComponent)
  }
];
```

## How to Use

1. Create routes file:
```typescript
import { Routes } from '@angular/router';
export const routes: Routes = [...];
```

2. Configure in app:
```typescript
import { provideRouter } from '@angular/router';
providers: [provideRouter(routes)]
```

## Key Takeaways

- **Routes array** defines URL to component mapping
- **Route order** matters - more specific routes first
- **Wildcard route** must be last
- **loadComponent** for lazy loading standalone components
- **pathMatch** determines how paths are matched
- **redirectTo** redirects to another route
- **data** property passes static data
- **children** defines nested routes
- **RouterModule** is the old way
- **provideRouter** is the new standalone way

