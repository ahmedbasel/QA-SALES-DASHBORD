import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-redirect',
  imports: [],
  templateUrl: './redirect.component.html',
  styleUrl: './redirect.component.scss'
})
export class RedirectComponent {
  constructor(private _Router: Router) {

    const role = localStorage.getItem('role');
    const accessTokenExpires = localStorage.getItem('expiresOn');
    const refreshTokenExpires = localStorage.getItem('REFexpiresOn');

    const now = new Date();


    if (accessTokenExpires && refreshTokenExpires) {
      const accessDate = new Date(accessTokenExpires);
      const refreshDate = new Date(refreshTokenExpires);

      if (accessDate > now && refreshDate > now) {
       
        const role = localStorage.getItem('role');
        if (role === 'Sales') {
          this._Router.navigate(['/sales']);
        } else if (role === 'Quality') {
          this._Router.navigate(['/quality']);
        } else {
          this._Router.navigate(['/login']);
        }
      } else {
        localStorage.clear();
        this._Router.navigate(['/login']);
      }
    } else {
      this._Router.navigate(['/login']);
    }
  }
   
  
}
