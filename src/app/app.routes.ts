import { Routes } from '@angular/router';
import { UberUs } from './uber-us/uber-us';
import { Home } from './home/home';
import { News } from './news/news';
import { Service } from './service/service';
import { Products } from './products/products';

export const routes: Routes = [
    {
        path:'',
        component: Home
    },
    {
        path:'contact-us',
        component: UberUs
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'news',
        component: News
    },
    {
        path: 'service',
        component: Service
    },
    {
        path: 'products',
        component: Products
    },
    { 
        path: '**',
         redirectTo: ''
     } 
];
