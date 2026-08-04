import { Iotp } from './iotp';
import { Ilog } from './ilog';
import { Injectable, inject,PLATFORM_ID } from '@angular/core';
import { HttpClient,HttpHeaders  } from '@angular/common/http';
import { Observable ,BehaviorSubject,throwError } from 'rxjs';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { pid } from 'process';
import { tap, catchError, filter, take } from 'rxjs/operators';
import { Userdata } from './userdata';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  _HttpClient=inject(HttpClient);
  _Router=inject(Router);
   islogin=new BehaviorSubject(false);
  Sales=new BehaviorSubject('');
  Qulaity=new BehaviorSubject('');
 
  private platformId = inject(PLATFORM_ID);

  constructor() {
    if(isPlatformBrowser(this.platformId)){

      let currentpage =localStorage.getItem('currentpage');
      if(currentpage!=null){
        setTimeout(() => {
          this._Router.navigate([currentpage]);
        }, 0);
      }
    }
    
  }




  private isRefreshing = false;
   private refreshSubject = new BehaviorSubject<string | null>(null);


isTokenExpired(): boolean {

 const expiresOn = localStorage.getItem('expiresOn');

 if(!expiresOn) return true;


 return new Date(expiresOn) <= new Date();

}


  refreshtoken2(): Observable<any> {

  if(this.isRefreshing){

    return this.refreshSubject.pipe(
      filter(token => token != null),
      take(1)
    );

  }


  this.isRefreshing = true;

  const mytoken = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refersh');


  return this.refreshtoken(mytoken, refreshToken).pipe(

    tap(res=>{

      const newToken = res.data.token.value;

      localStorage.setItem('token',newToken);
        
      console.log("Access token refreshed successfully! ");
      

      this.refreshSubject.next(newToken);


      this.isRefreshing=false;

    }),

    catchError(err=>{

      this.isRefreshing=false;
      this.refreshSubject.next(null);
      console.log("Access token refreshed errrror! ");
      localStorage.clear();
      this._Router.navigate(['/login']);

      return throwError(()=>err);

    })

  );

}


 login(userdata:Ilog):Observable<any>{

  return this._HttpClient.post('https://sewedy.runasp.net/api/v1/auth/login',userdata)
  
 }
  

 OTP(OTP:Iotp):Observable<any>{

  return this._HttpClient.post('https://sewedy.runasp.net/api/v1/auth/confirm-two-factor',OTP)
  
 }



 refreshtoken(mytoken:any,refreshToken:any):Observable<any>{ 
   
   return this._HttpClient.post('https://sewedy.runasp.net/api/v1/auth/refresh-token',{
    token:mytoken,
    refreshToken:refreshToken
   })
 }


 getuserdata(): Observable<any> {
  return this._HttpClient.get('https://sewedy.runasp.net/api/v1/user');
}


edituser(userData2:Userdata):Observable<any>{
  return this._HttpClient.put('https://sewedy.runasp.net/api/v1/user',userData2);

}


revoketoken(mytoken:any,refreshToken:any):Observable<any>{

  return this._HttpClient.post('https://sewedy.runasp.net/api/v1/auth/revoke-token',{
    token:mytoken,
    refreshToken:refreshToken
  })
}

getToken(): string | null {
  return localStorage.getItem('token');
}
logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('expiresOn');
  localStorage.removeItem('role');
}
}
