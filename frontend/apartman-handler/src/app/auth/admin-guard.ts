import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth-service';

export const adminGuard: CanActivateFn = () => {
    const router = inject(Router);
    const authService = inject(AuthService);
    const token = authService.getToken();

    if(!token || authService.isTokenExpired(token)){
        authService.logout();
        return router.createUrlTree(['/login']);
    }

    if(authService.hasRole('admin')){
        return true;
    }

    return router.createUrlTree(['/our-story']);
}