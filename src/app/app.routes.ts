import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard
    },
    {
        path: 'home',
        loadChildren: ()=> import('./home/home').then(x=>x.Home)
    },
    {
        path: 'about',
        loadChildren: ()=> import('./about/about').then(x=>x.About)
        // component: About
    },
    {
        path: 'product-details/:id',
        component: ProductDetails
    }
];
