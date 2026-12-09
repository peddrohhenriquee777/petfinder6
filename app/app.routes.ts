import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'encontrar',
    loadComponent: () => import('./pages/encontrar/encontrar').then((m) => m.Encontrar),
  },
  {
    path: 'cadastrar',
    loadComponent: () => import('./pages/cadastrar/cadastrar').then((m) => m.Cadastrar),
  },
  {
    path: 'detalhes/:id',
    loadComponent: () => import('./pages/detalhes/detalhes').then((m) => m.Detalhes),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: '**',
    redirectTo: '',
  },
];