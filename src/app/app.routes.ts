import { Routes } from '@angular/router';

import { MainCardComponent } from './dashboard/main-card/main-card.component';
import { LandingComponent } from './landing/landing/landing.component';
import { LayoutComponent } from './layout/layout.component';
import {
  CandidatManagementComponent,
} from './modules/candidat-management/candidat-management.component';

export const routes: Routes = [
    {path: '', component:LandingComponent},
    {path:'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)},
    {path: 'dashboard',component:LayoutComponent,
        children: [
            {
                path:"",
                component:MainCardComponent
            },
            {
                path:'candidats',
                component:CandidatManagementComponent
            }
        ]
    }
];
