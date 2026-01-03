import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './home/home';
import { About } from './about/about';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'about',
        component: About
    },
    {
        path: 'product-details/:id',
        component: ProductDetails
    }
];
