import { Routes } from '@angular/router';
import { authGuard, loginGuard } from '../auth/auth.guard';

export const APP_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('../auth/login/login.component').then(c => c.LoginComponent),
    canActivate: [loginGuard]
  },
  {
    path: '',
    loadComponent: () => import('../dashboard/dashboard.component').then(c => c.DashboardComponent),
    canActivate: [authGuard],
    loadChildren: () => import('../dashboard/dashboard.routes').then(r => r.DASHBOARD_ROUTES),
  },
  { path: '**', redirectTo: 'login' }
];
