import { CanActivateFn,Router } from '@angular/router';
import { inject } from '@angular/core';

export const loginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  

  if (token && role) {
    if (role === 'Sales') {
      router.navigate(['/sales']);
    } else if (role === 'Quality') {
      router.navigate(['/quality']);
    }
    return false; 
  }
  return true;
};
