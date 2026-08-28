import { Component, effect, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NotificationService } from '../services/Notification.service';
import { SignalRService } from '../services/SignalR.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notifications',
  imports: [
    DatePipe
  ],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.css'
})
export class NotificationsComponent implements OnInit {


  private readonly _NotificationService = inject(NotificationService);
  private readonly _SignalRService = inject(SignalRService);
  _R=inject(Router)


  allNotifications: any[] = []; 

  notifications: any[] = []; 


  pageNumber: number = 1;

  pageSize: number = 10; 


  totalCount: number = 0;

  pages: number[] = [];

constructor() {

 effect(() => {

    const change = this._SignalRService.appointmentChanged();


    if(change){


      console.log(
        "Notifacttttttion:",
        change
      );


      this.loadNotifications()


     


      this._SignalRService.appointmentChanged.set(null);

    }


  });

}

  ngOnInit(): void {

    this.loadNotifications();

  }



  loadNotifications(){


   
    this._NotificationService
      .getNotifications(1, 1000)
      .subscribe({

        next:(res)=>{


          console.log(res);


          this.allNotifications = res.data.dataResults;


          this.totalCount = res.data.totalCount;
          console.log(this.totalCount);
          



          
          let unread = this.allNotifications.filter(
            notification => !notification.isRead
          ).length;


          this._SignalRService.setUnreadCount(unread);



         
          this.pages = Array.from(
            {length:this.totalPages},
            (_,i)=>i+1
          );



          
          this.changePage();


        },


        error:(err)=>{

          console.log(err);

        }


      });


  }




  changePage(){


    let start = (this.pageNumber - 1) * this.pageSize; 


    let end = start + this.pageSize;


    this.notifications = this.allNotifications.slice(
      start,
      end
    );


  }





  get totalPages():number{


    return Math.ceil(
      this.totalCount / this.pageSize
    );


  }





  goToPage(page:number){


    this.pageNumber = page;


    this.changePage();


  }





  nextPage(){


    if(this.pageNumber < this.totalPages){


      this.pageNumber++;


      this.changePage();


    }

  }





  previousPage(){


    if(this.pageNumber > 1){


      this.pageNumber--;


      this.changePage();


    }

  }

  markNotificationAsRead(notification:any){


  if(notification.isRead){
    return;
  }


  this._NotificationService
  .markNotificationAsRead(notification.id)
  .subscribe({

    next:(res)=>{


      console.log(res);



    
      notification.isRead = true;



     
      let currentCount = this._SignalRService.unreadCount();


      if(currentCount > 0){

        this._SignalRService.setUnreadCount(
          currentCount - 1
        );

      }


    },


    error:(err)=>{

      console.log(err);

    }


  });


}
goToNotification(id:any){

 const role = localStorage.getItem('role');


 if(role === 'Sales'){

    this._R.navigate(['/sales/inbox', id]);


 }


 else if(role === 'Quality'){

    this._R.navigate(['/quality/send-appointment', id]);

 }


}

}