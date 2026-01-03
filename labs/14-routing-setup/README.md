# Lab 14: Setting Up Routing in Angular

## Concept

Angular Router enables navigation between views in a single-page application (SPA). It maps URLs to components and allows navigation without full page reloads.

## Basic Setup

### Step 1: Install Router (Already Included)

The Angular Router is part of `@angular/router` package, which is already included in Angular projects.

### Step 2: Create Routes Configuration

Create a routes file (e.g., `app.routes.ts`):

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home.component')
      .then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./about.component')
      .then(m => m.AboutComponent)
  }
];
```

### Step 3: Configure Router in App

In `main.ts` or `app.config.ts`:

```typescript
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // other providers
  ]
};
```

### Step 4: Add Router Outlet

In your main app template (`app.html`):

```html
<router-outlet></router-outlet>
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

### Wildcard Route (404)

```typescript
{
  path: '**',
  loadComponent: () => import('./not-found.component')
    .then(m => m.NotFoundComponent)
}
```

## Route Properties

- **path**: URL path for the route
- **loadComponent**: Lazy loads the component
- **redirectTo**: Redirects to another route
- **pathMatch**: How to match the path ('full' or 'prefix')

## Standalone Components

With standalone components (Angular 14+), use `loadComponent`:

```typescript
{
  path: 'home',
  loadComponent: () => import('./home.component')
    .then(m => m.HomeComponent)
}
```

## Eager Loading (Alternative)

For eager loading (not recommended for large apps):

```typescript
import { HomeComponent } from './home.component';

{
  path: 'home',
  component: HomeComponent
}
```

## RouterModule vs provideRouter

### Old Way (RouterModule)
```typescript
imports: [RouterModule.forRoot(routes)]
```

### New Way (Standalone - Recommended)
```typescript
providers: [provideRouter(routes)]
```

## Complete Setup Example

### 1. Routes File (`app.routes.ts`)
```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./home.component')
      .then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./about.component')
      .then(m => m.AboutComponent)
  }
];
```

### 2. App Config (`app.config.ts`)
```typescript
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes)
  ]
};
```

### 3. App Template (`app.html`)
```html
<nav>
  <a routerLink="/home">Home</a>
  <a routerLink="/about">About</a>
</nav>
<router-outlet></router-outlet>
```

## How to Use

1. Import RouterModule in components that need routing:
```typescript
import { RouterModule } from '@angular/router';

@Component({
  imports: [RouterModule],
  // ...
})
```

2. Use routerLink for navigation:
```html
<a routerLink="/home">Home</a>
```

3. Add router-outlet where routes should render:
```html
<router-outlet></router-outlet>
```

## Key Takeaways

- **Routes configuration** defines URL to component mapping
- **provideRouter** configures routing in standalone apps
- **router-outlet** is where routed components are displayed
- **Lazy loading** improves initial load performance
- **Standalone components** use `loadComponent`
- **RouterModule** is the old way (still works)
- **provideRouter** is the new standalone way
- **Routes array** contains all route definitions
- **Redirect routes** handle default paths
- **Wildcard routes** handle 404 pages

