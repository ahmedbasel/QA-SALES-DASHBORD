import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const headerInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  
  const authService = inject(AuthService);

  if (req.url.includes('OTP') || req.url.includes('Login')) {
    return next(req); 
  }

  if (typeof localStorage === 'undefined') {
    return next(req);
  }

  let token = localStorage.getItem('token');

  let updatedReq = req.clone({
    setHeaders: token ? { Authorization: `Bearer ${token}` } : {}
  });

  return next(updatedReq).pipe(
    catchError((err: HttpErrorResponse) => {
      
      if (err.status === 401 && token) {
       return authService.refreshtoken2().pipe(

 switchMap(()=>{

    token = localStorage.getItem('token');


    const retryReq=req.clone({
      setHeaders:{
        Authorization:`Bearer ${token}`
      }
    });


    return next(retryReq);

 })

)
      }

      return throwError(() => err);
    })
  );
};