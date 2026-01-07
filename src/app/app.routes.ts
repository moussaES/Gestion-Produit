import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },

  {
    path: 'home',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },

  {
    path: 'products',
    loadComponent: () => import('./products-list/products-list').then((m) => m.ProductsList),
  },

  {
    path: 'products/:id',
    loadComponent: () => import('./product-details/product-details').then((m) => m.ProductDetails),
  },

  {
    path: 'add-product',
    loadComponent: () => import('./add-product/add-product').then((m) => m.AddProduct),
  },

  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((m) => m.NotFound),
  },
];
