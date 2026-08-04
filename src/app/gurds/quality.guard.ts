import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const qualityGuard: CanActivateFn = (route, state) => {

    const router = inject(Router);
    const role = localStorage.getItem('role');
  
    if (role === 'Quality') {
      return true;
    } else {
      router.navigate(['/login']);
      return false;
    }

 

  
};
