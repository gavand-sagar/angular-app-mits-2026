import { Routes } from '@angular/router';

export const childRoutes: Routes = [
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
];

