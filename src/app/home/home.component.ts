import { Component,inject,HostListener } from '@angular/core';
import { RouterLink, RouterOutlet ,Router} from '@angular/router';
import { AuthService } from './../services/auth.service';
import { NotificationService } from '../services/Notification.service';
import { SignalRService } from '../services/SignalR.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  _Router= inject(Router)
  _AuthService=inject(AuthService)

  firstName=localStorage.getItem('Fname')
  lastName=localStorage.getItem('Lname')

  
_NotificationService=inject(NotificationService)
_SignalRService=inject(SignalRService)
unreadCount = this._SignalRService.unreadCount;

 
  ngOnInit(){

    this._AuthService.getuserdata().subscribe({
      next:(res)=>
      {
        console.log(res);
        
      },
      error:(err)=>
      {
        console.log(err);
        
      }
    })

     this._NotificationService.getUnreadCount();



  }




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
  
  

  toggleSidebar() {
    this.isOpen = !this.isOpen;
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
  

