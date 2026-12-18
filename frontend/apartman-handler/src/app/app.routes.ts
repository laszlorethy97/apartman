import { Routes } from '@angular/router';
import { CommonComponent } from './components/common-component/common-component';
import { authGuard } from './auth/auth-guard';
import { adminGuard } from './auth/admin-guard';

export const routes: Routes = [
    {
        path: '',
        component: CommonComponent,
        children: [
            {
                path: '',
                loadComponent: () => import('./components/wellcome-component/wellcome-component').then((m) => m.WellcomeComponent),
            },
            {
                path: 'login',
                loadComponent: () => import('./components/login-component/login-component').then((m) => m.LoginComponent),
            },
            {
                path: 'create-account',
                loadComponent: () => import('./components/create-account-component/create-account-component').then((m) => m.CreateAccountComponent),
            },
            {
                path: 'booking-confirmed',
                canActivate: [authGuard],
                loadComponent: () => import('./components/booking-confirmed-component/booking-confirmed-component').then((m) => m.BookingConfirmedComponent),
            },
            {
                path: 'something-went-wrong',
                canActivate: [authGuard],
                loadComponent: () => import('./components/something-went-wrong-component/something-went-wrong-component').then((m) => m.SomethingWentWrongComponent),
            },
            {
                path: 'our-story',
                canActivate: [authGuard],
                loadComponent: () => import('./components/our-story-component/our-story-component').then((m) => m.OurStoryComponent),
            },
            {
                path: 'booking',
                canActivate: [authGuard],
                loadComponent: () => import('./components/booking-component/booking-component').then((m) => m.BookingComponent),
            },
            {
                path: 'admin',
                canActivate: [adminGuard],
                loadComponent: () => import('./components/admin-component/admin-component').then((m) => m.AdminComponent),
            },
            {
                path: 'chat',
                canActivate: [authGuard],
                loadComponent: () => import('./components/chat-component/chat-component').then((m) => m.ChatComponent),
            },
            {
                path: 'edit-data',
                canActivate: [authGuard],
                loadComponent: () => import('./components/edit-data/edit-data').then((m) => m.EditData),
            }
        ]
    }
];
