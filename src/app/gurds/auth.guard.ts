import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const expiresOn = localStorage.getItem('expiresOn');
  const refresh=localStorage.getItem('refersh')

  if (token && role && refresh) {
    return true; 
  } else {
    router.navigate(['/login']);
    return false;
  }

};
