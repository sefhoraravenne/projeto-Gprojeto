import { Routes } from '@angular/router';
import { roleGuard } from '../auth/auth.guard';

export const DASHBOARD_ROUTES: Routes = [
    {
        path: 'projects',
        loadComponent: () => import('../projects/project-list/project-list.component').then(c => c.ProjectListComponent),
    },
    {
        path: 'clients',
        loadComponent: () => import('../clients/client-list/client-list.component').then(c => c.ClientListComponent),
    },
    {
        path: 'clients/inactive',
        loadComponent: () => import('../clients/inactive-clients/inactive-clients.component').then(c => c.InactiveClientsComponent),
    },
    {
        path: 'clients/:id',
        loadComponent: () => import('../clients/client-details/client-details.component').then(c => c.ClientDetailsComponent),
        canActivate: [roleGuard(['GESTOR'])]
    },
    {
        path: 'collaborators',
        loadComponent: () => import('../collaborators/collaborator-list/collaborator-list.component').then(c => c.CollaboratorListComponent),
        canActivate: [roleGuard(['GESTOR'])]
    },
    {
        path: '',
        redirectTo: 'projects',
        pathMatch: 'full'
    }
];
