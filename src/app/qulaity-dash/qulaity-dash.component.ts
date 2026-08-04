import { Component, inject ,HostListener } from '@angular/core';
import { HomeQuliatyComponent } from '../home-quliaty/home-quliaty.component';
import { RouterLink, RouterOutlet,Router, RouterLinkActive } from '@angular/router';
import { AuthService } from './../services/auth.service';
import { NotificationService } from '../services/Notification.service';
import { SignalRService } from '../services/SignalR.service';

@Component({
  selector: 'app-qulaity-dash',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './qulaity-dash.component.html',
  styleUrl: './qulaity-dash.component.scss'
})
export class QulaityDashComponent {
  isOpen = window.innerWidth >= 768;
  @HostListener('window:resize')
  onResize() {
    this.isOpen = window.innerWidth >= 768;
  }
  closeOnMobile() {
    if (window.innerWidth < 768) {
      this.isOpen = false;
    }
  }
  
  
_NotificationService=inject(NotificationService)


_SignalRService=inject(SignalRService)


unreadCount = this._SignalRService.unreadCount;
  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }
  _AuthService=inject(AuthService)
 _Router= inject(Router)

 

 ngOnInit(){


  this._AuthService.getuserdata().subscribe({

    next:(res)=>{
      console.log(res);
    },

    error:(err)=>{
      console.log(err);
    }

  });



  this._NotificationService.getUnreadCount();

}


  logout(){

    let mytoken=localStorage.getItem('token');
    let refreshtoken=localStorage.getItem('refersh')


    this._AuthService.revoketoken(mytoken,refreshtoken).subscribe({
      next:(res)=>
      {
        console.log(res);
        
      },
      error:(err)=>
      {
        console.log(err);
        
      }
    })
    let token=localStorage.removeItem('token');
    let refersh=localStorage.removeItem('refersh');
    let role=localStorage.removeItem('role');
    let expr=localStorage.removeItem('expiresOn');
    let refexpr=localStorage.removeItem('REFexpiresOn');




    this._Router.navigate(['/login'])



  }

}
