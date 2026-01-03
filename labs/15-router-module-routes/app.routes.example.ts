import { Routes } from '@angular/router';

// Example routes configuration
export const exampleRoutes: Routes = [
  // Redirect route
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  
  // Basic route with component
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard.component')
      .then(m => m.DashboardComponent)
  },
  
  // Route with path parameters
  {
    path: 'user/:id',
    loadComponent: () => import('./user-detail.component')
      .then(m => m.UserDetailComponent)
  },
  
  // Route with multiple segments
  {
    path: 'products/:category/:id',
    loadComponent: () => import('./product-detail.component')
      .then(m => m.ProductDetailComponent)
  },
  
  // Wildcard route (404)
  {
    path: '**',
    loadComponent: () => import('./not-found.component')
      .then(m => m.NotFoundComponent)
  }
];

